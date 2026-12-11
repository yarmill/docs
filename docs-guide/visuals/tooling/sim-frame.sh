#!/bin/bash
# Build the Xcode Simulator's own iPhone 18 Pro frame as a PNG overlay for a screen
# recording: the device-chrome body (PhoneComposite.pdf, 436×908 pt) rendered at 3×,
# with the screen cut out by the device type's framebuffer mask (1206×2622 px at 51,51).
#
#   bash sim-frame.sh <out.png>      → 1308×2724 RGBA, transparent screen + outside corners
#
# Then, in ffmpeg: pad the 1206×2622 recording to 1308:2724:51:51, overlay this PNG, scale
# to 576:1200. The page rounds the MP4's outer corners to the body (80 pt radius) with
# .ym-phone-framed. Needs Xcode (DeviceKit chrome + CoreSimulator profiles) and swiftc.
set -euo pipefail
OUT=$1; HERE=$(cd "$(dirname "$0")" && pwd); TMP=$(mktemp -d)
CHROME=/Library/Developer/DeviceKit/Chrome/phone11.devicechrome/Contents/Resources   # iPhone 18 Pro's chromeIdentifier
DT="/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources"
MASK=$(ls "$DT"/*.pdf | grep -v sensor_bar | head -1)
swiftc -O "$HERE/sim-pdf2png.swift" -o "$TMP/pdf2png"
"$TMP/pdf2png" "$CHROME/PhoneComposite.pdf" "$TMP/body.png" 3
"$TMP/pdf2png" "$MASK" "$TMP/mask.png" 1
ffmpeg -v error -y -i "$TMP/body.png" -i "$TMP/mask.png" -filter_complex \
  "[1]format=rgba,alphaextract,negate,pad=1308:2724:51:51:color=white[hole];[0]format=rgba,split[b1][b2];[b2]alphaextract[ba];[ba][hole]blend=all_mode=multiply[a];[b1][a]alphamerge" \
  -frames:v 1 "$OUT"
rm -rf "$TMP"; echo "$OUT"
