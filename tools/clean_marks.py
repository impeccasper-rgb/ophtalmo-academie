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
}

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
    if total.any(): img = cv2.inpaint(img, total, 7, cv2.INPAINT_TELEA)
    os.makedirs(OUT, exist_ok=True)
    cv2.imwrite(os.path.join(OUT, i + '.jpg'), img, [cv2.IMWRITE_JPEG_QUALITY, 88])
    return int((total > 0).sum())

if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(MARKS)
    for i in ids: print(i, clean(i), 'px inpainted')
    with open(os.path.join(OUT, 'index.json'), 'w') as f: json.dump(sorted(MARKS), f)
