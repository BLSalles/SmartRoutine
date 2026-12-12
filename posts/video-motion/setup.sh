#!/usr/bin/env bash
# Uma vez por maquina. Usa o Chrome do sistema se o download do Chromium for bloqueado.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
D=${VIDEO_MOTION_DEPS:-$HOME/.video-motion/deps}
mkdir -p "$D"; [ -f "$D/package.json" ] || echo '{"name":"video-motion-deps","private":true}' > "$D/package.json"
(cd "$D" && npm install playwright@1 --no-audit --no-fund >/dev/null)
(cd "$D" && npx playwright install chromium) || echo "Chromium nao baixou: usando o Chrome do sistema (CHROME_PATH)"
pip install --break-system-packages numpy soundfile pyyaml imageio-ffmpeg pillow >/dev/null 2>&1 || pip install numpy soundfile pyyaml imageio-ffmpeg pillow
command -v google-chrome chromium chromium-browser | head -1
