#!/usr/bin/env bash
# Uso: posts/video-motion/novo-video.sh <slug> [duracao_s] [pasta_destino]
# Cria um projeto de video ja com o kit da SmartRoutine e o exemplo (Reel de 15 s) para editar.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
NAME=${1:?slug}; DUR=${2:-15}; DEST=${3:-/tmp/vm-$NAME}
python3 "$HERE/motor/tools/new_project.py" "$DEST" --name "$NAME" --duration "$DUR" --bpm 120 --kit "$HERE/kit"
rm -f "$DEST/scenes/10_exemplo.js"
cp "$HERE/exemplo/roteiro.yaml" "$DEST/roteiro.yaml"
cp "$HERE/exemplo/scenes/10_reel.js" "$DEST/scenes/10_reel.js"
cp "$HERE/exemplo/audio/make_audio.py" "$DEST/audio/make_audio.py"
sed -i 's#scenes/10_exemplo.js#scenes/10_reel.js#' "$DEST/index.html"
sed -i "s/^name: .*/name: $NAME/; s/^duration: .*/duration: $DUR/" "$DEST/roteiro.yaml"
: > "$DEST/favicon.ico"
echo "$DEST"
