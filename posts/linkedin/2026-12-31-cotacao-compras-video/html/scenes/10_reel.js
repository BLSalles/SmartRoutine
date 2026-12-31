(function () {
  const C = CUES, E = C.events;
  const INK = '#EEF6FD', CY = '#22C3D6', MUT = '#A6C2D9', AMB = '#F2B544', EDGE = 'rgba(238,246,253,0.32)';
  const S = (id) => C.scenes.find((s) => s.id === id);
  const ab = (p, o) => L.css(p, Object.assign({ position: 'absolute' }, o));

  function text(parent, t, o) {
    const e = L.el('div', o.cls || 'sans', parent, t);
    L.css(e, { position: 'absolute', left: '0', width: '1080px', textAlign: 'center', top: o.top + 'px', fontSize: o.size + 'px',
      color: o.color || INK, whiteSpace: 'nowrap', fontWeight: o.w || 500, lineHeight: '1.05', letterSpacing: o.ls || '0' });
    return e;
  }
  const title = (parent, t, top, size) => text(parent, t, { top, size, cls: 'display', w: 600, ls: '-0.012em' });
  function pop(e, t, at, rise = 60) {
    if (t < at) { e.style.opacity = '0'; return; }
    const sp = L.springIn(t, at, 3, 0.55);
    L.tf(e, { y: (1 - sp) * rise, s: 0.9 + 0.1 * sp, o: Math.min(1, (t - at) / 0.1) });
  }
  function box(parent, label, cx, cy, w, h, size) {
    const b = L.el('div', 'sans', parent, label);
    ab(b, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#13427F', border: '2px solid ' + EDGE, borderRadius: '8px', color: INK, fontSize: size + 'px', fontWeight: 500, whiteSpace: 'nowrap' });
    return b;
  }
  function tagEx(parent, left, top) {
    const g = L.el('div', 'sans', parent, 'exemplo');
    ab(g, { left: left + 'px', top: top + 'px', fontSize: '30px', color: MUT, border: '2px solid ' + EDGE, padding: '2px 16px', borderRadius: '6px' });
    return g;
  }
  function fadeOut(root, t, end) { root.style.opacity = String(1 - L.seg(t, end - 0.2, end - 0.03)); }
  function header(root, name, sub, start) {
    const w = title(root, name, 330, 150);
    const s = text(root, sub, { top: 520, size: 44, color: MUT });
    return (t) => { pop(w, t, start, 70); pop(s, t, start + 0.15, 30); };
  }
  function line(svg, x1, y1, x2, y2) {
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    const len = Math.hypot(x2 - x1, y2 - y1);
    l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
    l.setAttribute('stroke', MUT); l.setAttribute('stroke-width', '3'); l.setAttribute('stroke-dasharray', len);
    svg.appendChild(l); l._len = len; return l;
  }

  // gancho
  (function () {
    const sc = S('gancho'); let a, b, chips = [], root_;
    registerScene({ id: 'gancho', post: 0.3, build(root) {
      root_ = root;
      a = title(root, 'Quem comparou as', 520, 84); b = title(root, 'cotações desta compra?', 625, 84);
      [['Propostas soltas no e-mail', 400, 1010], ['Planilha montada à mão', 680, 1140], ['Escolha sem registro', 420, 1270]].forEach(([n, x, y]) => chips.push(box(root, n, x, y, 580, 100, 40)));
    }, render(tl, t) {
      pop(a, t, 0.25, 80); pop(b, t, 0.45, 80);
      chips.forEach((c, i) => { pop(c, t, E.gancho_chips[i], 50); const k = L.shake(t, 5, 1.2, i + 1); c.style.marginLeft = k.x + 'px'; c.style.marginTop = k.y + 'px'; });
      fadeOut(root_, t, sc.end);
    } });
  })();

  // mapear
  (function () {
    const sc = S('mapear'); let hd, nodes = [], lines = [], svg, foot, root_, hub;
    const N = [['Requisitante', 280, 800], ['Compras', 800, 800], ['Fornecedores', 280, 1300], ['Aprovador', 800, 1300]];
    registerScene({ id: 'mapear', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Mapear', 'da requisição ao pedido de compra', sc.start);
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 1080 1920'); ab(svg, { left: '0', top: '0', width: '1080px', height: '1920px' }); root.appendChild(svg);
      N.forEach(([n, x, y]) => lines.push(line(svg, x, y, 540, 1050)));
      N.forEach(([n, x, y]) => nodes.push(box(root, n, x, y, 400, 96, 40)));
      hub = box(root, 'Cotação sem padrão', 540, 1050, 540, 110, 44); hub.style.borderColor = AMB; hub.style.color = AMB;
      foot = text(root, 'Cada comprador cota de um jeito', { top: 1470, size: 46, color: CY });
    }, render(tl, t) {
      hd(t);
      nodes.forEach((n, i) => pop(n, t, sc.start + 0.6 + i * 0.1, 40));
      lines.forEach((l, i) => { const p = L.ease.outCubic(L.seg(t, E.mapear_lines[i], E.mapear_lines[i] + 0.3)); l.setAttribute('stroke-dashoffset', l._len * (1 - p)); });
      pop(hub, t, 5.4, 40); pop(foot, t, 6.0, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // padronizar
  (function () {
    const sc = S('padronizar'); let hd, cards = [], foot, tg, root_;
    const T = [['Fornecedores', '3 no mínimo'], ['Comparação', 'custo total'], ['Aprovação', 'alçada por valor'], ['Justificativa', 'obrigatória']];
    registerScene({ id: 'padronizar', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Padronizar', 'a regra de toda cotação', sc.start);
      T.forEach(([n, d], i) => {
        const c = box(root, '', 540, 780 + i * 165, 860, 130, 44);
        c.style.justifyContent = 'space-between';
        c.innerHTML = '<span style="padding-left:36px">' + n + '</span><span class="display" style="padding-right:36px;color:' + CY + ';font-weight:600">' + d + '</span>';
        cards.push(c);
      });
      tg = tagEx(root, 820, 1410);
      foot = text(root, 'A mesma regra para toda compra', { top: 1500, size: 46, color: CY });
    }, render(tl, t) {
      hd(t);
      cards.forEach((c, i) => {
        pop(c, t, E.padrao_cards[i], 60);
        const on = t >= E.padrao_cards[i] + 0.1 && t < E.padrao_cards[i] + 0.9;
        c.style.borderColor = on ? CY : EDGE;
      });
      pop(tg, t, 10.2, 20); pop(foot, t, 10.3, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // automatizar
  (function () {
    const sc = S('automatizar'); let hd, card, tag, ttl, rows = [], rowEls = [], bar, root_;
    const R = [['Propostas', '3 consolidadas', CY], ['Regra', 'Menor custo total', AMB], ['ERP', 'Pedido gerado', CY]];
    const dot = (c) => '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="' + c + '"/></svg>';
    registerScene({ id: 'automatizar', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Automatizar', 'mapa comparativo montado pelo robô', sc.start);
      card = L.el('div', '', root); ab(card, { left: '110px', top: '720px', width: '860px', height: '560px', background: '#13427F', border: '2px solid ' + EDGE, borderRadius: '8px' });
      ttl = L.el('div', 'sans', root, 'Mapa de cotação'); ab(ttl, { left: '160px', top: '760px', fontSize: '48px', fontWeight: 500, color: INK });
      tag = tagEx(root, 770, 770);
      R.forEach(([n, s, c], i) => {
        const r = L.el('div', '', root); ab(r, { left: '160px', top: (880 + i * 125) + 'px', width: '760px', height: '90px' }); rowEls.push(r);
        r.innerHTML = '<div class="sans" style="position:absolute;left:0;top:20px;font-size:42px;color:' + INK + '">' + n + '</div>';
        const st = L.el('div', '', r, dot(c)); ab(st, { left: '300px', top: '20px', width: '50px', height: '50px' });
        const st2 = L.el('div', 'sans', r, s); ab(st2, { left: '370px', top: '24px', fontSize: '38px', color: c, whiteSpace: 'nowrap' });
        rows.push({ st, st2 });
      });
      bar = box(root, 'R$ 4.200 + R$ 180 de frete = R$ 4.380', 540, 1420, 860, 96, 40); bar.style.borderColor = CY; bar.style.color = CY;
    }, render(tl, t) {
      hd(t);
      pop(card, t, sc.start + 0.5, 40); rowEls.forEach((r) => pop(r, t, sc.start + 0.6, 20)); pop(ttl, t, sc.start + 0.6, 20); pop(tag, t, sc.start + 0.6, 20);
      rows.forEach((r, i) => { const at = E.carimbos[i]; const sp = L.springIn(t, at, 3.4, 0.5); L.tf(r.st, { s: t < at ? 0 : 0.4 + 0.6 * Math.min(1.15, sp), o: t < at ? 0 : 1, origin: '50% 50%' }); pop(r.st2, t, at + 0.05, 10); });
      pop(bar, t, E.trilha, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // medir
  (function () {
    const sc = S('medir'); let hd, labels = [], bars = [], tg, foot, root_;
    const B = [['Matéria-prima', 0.9, CY], ['Serviços', 0.7, CY], ['Manutenção', 0.45, AMB], ['Material de escritório', 0.3, AMB]];
    registerScene({ id: 'medir', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Medir', 'compras com três cotações', sc.start);
      B.forEach(([n, w, c], i) => {
        const y = 760 + i * 150;
        const lb = L.el('div', 'sans', root, n); ab(lb, { left: '110px', top: y + 'px', fontSize: '42px', color: INK, whiteSpace: 'nowrap' }); labels.push(lb);
        const br = L.el('div', '', root); ab(br, { left: '110px', top: (y + 62) + 'px', width: (860 * w) + 'px', height: '52px', background: c, borderRadius: '6px', transformOrigin: '0 50%' }); bars.push(br);
      });
      tg = tagEx(root, 820, 760);
      foot = text(root, 'Cada escolha com registro e motivo', { top: 1440, size: 44, color: CY });
    }, render(tl, t) {
      hd(t);
      labels.forEach((l, i) => pop(l, t, E.barras[i] - 0.2, 20));
      bars.forEach((b, i) => { const p = L.ease.outCubic(L.seg(t, E.barras[i], E.barras[i] + 0.45)); b.style.transform = 'scaleX(' + p + ')'; b.style.opacity = t < E.barras[i] ? '0' : '1'; });
      pop(tg, t, 16.3, 20); pop(foot, t, 17.7, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // cta
  (function () {
    const sc = S('cta'); let logo, a, b, pill, sub;
    registerScene({ id: 'cta', pre: 0.05, build(root) {
      logo = L.makeLogo(root, { height: 96, dark: true }); L.css(logo.box, { left: '0', width: '1080px', top: '540px', justifyContent: 'center' });
      a = title(root, 'Suas compras seguem', 760, 84); b = title(root, 'uma regra de cotação?', 870, 84);
      pill = L.el('div', 'display', root, 'Diagnóstico gratuito'); ab(pill, { left: '140px', top: '1150px', width: '800px', height: '130px', background: CY, color: '#012352', borderRadius: '65px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '56px', fontWeight: 600, letterSpacing: '-0.012em' });
      sub = text(root, 'Mensagem para a página ou WhatsApp', { top: 1330, size: 42, color: MUT });
    }, render(tl, t) {
      const sp = L.springIn(t, E.logo_in, 2.4, 0.5);
      L.tf(logo.box, { y: (1 - sp) * -120, s: 0.8 + 0.2 * sp, o: t < E.logo_in ? 0 : Math.min(1, (t - E.logo_in) / 0.1) });
      pop(a, t, E.logo_in + 0.3, 60); pop(b, t, E.logo_in + 0.45, 60); pop(pill, t, E.pill_in, 60); pop(sub, t, E.pill_in + 0.3, 30);
    } });
  })();

})();
