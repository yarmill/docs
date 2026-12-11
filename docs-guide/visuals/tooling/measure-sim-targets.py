# Measure tap targets in simulator/emulator captures (any size: iPhone 1206×2622, Pixel 1280×2856) from their pixels, so the rings
# drawn by `compose-sim-phones.mjs steps` sit exactly on the real controls.
#   python3 -I measure-sim-targets.py raw/<module>/<raw>.png <kind> x0 y0 x1 y1
# kinds: dark   — bbox of dark ink (glyphs, text) in the box
#        blue   — bbox of iOS tint blue (filled buttons) in the box
#        circle — a flat gray circle: bbox of pixels darker than the box's lightest band
#        row    — a list row: lightest-vs-row edges along the box's middle column/row
import subprocess, sys, json
path, kind, *box = sys.argv[1:]
x0, y0, x1, y1 = map(int, box)
W, H = map(int, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path], capture_output=True, text=True, check=True).stdout.strip().split(','))
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
px = lambda x, y: raw[(y * W + x) * 3:(y * W + x) * 3 + 3]
lum = lambda p: 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]
def bbox(pred):
    xs, ys = [], []
    for y in range(y0, y1):
        for x in range(x0, x1):
            if pred(px(x, y)): xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs) + 1, max(ys) + 1
if kind == 'dark':
    b = bbox(lambda p: lum(p) < 110)
elif kind == 'blue':
    b = bbox(lambda p: p[2] > 200 and p[0] < 90 and p[1] < 180)
elif kind == 'circle':
    # the circle is a few levels darker than the sheet around it: threshold halfway
    cy = (y0 + y1) // 2
    line = [lum(px(x, cy)) for x in range(x0, x1)]
    bg, fill = max(line), min(v for v in line if v > 120)
    th = (bg + fill) / 2
    b = bbox(lambda p: 120 < lum(p) < th)
elif kind == 'row':
    # group background vs page: edges of the region whose luminance differs from the box corners'
    ref = lum(px(x0, y0))
    b = bbox(lambda p: abs(lum(p) - ref) > 6)
print(json.dumps({'x': b[0], 'y': b[1], 'w': b[2] - b[0], 'h': b[3] - b[1],
                  'cx': (b[0] + b[2]) / 2, 'cy': (b[1] + b[3]) / 2}))
