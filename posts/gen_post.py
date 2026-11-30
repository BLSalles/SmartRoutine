import sys, json, re
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1080, 1350
TOP, BOT = (11, 26, 47), (8, 12, 26)
CYAN = (34, 211, 238)
BLUE = (37, 99, 235)
WHITE = (241, 247, 255)
MUTED = (148, 163, 184)
CARD = (20, 34, 58)
FD = "/usr/share/fonts/truetype/google-fonts/"
LOGO = sys.path[0] + "/../logo-icon-larger.png"


def F(w, s):
    return ImageFont.truetype(FD + f"Poppins-{w}.ttf", s)


def background(page, total):
    im = Image.new("RGB", (W, H))
    px = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H
        px.line([(0, y), (W, y)], fill=tuple(int(TOP[i] * (1 - t) + BOT[i] * t) for i in range(3)))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse([W - 520, -380, W + 380, 420], fill=CYAN + (70,))
    g.ellipse([-450, H - 420, 380, H + 380], fill=BLUE + (80,))
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    im = Image.alpha_composite(im.convert("RGBA"), glow)
    logo = Image.open(LOGO).convert("RGBA")
    logo.thumbnail((78, 78))
    im.alpha_composite(logo, (72, 66))
    wm = Image.open(LOGO).convert("RGBA")
    wm.thumbnail((560, 560))
    a = wm.getchannel("A").point(lambda v: v * 0.07)
    wm.putalpha(a)
    im.alpha_composite(wm, (W - wm.width + 90, H - wm.height - 60))
    im = im.convert("RGB")
    d = ImageDraw.Draw(im, "RGBA")
    for x in range(40, W, 48):
        for y in range(40, H, 48):
            d.ellipse([x - 1.5, y - 1.5, x + 1.5, y + 1.5], fill=(255, 255, 255, 10))
    d.text((72 + logo.width + 16, 82), "SmartRoutine", font=F("Bold", 34), fill=WHITE)
    dx = W - 72 - total * 30
    for i in range(total):
        w = 44 if i == page - 1 else 14
        c = CYAN if i == page - 1 else (255, 255, 255, 60)
        d.rounded_rectangle([dx, 100, dx + w, 114], 7, fill=c)
        dx += w + 12
    return im, d


def rich(d, x, y, text, size, maxw, weight="Bold", base=WHITE, lh=1.18):
    f = F(weight, size)
    tokens = re.findall(r"\*[^*]+\*|\S+", text)
    words = []
    for t in tokens:
        if t.startswith("*"):
            for w in t.strip("*").split():
                words.append((w, CYAN))
        else:
            words.append((t, base))
    lines, cur, cw = [], [], 0
    sp = d.textlength(" ", font=f)
    for w, c in words:
        wl = d.textlength(w, font=f)
        if cur and cw + sp + wl > maxw:
            lines.append(cur)
            cur, cw = [], 0
        cw += (sp if cur else 0) + wl
        cur.append((w, c))
    if cur:
        lines.append(cur)
    for ln in lines:
        cx = x
        for w, c in ln:
            d.text((cx, y), w, font=f, fill=c)
            cx += d.textlength(w, font=f) + sp
        y += int(size * lh)
    return y


def para(d, x, y, text, size=38, maxw=W - 160, color=MUTED):
    for p in text.split("\n"):
        y = rich(d, x, y, p, size, maxw, "Regular", color, 1.5) + 8
    return y


def footer(d, page, total):
    d.text((72, H - 100), "@smartroutine_oficial", font=F("Medium", 28), fill=MUTED)
    if page < total:
        d.rounded_rectangle([W - 262, H - 112, W - 72, H - 56], 28, outline=CYAN, width=2)
        d.text((W - 167, H - 84), "arraste  >", font=F("Medium", 26), fill=CYAN, anchor="mm")


def tag(d, x, y, text):
    f = F("Medium", 26)
    w = d.textlength(text, font=f)
    d.rounded_rectangle([x, y, x + w + 44, y + 52], 26, fill=(34, 211, 238, 40), outline=CYAN, width=2)
    d.text((x + 22, y + 26), text, font=f, fill=CYAN, anchor="lm")
    return y + 52


def cover(d, s):
    y = 380
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 50
    y = rich(d, 72, y, s["title"], 92, W - 144) + 40
    d.rounded_rectangle([72, y, 192, y + 10], 5, fill=CYAN)
    if s.get("body"):
        para(d, 72, y + 60, s["body"], 40)


def text_slide(d, s):
    y = 380
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 46
    y = rich(d, 72, y, s["title"], 70, W - 144) + 50
    para(d, 72, y, s.get("body", ""))


def stat(d, s):
    y = 360
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 40
    f = F("Bold", 230)
    d.text((66, y - 30), s["number"], font=f, fill=CYAN)
    y += 260
    y = rich(d, 72, y, s["title"], 60, W - 144) + 40
    para(d, 72, y, s.get("body", ""))


def check(d, x, y):
    d.ellipse([x, y, x + 52, y + 52], fill=CYAN)
    d.line([(x + 14, y + 27), (x + 23, y + 36), (x + 39, y + 17)], fill=(8, 12, 26), width=6, joint="curve")


def list_slide(d, s):
    y = 330
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 40
    y = rich(d, 72, y, s["title"], 64, W - 144) + 40
    for it in s["items"]:
        d.rounded_rectangle([72, y, W - 72, y + 118], 26, fill=CARD + (230,), outline=(255, 255, 255, 22), width=2)
        check(d, 102, y + 33)
        rich(d, 182, y + 36, it, 36, W - 300, "Medium", WHITE)
        y += 140


def steps(d, s):
    y = 330
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 40
    y = rich(d, 72, y, s["title"], 64, W - 144) + 50
    for i, (t, b) in enumerate(s["steps"], 1):
        d.rounded_rectangle([72, y, 150, y + 78], 22, fill=CYAN)
        d.text((111, y + 39), str(i), font=F("Bold", 40), fill=(8, 12, 26), anchor="mm")
        d.text((180, y - 2), t, font=F("Bold", 40), fill=WHITE)
        rich(d, 180, y + 52, b, 32, W - 260, "Regular", MUTED, 1.4)
        y += 190


def cta(d, s):
    y = 400
    y = rich(d, 72, y, s["title"], 84, W - 144) + 40
    y = para(d, 72, y, s.get("body", ""), 40) + 50
    f = F("Bold", 44)
    txt = s["button"]
    w = d.textlength(txt, font=f)
    d.rounded_rectangle([72, y, 72 + w + 100, y + 110], 55, fill=CYAN)
    d.text((72 + (w + 100) / 2, y + 55), txt, font=f, fill=(8, 12, 26), anchor="mm")
    if s.get("note"):
        d.text((72, y + 150), s["note"], font=F("Medium", 32), fill=MUTED)


def shot(d, s):
    # Print real (só redimensionado, sem alterar o conteúdo) numa moldura arredondada.
    y = 230
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 36
    y = rich(d, 72, y, s["title"], 58, W - 144) + 16
    if s.get("body"):
        y = para(d, 72, y, s["body"], 32) + 10
    im = d._image
    shot_img = Image.open(sys.path[0] + "/" + s["image"]).convert("RGB")
    maxw, maxh = W - 144, H - 150 - y - 30
    shot_img.thumbnail((maxw, maxh), Image.LANCZOS)
    sw, sh = shot_img.size
    x = (W - sw) // 2
    y = y + 20
    pad = 10
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([x - pad, y - pad + 18, x + sw + pad, y + sh + pad + 18], 30, fill=(0, 0, 0, 150))
    shadow = shadow.filter(ImageFilter.GaussianBlur(24))
    base = im.convert("RGBA")
    base.alpha_composite(shadow)
    ImageDraw.Draw(base).rounded_rectangle([x - pad, y - pad, x + sw + pad, y + sh + pad], 28, fill=(52, 74, 110, 255))
    mask = Image.new("L", (sw, sh), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, sw, sh], 20, fill=255)
    base.paste(shot_img, (x, y), mask)
    im.paste(base.convert("RGB"))


def kpi(d, s):
    # Painel ilustrativo: cartões de KPI + barras simples (números de exemplo, nunca de cliente).
    y = 300
    if s.get("tag"):
        y = tag(d, 72, y, s["tag"]) + 36
    y = rich(d, 72, y, s["title"], 60, W - 144) + 30
    cards = s.get("cards", [])
    cw = (W - 144 - 30) // 2
    for i, (lab, val) in enumerate(cards[:4]):
        cx = 72 + (i % 2) * (cw + 30)
        cy = y + (i // 2) * 160
        d.rounded_rectangle([cx, cy, cx + cw, cy + 140], 24, fill=CARD + (230,), outline=(255, 255, 255, 22), width=2)
        d.text((cx + 28, cy + 24), lab, font=F("Medium", 26), fill=MUTED)
        d.text((cx + 28, cy + 62), val, font=F("Bold", 52), fill=CYAN)
    y += ((len(cards[:4]) + 1) // 2) * 160 + 10
    bars = s.get("bars", [])
    if bars:
        ch = 230
        d.rounded_rectangle([72, y, W - 72, y + ch + 70], 24, fill=CARD + (230,), outline=(255, 255, 255, 22), width=2)
        mx = max(v for _, v in bars)
        bw = (W - 144 - 60) // len(bars)
        for i, (lab, v) in enumerate(bars):
            bx = 102 + i * bw
            h = int((ch - 40) * v / mx)
            d.rounded_rectangle([bx + 14, y + ch - h, bx + bw - 14, y + ch], 10, fill=CYAN if i == len(bars) - 1 else (34, 211, 238, 110))
            d.text((bx + bw / 2, y + ch + 34), lab, font=F("Medium", 24), fill=MUTED, anchor="mm")
        y += ch + 70
    if s.get("note"):
        d.text((72, y + 24), s["note"], font=F("Medium", 26), fill=MUTED)


KINDS = {"cover": cover, "text": text_slide, "stat": stat, "list": list_slide, "steps": steps, "cta": cta, "shot": shot, "kpi": kpi}

if __name__ == "__main__":
    spec = json.load(open(sys.argv[1]))
    out = sys.argv[2]
    n = len(spec["slides"])
    for k, s in enumerate(spec["slides"], 1):
        im, d = background(k, n)
        KINDS[s["kind"]](d, s)
        footer(d, k, n)
        im.save(f"{out}/slide_{k:02d}.jpg", "JPEG", quality=93)
