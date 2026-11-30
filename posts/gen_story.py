"""Gera stories 1080x1920 na identidade SmartRoutine.
Uso: python3 posts/gen_story.py spec.json pasta_saida
spec: {"stories":[{"tag":..,"title":"texto com *ciano*","body":..,"image":"caminho relativo ao repo (opcional)","cta":..}]}"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_post as G

W, H = 1080, 1920
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def bg():
    im = Image.new("RGB", (W, H), (8, 12, 26))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([500, -300, 1400, 600], fill=(34, 211, 238, 60))
    gd.ellipse([-400, 1300, 500, 2200], fill=(37, 99, 235, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    im = im.convert("RGBA"); im.alpha_composite(glow)
    logo = Image.open(os.path.join(ROOT, "logo-icon-larger.png")).convert("RGBA")
    logo.thumbnail((64, 64))
    im.alpha_composite(logo, (72, 270))
    im = im.convert("RGB")
    d = ImageDraw.Draw(im, "RGBA")
    d.text((72 + logo.width + 16, 302), "SmartRoutine", font=G.F("Bold", 36), fill=G.WHITE, anchor="lm")
    return im, d


def story(s):
    im, d = bg()
    y = s.get("y", 440)
    if s.get("tag"):
        y = G.tag(d, 72, y, s["tag"]) + 50
    y = G.rich(d, 72, y, s["title"], s.get("size", 84), W - 144) + 40
    if s.get("body"):
        y = G.para(d, 72, y, s["body"], 42, W - 144) + 40
    if s.get("image"):
        sh = Image.open(os.path.join(ROOT, s["image"])).convert("RGB")
        sh.thumbnail((W - 300, H - 300 - y - 170))
        x = (W - sh.width) // 2
        m = Image.new("L", sh.size, 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, sh.width, sh.height], 28, fill=255)
        d.rounded_rectangle([x - 8, y - 8, x + sh.width + 8, y + sh.height + 8], 34, fill=(34, 211, 238))
        im.paste(sh, (x, y), m)
        y += sh.height + 50
    if s.get("cta"):
        f = G.F("Bold", 44)
        w = d.textlength(s["cta"], font=f)
        x = (W - w - 100) / 2
        yy = min(y, H - 300 - 110)
        d.rounded_rectangle([x, yy, x + w + 100, yy + 110], 55, fill=G.CYAN)
        d.text((W / 2, yy + 55), s["cta"], font=f, fill=(8, 12, 26), anchor="mm")
    return im.convert("RGB")


if __name__ == "__main__":
    spec = json.load(open(sys.argv[1]))
    for k, s in enumerate(spec["stories"], 1):
        story(s).save(f"{sys.argv[2]}/story_{k:02d}.jpg", "JPEG", quality=92)
