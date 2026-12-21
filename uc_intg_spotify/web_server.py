"""Local, authenticated Spotify browser for Unfolded Circle Web Views (MPL-2.0)."""
from __future__ import annotations

import asyncio
import hmac
import colorsys
import io
import time
from collections import OrderedDict
import logging
import os
import re
import secrets
import socket
from pathlib import Path
from urllib.parse import urlsplit

from aiohttp import ClientError, ClientSession, ClientTimeout, web
from PIL import Image

from uc_intg_spotify.client import SpotifyAuthError

_LOG = logging.getLogger(__name__)
ASSETS = Path(__file__).with_name("web")
ID = re.compile(r"[A-Za-z0-9]{1,128}")
URI = re.compile(r"spotify:(track|album|artist|playlist|episode|show):[A-Za-z0-9]{1,128}")
DEVICE_ID = re.compile(r"[A-Za-z0-9_-]{1,160}")
PAGE = 20
ARTWORK_HOSTS = frozenset({
    "i.scdn.co", "mosaic.scdn.co", "image-cdn-ak.spotifycdn.com",
    "image-cdn-fa.spotifycdn.com", "image-cdn-ef.spotifycdn.com",
})
ARTWORK_MAX_BYTES = 2 * 1024 * 1024


def allowed_artwork(url: str) -> bool:
    """Only direct HTTPS Spotify artwork; never a client-provided arbitrary URL."""
    try:
        parts = urlsplit(url)
        return (parts.scheme == "https" and parts.hostname in ARTWORK_HOSTS
                and parts.port in (None, 443) and not parts.username and not parts.password)
    except (ValueError, TypeError):
        return False


def dominant_rgb(data: bytes) -> list[int] | None:
    """Quantize a tiny thumbnail and favor frequent, moderately saturated colors."""
    try:
        with Image.open(io.BytesIO(data)) as original:
            if original.width * original.height > 4_000_000:
                return None
            if original.format not in ("JPEG", "PNG", "WEBP"):
                return None
            original.thumbnail((48, 48))
            palette = original.convert("RGB").quantize(colors=12)
            colors = palette.getpalette()
            ranked = []
            for count, idx in palette.getcolors() or []:
                rgb = colors[idx * 3:idx * 3 + 3]
                _, lightness, saturation = colorsys.rgb_to_hls(*(c / 255 for c in rgb))
                # Prefer actual hues over black/white borders, but preserve neutral artwork.
                score = count * (.5 + saturation) * (.3 + (1 - abs(lightness - .48)))
                if lightness < .07 or lightness > .94:
                    score *= .25
                ranked.append((score, rgb))
            return max(ranked, default=(0, None))[1]
    except (ValueError, OSError, Image.DecompressionBombError):
        return None


async def artwork_rgb(url: str) -> list[int] | None:
    if not allowed_artwork(url):
        return None
    try:
        async with ClientSession(timeout=ClientTimeout(total=5, connect=3)) as session:
            async with session.get(url, allow_redirects=False) as response:
                if response.status != 200 or not response.content_type.startswith("image/"):
                    return None
                if response.content_length and response.content_length > ARTWORK_MAX_BYTES:
                    return None
                data = bytearray()
                async for chunk in response.content.iter_chunked(16384):
                    data.extend(chunk)
                    if len(data) > ARTWORK_MAX_BYTES:
                        return None
        return await asyncio.to_thread(dominant_rgb, bytes(data))
    except (OSError, ClientError, asyncio.TimeoutError):
        return None



def enabled() -> bool:
    return os.getenv("UC_SPOTIFY_WEB_ENABLED", "true").lower() not in ("0", "false", "no")


def load_key(config_dir: str) -> str:
    """Persist an independent browser credential, never Spotify's OAuth tokens."""
    supplied = os.getenv("UC_SPOTIFY_WEB_TOKEN")
    if supplied:
        if len(supplied) < 24 or not re.fullmatch(r"[A-Za-z0-9_-]+", supplied):
            raise ValueError("UC_SPOTIFY_WEB_TOKEN must be at least 24 URL-safe characters")
        return supplied
    directory = Path(config_dir)
    directory.mkdir(parents=True, exist_ok=True)
    file = directory / "spotify-web-token"
    try:
        fd = os.open(file, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
        with os.fdopen(fd, "w") as stream:
            stream.write(secrets.token_urlsafe(32) + "\n")
    except FileExistsError:
        pass
    key = file.read_text().strip()
    if len(key) < 24:
        raise ValueError("Invalid spotify-web-token file")
    return key


def public_url() -> str | None:
    """Advertise a LAN address by default; override for containers/proxies."""
    value = os.getenv("UC_SPOTIFY_WEB_URL", "").rstrip("/")
    if value.lower() in ("off", "false", "none"):
        return None
    if not value:
        host = os.getenv("UC_SPOTIFY_WEB_HOST", "0.0.0.0")
        if host in ("0.0.0.0", "::", ""):
            try:
                # A UDP connect only selects a local route; no packet is sent.
                with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
                    sock.connect(("192.0.2.1", 9))
                    host = sock.getsockname()[0]
            except OSError:
                return None
        if ":" in host:
            host = "[" + host + "]"
        value = f"http://{host}:{int(os.getenv('UC_SPOTIFY_WEB_PORT', '9091'))}"
    parts = urlsplit(value)
    if parts.scheme not in ("http", "https") or not parts.hostname or parts.username or parts.query or parts.fragment:
        raise ValueError("UC_SPOTIFY_WEB_URL must be an HTTP(S) base URL without credentials, query or fragment")
    return value


def error(message: str, status: int) -> web.Response:
    return web.json_response({"error": message}, status=status)


def item(obj: dict | None) -> dict | None:
    """Expose only metadata needed for the screen; never forward token or API URLs."""
    if not isinstance(obj, dict):
        return None
    kind = obj.get("type")
    uri = obj.get("uri") or ""
    if not URI.fullmatch(uri):
        return None
    album = obj.get("album") or {}
    images = obj.get("images") or album.get("images") or (obj.get("show") or {}).get("images") or []
    # Prefer a smaller image for lists; Spotify image CDN URLs only.
    image = next((i.get("url") for i in reversed(images) if (i.get("width") or 0) >= 160), None)
    if not image and images:
        image = images[0].get("url")
    if not isinstance(image, str) or urlsplit(image).scheme != "https":
        image = ""
    subtitle = ", ".join(a.get("name", "") for a in (obj.get("artists") or []))

    def image_url(reference: dict) -> str:
        value = next((img.get("url") for img in (reference.get("images") or [])
                      if isinstance(img.get("url"), str) and urlsplit(img["url"]).scheme == "https"), "")
        return value

    def related(reference: dict, expected_type: str) -> dict | None:
        uri = reference.get("uri") or ""
        if not URI.fullmatch(uri) or uri.split(":")[1] != expected_type:
            return None
        return {"id": reference.get("id") or uri.split(":")[-1], "uri": uri, "type": expected_type,
                "name": reference.get("name") or "Untitled", "image": image_url(reference),
                "subtitle": ", ".join(a.get("name", "") for a in reference.get("artists") or [])}

    large_image = next((img["url"] for img in images
                        if isinstance(img.get("url"), str) and urlsplit(img["url"]).scheme == "https"), image)
    artists = obj.get("artists") or []
    return {"id": obj.get("id"), "uri": uri, "type": kind or uri.split(":")[1],
            "name": obj.get("name") or "Untitled", "subtitle": subtitle or
            (obj.get("owner") or {}).get("display_name") or obj.get("publisher") or "",
            "image": image, "large_image": large_image, "duration": obj.get("duration_ms") or 0,
            "album_ref": related(album, "album") if album else None,
            "artist_ref": related(artists[0], "artist") if artists else None}



def page(data: dict, offset: int = 0, unwrap: str | None = None) -> dict:
    entries = []
    for row in data.get("items") or []:
        if not isinstance(row, dict):
            continue
        value = row.get(unwrap) if unwrap else row
        if unwrap == "track":
            value = value or row.get("item")
        if (result := item(value)) is not None:
            entries.append(result)
    return {"items": entries, "next": offset + len(data.get("items") or []) if data.get("next") else None}


class SpotifyWebServer:
    def __init__(self, driver, token: str):
        self.driver = driver
        self.token = token
        self.runner: web.AppRunner | None = None
        self.locks: dict[str, asyncio.Lock] = {}
        self.current_artwork: dict[str, tuple[str, str]] = {}
        self.palette_cache: OrderedDict[str, tuple[float, list[int] | None]] = OrderedDict()
        self.palette_lock = asyncio.Lock()

    @web.middleware
    async def guard(self, request, handler):
        if request.path.startswith("/api/"):
            auth = request.headers.get("Authorization", "")
            if not hmac.compare_digest(auth.encode(), ("Bearer " + self.token).encode()):
                return error("Browser access key required", 401)
            if request.method == "POST" and request.content_type != "application/json":
                return error("JSON required", 415)
        try:
            response = await handler(request)
        except SpotifyAuthError:
            response = error("Spotify login expired. Re-authenticate in the integration setup.", 401)
        except web.HTTPException as exc:
            response = error(exc.reason, exc.status)
        except (ValueError, TypeError, KeyError):
            response = error("Invalid request", 400)
        except Exception:
            _LOG.exception("Spotify browser request failed")
            response = error("Spotify browser request failed", 502)
        response.headers.update({
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "Referrer-Policy": "no-referrer",
            "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src https:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        })
        return response

    def application(self):
        app = web.Application(middlewares=[self.guard], client_max_size=8192)
        app.router.add_get("/", self.asset)
        app.router.add_get("/{name:app.js|style.css}", self.asset)
        app.router.add_get("/api/accounts", self.accounts)
        app.router.add_get("/api/{account}/{view}", self.read)
        app.router.add_post("/api/{account}/control", self.control)
        return app

    async def asset(self, request):
        name = request.match_info.get("name", "index.html")
        return web.FileResponse(ASSETS / name)

    async def accounts(self, request):
        return web.json_response([{"id": d.identifier, "name": d.name}
                                  for d in self.driver._device_instances.values()])

    async def device(self, request):
        account = request.match_info["account"]
        device = self.driver._device_instances.get(account)
        if device is None:
            raise web.HTTPNotFound(reason="Spotify account not configured")
        if not device.client:
            await device.connect()
        if not device.client or not device.client.is_authenticated():
            raise web.HTTPServiceUnavailable(reason="Connect or re-authenticate Spotify in the integration setup")
        if device.client.is_rate_limited():
            raise web.HTTPTooManyRequests(reason="Spotify rate limit; retry in %d seconds" %
                                          max(1, int(device.client.rate_limit_remaining())))
        return device, device.client

    async def palette(self, request):
        account = request.match_info["account"]
        if account not in self.driver._device_instances:
            raise web.HTTPNotFound(reason="Spotify account not configured")
        uri, url = self.current_artwork.get(account, ("", ""))
        if not uri or uri != request.query.get("uri") or not allowed_artwork(url):
            return web.json_response({"uri": uri, "rgb": None})
        # The small bounded cache also coalesces simultaneous requests from multiple Remotes.
        async with self.palette_lock:
            cached = self.palette_cache.get(url)
            if cached and cached[0] > time.monotonic():
                self.palette_cache.move_to_end(url)
                rgb = cached[1]
            else:
                rgb = await artwork_rgb(url)
                self.palette_cache[url] = (time.monotonic() + (3600 if rgb else 60), rgb)
                self.palette_cache.move_to_end(url)
                while len(self.palette_cache) > 128:
                    self.palette_cache.popitem(last=False)
        return web.json_response({"uri": uri, "rgb": rgb})

    async def read(self, request):
        view = request.match_info["view"]
        if view == "palette":
            return await self.palette(request)
        device, client = await self.device(request)
        offset = int(request.query.get("offset", "0"))
        if not 0 <= offset <= 10000:
            raise ValueError("offset")
        result = None
        unwrap = None
        if view == "playback":
            data, status = await client._api_request_status("GET", "/me/player")
            if status == 204:
                self.current_artwork.pop(request.match_info["account"], None)
                return web.json_response({})
            if data is not None:
                current = item(data.get("item"))
                account = request.match_info["account"]
                if current:
                    self.current_artwork[account] = (current["uri"], current["image"] or current["large_image"])
                else:
                    self.current_artwork.pop(account, None)
                return web.json_response({"item": current, "playing": data.get("is_playing", False),
                    "progress": data.get("progress_ms") or 0, "device": data.get("device") or {},
                    "shuffle": data.get("shuffle_state", False), "repeat": data.get("repeat_state", "off"),
                    "disallows": (data.get("actions") or {}).get("disallows") or {}})
        elif view == "devices":
            result, _ = await client._api_request_status("GET", "/me/player/devices")
            if result is not None:
                return web.json_response(result.get("devices") or [])
        elif view == "queue":
            result = await client.get_queue()
            if result is not None:
                return web.json_response({"items": [v for i in result.get("queue") or [] if (v := item(i))]})
        elif view == "playlists":
            result = await client.get_user_playlists(PAGE, offset)
        elif view == "tracks":
            result, unwrap = await client.get_saved_tracks(PAGE, offset), "track"
        elif view == "albums":
            result, unwrap = await client.get_saved_albums(PAGE, offset), "album"
        elif view == "recent":
            result, unwrap = await client.get_recently_played(PAGE), "track"
            if result is not None:
                result = dict(result, next=None)
        elif view == "top":
            result = await client.get_top_tracks(PAGE, offset)
        elif view == "search":
            query = request.query.get("q", "").strip()
            kind = request.query.get("type", "track")
            if kind not in ("track", "album", "artist", "playlist") or not 1 <= len(query) <= 150:
                raise ValueError("search")
            result = await client.search(query, limit=10, offset=offset, types=kind)
            if result is not None:
                result = result.get(kind + "s")
        elif view in ("album", "playlist", "artist"):
            identifier = request.query.get("id", "")
            if not ID.fullmatch(identifier):
                raise ValueError("id")
            if view == "artist":
                result = await client.get_artist_albums(identifier, PAGE, offset)
            else:
                endpoint = (f"/albums/{identifier}/tracks" if view == "album" else
                            f"/playlists/{identifier}/items")
                result, status = await client._api_request_status("GET", endpoint, params={"limit": PAGE, "offset": offset})
                if view == "playlist" and status == 404:
                    result = await client._api_request("GET", f"/playlists/{identifier}/tracks", params={"limit": PAGE, "offset": offset})
                unwrap = "track" if view == "playlist" else None
        else:
            raise web.HTTPNotFound()
        if result is None:
            if client.is_rate_limited():
                return error("Spotify is rate limiting requests. Please retry later.", 429)
            return error("Spotify could not load this section. Check your connection or app permissions.", 502)
        return web.json_response(page(result, offset, unwrap))

    async def control(self, request):
        device, client = await self.device(request)
        data = await request.json()
        if not isinstance(data, dict):
            raise ValueError("body")
        action = data.get("action")
        account = request.match_info["account"]
        lock = self.locks.setdefault(account, asyncio.Lock())
        async with lock:
            if action == "resume":
                ok = await device.resume_playback()
            elif action == "pause":
                ok = await device.pause_playback()
            elif action == "next":
                ok = await client.next_track()
            elif action == "previous":
                ok = await client.previous_track()
            elif action in ("play", "queue"):
                uri = data.get("uri", "")
                if not isinstance(uri, str) or not URI.fullmatch(uri):
                    raise ValueError("uri")
                if action == "queue":
                    if uri.split(":")[1] not in ("track", "episode"):
                        raise ValueError("uri")
                    ok = await client.add_to_queue(uri)
                else:
                    target = device.get_preferred_device_id()
                    context = data.get("context")
                    if context:
                        if not URI.fullmatch(context) or context.split(":")[1] not in ("album", "playlist"):
                            raise ValueError("context")
                        ok = await client.play_context(context, uri, target)
                    elif uri.startswith("spotify:episode:"):
                        ok, _ = await client.start_playback({"uris": [uri]}, target)
                    else:
                        ok = await client.play_uri(uri, target)
            elif action == "transfer":
                target = data.get("id", "")
                if not isinstance(target, str) or not DEVICE_ID.fullmatch(target):
                    raise ValueError("device")
                ok = await client.transfer_playback(target, play=device._is_playing)
                if ok:
                    device._last_device_id = target
                    device._devices_fetched_at = None
                    for entry in device._devices:
                        entry["is_active"] = entry.get("id") == target
            elif action in ("seek", "volume"):
                value = data.get("value")
                if type(value) is not int or not 0 <= value <= (100 if action == "volume" else 86400000):
                    raise ValueError("value")
                ok = await (client.set_volume(value) if action == "volume" else client.seek(value))
            elif action == "shuffle" and type(data.get("value")) is bool:
                ok = await client.set_shuffle(data["value"])
            elif action == "repeat" and data.get("value") in ("off", "context", "track"):
                ok = await client.set_repeat(data["value"])
            else:
                raise ValueError("action")
            if not ok:
                return error("Spotify rejected the command. Select an available Connect device and try again.",
                             429 if client.is_rate_limited() else 502)
            device.schedule_playback_refresh()
            return web.json_response({"ok": True})

    async def start(self):
        self.runner = web.AppRunner(self.application(), access_log=None)
        await self.runner.setup()
        try:
            await web.TCPSite(self.runner, os.getenv("UC_SPOTIFY_WEB_HOST", "0.0.0.0"),
                              int(os.getenv("UC_SPOTIFY_WEB_PORT", "9091"))).start()
        except BaseException:
            await self.close()
            raise
        _LOG.info("Spotify browser listening on port %s", os.getenv("UC_SPOTIFY_WEB_PORT", "9091"))

    async def close(self):
        if self.runner:
            await self.runner.cleanup()
            self.runner = None
