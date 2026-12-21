"use strict";
// Material Symbols Rounded (Google), Apache-2.0; see MATERIAL-SYMBOLS-LICENSE.txt.
const SYMBOLS = {"home":"M240-200h120v-200q0-17 11.5-28.5T400-440h160q17 0 28.5 11.5T600-400v200h120v-360L480-740 240-560v360Zm-80 0v-360q0-19 8.5-36t23.5-28l240-180q21-16 48-16t48 16l240 180q15 11 23.5 28t8.5 36v360q0 33-23.5 56.5T720-120H560q-17 0-28.5-11.5T520-160v-200h-80v200q0 17-11.5 28.5T400-120H240q-33 0-56.5-23.5T160-200Zm320-270Z","search":"M380-320q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l224 224q11 11 11 28t-11 28q-11 11-28 11t-28-11L532-372q-30 24-69 38t-83 14Zm0-80q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z","library_music":"M500-360q42 0 71-29t29-71v-220h80q17 0 28.5-11.5T720-720q0-17-11.5-28.5T680-760h-80q-17 0-28.5 11.5T560-720v180q-13-10-28-15t-32-5q-42 0-71 29t-29 71q0 42 29 71t71 29ZM320-240q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-520q0-17 11.5-28.5T120-720q17 0 28.5 11.5T160-680v520h520q17 0 28.5 11.5T720-120q0 17-11.5 28.5T680-80H160Zm160-720v480-480Z","music_note":"M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-418v-382q0-17 11.5-28.5T520-840h160q17 0 28.5 11.5T720-800v80q0 17-11.5 28.5T680-680H560v400q0 66-47 113t-113 47Z","arrow_back":"m313-440 196 196q12 12 11.5 28T508-188q-12 11-28 11.5T452-188L188-452q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l264-264q11-11 27.5-11t28.5 11q12 12 12 28.5T508-715L313-520h447q17 0 28.5 11.5T800-480q0 17-11.5 28.5T760-440H313Z","account_circle":"M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm246-164q-59 0-99.5-40.5T340-580q0-59 40.5-99.5T480-720q59 0 99.5 40.5T620-580q0 59-40.5 99.5T480-440Zm0 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q53 0 100-15.5t86-44.5q-39-29-86-44.5T480-280q-53 0-100 15.5T294-220q39 29 86 44.5T480-160Zm0-360q26 0 43-17t17-43q0-26-17-43t-43-17q-26 0-43 17t-17 43q0 26 17 43t43 17Zm0-60Zm0 360Z","play_arrow":"M320-273v-414q0-17 12-28.5t28-11.5q5 0 10.5 1.5T381-721l326 207q9 6 13.5 15t4.5 19q0 10-4.5 19T707-446L381-239q-5 3-10.5 4.5T360-233q-16 0-28-11.5T320-273Zm80-207Zm0 134 210-134-210-134v268Z","pause":"M600-200q-33 0-56.5-23.5T520-280v-400q0-33 23.5-56.5T600-760h80q33 0 56.5 23.5T760-680v400q0 33-23.5 56.5T680-200h-80Zm-320 0q-33 0-56.5-23.5T200-280v-400q0-33 23.5-56.5T280-760h80q33 0 56.5 23.5T440-680v400q0 33-23.5 56.5T360-200h-80Zm320-80h80v-400h-80v400Zm-320 0h80v-400h-80v400Zm0-400v400-400Zm320 0v400-400Z","skip_next":"M660-280v-400q0-17 11.5-28.5T700-720q17 0 28.5 11.5T740-680v400q0 17-11.5 28.5T700-240q-17 0-28.5-11.5T660-280Zm-440-35v-330q0-18 12-29t28-11q5 0 11 1t11 5l248 166q9 6 13.5 14.5T548-480q0 10-4.5 18.5T530-447L282-281q-5 4-11 5t-11 1q-16 0-28-11t-12-29Zm80-165Zm0 90 136-90-136-90v180Z","skip_previous":"M220-280v-400q0-17 11.5-28.5T260-720q17 0 28.5 11.5T300-680v400q0 17-11.5 28.5T260-240q-17 0-28.5-11.5T220-280Zm458-1L430-447q-9-6-13.5-14.5T412-480q0-10 4.5-18.5T430-513l248-166q5-4 11-5t11-1q16 0 28 11t12 29v330q0 18-12 29t-28 11q-5 0-11-1t-11-5Zm-18-199Zm0 90v-180l-136 90 136 90Z","shuffle":"M600-160q-17 0-28.5-11.5T560-200q0-17 11.5-28.5T600-240h64l-99-99q-12-12-11.5-28.5T566-396q12-12 28.5-12t28.5 12l97 98v-62q0-17 11.5-28.5T760-400q17 0 28.5 11.5T800-360v160q0 17-11.5 28.5T760-160H600Zm-428-12q-11-11-11-28t11-28l492-492h-64q-17 0-28.5-11.5T560-760q0-17 11.5-28.5T600-800h160q17 0 28.5 11.5T800-760v160q0 17-11.5 28.5T760-560q-17 0-28.5-11.5T720-600v-64L228-172q-11 11-28 11t-28-11Zm-1-560q-11-11-11-28t11-28q11-11 27.5-11t28.5 11l168 167q11 11 11.5 27.5T395-565q-11 11-28 11t-28-11L171-732Z","repeat":"m274-200 34 34q12 12 11.5 28T308-110q-12 12-28.5 12.5T251-109L148-212q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l103-103q12-12 28.5-11.5T308-370q11 12 11.5 28T308-314l-34 34h406v-120q0-17 11.5-28.5T720-440q17 0 28.5 11.5T760-400v120q0 33-23.5 56.5T680-200H274Zm412-480H280v120q0 17-11.5 28.5T240-520q-17 0-28.5-11.5T200-560v-120q0-33 23.5-56.5T280-760h406l-34-34q-12-12-11.5-28t11.5-28q12-12 28.5-12.5T709-851l103 103q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L709-589q-12 12-28.5 11.5T652-590q-11-12-11.5-28t11.5-28l34-34Z","repeat_one":"M460-540h-30q-13 0-21.5-8.5T400-570q0-13 8.5-21.5T430-600h50q17 0 28.5 11.5T520-560v170q0 13-8.5 21.5T490-360q-13 0-21.5-8.5T460-390v-150ZM274-200l34 34q12 12 11.5 28T308-110q-12 12-28.5 12.5T251-109L148-212q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l103-103q12-12 28.5-11.5T308-370q11 12 11.5 28T308-314l-34 34h406v-120q0-17 11.5-28.5T720-440q17 0 28.5 11.5T760-400v120q0 33-23.5 56.5T680-200H274Zm412-480H280v120q0 17-11.5 28.5T240-520q-17 0-28.5-11.5T200-560v-120q0-33 23.5-56.5T280-760h406l-34-34q-12-12-11.5-28t11.5-28q12-12 28.5-12.5T709-851l103 103q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L709-589q-12 12-28.5 11.5T652-590q-11-12-11.5-28t11.5-28l34-34Z","queue_music":"M640-160q-50 0-85-35t-35-85q0-50 35-85t85-35q11 0 21 1.5t19 6.5v-288q0-17 11.5-28.5T720-720h120q17 0 28.5 11.5T880-680q0 17-11.5 28.5T840-640h-80v360q0 50-35 85t-85 35ZM160-320q-17 0-28.5-11.5T120-360q0-17 11.5-28.5T160-400h240q17 0 28.5 11.5T440-360q0 17-11.5 28.5T400-320H160Zm0-160q-17 0-28.5-11.5T120-520q0-17 11.5-28.5T160-560h400q17 0 28.5 11.5T600-520q0 17-11.5 28.5T560-480H160Zm0-160q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h400q17 0 28.5 11.5T600-680q0 17-11.5 28.5T560-640H160Z","add_to_queue":"M440-480v80q0 17 11.5 28.5T480-360q17 0 28.5-11.5T520-400v-80h80q17 0 28.5-11.5T640-520q0-17-11.5-28.5T600-560h-80v-80q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640v80h-80q-17 0-28.5 11.5T320-520q0 17 11.5 28.5T360-480h80ZM160-200q-33 0-56.5-23.5T80-280v-480q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v480q0 33-23.5 56.5T800-200H640v40q0 17-11.5 28.5T600-120H360q-17 0-28.5-11.5T320-160v-40H160Zm0-80h640v-480H160v480Zm0 0v-480 480Z","history":"M480-120q-126 0-223-76.5T131-392q-4-15 6-27.5t27-14.5q16-2 29 6t18 24q24 90 99 147t170 57q117 0 198.5-81.5T760-480q0-117-81.5-198.5T480-760q-69 0-129 32t-101 88h70q17 0 28.5 11.5T360-600q0 17-11.5 28.5T320-560H160q-17 0-28.5-11.5T120-600v-160q0-17 11.5-28.5T160-800q17 0 28.5 11.5T200-760v54q51-64 124.5-99T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-120Zm40-376 100 100q11 11 11 28t-11 28q-11 11-28 11t-28-11L452-452q-6-6-9-13.5t-3-15.5v-159q0-17 11.5-28.5T480-680q17 0 28.5 11.5T520-640v144Z","favorite":"M480-147q-14 0-28.5-5T426-168l-69-63q-106-97-191.5-192.5T80-634q0-94 63-157t157-63q53 0 100 22.5t80 61.5q33-39 80-61.5T660-854q94 0 157 63t63 157q0 115-85 211T602-230l-68 62q-11 11-25.5 16t-28.5 5Zm-38-543q-29-41-62-62.5T300-774q-60 0-100 40t-40 100q0 52 37 110.5T285.5-410q51.5 55 106 103t88.5 79q34-31 88.5-79t106-103Q726-465 763-523.5T800-634q0-60-40-100t-100-40q-47 0-80 21.5T518-690q-7 10-17 15t-21 5q-11 0-21-5t-17-15Zm38 189Z","album":"M480-300q75 0 127.5-52.5T660-480q0-75-52.5-127.5T480-660q-75 0-127.5 52.5T300-480q0 75 52.5 127.5T480-300Zm0-140q-17 0-28.5-11.5T440-480q0-17 11.5-28.5T480-520q17 0 28.5 11.5T520-480q0 17-11.5 28.5T480-440Zm0 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z","trending_up":"M108-255q-12-12-11.5-28.5T108-311l211-214q23-23 57-23t57 23l103 104 208-206h-64q-17 0-28.5-11.5T640-667q0-17 11.5-28.5T680-707h160q17 0 28.5 11.5T880-667v160q0 17-11.5 28.5T840-467q-17 0-28.5-11.5T800-507v-64L593-364q-23 23-57 23t-57-23L376-467 164-255q-11 11-28 11t-28-11Z","playlist_play":"M160-320q-17 0-28.5-11.5T120-360q0-17 11.5-28.5T160-400h240q17 0 28.5 11.5T440-360q0 17-11.5 28.5T400-320H160Zm0-160q-17 0-28.5-11.5T120-520q0-17 11.5-28.5T160-560h400q17 0 28.5 11.5T600-520q0 17-11.5 28.5T560-480H160Zm0-160q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h400q17 0 28.5 11.5T600-680q0 17-11.5 28.5T560-640H160Zm511 499q-5 3-10 3t-10-2q-5-2-8-6.5t-3-10.5v-246q0-6 3-10.5t8-6.5q5-2 10-2t10 3l184 122q5 3 7 7.5t2 9.5q0 5-2 9.5t-7 7.5L671-141Z","speaker_group":"M400-280h360v-560H400v560Zm0 80q-33 0-56.5-23.5T320-280v-560q0-33 23.5-56.5T400-920h360q33 0 56.5 23.5T840-840v560q0 33-23.5 56.5T760-200H400Zm180-460q25 0 42.5-17.5T640-720q0-25-17.5-42.5T580-780q-25 0-42.5 17.5T520-720q0 25 17.5 42.5T580-660Zm0 340q58 0 99-41t41-99q0-58-41-99t-99-41q-58 0-99 41t-41 99q0 58 41 99t99 41Zm0-80q-25 0-42.5-17.5T520-460q0-25 17.5-42.5T580-520q25 0 42.5 17.5T640-460q0 25-17.5 42.5T580-400Zm20 360H240q-33 0-56.5-23.5T160-120v-600q0-17 11.5-28.5T200-760q17 0 28.5 11.5T240-720v600h360q17 0 28.5 11.5T640-80q0 17-11.5 28.5T600-40ZM400-840v560-560Z","devices":"M140-160q-25 0-42.5-17.5T80-220q0-25 17.5-42.5T140-280h20v-440q0-33 23.5-56.5T240-800h560q17 0 28.5 11.5T840-760q0 17-11.5 28.5T800-720H240v440h180q25 0 42.5 17.5T480-220q0 25-17.5 42.5T420-160H140Zm460 0q-17 0-28.5-11.5T560-200v-400q0-17 11.5-28.5T600-640h240q17 0 28.5 11.5T880-600v400q0 17-11.5 28.5T840-160H600Zm40-120h160v-280H640v280Zm0 0h160-160Z","check":"m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z","expand_more":"M480-362q-8 0-15-2.5t-13-8.5L268-557q-11-11-11-28t11-28q11-11 28-11t28 11l156 156 156-156q11-11 28-11t28 11q11 11 11 28t-11 28L508-373q-6 6-13 8.5t-15 2.5Z","chevron_right":"M504-480 348-636q-11-11-11-28t11-28q11-11 28-11t28 11l184 184q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L404-268q-11 11-28 11t-28-11q-11-11-11-28t11-28l156-156Z","volume_up":"M760-481q0-83-44-151.5T598-735q-15-7-22-21.5t-2-29.5q6-16 21.5-23t31.5 0q97 43 155 131.5T840-481q0 108-58 196.5T627-153q-16 7-31.5 0T574-176q-5-15 2-29.5t22-21.5q74-34 118-102.5T760-481ZM280-360H160q-17 0-28.5-11.5T120-400v-160q0-17 11.5-28.5T160-600h120l132-132q19-19 43.5-8.5T480-703v446q0 27-24.5 37.5T412-228L280-360Zm380-120q0 42-19 79.5T591-339q-10 6-20.5.5T560-356v-250q0-12 10.5-17.5t20.5.5q31 25 50 63t19 80ZM400-606l-86 86H200v80h114l86 86v-252ZM300-480Z","close":"M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z","graphic_eq":"M280-280v-400q0-17 11.5-28.5T320-720q17 0 28.5 11.5T360-680v400q0 17-11.5 28.5T320-240q-17 0-28.5-11.5T280-280Zm160 160v-720q0-17 11.5-28.5T480-880q17 0 28.5 11.5T520-840v720q0 17-11.5 28.5T480-80q-17 0-28.5-11.5T440-120ZM120-440v-80q0-17 11.5-28.5T160-560q17 0 28.5 11.5T200-520v80q0 17-11.5 28.5T160-400q-17 0-28.5-11.5T120-440Zm480 160v-400q0-17 11.5-28.5T640-720q17 0 28.5 11.5T680-680v400q0 17-11.5 28.5T640-240q-17 0-28.5-11.5T600-280Zm160-160v-80q0-17 11.5-28.5T800-560q17 0 28.5 11.5T840-520v80q0 17-11.5 28.5T800-400q-17 0-28.5-11.5T760-440Z","person":"M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-240v-32q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v32q0 33-23.5 56.5T720-160H240q-33 0-56.5-23.5T160-240Zm80 0h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z","headphones":"M280-120h-80q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120h-80q-33 0-56.5-23.5T600-200v-160q0-33 23.5-56.5T680-440h80v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h80q33 0 56.5 23.5T360-360v160q0 33-23.5 56.5T280-120Zm0-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z","refresh":"M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-70q0-17 11.5-28.5T760-800q17 0 28.5 11.5T800-760v200q0 17-11.5 28.5T760-520H560q-17 0-28.5-11.5T520-560q0-17 11.5-28.5T560-600h128q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q68 0 124.5-34.5T692-367q8-14 22.5-19.5t29.5-.5q16 5 23 21t-1 30q-41 80-117 128t-169 48Z","arrow_forward":"M647-440H200q-17 0-28.5-11.5T160-480q0-17 11.5-28.5T200-520h447L451-716q-12-12-11.5-28t12.5-28q12-11 28-11.5t28 11.5l264 264q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L508-188q-11 11-27.5 11T452-188q-12-12-12-28.5t12-28.5l195-195Z","radio":"M160-80q-33 0-56.5-23.5T80-160v-480q0-25 13.5-45t36.5-29l473-193q14-5 27.5.5T649-887q5 14-.5 27.5T629-841L332-720h468q33 0 56.5 23.5T880-640v480q0 33-23.5 56.5T800-80H160Zm0-80h640v-280H160v280Zm160-40q42 0 71-29t29-71q0-42-29-71t-71-29q-42 0-71 29t-29 71q0 42 29 71t71 29ZM160-520h480v-40q0-17 11.5-28.5T680-600q17 0 28.5 11.5T720-560v40h80v-120H160v120Zm0 360v-280 280Z","more_vert":"M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z","play_circle":"m426-330 195-125q14-9 14-25t-14-25L426-630q-15-10-30.5-1.5T380-605v250q0 18 15.5 26.5T426-330Zm54 250q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z","view_list":"M120-280v-400q0-33 23.5-56.5T200-760h560q33 0 56.5 23.5T840-680v400q0 33-23.5 56.5T760-200H200q-33 0-56.5-23.5T120-280Zm80-320h80v-80h-80v80Zm160 0h400v-80H360v80Zm0 160h400v-80H360v80Zm0 160h400v-80H360v80Zm-160 0h80v-80h-80v80Zm0-160h80v-80h-80v80Z","grid_view":"M200-520q-33 0-56.5-23.5T120-600v-160q0-33 23.5-56.5T200-840h160q33 0 56.5 23.5T440-760v160q0 33-23.5 56.5T360-520H200Zm0 400q-33 0-56.5-23.5T120-200v-160q0-33 23.5-56.5T200-440h160q33 0 56.5 23.5T440-360v160q0 33-23.5 56.5T360-120H200Zm400-400q-33 0-56.5-23.5T520-600v-160q0-33 23.5-56.5T600-840h160q33 0 56.5 23.5T840-760v160q0 33-23.5 56.5T760-520H600Zm0 400q-33 0-56.5-23.5T520-200v-160q0-33 23.5-56.5T600-440h160q33 0 56.5 23.5T840-360v160q0 33-23.5 56.5T760-120H600ZM200-600h160v-160H200v160Zm400 0h160v-160H600v160Zm0 400h160v-160H600v160Zm-400 0h160v-160H200v160Zm400-400Zm0 240Zm-240 0Zm0-240Z"};
const $ = id => document.getElementById(id);
const content = $("content");
const params = new URLSearchParams(location.search);
const svgNS = "http://www.w3.org/2000/svg";
function element(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function symbol(name, cls = "") {
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "symbol" + (cls ? " " + cls : ""));
  svg.setAttribute("viewBox", "0 -960 960 960");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", SYMBOLS[name] || SYMBOLS.music_note);
  svg.append(path);
  return svg;
}
function setSymbol(node, name) { node.replaceChildren(symbol(name)); }
document.querySelectorAll("[data-symbol]").forEach(node => setSymbol(node, node.dataset.symbol));
function button(label, fn, cls = "", icon = null, aria = null) {
  const b = element("button", cls);
  b.type = "button";
  if (icon) b.append(symbol(icon));
  if (label) b.append(element("span", "", label));
  if (aria) b.setAttribute("aria-label", aria);
  b.onclick = fn;
  return b;
}
function iconButton(name, label, fn, cls = "icon") {
  return button("", fn, cls, name, label);
}
function artwork(url, cls = "art", fallback = "music_note") {
  const a = element("span", cls);
  a.append(symbol(fallback));
  if (url) {
    const img = element("img");
    img.alt = "";
    img.loading = cls === "cover" ? "eager" : "lazy";
    img.src = url;
    img.onerror = () => a.replaceChildren(symbol(fallback));
    a.replaceChildren(img);
  }
  return a;
}
function copy(title, subtitle) {
  const node = element("span", "track-copy");
  node.append(element("strong", "", title), element("small", "", subtitle || ""));
  return node;
}
function empty(text) { return element("p", "empty", text); }
function loading() {
  const node = element("div", "loading");
  node.setAttribute("role", "status");
  node.append(symbol("refresh"), element("span", "", "Loading…"));
  return node;
}
function title(text) { content.append(element("h1", "", text)); }
function heading(label, action) {
  const node = element("div", "section-heading");
  node.append(element("h2", "", label));
  if (action) node.append(button("See all", action, "", "chevron_right", "See all " + label));
  return node;
}

let key = new URLSearchParams(location.hash.slice(1)).get("key") || "";
if (key) {
  try { sessionStorage.setItem("spotify-web-key", key); } catch {}
  history.replaceState(null, "", location.pathname + location.search);
} else {
  try { key = sessionStorage.getItem("spotify-web-key") || ""; } catch {}
}
let accounts = [], account = params.get("account") || "", view = "home", stack = [];
let detail = null, seq = 0, busy = false, timer, stamp = 0, playerRefs = null;
let searchQuery = "", searchType = "track", libraryType = "playlists", previousView = "home";
let playback = {}, miniUri = null, ready = false, menuOpen = false, menuReturnFocus = null;
let dpadActive = false, pendingViewFocus = false, paletteKey = "", paletteVersion = 0, paletteRetry = 0;
const shelfObservers = new Set();
const libraryCache = new Map();
function say(message) {
  $("status").textContent = message;
  $("status").hidden = !message;
  clearTimeout(timer);
  if (message) timer = setTimeout(() => { $("status").hidden = true; }, 6500);
}
async function api(endpoint, options = {}) {
  const headers = {"Content-Type": "application/json"};
  if (key) headers.Authorization = "Bearer " + key;
  const response = await fetch("api/" + endpoint, {...options, headers});
  let data;
  try { data = await response.json(); } catch { throw Error("Server unavailable"); }
  if (!response.ok) throw Error(data.error || "Request failed");
  return data;
}
const req = (section, query = {}) => api(encodeURIComponent(account) + "/" + section + "?" + new URLSearchParams(query));
async function browse(section, query = {}) {
  // Avoid repeated library requests when going back and forth on the Remote.
  const cacheKey = account + ":" + section + "?" + new URLSearchParams(query);
  const cached = libraryCache.get(cacheKey);
  if (cached && Date.now() - cached.at < 45000) return cached.promise;
  if (libraryCache.size >= 48) libraryCache.delete(libraryCache.keys().next().value);
  const promise = req(section, query);
  libraryCache.set(cacheKey, {at:Date.now(), promise});
  try { return await promise; } catch (e) { libraryCache.delete(cacheKey); throw e; }
}
async function command(action, fields = {}) {
  if (busy || !account) return false;
  busy = true;
  say("Sending…");
  try {
    await api(encodeURIComponent(account) + "/control", {method:"POST",body:JSON.stringify({action,...fields})});
    if(action === "queue" || action === "play" || action === "next" || action === "previous") libraryCache.clear();
    say(action === "queue" ? "Added to queue" : "");
    await refresh();
    setTimeout(refresh, 1000);
    return true;
  } catch (error) {
    say(error.message);
    return false;
  } finally { busy = false; }
}
function setView(next, nextDetail = null, remember = false) {
  if (!ready) return;
  closeMenu();
  if (next === "player" && view !== "player") previousView = view;
  if (remember) stack.push({view, detail});
  else if (["home", "search", "library", "player"].includes(next)) stack = [];
  view = next;
  detail = nextDetail;
  render();
}
function back() {
  if (menuOpen) { closeMenu(); return; }
  const target = stack.pop();
  if (target) { view = target.view; detail = target.detail; render(); }
  else setView(["home","search","library"].includes(previousView) ? previousView : "home");
}
$("back").onclick = back;
$("account").onclick = () => setView("accounts", null, true);
$("open-player").onclick = () => setView("player", null, true);
$("mini-play").onclick = () => command(playback.playing ? "pause" : "resume");
$("mini-device").onclick = () => setView("devices", null, true);
document.querySelectorAll("nav button").forEach(b => b.onclick = () => setView(b.dataset.view));
const playable = i => ["track", "episode"].includes(i.type);
function openItem(i, context) {
  if (playable(i)) return command("play", {uri:i.uri, ...(context ? {context} : {})});
  setView("detail", i, true);
}
function row(i, context) {
  const entry = element("div", "entry");
  entry.dataset.uri = i.uri;
  entry.classList.toggle("current", i.uri === playback.item?.uri);
  const primary = button("", () => openItem(i, context), "entry-main");
  primary.append(artwork(i.image, "art", i.type === "artist" ? "person" : "music_note"));
  primary.append(copy(i.name, i.subtitle || i.type));
  const secondary = iconButton("more_vert", "Options for " + i.name, () => showMenu(i, context));
  entry.append(primary, secondary);
  return entry;
}
function closeMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  $("context-menu").hidden = true;
  if(menuReturnFocus?.isConnected)menuReturnFocus.focus();
  menuReturnFocus = null;
}
function showMenu(i, context) {
  menuReturnFocus = document.activeElement;
  const panel=$("menu-panel");
  panel.replaceChildren();
  const head=element("div","menu-head");
  head.append(artwork(i.image),copy(i.name,i.subtitle||i.type),
    iconButton("close","Close options",closeMenu));
  panel.append(head);
  const action=(label,icon,fn)=>{
    const b=button(label,()=>{closeMenu();fn();},"menu-action",icon);
    panel.append(b);
  };
  action("Play now","play_arrow",()=>command("play",{uri:i.uri,...(context?{context}:{})}));
  if(playable(i)) {
    action("Add to queue","add_to_queue",()=>command("queue",{uri:i.uri}));
    if(i.album_ref)action("Go to album","album",()=>setView("detail",i.album_ref,true));
    if(i.artist_ref)action("Go to artist","person",()=>setView("detail",i.artist_ref,true));
  } else action("Open "+i.type,"chevron_right",()=>setView("detail",i,true));
  menuOpen=true;$("context-menu").hidden=false;
  panel.querySelector("button")?.focus();
}
$("menu-scrim").onclick=closeMenu;
function card(i) {
  const b = button("", () => openItem(i), "art-card");
  b.append(artwork(i.image, "art", i.type === "artist" ? "person" : "music_note"), copy(i.name, i.subtitle || i.type));
  return b;
}
function list(section, query = {}, options = {}) {
  const version = seq, container = element("div", options.compact ? "quick-grid" : options.shelf ? "home-shelf" : options.grid ? "art-grid" : "list");
  content.append(container);
  let offset = 0;
  async function load() {
    const wait = loading();
    container.append(wait);
    try {
      const data = await (section==="queue" ? req(section,{...query,offset}) : browse(section, {...query, offset}));
      if (version !== seq) return;
      wait.remove();
      const items = data.items || [];
      if (!items.length && !offset) container.append(empty("Nothing here yet."));
      const shown = options.max ? items.slice(0, options.max) : items;
      shown.forEach(i => container.append(options.compact ? quickCard(i) : (options.grid || options.shelf) ? card(i) : row(i, options.context)));
      restoreViewFocus();
      if (!options.max && data.next !== null && data.next !== undefined) {
        offset = data.next;
        const more = button("Load more", () => { more.remove(); load(); }, "wide", "expand_more");
        container.append(more);
      }
    } catch (error) {
      if (version !== seq) return;
      wait.remove();
      const message = empty(error.message);
      const retry = button("Retry", () => { message.remove(); retry.remove(); load(); }, "wide", "refresh");
      container.append(message, retry);
      restoreViewFocus();
    }
  }
  if(options.shelf && typeof IntersectionObserver!=="undefined"){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        observer.disconnect();shelfObservers.delete(observer);
        if(version===seq)load();
      }
    },{root:content,rootMargin:"250px 0px"});
    shelfObservers.add(observer);observer.observe(container);
  } else load();
}
function tile(label, icon, section) {
  const b = button("", () => setView("list", {section,label}, true), "tile");
  b.dataset.section = section;
  const art = element("span", "tile-art");
  art.append(symbol(icon));
  b.append(art, element("strong", "", label));
  return b;
}
function tiles(items) {
  const grid = element("div", "cards");
  items.forEach(item => grid.append(tile(...item)));
  content.append(grid);
}
function quickCard(i) {
  const b=button("",()=>openItem(i),"quick-card");
  b.append(artwork(i.image),copy(i.name,i.subtitle));
  return b;
}
function renderHome() {
  title("Your music");
  const shortcuts=element("div","home-shortcuts");
  shortcuts.append(
    button("Liked songs",()=>setView("list",{section:"tracks",label:"Liked songs"},true),"shortcut","favorite"),
    button("Top tracks",()=>setView("list",{section:"top",label:"Top tracks"},true),"shortcut","trending_up"),
    button("Queue",()=>setView("list",{section:"queue",label:"Queue"},true),"shortcut","queue_music"));
  content.append(shortcuts,heading("Recently played",()=>setView("list",{section:"recent",label:"Recently played"},true)));
  list("recent",{}, {compact:true,max:8});
  const shelf=(label,section,limit)=>{
    content.append(heading(label,()=>setView("list",{section,label},true)));
    list(section,{}, {shelf:true,max:limit});
  };
  shelf("Your playlists","playlists",20);
  shelf("Saved albums","albums",16);
  shelf("Liked songs","tracks",12);
  shelf("Your top tracks","top",12);
}
function renderLibrary() {
  title("Your library");
  const chips = element("div","chips");
  const choices = [["playlists","Playlists"],["tracks","Liked songs"],["albums","Albums"],["top","Top tracks"]];
  choices.forEach(([id,label]) => chips.append(button(label, () => { libraryType=id; render(); }, "chip" + (libraryType===id?" active":""))));
  content.append(chips);
  list(libraryType);
}
function renderSearch() {
  title("Search");
  const form = element("form","search-form"), input = element("input");
  input.type = "search"; input.placeholder = "Songs, albums, artists…";
  input.value = searchQuery; input.maxLength = 150; input.setAttribute("aria-label", "Search Spotify");
  const submit = element("button","icon");
  submit.type = "submit";
  submit.setAttribute("aria-label","Search");
  submit.append(symbol("arrow_forward"));
  form.append(symbol("search"),input,submit);
  form.onsubmit = event => { event.preventDefault(); searchQuery=input.value.trim(); render(); };
  content.append(form);
  const chips = element("div","chips");
  [["track","Tracks"],["album","Albums"],["artist","Artists"],["playlist","Playlists"]].forEach(([type,label]) => {
    chips.append(button(label, () => { searchQuery=input.value.trim(); searchType=type; render(); }, "chip"+(searchType===type?" active":"")));
  });
  content.append(chips);
  if (searchQuery) list("search",{q:searchQuery,type:searchType});
  else content.append(empty("Find music to play on your speakers."));
}
function renderDetail(i) {
  const head = element("div","detail-head");
  head.append(artwork(i.image), element("h1","",i.name), element("small","",i.subtitle || i.type));
  content.append(head, button("Play " + i.type,()=>command("play",{uri:i.uri}),"wide play detail-play","play_arrow"));
  list(i.type,{id:i.id},{context:["playlist","album"].includes(i.type)?i.uri:null});
}
function format(ms) {
  const n=Math.max(0,Math.floor(ms/1000));
  return Math.floor(n/60)+":"+String(n%60).padStart(2,"0");
}
function slider(label,max,action) {
  const s=element("input","range");
  s.type="range"; s.min=0; s.max=max; s.step=1;
  s.setAttribute("aria-label",label);
  s.oninput=()=>s.style.setProperty("--progress", (100 * Number(s.value) / Math.max(1,Number(s.max))) + "%");
  s.onchange=()=>command(action,{value:Number(s.value)});
  return s;
}
function renderPlayer() {
  const cover = artwork(playback.item?.large_image || playback.item?.image,"cover"), meta=element("div","now-meta"),
    name=element("div","now-title"), subtitle=element("div","now-sub"),
    seek=slider("Seek",1,"seek"), time=element("div","time"), pos=element("span"), total=element("span");
  const info=element("div","now-info");
  info.append(name,subtitle);
  const itemMenu=iconButton("more_vert","Now playing options",()=>{if(playback.item)showMenu(playback.item);});
  meta.append(info,itemMenu); time.append(pos,total);
  const controls=element("div","controls");
  const shuffle=iconButton("shuffle","Shuffle",()=>command("shuffle",{value:!playback.shuffle}),"toggle"),
    prev=iconButton("skip_previous","Previous track",()=>command("previous"),""),
    play=iconButton("play_arrow","Play",()=>command(playback.playing?"pause":"resume"),"primary"),
    next=iconButton("skip_next","Next track",()=>command("next"),""),
    repeat=iconButton("repeat","Repeat",()=>command("repeat",{value:({off:"context",context:"track",track:"off"})[playback.repeat||"off"]}),"toggle");
  controls.append(shuffle,prev,play,next,repeat);
  const output=element("div","output-card"), deviceName=element("span","output-name"),
    device=button("",()=>setView("devices",null,true),"output-row");
  device.append(symbol("speaker_group"),deviceName,symbol("chevron_right","arrow"));
  const volume=slider("Volume",100,"volume"), volLabel=element("span","","Volume"), volumeHead=element("div","volume-head");
  volumeHead.append(symbol("volume_up"),volLabel);
  const outputActions=element("div","output-actions");
  outputActions.append(device,iconButton("queue_music","View queue",()=>setView("list",{section:"queue",label:"Queue"},true)));
  output.append(outputActions,volumeHead,volume);
  content.append(cover,meta,seek,time,controls,output);
  playerRefs={cover,name,subtitle,seek,pos,total,shuffle,prev,play,next,repeat,deviceName,volume,volLabel,itemMenu,uri:null};
  updatePlayer();
}
function tick() {
  const length=playback.item?.duration||0;
  const progress=Math.min(length,(playback.progress||0)+(playback.playing?Math.max(0,Date.now()-stamp):0));
  $("mini-progress-fill").style.width=(length?100*progress/length:0)+"%";
  if (!playerRefs) return;
  const {seek,pos,total}=playerRefs;
  seek.max=Math.max(length,1);
  if(document.activeElement!==seek){seek.value=progress;seek.style.setProperty("--progress",(length?100*progress/length:0)+"%");}
  pos.textContent=format(progress); total.textContent=format(length);
}
function updatePlayer() {
  if (!playerRefs) return;
  const r=playerRefs, i=playback.item||{}, d=playback.device||{}, dis=playback.disallows||{};
  if(r.uri!==i.uri) {
    const next=artwork(i.large_image||i.image,"cover");
    r.cover.replaceWith(next);r.cover=next;r.uri=i.uri;
  }
  r.itemMenu.disabled=!i.uri;
  r.name.textContent=i.name||"Nothing playing";
  r.subtitle.textContent=i.subtitle||"Choose music or an output";
  setSymbol(r.play,playback.playing?"pause":"play_arrow");
  r.play.setAttribute("aria-label",playback.playing?"Pause":"Play");
  r.shuffle.classList.toggle("selected",!!playback.shuffle);
  r.shuffle.setAttribute("aria-pressed",String(!!playback.shuffle));
  r.repeat.classList.toggle("selected",!!playback.repeat&&playback.repeat!=="off");
  r.repeat.setAttribute("aria-pressed",String(!!playback.repeat&&playback.repeat!=="off"));
  setSymbol(r.repeat,playback.repeat==="track"?"repeat_one":"repeat");
  r.prev.disabled=!!dis.skipping_prev;r.next.disabled=!!dis.skipping_next;
  r.seek.disabled=!i.duration||!!dis.seeking;r.shuffle.disabled=!!dis.toggling_shuffle;
  r.repeat.disabled=!!dis.toggling_repeat_context&&!!dis.toggling_repeat_track;
  r.deviceName.textContent=d.name||"Choose output";
  r.volume.disabled=!d.supports_volume||d.volume_percent==null;
  if(document.activeElement!==r.volume){r.volume.value=d.volume_percent||0;r.volume.style.setProperty("--progress",(d.volume_percent||0)+"%");}
  r.volLabel.textContent=r.volume.disabled?"Volume unavailable":"Volume · "+(d.volume_percent||0)+"%";
  tick();
}
function applyPalette(rgb) {
  const valid=Array.isArray(rgb)&&rgb.length===3&&rgb.every(c=>Number.isFinite(c)&&c>=0&&c<=255);
  const c=valid?rgb:[49,72,58];
  // Mix with a fixed dark base to guarantee readable white text.
  const tone=(amount,base)=>"rgb("+c.map((v,i)=>Math.round(v*amount+base[i]*(1-amount))).join(",")+")";
  const style=document.documentElement.style;
  style.setProperty("--art-top",tone(valid ? .52 : 1,[15,17,16]));
  style.setProperty("--art-mid",tone(.19,[15,17,16]));
  style.setProperty("--art-mini",tone(.24,[24,26,25]));
  style.setProperty("--art-line",tone(.38,[38,43,39]));
}
async function updatePalette() {
  const i=playback.item, id=i?.uri, image=i?.image||i?.large_image;
  const next=account+"|"+(id||"")+"|"+(image||"");
  if(next===paletteKey && Date.now()<paletteRetry)return;
  if(next!==paletteKey){paletteKey=next;applyPalette(null);}
  const version=++paletteVersion;
  paletteRetry=Date.now()+60000;
  if(!id||!image)return;
  try {
    const data=await req("palette",{uri:id});
    if(version!==paletteVersion||next!==paletteKey)return;
    if(data.uri===id && data.rgb){applyPalette(data.rgb);paletteRetry=Infinity;}
    else paletteRetry=Date.now()+60000;
  } catch { /* An unavailable artwork palette must never interrupt playback. */ }
}
function updateMini() {
  const i=playback.item||{};
  $("mini-title").textContent=i.name||"Nothing playing";
  $("mini-sub").textContent=i.subtitle||playback.device?.name||"Choose music";
  setSymbol($("mini-play"),playback.playing?"pause":"play_arrow");
  $("mini-play").setAttribute("aria-label",playback.playing?"Pause":"Play");
  if(i.uri!==miniUri||!i.uri) {
    const art=artwork(i.image);
    art.id="mini-art";$("mini-art").replaceWith(art);miniUri=i.uri;
  }
  document.querySelectorAll(".entry[data-uri]").forEach(r=>r.classList.toggle("current",r.dataset.uri===i.uri));
  tick();
}
async function refresh() {
  if(!account||document.hidden||refresh.running)return;
  refresh.running=true;
  const selected=account;
  try {
    const data=await req("playback");
    if(selected!==account)return;
    playback=data;stamp=Date.now();updateMini();updatePlayer();updatePalette();
  } catch(e) { say(e.message); }
  finally { refresh.running=false; }
}
function deviceRow(label, icon, active, onClick) {
  const b=button("",onClick,"device-row"+(active?" active":""));
  b.append(symbol(icon),element("span","device-name",label));
  if(active)b.append(symbol("check"));
  return b;
}
async function renderDevices(version) {
  title("Connect devices");
  const wait=loading();content.append(wait);
  try {
    const devices=await req("devices");if(seq!==version)return;wait.remove();
    if(!devices.length)content.append(empty("Open Spotify on a playback device first."));
    devices.forEach(d=>{
      const b=deviceRow(d.name,"devices",d.is_active,async()=>{
        if(await command("transfer",{id:d.id})&&seq===version)render();
      });
      b.disabled=!d.id||d.is_restricted;content.append(b);
    });
    restoreViewFocus();
  } catch(e) { if(seq===version)wait.replaceWith(empty(e.message)); }
}
function render() {
  const version=++seq;playerRefs=null;shelfObservers.forEach(o=>o.disconnect());shelfObservers.clear();content.replaceChildren();content.scrollTop=0;pendingViewFocus=dpadActive;
  if(!account&&view!=="accounts")view="accounts";
  const player=view==="player";
  document.body.classList.toggle("player-view",player);
  $("screen-title").textContent=player?"Now playing":"Spotify Remote";
  $("brand-mark").hidden=player;
  $("back").hidden=!stack.length&&!player;
  $("mini").hidden=player||!account;
  $("navigation").hidden=player;
  $("account-name").textContent=accounts.find(a=>a.id===account)?.name||"Account";
  document.querySelectorAll("nav button").forEach(b=>{
    const active=b.dataset.view===view;
    b.classList.toggle("active",active);
    if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
  });
  if(view==="home")renderHome();
  else if(view==="search")renderSearch();
  else if(view==="library")renderLibrary();
  else if(player){renderPlayer();refresh();}
  else if(view==="list"){title(detail.label);list(detail.section);}
  else if(view==="detail")renderDetail(detail);
  else if(view==="accounts"){
    title("Spotify accounts");
    if(!accounts.length)content.append(empty("No configured Spotify accounts. Complete integration setup first."));
    accounts.forEach(a=>content.append(deviceRow(a.name,"account_circle",a.id===account,()=>{
      account=a.id;playback={};stamp=0;miniUri=null;paletteKey="";paletteVersion++;applyPalette(null);updateMini();setView("home");refresh();
    })));
  } else if(view==="devices")renderDevices(version);
  restoreViewFocus();
}
async function boot() {
  try {
    accounts=await api("accounts");
    if(!accounts.some(a=>a.id===account))account=accounts[0]?.id||"";
    ready=true;$("navigation").hidden=false;render();refresh();
  } catch(e) {
    ready=false;$("navigation").hidden=true;$("mini").hidden=true;
    content.replaceChildren();title("Connect browser");
    content.append(element("p","","Enter the local browser access key from your integration host."));
    const form=element("form"),input=element("input");
    input.type="password";input.placeholder="Browser access key";input.required=true;
    input.setAttribute("aria-label","Browser access key");
    const submit=element("button","wide play","Connect");submit.type="submit";
    form.append(input,submit);
    form.onsubmit=event=>{event.preventDefault();key=input.value.trim();try{sessionStorage.setItem("spotify-web-key",key);}catch{}boot();};
    content.append(form,empty(e.message));
  }
}
// A horizontal shelf must not swallow a vertical page swipe on small touchscreens.
// Own only touches starting on a horizontal scroller; all other scrolling stays native.
function installShelfGestures() {
  if (!("PointerEvent" in window)) return;
  document.documentElement.classList.add("shelf-gestures");
  let gesture = null, momentum = 0, momentumShelf = null, suppressClick = false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shelfSelector = ".home-shelf,.home-shortcuts,.chips";
  function stopMomentum() {
    if (momentum) cancelAnimationFrame(momentum);
    momentum = 0;
    momentumShelf?.classList.remove("gesture-dragging");
    momentumShelf = null;
  }
  function scrollBy(target, axis, distance) {
    const property = axis === "x" ? "scrollLeft" : "scrollTop";
    const before = target[property];
    target[property] += distance;
    return target[property] !== before;
  }
  function glide(g) {
    const target = g.axis === "x" ? g.shelf : content;
    let speed = Math.max(-2.5, Math.min(2.5, g.speed));
    if (reduceMotion.matches || Math.abs(speed) < .08 || performance.now() - g.lastTime > 110) {
      g.shelf.classList.remove("gesture-dragging");
      return;
    }
    momentumShelf = g.shelf;
    let previous = performance.now(), started = previous;
    const frame = now => {
      if (!g.shelf.isConnected || now - started > 650) { stopMomentum(); return; }
      const elapsed = Math.min(32, now - previous);
      previous = now;
      // Friction makes short drags precise and lets quicker swipes travel naturally.
      speed *= Math.pow(.92, elapsed / 16);
      if (Math.abs(speed) < .035 || !scrollBy(target, g.axis, speed * elapsed)) {
        stopMomentum(); return;
      }
      momentum = requestAnimationFrame(frame);
    };
    momentum = requestAnimationFrame(frame);
  }
  document.addEventListener("pointerdown", event => {
    stopMomentum();
    suppressClick = false;
    if (gesture && gesture.id !== event.pointerId) {
      gesture.shelf.classList.remove("gesture-dragging");
      gesture = null;
    }
  }, true);
  content.addEventListener("pointerdown", event => {
    if (!event.isPrimary || !["touch", "pen"].includes(event.pointerType)) return;
    const shelf = event.target.closest(shelfSelector);
    if (!shelf) return;
    gesture = {
      id: event.pointerId, shelf, axis: null,
      startX: event.clientX, startY: event.clientY,
      lastX: event.clientX, lastY: event.clientY, lastTime: performance.now(), speed: 0
    };
  });
  content.addEventListener("pointermove", event => {
    const g = gesture;
    if (!g || g.id !== event.pointerId) return;
    const x = event.clientX, y = event.clientY, now = performance.now();
    if (!g.axis) {
      const dx = x - g.startX, dy = y - g.startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
      g.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      // From this point the gesture is a scroll, not a tap on the artwork.
      suppressClick = true;
      if (g.axis === "x") g.shelf.classList.add("gesture-dragging");
      try { content.setPointerCapture(event.pointerId); } catch { /* Older WebViews may not support capture. */ }
    }
    if (event.cancelable) event.preventDefault();
    const distance = g.axis === "x" ? g.lastX - x : g.lastY - y;
    const elapsed = Math.max(8, now - g.lastTime);
    scrollBy(g.axis === "x" ? g.shelf : content, g.axis, distance);
    g.speed = g.speed * .35 + (distance / elapsed) * .65;
    g.lastX = x; g.lastY = y; g.lastTime = now;
  }, {passive: false});
  function end(event, cancelled = false) {
    const g = gesture;
    if (!g || g.id !== event.pointerId) return;
    gesture = null;
    if (!g.axis) return; // Normal taps retain their existing button behavior.
    if (event.cancelable) event.preventDefault();
    if (cancelled) g.shelf.classList.remove("gesture-dragging");
    else glide(g);
  }
  content.addEventListener("pointerup", event => end(event));
  content.addEventListener("pointercancel", event => end(event, true));
  content.addEventListener("click", event => {
    if (!suppressClick || event.detail === 0) return;
    // A drag must never start playback or open a collection on finger release.
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  document.addEventListener("wheel", stopMomentum, {passive: true});
  document.addEventListener("keydown", stopMomentum);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopMomentum(); });
}
installShelfGestures();

function focusables(root=document) {
  return [...root.querySelectorAll("button:not(:disabled), input:not(:disabled), [href], [tabindex='0']")]
    .filter(node=>node.tabIndex>=0 && node.getClientRects().length &&
      getComputedStyle(node).visibility!=="hidden" && !node.closest("[hidden]"));
}
function focusNode(node) {
  if(!node)return;
  node.focus({preventScroll:true});
  node.scrollIntoView({block:"nearest",inline:"nearest",behavior:"auto"});
}
function restoreViewFocus() {
  if(!dpadActive||!pendingViewFocus||menuOpen)return;
  const node=focusables(content)[0];
  if(node){pendingViewFocus=false;focusNode(node);}
}
function spatialMove(key) {
  const root=menuOpen?$("menu-panel"):document;
  const nodes=focusables(root);
  const active=document.activeElement;
  const from=nodes.includes(active)?active:null;
  if(!from){focusNode(focusables(menuOpen?root:content)[0]||nodes[0]);return;}
  const a=from.getBoundingClientRect(), horizontal=key==="ArrowLeft"||key==="ArrowRight";
  const forward=key==="ArrowRight"||key==="ArrowDown"?1:-1;
  const ac=horizontal?(a.left+a.right)/2:(a.top+a.bottom)/2;
  const ap=horizontal?(a.top+a.bottom)/2:(a.left+a.right)/2;
  let best=null, bestScore=Infinity;
  for(const node of nodes){
    if(node===from)continue;
    const b=node.getBoundingClientRect();
    const bc=horizontal?(b.left+b.right)/2:(b.top+b.bottom)/2;
    const bp=horizontal?(b.top+b.bottom)/2:(b.left+b.right)/2;
    const distance=(bc-ac)*forward;
    if(distance<=3)continue;
    const cross=Math.abs(bp-ap);
    const overlap=horizontal?Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top):Math.min(a.right,b.right)-Math.max(a.left,b.left);
    const score=distance+cross*(overlap>0?.5:2.8)+(overlap>0?0:60);
    if(score<bestScore){best=node;bestScore=score;}
  }
  focusNode(best);
}
let rangeTimer;
document.addEventListener("pointerdown",()=>{dpadActive=false;pendingViewFocus=false;document.body.classList.remove("dpad-mode");});
window.addEventListener("keydown",event=>{
  if(menuOpen && event.key==="Tab"){
    const buttons=[...$("menu-panel").querySelectorAll("button:not(:disabled)")];
    const index=buttons.indexOf(document.activeElement);
    event.preventDefault();buttons[(index+(event.shiftKey?-1:1)+buttons.length)%buttons.length]?.focus();return;
  }
  const active=document.activeElement;
  const textEntry=active?.matches("textarea,input:not([type=range])");
  if(textEntry && !["ArrowUp","ArrowDown"].includes(event.key))return; // Preserve text editing and Enter.
  if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key)){
    dpadActive=true;pendingViewFocus=false;document.body.classList.add("dpad-mode");
    event.preventDefault();
    if(active?.type==="range" && ["ArrowLeft","ArrowRight"].includes(event.key)){
      const isVolume=active.getAttribute("aria-label")==="Volume";
      const delta=(event.key==="ArrowRight"?1:-1)*(isVolume?5:5000);
      active.value=Math.max(Number(active.min),Math.min(Number(active.max),Number(active.value)+delta));
      active.dispatchEvent(new Event("input",{bubbles:true}));
      clearTimeout(rangeTimer);
      const value=Number(active.value);
      const selected=account, selectedTrack=playback.item?.uri;
      rangeTimer=setTimeout(()=>{if(account===selected&&(isVolume||playback.item?.uri===selectedTrack))command(isVolume?"volume":"seek",{value});},240);
    }else spatialMove(event.key);
    return;
  }
  if(event.key==="Enter"&&!focusables(menuOpen?$("menu-panel"):document).includes(active)){
    dpadActive=true;document.body.classList.add("dpad-mode");
    event.preventDefault();focusNode(focusables(menuOpen?$("menu-panel"):content)[0]||focusables()[0]);return;
  }
  const action={MediaPlayPause:playback.playing?"pause":"resume",MediaTrackNext:"next",MediaTrackPrevious:"previous"}[event.key];
  if(action){event.preventDefault();command(action);}
  else if(event.key==="Escape"||event.key==="BrowserBack"){event.preventDefault();back();}
  else if(event.key==="AudioVolumeUp"||event.key==="AudioVolumeDown"){
    event.preventDefault();const d=playback.device;
    if(d?.supports_volume)command("volume",{value:Math.max(0,Math.min(100,(d.volume_percent||0)+(event.key==="AudioVolumeUp"?5:-5)))});
  }
});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh();});
setInterval(refresh,12000);
setInterval(()=>{if(!document.hidden)tick();},1000);
boot();
