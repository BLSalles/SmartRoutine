# 2026-12-11 (sexta) — Reel "Do pedido à baixa: um fluxo de aprovação na plataforma de BPM"

Vídeo renderizado em 10/12/2026 sem mencionar nenhuma plataforma específica:
usar "plataforma de BPM" de forma genérica, por decisão do Bruno em
10/12/2026 (não precisa ser necessariamente o Lecom; pode ser Fluig ou
outras). Publicação agendada para sexta 11/12/2026 (cron
reel-lecom-pedido-baixa-2026-12-11), sob a regra de publicar sem aprovação
prévia.

## Origem do tema
Tema 2 da pesquisa Join4 aprovada pelo Bruno em 09/12/2026, registrado em
posts/marketing/aprendizados.md: "Do pedido à baixa: um fluxo de aprovação na
plataforma de BPM" (etapa: Automatizar, sobre base padronizada). Segundo Reel da semana: o
primeiro foi "Quem aprovou esta compra?", publicado em 09/12/2026. Cadência
definida pelo Bruno em 09/12/2026: 1 story por dia e 2 Reels por semana.

Diferença em relação ao Reel de 09/12: aquele Reel tratava da trilha de
auditoria de uma aprovação de compra. Este Reel mostra o ciclo completo de
uma solicitação interna, do recebimento à baixa no ERP, com o prazo
acompanhado em cada etapa.

## Linha de serviço
BPM, mapeamento e padronização de processos, consultoria em plataforma de BPM:
fluxo de aprovação integrado ao ERP.

## Etapas do método
As quatro, em sequência: Mapear → Padronizar → Automatizar → Medir.

## Fluxo mostrado (solicitação interna, do pedido à baixa)
Recebimento → triagem → aprovação na plataforma de BPM, integrada ao ERP →
execução → baixa no ERP → retorno com o prazo acompanhado.

## Benefício principal
Prazo e responsável visíveis em cada etapa, com rastreabilidade completa.
Secundário: tempo de ciclo medido de ponta a ponta.

## Formato proposto
Reel 1080x1920, 30 fps, cerca de 28,5 s, mudo. Hallmark tema Blueprint,
mesmo sistema visual do Reel de 09/12 ("Quem aprovou esta compra?").
Assinatura visual: a ficha da solicitação recebendo cada aprovação como um
carimbo com hora e responsável, e a baixa no ERP ao final do ciclo.

## Cenas e textos exatos
1. Gancho (0–3,5 s): "Do pedido à baixa, sem procurar a aprovação no e-mail."
2. Mapear (3,5–7,5 s): "Primeiro, mapeamos o fluxo: quem pede, quem aprova
   e em qual ordem."
3. Padronizar (7,5–12 s): "Depois, padronizamos: um critério único de
   aprovação e um responsável por etapa."
4. Automatizar (12–17,5 s): "Então, automatizamos na plataforma de BPM,
   integrada ao ERP: cada aprovação fica registrada com responsável, data e
   hora." Título da cena: "AUTOMATIZAR NO BPM".
5. Medir (17,5–21,5 s): "Por fim, medimos o tempo de ciclo e o cumprimento
   do prazo, em um painel que se atualiza sozinho."
6. Ganho (21,5–25 s): "Exemplo: 20 solicitações por semana, 30 minutos
   economizados em cada uma: 10 horas na semana."
7. CTA (25–28,5 s): "Fale conosco pelo direct para um diagnóstico gratuito."

## Dados de exemplo
Pedido 0523, valores, alçadas e horários marcados "exemplo" na tela. Nenhum
número de cliente, nenhum case inventado; os valores são ilustrativos e não
prometem resultado.

## Legenda
Ver caption.txt.

## Renderização — vídeo pronto em 10/12/2026 (NÃO publicado)
- Vídeo: `reel_lecom_pedido_baixa.mp4` — 1080x1920, 30 fps, H.264, 28,6 s,
  mudo (sem trilha de áudio), 479.842 bytes. Capa: `cover.jpg` (JPEG
  1080x1920, quadro da cena 1). Renderização `/tmp/render_reel_lecom.py`
  (Pillow + ffmpeg, sem Playwright); quadros em `/tmp/lecom_reel_frames/`.
- Tema Hallmark Blueprint, mesmo sistema visual do Reel de 09/12 ("Quem
  aprovou esta compra?"): papel azul-marinho #0D3970, tinta #EEF6FD, logo
  real no cabeçalho de todas as cenas. Assinatura visual: a ficha do pedido
  0523 recebendo cada aprovação como carimbo com hora e responsável, e a
  baixa no ERP em destaque ao final do ciclo.
- Cenas e durações: 1 Gancho 0–3,5 s; 2 Mapear 3,5–7,5 s; 3 Padronizar
  7,5–12 s; 4 Automatizar 12–17,5 s; 5 Medir 17,5–21,5 s; 6 Ganho
  21,5–25 s; 7 CTA 25–28,5 s.
- Verificação: ffprobe confirma 1080x1920, 30 fps, 1 único stream de vídeo
  (sem áudio). Quadros extraídos do MP4 final em t=5, 14, 23 e 27 s
  conferidos visualmente: a cena certa aparece no tempo certo; textos
  legíveis, sem cortes ou sobreposições; conteúdo dentro da área segura
  (termina antes de y=1550). Duas correções aplicadas e re-verificadas na
  segunda rodada: o "integração" do carimbo de baixa no ERP estava cortado
  pela borda do destaque (aumentada a altura da linha) e o rodapé "Valores
  ilustrativos (exemplo)." da cena de ganho estava cortado pela borda do
  painel (aumentada a altura do painel). Linguagem formal, zero menção a IA
  em quadros e legenda; método presente na cena de CTA; exemplo marcado como
  exemplo; Join4 não citada.
- Legenda em caption.txt (pronta para o feed).

## Re-renderização em 10/12/2026 — sem menção a plataforma específica
- A pedido do Bruno em 10/12/2026: nenhuma menção ao Lecom (nem a outra
  plataforma pelo nome); usar "plataforma de BPM" de forma genérica (pode ser
  Fluig ou outras). Trocas aplicadas no script `/tmp/render_reel_lecom.py`:
  etiqueta do cabeçalho "LECOM" → "BPM" (todas as cenas); etapa da cena 1
  "LECOM · FLUXO DE APROVAÇÃO" → "BPM · FLUXO DE APROVAÇÃO"; cena 4:
  título "AUTOMATIZAR NO LECOM" → "AUTOMATIZAR NO BPM" e texto "Então,
  automatizamos na plataforma de BPM, integrada ao ERP: cada aprovação fica
  registrada com responsável, data e hora."; legenda: "automatizamos o fluxo
  na plataforma de BPM, integrada ao ERP" e hashtag #lecom removida (#bpm
  mantida). Mesmas 7 cenas, mesmos tempos, mesmas cores, mesmos valores de
  exemplo.
- Vídeo refeito: `reel_lecom_pedido_baixa.mp4` — 1080x1920, 30 fps, H.264,
  28,5 s, mudo, 495.455 bytes. Capa `cover.jpg` atualizada (quadro da cena 1,
  com a etiqueta "BPM").
- Verificação: ffprobe confirma 1080x1920, 30 fps, 1 único stream de vídeo
  (sem áudio), 28,5 s. Quadros extraídos do MP4 final em t=2, 14 e 27 s
  conferidos visualmente: a cena certa aparece no tempo certo; etiqueta "BPM"
  no cabeçalho de todas as cenas; texto novo da cena 4 em 3 linhas, legível,
  sem cortes ou sobreposições; conteúdo dentro da área segura. grep confirma
  zero menção a "Lecom" no script de renderização (só o nome da pasta),
  na legenda e nestas notas.

## Re-renderização v3 em 10/12/2026 — NOVO DESIGN CLARO (Hallmark Ink)
- Motivo: o Bruno viu a versão azul-marinho (Blueprint) e não gostou do
  layout. Refeito no estilo claro Hallmark Ink, o mesmo do Reels narrado de
  CSC publicado em 10/12: papel #FCFCFA, tinta escura #1C1C1C, detalhe
  verde-azulado #0F7B84 (tom da logo real), painéis claros com borda sutil,
  logo real no cabeçalho de todas as cenas, botão/painel escuro só no
  fechamento com o método. Mesmos textos, mesmas 7 cenas e mesmos tempos da
  v2 (nenhuma menção a plataforma específica; "plataforma de BPM" genérica).
- Novos arquivos (os da v2 foram mantidos, sem sobrescrever):
  `reel_bpm_pedido_baixa_v3.mp4` — 1080x1920, 30 fps, H.264, 28,5 s, mudo,
  321.910 bytes. Capa: `cover_v3.jpg` (JPEG 1080x1920, quadro da cena 1).
  Renderização `/tmp/render_reel_bpm_v3.py` (Pillow + ffmpeg); quadros em
  `/tmp/bpm_reel_v3_frames/`.
- Verificação: ffprobe confirma 1080x1920, 30 fps, 1 único stream de vídeo
  (sem áudio), 28,5 s exatos. Os 7 quadros conferidos visualmente um a um
  antes da montagem e 4 quadros extraídos do MP4 final em t=2, 14, 23 e 27 s:
  a cena certa aparece no tempo certo (gancho em t=2, Automatizar em t=14,
  Ganho em t=23, CTA em t=27); textos legíveis, sem cortes ou sobreposições;
  conteúdo dentro da área segura (termina antes de y=1550). Duas correções
  aplicadas e re-verificadas: a divisória do painel "Painel de indicadores"
  (cena 5) cortava o título — afastada; a ficha do pedido 0523 (cena 1)
  estava com espaço vazio em excesso na parte inferior — altura ajustada.
  grep confirma zero menção a plataforma específica e zero menção a IA na
  legenda e nos textos do vídeo; método presente na cena de CTA; exemplo
  marcado como exemplo; Join4 não citada.
- NÃO publicado. O agendamento de sexta (cron
  reel-lecom-pedido-baixa-2026-12-11) foi atualizado em 10/12/2026 para
  `reel_bpm_pedido_baixa_v3.mp4` e `cover_v3.jpg` (design claro aprovado) —
  verificado na definição do cron em 10/12/2026, 15:40.

## Verificação de regras (a conferir novamente após a renderização)
- Zero menção a IA em texto, CTA ou hashtag.
- Zero menção ao Lecom ou a qualquer plataforma específica pelo nome; usar
  "plataforma de BPM" de forma genérica.
- Linguagem formal: "nós" ou frases impessoais; sem "a gente", "pra", "tá",
  "me chama" ou gíria.
- Método Mapear → Padronizar → Automatizar → Medir presente.
- Conta de exemplo marcada como exemplo.
- Sem imagem gerada por IA; fluxo montado em HTML, sem print falso de
  ferramenta e sem logo de ferramenta.
- Não citar a Join4 como cliente ou empregador, nem copiar texto ou arte
  deles.

## Publicação em 11/12/2026 — NÃO publicada (aprovação recusada)
- Tentativa de publicação do Reels v3 (`reel_bpm_pedido_baixa_v3.mp4` + `cover_v3.jpg`, legenda de caption.txt) no feed do @smartroutine_oficial na manhã de 11/12/2026: o cartão de aprovação do sistema foi recusado (approval_denied). Nada foi publicado; conferido no feed (o Reels "Do pedido à baixa" não consta entre as publicações). Sem nova tentativa, conforme instrução. Aguardando orientação do Bruno para republicar.

## Versão v4 narrada em 11/12/2026 — produzida, NÃO publicada
- A pedido do Bruno em 11/12/2026 ("coloca áudio no vídeo, falando e
  explicando"), produzida a versão narrada a partir das cenas da v3 (design
  claro Hallmark Ink aprovado, mesmos textos visuais e logo real), com as
  cenas retemporizadas para acompanhar cada trecho da narração.
- Arquivos: `reel_bpm_pedido_baixa_v4_narrado.mp4` — 1080x1920, 30 fps,
  H.264 + AAC (48 kHz, estéreo), 64,7 s, 1.635.013 bytes. Capa:
  `cover_v4.jpg` (cópia da `cover_v3.jpg`, quadro da cena 1). Sem música de
  fundo; apenas narração.
- Voz: mesma do Reels narrado de CSC de 10/12/2026
  (`avocado_v2:vdc_3756_pt_br`), português. A voz sintética em português pode
  soar imperfeita em alguns trechos.
- Tempos das cenas na v4: 1 Gancho 0–9,4 s; 2 Mapear 9,4–18,2 s;
  3 Padronizar 18,2–26,6 s; 4 Automatizar 26,6–39,5 s; 5 Medir
  39,5–48,2 s; 6 Ganho 48,2–58,8 s; 7 CTA 58,8–64,7 s.
- Roteiro de narração (formal, zero menção a IA, nenhuma plataforma
  específica nomeada, exemplo marcado como exemplo):
  1. "Do pedido à baixa, sem procurar a aprovação no e-mail. É assim que uma
     solicitação interna deve circular na empresa."
  2. "Primeiro, mapeamos o fluxo completo: quem faz o pedido, quem aprova e
     em qual ordem cada etapa acontece."
  3. "Depois, padronizamos o processo, com um critério único de aprovação e
     um responsável definido para cada etapa."
  4. "Então, automatizamos o fluxo na plataforma de BPM, integrada ao ERP.
     Cada aprovação fica registrada com responsável, data e hora, até a
     baixa final."
  5. "Por fim, medimos o tempo de ciclo e o cumprimento do prazo em um
     painel de indicadores que se atualiza sozinho."
  6. "Em um exemplo, vinte solicitações por semana, com trinta minutos
     economizados em cada uma, representam dez horas economizadas na
     semana."
  7. "Fale conosco pelo direct e solicite um diagnóstico gratuito para a
     sua empresa."
- Verificação: ffprobe confirma 1080x1920, 30 fps, H.264 + AAC, 64,7 s.
  Quadros extraídos do MP4 final em t=4, 33 e 61 s conferidos visualmente:
  cena certa no tempo certo (gancho, Automatizar e CTA), textos legíveis,
  logo real visível, sem cortes ou sobreposições, conteúdo dentro da área
  segura. Volume médio medido em cada uma das 7 cenas (entre -20,7 dB e
  -24,9 dB), confirmando narração presente em todas. Legenda: a mesma de
  caption.txt, sem alteração.
- NÃO publicado. Aguardando orientação do Bruno.

## Publicação 11/12/2026

- Reels narrado v4 (reel_bpm_pedido_baixa_v4_narrado.mp4, capa cover_v4.jpg) publicado no feed do @smartroutine_oficial em 11/12/2026, a pedido do Bruno ("Coloca áudio no vídeo, falando e explicando sobre").
- Media ID: 17876046561645403.
- A tentativa agendada das 9h11 com a v3 muda não publicou: o cartão de aprovação foi recusado. A v4 narrada foi publicada a partir do chat principal após nova aprovação.
