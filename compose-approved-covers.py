"""Compose all eight portfolio covers from the one approved Healing Journey master.

Fixed for every project: the approved paper-stage background, panel geometry, light and
shadow, label positions, wordmark region and art region. Per project only the panel colour,
the project's own original identity, the discipline line and the project's own imagery change.
No image generation is used.
"""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path('/home/user/moodiac')
PUB = ROOT / 'packages/web/public'
PROJ = PUB / 'images/projects'
OUT = Path('/home/user/approved-cover-rework'); OUT.mkdir(exist_ok=True)
MASTER = Image.open('/home/user/healingjourney-cover-background.png').convert('RGB')
APPROVED = Path('/home/user/healingjourney-cover-draft/healingjourney-cover-preview.png')
FONT = PUB / 'fonts'
regular = lambda n: ImageFont.truetype(str(FONT / 'manrope-regular.ttf'), n)
bold = lambda n: ImageFont.truetype(str(FONT / 'manrope-semibold.ttf'), n)
CREAM = '#f3f0e8'
IDENTITY = (599, 231, 770, 195)   # approved wordmark region
ART = (588, 435, 790, 395)        # approved illustration region

# ---------- background: recolour only the sage paper, smoothly ----------
_a = np.asarray(MASTER).astype(float)
_blur = np.asarray(MASTER.filter(ImageFilter.GaussianBlur(10))).astype(float)
_green = (_blur[:, :, 1] - _blur[:, :, 0]) + .5 * (_blur[:, :, 1] - _blur[:, :, 2])
_mask = np.clip((_green + 2) / 5, 0, 1)
_mask[113:908, 536:1432] = 0     # the cream panel never changes
_mask[115:908, 101:536] = 1        # the left panel itself, exactly as in the master
_mask = np.asarray(Image.fromarray((_mask * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2))).astype(float) / 255
_lum = _a @ np.array([.2126, .7152, .0722])
_ref = np.median(_lum[300:800, 160:500])
_light = _lum / _ref
_hi = _light.max()

def master(color):
    target = np.array(tuple(bytes.fromhex(color.lstrip('#'))), float)
    lit = np.array((236, 228, 214), float)
    low = target * np.minimum(_light, 1)[:, :, None]
    high = target + ((np.maximum(_light, 1) - 1) / (_hi - 1))[:, :, None] * .62 * (lit - target)
    tint = np.where((_light > 1)[:, :, None], high, low)
    out = _a * (1 - _mask[:, :, None]) + tint * _mask[:, :, None]
    return Image.fromarray(np.clip(out, 0, 255).astype('uint8'))

# ---------- fixed labels ----------
def labels(c, name, copy):
    d = ImageDraw.Draw(c)
    d.text((148, 183), 'MOODIAC / SELECTED WORK', font=bold(15), fill=CREAM)
    d.line((148, 242, 469, 242), fill=CREAM, width=1)
    width = max(d.textlength(line, font=regular(47)) for line in copy.split('\n'))
    assert width <= 360, (name, width)  # same 47 px headline as the approved cover
    d.multiline_text((145, 376), copy, font=regular(47), fill=CREAM, spacing=10)
    assert d.textlength(name, font=bold(18)) <= 345, name
    d.text((148, 788), name, font=bold(18), fill=CREAM)

# ---------- helpers ----------
def src(name): return Image.open(PROJ / f'{name}.webp').convert('RGB')

def key_out(im, background, lo=9, hi=39):
    a = np.asarray(im.convert('RGB')).astype(float)
    dist = np.max(np.abs(a - np.array(background, float)), axis=2)
    alpha = np.clip((dist - lo) / (hi - lo), 0, 1) * 255
    return Image.fromarray(np.dstack((a.astype('uint8'), alpha.astype('uint8'))), 'RGBA')

def solid(im, background, color):
    """Single-colour logo on a flat ground -> clean alpha along the ground-to-ink line (no fringe)."""
    a = np.asarray(im.convert('RGB')).astype(float); bg = np.array(background, float); fg = np.array(color, float)
    alpha = np.clip(((a - bg) @ (fg - bg)) / ((fg - bg) @ (fg - bg)), 0, 1)
    alpha = np.clip((alpha - .08) / .84, 0, 1) * 255
    rgb = np.zeros(a.shape, 'uint8'); rgb[:] = fg.astype('uint8')
    return Image.fromarray(np.dstack((rgb, alpha.astype('uint8'))), 'RGBA')

def ink(im, color, lo=28, hi=150):
    """Light artwork on black -> the same letterforms in one ink colour (alpha from luminance)."""
    g = np.asarray(im.convert('L')).astype(float)
    alpha = np.clip((g - lo) / (hi - lo), 0, 1) * 255
    rgb = np.zeros(g.shape + (3,), 'uint8'); rgb[:] = tuple(bytes.fromhex(color.lstrip('#')))
    return Image.fromarray(np.dstack((rgb, alpha.astype('uint8'))), 'RGBA')

def trim(im):
    box = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    return im.crop(box)

def place(c, im, box, scale=1.0):
    x, y, w, h = box
    im = trim(im) if im.mode == 'RGBA' else im
    im = ImageOps.contain(im, (int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
    c.paste(im, (x + (w - im.width) // 2, y + (h - im.height) // 2), im if im.mode == 'RGBA' else None)

def identity(c, im, scale=1.0): place(c, im, IDENTITY, scale)

def art(c, im, centering=(.5, .5)):
    """Project imagery fills the approved art region and is printed into the paper (multiply)."""
    x, y, w, h = ART
    im = ImageOps.fit(im.convert('RGB'), (w, h), Image.Resampling.LANCZOS, centering=centering)
    box = (x, y, x + w, y + h)
    c.paste(ImageChops.multiply(c.crop(box), im), box)

def finish(c, key):
    assert c.size == (1536, 1024)
    c.save(OUT / f'{key}.png')
    c.save(PROJ / f'{key}-cover-approved.webp', 'WEBP', quality=92, method=6)

# ---------- the eight covers ----------
# 0 Cause I Am Worth It — original clover mark + coach portrait from the original website
c = master('#17716f'); labels(c, 'CAUSE I AM WORTH IT', 'Identity\n& coaching\nwebsite.')
logo = solid(src('cause-logo'), (217, 234, 241), (2, 128, 122))
clover = trim(logo.crop((0, 28, 346, 190))); name = trim(logo.crop((0, 205, 346, 241)))
clover = ImageOps.contain(clover, (170, 170), Image.Resampling.LANCZOS)
name = name.resize((520, round(name.height * 520 / name.width)), Image.Resampling.LANCZOS)
lock = Image.new('RGBA', (clover.width + 36 + name.width, clover.height), (0, 0, 0, 0))
lock.paste(clover, (0, 0), clover); lock.paste(name, (clover.width + 36, (clover.height - name.height) // 2), name)
identity(c, lock)  # the logo's own mark and lettering, arranged side by side for the cover
art(c, src('cause-worth-it').crop((802, 384, 1600, 774)), (.5, .35)); finish(c, 'cause')

# 1 Peter-Paul Altmann — original signature letterforms printed in ink + brand folio
c = master('#1b1813'); labels(c, 'PETER-PAUL ALTMANN', 'Identity\n& portfolio\nwebsite.')
sig = src('altmann-kit-signature')
mark = trim(ink(sig.crop((50, 0, 358, 284)), '#1b1813'))
word = trim(ink(sig.crop((0, 288, 410, 352)), '#1b1813'))
mark = ImageOps.contain(mark, (190, 175), Image.Resampling.LANCZOS)
word = ImageOps.contain(word, (500, 120), Image.Resampling.LANCZOS)
lock = Image.new('RGBA', (mark.width + 48 + word.width, max(mark.height, word.height)), (0, 0, 0, 0))
lock.paste(mark, (0, (lock.height - mark.height) // 2), mark)
lock.paste(word, (mark.width + 48, (lock.height - word.height) // 2), word)
identity(c, lock)
feat = src('altmann-kit-feature'); art(c, feat); finish(c, 'altmann')

# 2 Siller — complete original oval logo (cut along its own ring) + staircase visualization
c = master('#3a3c3a'); labels(c, 'SILLER', 'Staircase\n& interior\nconcepts.')
# complete oval cut along its own ring by extract-siller-oval.py (original pixels, nothing retyped)
identity(c, Image.open(OUT / 'siller-oval.png').convert('RGBA'), .92)
art(c, src('siller-staircase'), (.5, .55)); finish(c, 'siller')

# 3 Tonzobeast — original script wordmark from the brand book + storefront
c = master('#a5142b'); labels(c, 'TONZOBEAST', 'Online store\n& brand\nstorytelling.')
book = Image.open(PUB / 'images/brand/tonzobeast-brand-book-cover.webp').convert('RGB')
identity(c, key_out(book.crop((60, 65, 800, 365)), (9, 9, 9), 14, 60))
art(c, src('tonzobeast-home').crop((0, 45, 1440, 775)), (.5, .4)); finish(c, 'tonzobeast')

# 4 ETA Motors — supplied proposal logo + concept riding imagery (labelled concept)
c = master('#123c46'); labels(c, 'ETA MOTORS', 'Redesign\nproposal /\nconcept.')
board = src('eta-brand-board')
identity(c, key_out(board.crop((170, 15, 620, 210)), (255, 255, 255)), .9)
art(c, board.crop((702, 0, 1536, 362)), (.5, .5)); finish(c, 'eta')

# 5 Gemüse Gutekunst — heritage logo + produce from the existing brand concept
c = master('#1d3d30'); labels(c, 'GEMÜSE GUTEKUNST', 'Brand concept\n& original\nwebsite.')
board = src('gutekunst-brand-concept')
identity(c, key_out(board.crop((160, 0, 650, 345)), (246, 243, 236), 14, 44))
art(c, board.crop((752, 0, 1536, 374))); finish(c, 'gutekunst')

# 6 The Healing Journey — the approved cover, unchanged
finish(Image.open(APPROVED).convert('RGB'), 'healingjourney')

# 7 P2ROCKS Photography — original circular vector mark + original Prompt Bold lockup
#   (rendered from the live site's SVG and font files) + photograph by Peter-Paul Altmann
c = master('#2a2a2a'); labels(c, 'P2ROCKS PHOTOGRAPHY', 'Identity\n& photo\nwebsite.')
identity(c, Image.open(OUT / 'p2rocks-lockup.png').convert('RGBA'), .94)
art(c, Image.open('/home/user/portfolio-cover-sources/p2rocks-photo-0.jpg'), (.5, .45))
ImageDraw.Draw(c).text((ART[0], ART[1] + ART[3] + 14), 'PHOTOGRAPHY BY PETER-PAUL ALTMANN', font=bold(13), fill='#5b5751')
finish(c, 'p2rocks-photo')

# ---------- inspection sheet ----------
keys = ['cause', 'altmann', 'siller', 'tonzobeast', 'eta', 'gutekunst', 'healingjourney', 'p2rocks-photo']
sheet = Image.new('RGB', (1568, 624), '#f5f3ef'); d = ImageDraw.Draw(sheet)
for i, key in enumerate(keys):
    x = 16 + (i % 4) * 388; y = 16 + (i // 4) * 304
    sheet.paste(Image.open(OUT / f'{key}.png').resize((372, 248), Image.Resampling.LANCZOS), (x, y))
    d.text((x, y + 256), key.replace('-', ' ').upper(), font=bold(15), fill='#251b4b')
sheet.save(OUT / 'all-eight-approved-layout.jpg', quality=95)
(OUT / 'manifest.json').write_text(json.dumps({
    'master': str(APPROVED), 'canvas': [1536, 1024], 'identity_region': IDENTITY, 'art_region': ART,
    'headline_px': 47, 'same_geometry': True, 'new_generation_calls': 0, 'projects': keys}, indent=2))
print('Eight covers composed from the exact approved master. No image generation used.')
