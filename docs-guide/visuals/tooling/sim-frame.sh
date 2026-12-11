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
#   bash sim-frame.sh <in.mp4> <out-basename> "a:b c:d …" [hold-seconds] ["t:x:y …"]
#
# Optional taps: at output second t (on the cut timeline), a tap marker at x,y in the
# simulator's tap space (721×1568) — an indigo dot with a white edge and a ripple, 0.7 s,
# peaking at t (so give t ≈ the moment the screen reacts, minus ~0.1 s).
#
# Optional branded cards and an icon pulse, from the environment:
#   COVER=<png> [COVER_S=1.8]  a 1206×2622 card (sim-card.mjs cover) shown first, then
#                              crossfaded (XF, default 0.5 s) into the recording; the poster
#                              frame (0.5 s) is then the cover.
#   END=<png> [END_S=2.6]      a card (sim-card.mjs end) crossfaded in over the held last frame.
#   PULSE="t:x:y …"            at recording second t, a rounded-square indigo ripple growing
#                              out of the app icon centered at x,y (tap space) — for the new
#                              home-screen icon. Two of them, 0.55 s apart, read as one pulse.
# Tap and pulse times are on the recording's cut timeline, before any cover.
#
#   DEVICE=pixel               an Android Emulator recording (Pixel 10 Pro, 1280×2856) in the
#                              Pixel 10 Pro (Moonstone) frame from the BRIX Templates Community
#                              Figma mockups (assets/pixel-10-pro-moonstone.png, 1414×2983, screen
#                              1280×2857 at 63,64; assets/pixel-10-pro-screen-mask.png). Taps and
#                              pulses are then in device px, and the pulse is round (r 91, the
#                              launcher's icon circle). Output 708×1406.
#
# Segments are kept (in seconds of <in.mp4>, cutting waits and iOS's app-launch zoom, whose
# rounded window reads as a weird oval); the last frame is held for hold-seconds (default 2.2).
# Writes <out>.mov (HEVC + alpha, hvc1, for Safari), <out>.webm (VP9 + alpha, Chrome/Firefox)
# and <out>-poster.png (RGBA, frame at 0.5 s), all 680×1306 (device 600×1226 + shadow margin).
# List the .mov source FIRST with type='video/quicktime; codecs="hvc1"' — Chrome declines it
# and falls through to the WebM. Needs macOS (hevc_videotoolbox), Xcode's CoreSimulator
# profiles, ffmpeg with libvpx-vp9 and prores_ks.
set -euo pipefail
IN=$1; OUT=$2; SEGS=$3; HOLD=${4:-2.2}; TAPS=${5:-}
COVER=${COVER:-}; COVER_S=${COVER_S:-1.8}; END=${END:-}; END_S=${END_S:-2.6}; XF=${XF:-0.5}; PULSE=${PULSE:-}
HERE=$(cd "$(dirname "$0")" && pwd); TMP=$(mktemp -d); DEVICE=${DEVICE:-iphone}
if [ "$DEVICE" = pixel ]; then
  FRAME="$HERE/assets/pixel-10-pro-moonstone.png"; cp "$HERE/assets/pixel-10-pro-screen-mask.png" "$TMP/screen.png"
  FW=1414; FH=2983; SXo=63; SYo=64; SW=1280; SH=2857; TS=1; OW=708; OH=1406; IH=0; IR=91
else
  FRAME="$HERE/assets/iphone-18-pro-black-portrait.png"
  DT="/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources"
  SCREEN=$(ls "$DT"/*.pdf | grep -v sensor_bar | head -1)
  sips -s format png "$SCREEN" --out "$TMP/screen.png" >/dev/null   # 1206×2622 rounded rect
  FW=1350; FH=2760; SXo=72; SYo=69; SW=1206; SH=2622; TS="1206/721"; OW=680; OH=1306; IH=52; IR=44
fi
P=90; CW=$((FW + 2*P)); CH=$((FH + 2*P))                           # shadow margin, 3× px
# The shadow: the device silhouette (screen ∪ bezel), blurred, dropped 40 px, 32 % ink.
ffmpeg -v error -y -i "$TMP/screen.png" -i "$FRAME" -filter_complex \
  "color=c=black@0:s=${FW}x$FH,format=rgba[c];[0]format=rgba[m];[c][m]overlay=$SXo:$SYo[s];[s][1]overlay,alphaextract,pad=$CW:$CH:$P:$((P+40)):color=black,gblur=sigma=34,lut=y=val*0.32[a];color=c=0x0a0628:s=${CW}x$CH,format=rgba[ink];[ink][a]alphamerge" \
  -frames:v 1 "$TMP/shadow.png"
n=0; F=""; C=""; for s in $SEGS; do F="$F[in$n]trim=start=${s%:*}:end=${s#*:},setpts=PTS-STARTPTS[s$n];"; C="$C[s$n]"; n=$((n+1)); done
SPLIT="[0:v]fps=30,split=$n"; for k in $(seq 0 $((n-1))); do SPLIT="$SPLIT[in$k]"; done
# Tap markers, drawn on the 1206×2622 recording (3×): dot r 54 px, white edge to 61 px,
# ripple 61→150 px over 0.45 s; whole marker fades in 0.1 s, out over the last 0.2 s.
TAPF=""; m=0
D='hypot(X-160,Y-160)'
ENV='min(1,T/0.1)*min(1,max(0,(0.7-T)/0.2))'
for tp in $TAPS; do
  IFS=: read t x y <<< "$tp"
  px=$(echo "$x*$TS-160" | bc -l | cut -d. -f1); py=$(echo "$y*$TS-160" | bc -l | cut -d. -f1)
  st=$(echo "$t-0.35" | bc -l)
  TAPF="$TAPF;color=c=black@0:s=320x320:d=0.7:r=30,format=rgba,geq=r='if(between($D,54,61),255,81)':g='if(between($D,54,61),255,63)':b='if(between($D,54,61),255,248)':a='$ENV*255*max(max(lt($D,54)*0.62,between($D,54,61)*0.95),lt(abs($D-(61+89*min(T/0.45,1))),5)*lt(T,0.45)*(1-T/0.45)*0.8)',setpts=PTS+$st/TB[tap$m];[vt$m][tap$m]overlay=$px:$py:eof_action=pass[vt$((m+1))]"
  m=$((m+1))
done
# The pulse: signed distance e from the icon's rounded square (192 px, r 44 — iOS's mask at 3×);
# an indigo ring with a white inner edge rides e = 6→110 px over 0.8 s, fading out.
E="(hypot(max(abs(X-300)-$IH,0),max(abs(Y-300)-$IH,0))+min(max(abs(X-300)-$IH,abs(Y-300)-$IH),0)-$IR)"
G='(6+104*min(T/0.8,1))'
for pp in $PULSE; do
  IFS=: read t x y <<< "$pp"
  px=$(echo "$x*$TS-300" | bc -l | cut -d. -f1); py=$(echo "$y*$TS-300" | bc -l | cut -d. -f1)
  for dt in 0 0.55; do
    st=$(echo "$t+$dt" | bc -l)
    TAPF="$TAPF;color=c=black@0:s=600x600:d=0.8:r=30,format=rgba,geq=r='if(lt($E,$G-5),255,81)':g='if(lt($E,$G-5),255,63)':b='if(lt($E,$G-5),255,248)':a='255*lt(abs($E-$G),8)*(1-T/0.8)*0.95',setpts=PTS+$st/TB[tap$m];[vt$m][tap$m]overlay=$px:$py:eof_action=pass[vt$((m+1))]"
    m=$((m+1))
  done
done
# Cover and end cards, crossfaded on the recording before it is clipped and framed.
RECLEN=$(echo "$HOLD$(for s in $SEGS; do printf '+%s-%s' "${s#*:}" "${s%:*}"; done)" | bc -l)
CARDS=""; EXTRA=(); k=4; CUR="vt$m"
if [ -n "$COVER" ]; then
  EXTRA+=(-loop 1 -t "$(echo "$COVER_S+$XF" | bc -l)" -i "$COVER")
  CARDS="$CARDS;[$k]fps=30,scale=$SW:$SH,setsar=1,format=gbrap,settb=1/30[cov];[$CUR]format=gbrap,settb=1/30[rc];[cov][rc]xfade=transition=fade:duration=$XF:offset=$COVER_S,format=rgba[wc]"
  CUR=wc; k=$((k+1)); RECLEN=$(echo "$RECLEN+$COVER_S" | bc -l)
fi
if [ -n "$END" ]; then
  EXTRA+=(-loop 1 -t "$(echo "$END_S+$XF" | bc -l)" -i "$END")
  CARDS="$CARDS;[$k]fps=30,scale=$SW:$SH,setsar=1,format=gbrap,settb=1/30[endc];[$CUR]format=gbrap,settb=1/30[re];[re][endc]xfade=transition=fade:duration=$XF:offset=$(echo "$RECLEN-$XF" | bc -l),format=rgba[we]"
  CUR=we
fi
ffmpeg -v error -y -i "$IN" -loop 1 -i "$FRAME" -loop 1 -i "$TMP/screen.png" -loop 1 -i "$TMP/shadow.png" "${EXTRA[@]}" -filter_complex \
  "$SPLIT;$F${C}concat=n=$n:v=1:a=0,tpad=stop_mode=clone:stop_duration=$HOLD,scale=$SW:$SH,setsar=1,format=rgba[vt0]$TAPF$CARDS;[$CUR]null[v];[2]format=rgba,alphaextract[sm];[v][sm]alphamerge=shortest=1,pad=$FW:$FH:$SXo:$SYo:color=black@0[vp];[vp][1]overlay=0:0:shortest=1[dev];[3]format=rgba[sh];[sh][dev]overlay=$P:$P:shortest=1,scale=$OW:$OH:flags=lanczos,setsar=1,format=yuva444p10le[o]" \
  -map "[o]" -an -c:v prores_ks -profile:v 4444 -alpha_bits 16 "$TMP/master.mov"
# Apple's HEVC-with-alpha is PREMULTIPLIED: Safari/AVFoundation add the color, so straight color
# turns the dark shadow into a light halo. VP9 alpha is straight, so the .webm stays as is.
ffmpeg -v error -y -i "$TMP/master.mov" -vf "format=rgba,premultiply=inplace=1" -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 0.9 -q:v 55 -tag:v hvc1 -pix_fmt bgra -an -movflags +faststart "$OUT.mov"
ffmpeg -v error -y -i "$TMP/master.mov" -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 32 -row-mt 1 -deadline good -cpu-used 2 -auto-alt-ref 0 -an "$OUT.webm"
ffmpeg -v error -y -ss 0.5 -i "$TMP/master.mov" -frames:v 1 -pix_fmt rgba "$OUT-poster.png"
rm -rf "$TMP"; echo "$OUT.mov $OUT.webm $OUT-poster.png"
