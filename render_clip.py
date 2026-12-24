"""Render an original staged game session. Scene coordinates are in game pixels."""
import json, math, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

folder = Path(__file__).resolve().parents[1] / 'playtest-lens'
session = json.loads((folder/'session.json').read_text())
font = ImageFont.load_default(size=14)
small = ImageFont.load_default(size=10)
steps = [(0,60),(4,350),(6,350),(8,279),(10,350),(13,350),(17,111),(19,111),(21,204),(24,204),(28,396)]

def player(t):
    for (a,x),(b,y) in zip(steps,steps[1:]):
        if t <= b:
            f = (t-a)/(b-a)
            return round(x + (y-x)*f), x != y
    return 396, False

def frame(t):
    im = Image.new('RGB',(480,270),'#101c35')
    d = ImageDraw.Draw(im)
    for i in range(78):
        x,y=(i*83)%480,(i*71)%124
        d.point((x,y), fill='#c2f5dc')
    d.ellipse((314,27,354,67),fill='#f7cb8e'); d.ellipse((305,22,344,60),fill='#101c35')
    for i in range(12):
        x=i*52-35
        d.polygon([(x,134),(x+37,78+i%3*13),(x+78,134)],fill='#283854')
    d.rectangle((0,135,480,202),fill='#304456')
    for i in range(13):
        x=i*40
        d.rectangle((x,177,x+38,184),fill='#758577')
    d.rectangle((86,150,125,176),fill='#354d63')
    d.rectangle((94,146,119,154),fill='#82e0d3' if t>=19 else '#659bbb')
    d.rectangle((366,111,412,176),fill='#af986e')
    d.rectangle((372,117,406,176),fill=('#142a35' if t>=19 else '#536374'))
    if t<19: d.rectangle((380,137,396,148),fill='#d1af7f')
    d.text((168,91),'*   .   *',font=font,fill='#f2dd98')
    x,moving=player(t);y=158 + (int(t*6)%2 if moving else 0)
    d.rectangle((x-5,y-13,x+6,y-4),fill='#f3d8a7');d.rectangle((x-7,y-16,x+4,y-12),fill='#ec7767')
    d.rectangle((x-7,y-3,x+6,y+11),fill='#d87266');d.rectangle((x-6,y+12,x-2,y+17),fill='#222838');d.rectangle((x+2,y+12,x+6,y+17),fill='#222838')
    d.text((12,8),'NIGHT SHIFT  /  OBSERVATORY',font=small,fill='#c1d3db')
    if 4<=t<6 or 10<=t<13:d.text((329,92),'LOCKED',font=small,fill='#ffe49e')
    if 19<=t<22:d.text((67,126),'SWITCH ON',font=small,fill='#abf1cd')
    d.rectangle((0,201,480,270),fill='#101a28')
    d.text((14,209),'SCRIPTED PLAYER',font=small,fill='#a8b9c7')
    quote=next(s['quote'] for s in session if s['start']<=t<s['end'])
    import textwrap
    d.multiline_text((14,228),'\n'.join(textwrap.wrap(quote,59)),font=font,fill='#fff5df')
    return im.resize((960,540),Image.Resampling.NEAREST)

enc = subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','12','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',str(folder/'session.mp4')],stdin=subprocess.PIPE)
for i in range(28*12): enc.stdin.write(frame(i/12).tobytes())
enc.stdin.close()
if enc.wait(): raise RuntimeError('Encoding failed')
frame(10).save(folder/'poster.png')
