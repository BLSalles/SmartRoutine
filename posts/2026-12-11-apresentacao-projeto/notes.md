# Reels — Apresentando um projeto de automação de processos (bastidores)

Data de produção: 11/12/2026. Status: **não publicado** — aguardando revisão do Bruno.

## Arquivos
- `reel_apresentacao.mp4` — 1080x1920, 30 fps, H.264 + AAC, 35,4 s (32,8 s de vídeo + 2,6 s de cartão final).
- `cover.jpg` — capa 1080x1920 com a foto de perfil do Bruno, logo real e título.
- `caption.txt` — legenda formal pronta.

## Fonte
- Vídeo real enviado pelo Bruno: `~/workspace/user/media_library/video/99/9901c38c760b776d739bdc0fd7df8fd5a0465df1bf57b1a5a802ed00d5c2c86b.mp4` (464x832, 334,6 s, áudio original).
- Foto de perfil: `~/workspace/user/files/2B361AEF-A2BE-4811-8A90-FC15DC427A01-photo-C66AF568-B6E6-4575-BF68-78F6630834F1.jpg`.
- Transcrição com faster-whisper (modelo small no vídeo inteiro; modelo medium nos trechos escolhidos, para as legendas).

## Trechos usados (timestamps no vídeo original)
1. **00:03,6 – 00:11,7** (8,1 s) — o problema:
   "A necessidade surgiu quando o usuário explicou que precisava extrair dados de uma planilha específica e preencher um formulário e enviar por e-mail."
2. **00:23,2 – 00:31,2** (8,0 s) — a solução:
   "A solução proposta para este projeto é desenvolver uma solução que simplifica e automatiza processos essenciais."
3. **00:50,5 – 01:00,9** (10,4 s) — como funciona:
   "Em seguida, essa aplicação gera um formulário em Word, utilizando os dados da planilha para preencher esse formulário e os envia por e-mail, de forma automática."
4. **01:36,9 – 01:43,4** (6,5 s) — requisitos:
   "Ele deve ter uma interface gráfica, deve fazer um processo automatizado e deve ter a capacidade de enviar e-mails."

Total de fala: 32,8 s. Cartão final de 2,6 s com logo, método e CTA "Diagnóstico gratuito pelo direct."

## Edição
- Moldura Hallmark Ink clara (papel claro, tinta escura, detalhe verde-azulado), logo real `logo-icon-larger.png`, título "Apresentando um projeto de automação de processos", selo "BASTIDORES" e método Mapear → Padronizar → Automatizar → Medir.
- Vídeo original recortado (464x565, região do apresentador e da tela) e exibido em janela de 840x1023 com cantos arredondados, entre y=560 e y=1583.
- Legendas sincronizadas (ASS queimado), texto branco sobre caixa escura, base em y≈1515, fora das áreas de segurança (topo ~260 px e base ~360 px). Título e cabeçalho também fora da área superior.
- Áudio original do Bruno mantido, sem música. Tratamento: passa-altas 80 Hz, redução leve de ruído e normalização de volume (original muito baixo, média de -36,5 dB).

## Verificações de risco
- **Slides**: texto dos slides ilegível na resolução original (464 px de largura); conferido em frames ampliados em 30 s, 90 s, 150 s, 240 s e 300 s. Único título legível em trecho não usado: "Projeto em Execução". Nenhum nome de empresa, cliente, empregador ou logo de terceiros legível nos trechos usados.
- **Plateia**: pessoas de costas; nenhum close de rosto de terceiros nos trechos usados.
- **Trechos evitados de propósito**:
  - Seção de resultados (~02:31–03:27), com números específicos do projeto (tempo por cliente, percentuais de erro): evitada para não expor resultado de cliente/empregador nem prometer números.
  - Demonstração do sistema (~03:28 em diante): mostra planilha com dados de clientes, placas de veículos e lotes, e tem vozes de terceiros. Não usada.
  - Trechos com "ativos", "cota e lote" e placas: evitados por identificarem o contexto do cliente.
- **Plataforma**: nenhuma plataforma de BPM nomeada no áudio dos trechos usados (nada de Lecom/Fluig). Ele cita Word no trecho 3, mantido na legenda do vídeo por ser a fala real; a legenda do post usa termos genéricos (planilha, formulário, e-mail).
- **IA**: zero menção em vídeo, legendas, capa, legenda do post e hashtags.
- **Linguagem**: título, cartão final e legenda do post formais. A fala é a original do Bruno.

## Ponto para o Bruno confirmar
- A primeira frase da legenda ("A necessidade surgiu quando o usuário explicou...") foi reconstruída a partir de transcrição ruidosa do áudio de sala (os dois modelos divergiram no início da frase). O sentido está correto, mas vale o Bruno ouvir os primeiros segundos e confirmar a frase exata antes de publicar.

## Verificação final
- ffprobe: 1080x1920, 30 fps, H.264 + AAC, duração 35,40 s, ~10,1 MB.
- Frames lidos visualmente em t=1, 10, 18, 28 e 34 s: logo visível, título legível, legendas legíveis e sincronizadas, nenhum dado sensível legível, cartão final correto.
