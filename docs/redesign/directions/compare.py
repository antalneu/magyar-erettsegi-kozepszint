# Összehasonlító képek a két irányról (a shots.mjs képeiből): python3 compare.py
from PIL import Image, ImageDraw, ImageFont
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 28)
def lab(im, t):
    c = Image.new('RGB', (im.width, im.height + 56), '#ffffff'); c.paste(im, (0, 56))
    ImageDraw.Draw(c).text((16, 12), t, fill='#111', font=font); return c
def side(a, b, gap=24):
    c = Image.new('RGB', (a.width + b.width + gap, max(a.height, b.height)), '#9a9a9a'); c.paste(a, (0, 0)); c.paste(b, (a.width + gap, 0)); return c
def get(d, p, w, m, y0=0, h=None):
    im = Image.open(f'{d}/shots/{p}-{w}-{m}.jpg'); return im.crop((0, y0, im.width, im.height if h is None else min(im.height, y0 + h)))
os.makedirs('compare', exist_ok=True)
A, B = 'A „Margó”', 'B „Feladatlap”'
side(lab(get('a','portal',1280,'light'),A), lab(get('b','portal',1280,'light'),B)).save('compare/1-kezdooldal-1280.jpg', quality=80)
side(lab(get('a','lecke-irodalom',1280,'light',0,1500),A), lab(get('b','lecke-irodalom',1280,'light',0,1500),B)).save('compare/2-irodalom-lecke-1280.jpg', quality=80)
side(lab(get('a','lecke-irodalom',1280,'light',2050,1250),A+': vers, elemzés a margón'), lab(get('b','lecke-irodalom',1280,'light',2380,1250),B+': vers lemezen, lépéslétra')).save('compare/3-irodalom-pelda-1280.jpg', quality=80)
side(lab(get('a','lecke-tori',1280,'light',1000,1500),A+': szereplők a margón'), lab(get('b','lecke-tori',1280,'light',1250,1500),B+': időarányos idővonal')).save('compare/4-tori-lecke-1280.jpg', quality=80)
side(lab(get('a','lecke-matek',1280,'dark',600,1500),A+', sötét'), lab(get('b','lecke-matek',1280,'dark',700,1500),B+', sötét')).save('compare/5-matek-lecke-1280-sotet.jpg', quality=80)
ims = [lab(get(d,p,390,m,0,844), f'{d.upper()} {n}') for d in 'ab' for p,m,n in [('ma','light','Ma'),('lecke-irodalom','dark','lecke')]]
c = Image.new('RGB', (4*390 + 3*24, ims[0].height), '#9a9a9a'); [c.paste(im, (i*414, 0)) for i, im in enumerate(ims)]; c.save('compare/6-telefon-390.jpg', quality=80)
print('kész')
