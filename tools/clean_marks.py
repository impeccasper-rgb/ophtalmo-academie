#!/usr/bin/env python3
"""Remove the source annotations (arrows, arrowheads, asterisks, calipers, answer labels)
from open-licence images (CC BY / BY-SA only) used in « spot the sign » exercises.

The cleaned copy is what the learner sees BEFORE the reveal; the original (with the
author's arrows) is shown after the reveal. Output: imgsrc3/clean/<ID>.jpg (outside the
media.yml pipeline, which only writes imgsrc3/web/). Coordinates are in imgsrc3/web pixels.
EyeRounds images (CC BY-NC-ND) are never modified here.

Usage: python3 tools/clean_marks.py [ID ...]
"""
import os, sys, json
import cv2, numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'imgsrc3/web'), os.path.join(ROOT, 'imgsrc3/clean')

# mode: white | yellow | red | orange | dark | tint | gray | fill:<r,g,b> ; box = x0,y0,x1,y1
MARKS = {
  'IMG3-005': [('white', (218, 42, 298, 98)), ('white', (402, 232, 458, 298)), ('white', (253, 292, 279, 319))],
  'IMG3-007': [('red', (22, 132, 66, 178)), ('yellow', (255, 112, 298, 162))],
  'IMG3-008': [('white', (269, 83, 287, 101)), ('white', (322, 56, 340, 74)), ('white', (352, 72, 370, 90))],
  'IMG3-009': [('red', (38, 108, 98, 163)), ('yellow', (261, 138, 304, 188))],
  'IMG3-011': [('white', (138, 296, 224, 342))],
  'IMG3-013': [('white', (174, 123, 192, 141)), ('white', (211, 126, 229, 144)), ('white', (106, 170, 124, 188)), ('white', (128, 170, 146, 188))],
  'IMG3-014': [('white', (90, 122, 226, 168)), ('tint', (225, 76, 276, 193))],
  'IMG3-016': [('white', (134, 85, 162, 122))],
  'IMG3-017': [('yellow', (47, 36, 77, 66)), ('yellow', (510, 78, 540, 108)), ('yellow', (86, 444, 116, 474)), ('yellow', (118, 444, 148, 474)), ('yellow', (460, 425, 486, 462)), ('yellow', (499, 433, 525, 470))],
  'IMG3-044': [('dark', (168, 20, 200, 42)), ('red', (177, 170, 205, 200))],
  'IMG3-057': [('yellow', (138, 44, 170, 106))],
  'IMG3-071': [('red', (98, 218, 150, 248)), ('red', (500, 220, 558, 252))],
  'IMG3-084': [('white', (498, 330, 560, 412))],
  'IMG3-106': [('orange', (371, 119, 407, 155)), ('orange', (468, 150, 504, 186)), ('red', (411, 194, 447, 230))],
  'IMG3-135': [('white', (428, 340, 474, 398))],
  'IMG3-138': [('gray', (592, 28, 678, 110)), ('gray', (584, 480, 674, 560))],
  'IMG3-121': [('fill:255,255,255', (85, 10, 290, 48)), ('fill:255,255,255', (445, 10, 610, 48))],
  # ptosis: the authors' MRD1 grid (horizontal scale + ticks, vertical line ending on the lid margin, two crosses, N/T labels) and a faint
  # violet frame in the corner; 'bright' spares the sclera (v ≤ 185 there, marks ≥ 200)
  'IMG3-137': [('vthin-soft', (219, 176, 232, 290)), ('vthin', (166, 196, 314, 224)), ('hthin', (104, 212, 344, 232)),
               ('bright', (108, 214, 340, 229)), ('bright', (215, 156, 235, 176)), ('bright', (339, 213, 359, 233)), ('bright', (140, 224, 327, 253)),
               ('vthin', (215, 156, 235, 176)), ('hthin', (215, 156, 235, 176)), ('vthin', (339, 213, 359, 233)), ('hthin', (339, 213, 359, 233)),
               ('bright-iris', (178, 224, 268, 254)), ('bright-band', (104, 217, 344, 229)), ('bright-dot', (300, 222, 312, 234)), ('violet', (0, 0, 40, 40))],
}
  # fracture « en trappe » (CT): the authors' straight and curved white arrows on the herniated tissue; air and soft tissue around, bone spared (v > 215 only)
MARKS['IMG3-085'] = [('white-hi', (289, 249, 306, 273)), ('white-hi', (282, 265, 297, 282)), ('white-hi', (233, 291, 272, 327))]
  # disc drusen: the outlined dark arrow under the druse (darker than its 9-px neighbourhood); the druse itself stays
MARKS['IMG3-113'] = [('darkline', (194, 202, 220, 236))]
RADIUS = {'IMG3-137': 5, 'IMG3-085': 5, 'IMG3-113': 5}  # inpainting radius (default 7): thin 1-px strokes over the iris need less

def mask_for(img, mode, box):
    x0, y0, x1, y1 = box
    m = np.zeros(img.shape[:2], np.uint8)
    roi = img[y0:y1, x0:x1]
    hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    if mode == 'white':   sel = (v > 185) & (s < 70)
    elif mode == 'yellow': sel = (h >= 15) & (h <= 45) & (s > 35) & (v > 80)
    elif mode == 'red':    sel = ((h <= 10) | (h >= 165)) & (s > 80) & (v > 70)
    elif mode == 'orange': sel = (h >= 5) & (h <= 28) & (s > 90) & (v > 110)
    elif mode == 'dark':   sel = v < 60
    elif mode == 'bright': sel = (v > 198) & (s < 70)   # pure white strokes over a light sclera (white mode would take the sclera too)
    elif mode == 'bright-iris': sel = (v > 135) & (s < 95)   # white labels over the dark iris
    elif mode == 'white-hi': sel = (v > 215) & (s < 60)       # pure white arrows on a CT (bone edges below 215 are kept)
    elif mode == 'darkline':                                   # thin dark outline: darker than the local median by > 26
        gr = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.int16); md = cv2.medianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 9).astype(np.int16)
        m[y0:y1, x0:x1] = ((gr[y0:y1, x0:x1] < md[y0:y1, x0:x1] - 26) * 255).astype(np.uint8)
        return cv2.dilate(m, np.ones((3, 3), np.uint8), iterations=1)
    elif mode == 'bright-band': sel = (v > 185) & (s < 60)
    elif mode == 'bright-dot': sel = (v > 150) & (s < 70)
    elif mode == 'violet': sel = (h >= 105) & (h <= 165) & (s > 20) & (v > 90)
    elif mode in ('vthin', 'vthin-soft', 'hthin'):  # 1-px straight lines: brighter than both neighbours 2 px away (left/right or up/down)
        gr = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.int16); th, vmin = {'vthin': (18, 90), 'vthin-soft': (10, 55), 'hthin': (12, 80)}[mode]
        sel = np.zeros(roi.shape[:2], bool); H, W = gr.shape
        for yy in range(y0, y1):
            for xx in range(x0, x1):
                if not (2 <= xx < W - 2 and 2 <= yy < H - 2): continue
                c = gr[yy, xx]; a, b = (gr[yy, xx - 2], gr[yy, xx + 2]) if mode != 'hthin' else (gr[yy - 2, xx], gr[yy + 2, xx])
                if c > vmin and c - max(a, b) > th: sel[yy - y0, xx - x0] = True
        m[y0:y1, x0:x1] = sel.astype(np.uint8) * 255
        return cv2.dilate(m, np.ones((3, 3), np.uint8), iterations=1)
    elif mode == 'gray':   sel = (s < 50) & (v > 40)   # white/grey filled arrows on coloured skin
    elif mode == 'tint':   # faint yellow lines (calipers) on a grey image
        r, g, b = [roi[..., k].astype(int) for k in (2, 1, 0)]
        sel = ((r + g) / 2 - b > 10) & (g > 60)
    else: raise ValueError(mode)
    sel = sel.astype(np.uint8) * 255
    if mode == 'gray':  # big outlined arrow: fill the hull of its largest blob so the dark outline goes too
        n, lab, st, _ = cv2.connectedComponentsWithStats(sel)
        if n > 1:
            k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); pts = cv2.findNonZero((lab == k).astype(np.uint8))
            sel = np.zeros_like(sel); cv2.fillConvexPoly(sel, cv2.convexHull(pts), 255)
            sel = cv2.dilate(sel, np.ones((9, 9), np.uint8), iterations=1)
    m[y0:y1, x0:x1] = sel
    return cv2.dilate(m, np.ones((5, 5), np.uint8), iterations=1)

def clean(i):
    img = cv2.imread(os.path.join(SRC, i + '.jpg'))
    total = np.zeros(img.shape[:2], np.uint8)
    for mode, box in MARKS[i]:
        if mode.startswith('fill:'):
            b, g, r = [int(c) for c in mode[5:].split(',')][::-1]
            x0, y0, x1, y1 = box; img[y0:y1, x0:x1] = (b, g, r)
        else:
            total |= mask_for(img, mode, box)
    if total.any(): img = cv2.inpaint(img, total, RADIUS.get(i, 7), cv2.INPAINT_TELEA)
    os.makedirs(OUT, exist_ok=True)
    cv2.imwrite(os.path.join(OUT, i + '.jpg'), img, [cv2.IMWRITE_JPEG_QUALITY, 88])
    return int((total > 0).sum())

if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(MARKS)
    for i in ids: print(i, clean(i), 'px inpainted')
    with open(os.path.join(OUT, 'index.json'), 'w') as f: json.dump(sorted(MARKS), f)
