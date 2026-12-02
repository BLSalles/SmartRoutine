# Hallmark para os posts da SmartRoutine

Pipeline aprovado pelo Bruno em 01/12/2026: cada slide, story e cena de Reel é uma tela HTML feita com a skill Hallmark (github.com/nutlope/hallmark) e convertida em JPG/MP4 por `render.py` (Playwright + Chrome sem tela + ffmpeg).

- `render.py`: renderizador genérico (veja o cabeçalho para o uso).
- `exemplo-2026-12-02/`: referência aprovada (tema Console). Mostra a estrutura: uma `<section class="frame" id="...">` por cena, `show(id, t)` determinístico, fontes locais em `fonts/`, `tokens.css` + `base.css` do scaffold da Hallmark e o carimbo da Hallmark no topo do CSS.
- Cada post novo fica em `posts/AAAA-MM-DD-slug/html/` com o mesmo formato.
