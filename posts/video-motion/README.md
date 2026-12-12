# Vídeos com video-motion (SmartRoutine)

Motor de motion graphics em código (skill video-motion, licença MIT, de welingtondesosa/video-motion; cópia em `motor/`, com ajustes para rodar no Linux sem tela). Marca da SmartRoutine em `kit/`. Exemplo pronto em `exemplo/` (Reel de 15 s: "Quem aprovou esta compra?").

## Modo autônomo (decisão do Bruno em 11/12/2026)
O agente faz o vídeo inteiro sozinho e publica sem esperar aprovação. As etapas de briefing, OK do roteiro e escolha de direções de quadros-chave da skill original NÃO se aplicam: o agente decide, escreve o roteiro e segue. A revisão (passo 5) é feita pelo próprio agente e é obrigatória.

## Passo a passo
1. Uma vez por máquina: `bash posts/video-motion/setup.sh` (Playwright + dependências de Python; se o Chromium não baixar, usa o Chrome do sistema).
2. `bash posts/video-motion/novo-video.sh <slug> <duracao_s> [pasta]` cria o projeto (padrão `/tmp/vm-<slug>`) já com o kit e o exemplo.
3. Edite no projeto (use o exemplo como molde):
   - `roteiro.yaml`: duração, `scenes` (start/end em segundos), `events` (tempos em múltiplos de 0,125 s; bpm 120), `words` (uma por título que merece som), `data.aviso` ("Exemplo ilustrativo" quando houver dado ilustrativo).
   - `scenes/10_reel.js`: uma `registerScene` por cena (ver helpers `text`, `title`, `pop`, `box`, `header`, `line` no topo). Render é função pura do tempo `t`: nada de setTimeout, Math.random ou Date. Cores e logo vêm de `window.BRAND` / `L.makeLogo`.
   - `audio/make_audio.py`: cada evento visual vira um `mx.hit(...)` no mesmo tempo; mantenha o groove, os pops por palavra e o `logo_hit`.
4. `bash posts/video-motion/renderizar.sh <pasta>`: gera cues, áudio, MP4 (30 fps, 1080x1920, com trilha sintetizada) e `out/folha.png` (12 quadros).
5. Revisão obrigatória: abra `out/folha.png` com Read e confira: texto cortado ou fora da área segura (nada importante nos 260 px de cima e 360 px de baixo), erro de português, linguagem informal, sobreposição, quadro vazio entre cenas, Lecom ou nome de cliente na tela, número sem a marca "exemplo". Se algo falhar, corrija o JS e renderize de novo (no máximo 2 rodadas).
6. Entrega: copie `out/smartroutine-<slug>.mp4` para `posts/AAAA-MM-DD-slug/reel.mp4` (ou `posts/linkedin/.../video.mp4`) e `out/smartroutine-<slug>-capa.png` para `cover.jpg` (converta com ffmpeg); salve `roteiro.yaml` e `scenes/` em `html/` do post; faça `notes.md` normal.

## Regras do vídeo (valem junto com as do agente)
- Português formal; sem travessão, sem emoji; um conceito por cena, texto parado 2 s ou mais; títulos de 100 px ou mais.
- Nenhum número inventado: só contas simples marcadas "exemplo". Sem IA, sem Lecom, sem nomes de clientes ou empregadores do Bruno.
- Fontes e logo só do `kit/` (Chakra Petch, IBM Plex, logo oficial). Não crie outra logo.

## Problemas conhecidos neste ambiente
- `check_text.py` acusa "NUMERO" em atributos de SVG dentro do JS e um 404 de favicon: são falsos positivos (o `renderizar.sh` já cria `favicon.ico`).
- `render.mjs` pode imprimir "-1/450 quadros": a contagem não funcionou, o vídeo está certo (já tratado como aviso). `verify.py` pode falhar pelo mesmo motivo: pule essa etapa.
- Render a 30 fps com 2 workers: cerca de 80 s para 15 s de vídeo.
