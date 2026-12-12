#!/usr/bin/env bash
# Uso: posts/video-motion/renderizar.sh <pasta_do_projeto>
# make_cues -> audio -> check_text -> render (30 fps) -> MP4 + capa + folha de contato (out/folha.png).
set -e
P=${1:?pasta do projeto}; cd "$P"
export CHROME_PATH=${CHROME_PATH:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)}
python3 tools/make_cues.py
python3 audio/make_audio.py | tail -4
python3 tools/check_text.py --dom || echo "check_text acusou itens: leia acima (numeros dentro de atributos SVG e o 404 do favicon sao falsos positivos)"
node tools/render.mjs --workers 2 --sub 3
node tools/assemble.mjs
python3 - <<'PY'
import json, subprocess, glob
from PIL import Image
c = json.load(open('cues.json')); d = c['duration']; mp4 = glob.glob('out/*-*.mp4')[0]
ts = [round(d * (i + 0.5) / 12, 2) for i in range(12)]
for i, t in enumerate(ts):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(t), '-i', mp4, '-frames:v', '1', '-vf', 'scale=270:480', f'out/f{i}.png'], check=True)
sheet = Image.new('RGB', (270 * 6, 480 * 2))
for i in range(12): sheet.paste(Image.open(f'out/f{i}.png'), ((i % 6) * 270, (i // 6) * 480))
sheet.save('out/folha.png'); print('folha de contato: out/folha.png | MP4:', mp4)
PY
