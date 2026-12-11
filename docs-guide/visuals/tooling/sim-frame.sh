#!/bin/bash
# Put an iOS Simulator recording (iPhone 18 Pro, 1206×2622) into Apple's own device frame,
# as a TRANSPARENT video (nothing outside the device), for <video className="ym-phone ym-phone-framed">.
#
# Frame: assets/iphone-18-pro-black-portrait.png — "iPhone 18 Pro - Black - Portrait" from
# Apple's iOS and iPadOS 27 Figma kit (Community file 1651309003795292092), the raw image fill
# at 3×: 1350×2760 (450×920 pt), side buttons included, transparent outside and in the screen.
# Its screen opening is exactly 1206×2622 px at 72,69. The recording is first clipped to the
# simulator's own rounded screen shape (the device type's framebuffer mask), or its square
# corners would poke out past the bezel's rounder outer corners.
#
#   bash sim-frame.sh <in.mp4> <out-basename> ["ffmpeg pre-filter", e.g. fps=30,trim=…]
#
# Writes <out>.mov (HEVC + alpha, hvc1, for Safari), <out>.webm (VP9 + alpha, Chrome/Firefox)
# and <out>-poster.png (RGBA, frame at 0.5 s), all 600×1226. List the .mov source FIRST with
# type='video/quicktime; codecs="hvc1"' — Chrome declines it and falls through to the WebM.
# An MP4/H.264 can't carry alpha: don't go back to masking one in CSS (Safari ignores it).
# Needs macOS (hevc_videotoolbox), Xcode's CoreSimulator profiles, ffmpeg with libvpx-vp9.
set -euo pipefail
IN=$1; OUT=$2; PRE=${3:-null}
HERE=$(cd "$(dirname "$0")" && pwd); FRAME="$HERE/assets/iphone-18-pro-black-portrait.png"
DT="/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources"
SCREEN=$(ls "$DT"/*.pdf | grep -v sensor_bar | head -1); TMP=$(mktemp -d)
sips -s format png "$SCREEN" --out "$TMP/screen.png" >/dev/null   # 1206×2622 rounded rect
ffmpeg -v error -y -i "$IN" -loop 1 -i "$FRAME" -loop 1 -i "$TMP/screen.png" -filter_complex \
  "[0:v]$PRE,scale=1206:2622,setsar=1,format=rgba[v];[2]format=rgba,alphaextract[sm];[v][sm]alphamerge=shortest=1,pad=1350:2760:72:69:color=black@0[vp];[vp][1]overlay=0:0:shortest=1,scale=600:1226:flags=lanczos,format=yuva444p10le[o]" \
  -map "[o]" -an -c:v prores_ks -profile:v 4444 -alpha_bits 16 "$TMP/master.mov"
ffmpeg -v error -y -i "$TMP/master.mov" -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 0.9 -q:v 55 -tag:v hvc1 -pix_fmt bgra -an -movflags +faststart "$OUT.mov"
ffmpeg -v error -y -i "$TMP/master.mov" -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 32 -row-mt 1 -deadline good -cpu-used 2 -auto-alt-ref 0 -an "$OUT.webm"
ffmpeg -v error -y -ss 0.5 -i "$TMP/master.mov" -frames:v 1 -pix_fmt rgba "$OUT-poster.png"
rm -rf "$TMP"; echo "$OUT.mov $OUT.webm $OUT-poster.png"
