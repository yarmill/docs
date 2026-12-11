#!/bin/bash
# Put an iOS Simulator recording (iPhone 18 Pro, 1206×2622) into Apple's own device frame,
# as a TRANSPARENT video with its drop shadow baked in, for
# <video className="ym-phone ym-phone-framed">. Nothing is masked or shadowed in CSS:
# Safari ignores CSS masks on <video> and draws a wrapper's drop-shadow around the box.
#
# Frame: assets/iphone-18-pro-black-portrait.png — "iPhone 18 Pro - Black - Portrait" from
# Apple's iOS and iPadOS 27 Figma kit (Community file 1651309003795292092), the raw image fill
# at 3×: 1350×2760 (450×920 pt), side buttons included, transparent outside and in the screen.
# Its screen opening is exactly 1206×2622 px at 72,69. The recording is first clipped to the
# simulator's own rounded screen shape (the device type's framebuffer mask), or its square
# corners would poke out past the bezel's rounder outer corners.
#
#   bash sim-frame.sh <in.mp4> <out-basename> "a:b c:d …" [hold-seconds]
#
# Segments are kept (in seconds of <in.mp4>, cutting waits and iOS's app-launch zoom, whose
# rounded window reads as a weird oval); the last frame is held for hold-seconds (default 2.2).
# Writes <out>.mov (HEVC + alpha, hvc1, for Safari), <out>.webm (VP9 + alpha, Chrome/Firefox)
# and <out>-poster.png (RGBA, frame at 0.5 s), all 680×1306 (device 600×1226 + shadow margin).
# List the .mov source FIRST with type='video/quicktime; codecs="hvc1"' — Chrome declines it
# and falls through to the WebM. Needs macOS (hevc_videotoolbox), Xcode's CoreSimulator
# profiles, ffmpeg with libvpx-vp9 and prores_ks.
set -euo pipefail
IN=$1; OUT=$2; SEGS=$3; HOLD=${4:-2.2}
HERE=$(cd "$(dirname "$0")" && pwd); FRAME="$HERE/assets/iphone-18-pro-black-portrait.png"
DT="/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources"
SCREEN=$(ls "$DT"/*.pdf | grep -v sensor_bar | head -1); TMP=$(mktemp -d)
sips -s format png "$SCREEN" --out "$TMP/screen.png" >/dev/null   # 1206×2622 rounded rect
P=90; CW=$((1350 + 2*P)); CH=$((2760 + 2*P))                       # shadow margin, 3× px
# The shadow: the device silhouette (screen ∪ bezel), blurred, dropped 40 px, 32 % ink.
ffmpeg -v error -y -i "$TMP/screen.png" -i "$FRAME" -filter_complex \
  "color=c=black@0:s=1350x2760,format=rgba[c];[0]format=rgba[m];[c][m]overlay=72:69[s];[s][1]overlay,alphaextract,pad=$CW:$CH:$P:$((P+40)):color=black,gblur=sigma=34,lut=y=val*0.32[a];color=c=0x0a0628:s=${CW}x$CH,format=rgba[ink];[ink][a]alphamerge" \
  -frames:v 1 "$TMP/shadow.png"
n=0; F=""; C=""; for s in $SEGS; do F="$F[in$n]trim=start=${s%:*}:end=${s#*:},setpts=PTS-STARTPTS[s$n];"; C="$C[s$n]"; n=$((n+1)); done
SPLIT="[0:v]fps=30,split=$n"; for k in $(seq 0 $((n-1))); do SPLIT="$SPLIT[in$k]"; done
ffmpeg -v error -y -i "$IN" -loop 1 -i "$FRAME" -loop 1 -i "$TMP/screen.png" -loop 1 -i "$TMP/shadow.png" -filter_complex \
  "$SPLIT;$F${C}concat=n=$n:v=1:a=0,tpad=stop_mode=clone:stop_duration=$HOLD,scale=1206:2622,setsar=1,format=rgba[v];[2]format=rgba,alphaextract[sm];[v][sm]alphamerge=shortest=1,pad=1350:2760:72:69:color=black@0[vp];[vp][1]overlay=0:0:shortest=1[dev];[3]format=rgba[sh];[sh][dev]overlay=$P:$P:shortest=1,scale=680:1306:flags=lanczos,format=yuva444p10le[o]" \
  -map "[o]" -an -c:v prores_ks -profile:v 4444 -alpha_bits 16 "$TMP/master.mov"
ffmpeg -v error -y -i "$TMP/master.mov" -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 0.9 -q:v 55 -tag:v hvc1 -pix_fmt bgra -an -movflags +faststart "$OUT.mov"
ffmpeg -v error -y -i "$TMP/master.mov" -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 32 -row-mt 1 -deadline good -cpu-used 2 -auto-alt-ref 0 -an "$OUT.webm"
ffmpeg -v error -y -ss 0.5 -i "$TMP/master.mov" -frames:v 1 -pix_fmt rgba "$OUT-poster.png"
rm -rf "$TMP"; echo "$OUT.mov $OUT.webm $OUT-poster.png"
