"""Renderiza telas HTML feitas com a Hallmark em Reel (MP4) e imagens (JPG).
O index.html precisa ter uma <section class="frame" id="..."> por cena e uma funcao global
show(id, t) que mostra a cena `id` no instante `t` (segundos), de forma deterministica.

Uso (de dentro do repo):
  python3 posts/hallmark/render.py <pasta_com_index.html> <pasta_saida> \
      [--reel hook:3,robot:4.8,reading:3.6,cta:3.4] [--cover hook] \
      [--stills story1,story2] [--size 1080x1920] [--prefix story_]
Saidas: reel.mp4 + cover.jpg (se --reel) e <prefix>01.jpg, <prefix>02.jpg... (se --stills).
Fontes: use @font-face apontando para arquivos locais (npm i @fontsource/<fonte> dentro da pasta),
porque o navegador sem tela pode nao alcancar o Google Fonts."""
import argparse, os, shutil, subprocess
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--reel", default=""); ap.add_argument("--cover", default="")
ap.add_argument("--stills", default=""); ap.add_argument("--prefix", default="story_")
ap.add_argument("--size", default="1080x1920"); ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--crf", default="24")
a = ap.parse_args()
W, H = map(int, a.size.split("x"))
os.makedirs(a.out, exist_ok=True)
chrome = shutil.which("google-chrome") or shutil.which("chromium") or None
ffmpeg = shutil.which("ffmpeg")
if not ffmpeg:
    import imageio_ffmpeg; ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=chrome) if chrome else pw.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H})
    pg.goto("file://" + os.path.abspath(os.path.join(a.src, "index.html")))
    pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(400)
    if a.reel:
        scenes = [(s.split(":")[0], float(s.split(":")[1])) for s in a.reel.split(",")]
        ff = subprocess.Popen([ffmpeg, "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(a.fps),
                               "-c:v", "png", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", a.crf,
                               "-pix_fmt", "yuv420p", "-movflags", "+faststart", os.path.join(a.out, "reel.mp4")],
                              stdin=subprocess.PIPE)
        for sid, dur in scenes:
            for i in range(int(dur * a.fps)):
                pg.evaluate(f"show('{sid}', {i / a.fps})")
                ff.stdin.write(pg.screenshot(type="png"))
        ff.stdin.close(); ff.wait()
        pg.evaluate(f"show('{a.cover or scenes[0][0]}', 99)")
        pg.screenshot(path=os.path.join(a.out, "cover.jpg"), type="jpeg", quality=92)
    for k, sid in enumerate([s for s in a.stills.split(",") if s], 1):
        pg.evaluate(f"show('{sid}', 99)")
        pg.screenshot(path=os.path.join(a.out, f"{a.prefix}{k:02d}.jpg"), type="jpeg", quality=92)
    b.close()
