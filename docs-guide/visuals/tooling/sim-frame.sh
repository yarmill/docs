#!/bin/bash
# Put an iOS Simulator recording (iPhone 18 Pro, 1206×2622) into Apple's own device frame.
#
# Frame: assets/iphone-18-pro-black-portrait.png — the "iPhone 18 Pro - Black - Portrait"
# bezel from Apple's iOS and iPadOS 27 Figma kit (Community file 1651309003795292092), the raw
# image fill exported at 3×: 1350×2760 (450×920 pt), side buttons included, transparent
# outside and in the screen. The screen opening is exactly 1206×2622 px at 72,69.
#
#   bash sim-frame.sh <in.mp4> <out.mp4> <out-mask.png> [ffmpeg pre-filter, e.g. trims]
#
# Writes a 600×1226 MP4 (frame burned in, black outside) and the matching silhouette mask
# (body + buttons + screen) that the page uses to clip the video (.ym-phone-framed).
# Needs the simulator's screen mask from Xcode's device type for the screen's corners.
set -euo pipefail
IN=$1; OUT=$2; MASKOUT=$3; PRE=${4:-null}
HERE=$(cd "$(dirname "$0")" && pwd); FRAME="$HERE/assets/iphone-18-pro-black-portrait.png"
DT="/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources"
SCREEN=$(ls "$DT"/*.pdf | grep -v sensor_bar | head -1); TMP=$(mktemp -d)
sips -s format png "$SCREEN" --out "$TMP/screen.png" >/dev/null   # 1206×2622, black rounded rect
ffmpeg -v error -y -i "$TMP/screen.png" -i "$FRAME" -filter_complex \
  "color=c=black@0:s=1350x2760,format=rgba[c];[0]format=rgba[m];[c][m]overlay=72:69[s];[s][1]overlay,alphaextract,scale=600:1226:flags=lanczos,format=gray[a];color=c=white:s=600x1226,format=rgba[w];[w][a]alphamerge" \
  -frames:v 1 "$MASKOUT"
ffmpeg -v error -y -i "$IN" -i "$FRAME" -filter_complex \
  "[0:v]$PRE,scale=1206:2622,setsar=1,pad=1350:2760:72:69:color=black[v];[v][1]overlay=0:0,scale=600:1226:flags=lanczos,format=yuv420p[o]" \
  -map "[o]" -an -c:v libx264 -crf 23 -preset slow -movflags +faststart "$OUT"
rm -rf "$TMP"; echo "$OUT $MASKOUT"
