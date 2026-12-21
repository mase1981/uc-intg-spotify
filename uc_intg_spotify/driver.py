"""Spotify integration driver. :copyright: (c) 2024 by Meir Miyara. :license: MPL-2.0"""
from urllib.parse import urlencode

from ucapi import EntityTypes
from ucapi.webview import Webview
from ucapi_framework import BaseIntegrationDriver

from uc_intg_spotify.config import SpotifyDeviceConfig, account_suffix
from uc_intg_spotify.device import SpotifyDevice
from uc_intg_spotify.media_player import SpotifyMediaPlayer
from uc_intg_spotify.remote import SpotifyRemote
from uc_intg_spotify.select import SpotifyDeviceSelect
from uc_intg_spotify.sensor import SpotifyNowPlayingSensor, SpotifyDeviceSensor


class SpotifyDriver(BaseIntegrationDriver[SpotifyDevice, SpotifyDeviceConfig]):
    """Spotify integration driver."""

    def __init__(self) -> None:
        self.web_url: str | None = None
        self.web_token: str | None = None
        super().__init__(
            device_class=SpotifyDevice,
            entity_classes=[
                SpotifyMediaPlayer,
                SpotifyRemote,
                SpotifyDeviceSelect,
                SpotifyNowPlayingSensor,
                SpotifyDeviceSensor,
            ],
            driver_id="spotify",
            require_connection_before_registry=True,
        )

    def configure_webview(self, url: str | None, token: str) -> None:
        self.web_url, self.web_token = url, token
        if not url:
            return
        # ucapi 0.8 normally filters supported types per Remote, but returns
        # all entities if the capability request times out (legacy firmware).
        # In that specific fallback, only omit the new Web View entity.
        get_supported = self.api._get_client_supported_entity_types

        async def supported_or_legacy(websocket):
            supported = await get_supported(websocket)
            return supported or {kind.value for kind in EntityTypes if kind != EntityTypes.WEBVIEW}

        self.api._get_client_supported_entity_types = supported_or_legacy

    def create_entities(self, device_config, device):
        entities = super().create_entities(device_config, device)
        if self.web_url and self.web_token:
            # ucapi >= 0.8 filters available entities and events by the Remote's
            # advertised supported entity types. Older firmware omits Web Views.
            entities.append(Webview(
                f"webview.{device_config.identifier}.browser",
                f"Spotify Browser{account_suffix(device_config)}",
                {
                    "url": self.web_url + "/?" + urlencode({"account": device_config.identifier}),
                    "auth": {"type": "bearer", "token": self.web_token},
                    "background_color": "#101416",
                    "show_navigation": False,
                    "buttons": {
                        "DPAD_UP": {"action": "key", "key": "ArrowUp"},
                        "DPAD_DOWN": {"action": "key", "key": "ArrowDown"},
                        "DPAD_LEFT": {"action": "key", "key": "ArrowLeft"},
                        "DPAD_RIGHT": {"action": "key", "key": "ArrowRight"},
                        "DPAD_MIDDLE": {"action": "key", "key": "Enter"},
                        "PLAY": {"action": "key", "key": "MediaPlayPause"},
                        "PREV": {"action": "key", "key": "MediaTrackPrevious"},
                        "NEXT": {"action": "key", "key": "MediaTrackNext"},
                        "VOLUME_UP": {"action": "pass"},
                        "VOLUME_DOWN": {"action": "pass"},
                        "BACK": {"action": "function", "function": "close"},
                    },
                },
                attributes={"state": "ON"},
                icon="uc:cloud-music",
            ))
        return entities

    async def on_r2_connect_cmd(self) -> None:
        await super().on_r2_connect_cmd()
        for device in self._device_instances.values():
            self._loop.create_task(device.poll_device())
