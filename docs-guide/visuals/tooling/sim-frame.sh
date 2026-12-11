#!/bin/bash
# Build the Xcode Simulator's own iPhone 18 Pro frame as a PNG overlay for a screen
# recording, laid out exactly as Xcode lays it out from the chrome's chrome.json:
#   - canvas 454×908 pt = body (PhoneComposite.pdf, 436×908 pt) + devicePadding 9 pt each side
#   - side buttons drawn BEHIND the body ("onTop": false), at their "normal" offsets:
#     Action (Mute BTN) left x 8 y 160 · Volume up/down (Vol BTN) left x 8 y 221 / 300 ·
#     Power (X_Power BTN) right x -8 y 262
#   - screen cut out by the device type's framebuffer mask (1206×2622 px) at 9+17 pt, 17 pt
# All at 3× → 1362×2724 RGBA, transparent outside the device and in the screen.
#
#   bash sim-frame.sh <out.png>
#
# Then, in ffmpeg: pad the 1206×2622 recording to 1362:2724:78:51, overlay this PNG, scale
# to 600:1200. Outside the device is transparent in the PNG but black in the MP4, so the page
# clips the video to the device outline with .ym-phone-framed (an SVG mask of body + buttons).
# Needs Xcode (DeviceKit chrome + CoreSimulator profiles) and swiftc.
set -euo pipefail
OUT=$1; HERE=$(cd "$(dirname "$0")" && pwd); TMP=$(mktemp -d)
CHROME=/Library/Developer/DeviceKit/Chrome/phone11.devicechrome/Contents/Resources   # iPhone 18 Pro's chromeIdentifier
DT="/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources"
MASK=$(ls "$DT"/*.pdf | grep -v sensor_bar | head -1)
swiftc -O "$HERE/sim-pdf2png.swift" -o "$TMP/pdf2png"
"$TMP/pdf2png" "$CHROME/PhoneComposite.pdf" "$TMP/body.png" 3
"$TMP/pdf2png" "$MASK" "$TMP/mask.png" 1
"$TMP/pdf2png" "$CHROME/Mute BTN.pdf" "$TMP/action.png" 3
"$TMP/pdf2png" "$CHROME/Vol BTN.pdf" "$TMP/vol.png" 3
"$TMP/pdf2png" "$CHROME/X_Power BTN.pdf" "$TMP/power.png" 3
# power: anchor right, x -8 → its right edge 8 pt in from the canvas's right edge (454-8-16 = 430 pt)
ffmpeg -v error -y -i "$TMP/body.png" -i "$TMP/mask.png" -i "$TMP/action.png" -i "$TMP/vol.png" -i "$TMP/power.png" -filter_complex \
  "[1]format=rgba,alphaextract,negate,pad=1308:2724:51:51:color=white[hole];[0]format=rgba,split[b1][b2];[b2]alphaextract[ba];[ba][hole]blend=all_mode=multiply[a];[b1][a]alphamerge[body]; \
   color=c=black@0:s=1362x2724,format=rgba[c];[3]split[v1][v2]; \
   [c][2]overlay=24:480[c1];[c1][v1]overlay=24:663[c2];[c2][v2]overlay=24:900[c3];[c3][4]overlay=1290:786[c4];[c4][body]overlay=27:0" \
  -frames:v 1 "$OUT"
rm -rf "$TMP"; echo "$OUT"
