(function () {
  const C = CUES, E = C.events;
  const INK = '#EEF6FD', CY = '#22C3D6', MUT = '#A6C2D9', BOX = 'rgba(238,246,253,0.07)', EDGE = 'rgba(238,246,253,0.32)';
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
    const sc = S('gancho'); let a, b, chips = [];
    registerScene({ id: 'gancho', post: 0.3, build(root) {
      a = title(root, 'Quem aprovou', 560, 128); b = title(root, 'esta compra?', 700, 128);
      [['E-mail', 270, 1050], ['Planilha', 780, 1160], ['WhatsApp', 400, 1290]].forEach(([n, x, y]) => chips.push(box(root, n, x, y, 320, 100, 44)));
    }, render(tl, t) {
      pop(a, t, 0.25, 80); pop(b, t, 0.45, 80);
      chips.forEach((c, i) => { pop(c, t, E.gancho_chips[i], 50); const k = L.shake(t, 5, 1.2, i + 1); c.style.marginLeft = k.x + 'px'; c.style.marginTop = k.y + 'px'; });
    } });
  })();

  // mapear
  (function () {
    const sc = S('mapear'); let hd, nodes = [], lines = [], svg, foot, root_;
    const N = [['Pedido', 290, 800], ['E-mail', 800, 900], ['Planilha', 260, 1080], ['Aprovação', 810, 1140], ['Pagamento', 540, 1340]];
    const Ln = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [1, 4], [3, 4]];
    registerScene({ id: 'mapear', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Mapear', 'veja o fluxo como ele é', sc.start);
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 1080 1920'); ab(svg, { left: '0', top: '0', width: '1080px', height: '1920px' }); root.appendChild(svg);
      Ln.forEach(([i, j]) => lines.push(line(svg, N[i][1], N[i][2], N[j][1], N[j][2])));
      N.forEach(([n, x, y]) => nodes.push(box(root, n, x, y, 300, 96, 42)));
      foot = text(root, 'Fluxo solto gera retrabalho', { top: 1530, size: 46, color: CY });
    }, render(tl, t) {
      hd(t);
      nodes.forEach((n, i) => pop(n, t, sc.start + 0.6 + i * 0.1, 40));
      lines.forEach((l, i) => { const p = L.ease.outCubic(L.seg(t, E.mapear_lines[i], E.mapear_lines[i] + 0.3)); l.setAttribute('stroke-dashoffset', l._len * (1 - p)); });
      pop(foot, t, 5.2, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // padronizar
  (function () {
    const sc = S('padronizar'); let hd, cards = [], arrows = [], foot, root_;
    const T = ['Pedido de compra', 'Alçada do gestor', 'Análise de compras', 'Liberação financeira'];
    registerScene({ id: 'padronizar', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Padronizar', 'um caminho único, com alçadas', sc.start);
      T.forEach((n, i) => {
        cards.push(box(root, n, 540, 800 + i * 175, 700, 118, 50));
        if (i < 3) { const ar = L.el('div', '', root, '<svg viewBox="0 0 40 50"><path d="M20 0v38M8 28l12 14 12-14" fill="none" stroke="' + MUT + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'); ab(ar, { left: '520px', top: (800 + i * 175 + 62) + 'px', width: '40px', height: '50px' }); arrows.push(ar); }
      });
      foot = text(root, 'Todo pedido segue o mesmo caminho', { top: 1530, size: 46, color: CY });
    }, render(tl, t) {
      hd(t);
      cards.forEach((c, i) => {
        pop(c, t, E.padrao_cards[i], 60);
        const hl = L.seg(t, E.padrao_cards[i] + 0.1, E.padrao_cards[i] + 0.35);
        c.style.borderColor = hl > 0 && t < E.padrao_cards[i] + 0.9 ? CY : EDGE;
        if (i < 3) pop(arrows[i], t, E.padrao_cards[i] + 0.25, 20);
      });
      pop(foot, t, 8.55, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // automatizar
  (function () {
    const sc = S('automatizar'); let hd, card, tag, ttl, rows = [], rowEls = [], bar, foot, root_;
    const R = ['Gestor', 'Compras', 'Financeiro'];
    const chk = '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="' + CY + '"/><path d="M13 25l8 8 15-17" fill="none" stroke="#012352" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    registerScene({ id: 'automatizar', pre: 0.05, post: 0.3, build(root) {
      root_ = root; hd = header(root, 'Automatizar', 'cada aprovação vira registro', sc.start);
      card = L.el('div', '', root); ab(card, { left: '140px', top: '740px', width: '800px', height: '560px', background: '#13427F', border: '2px solid ' + EDGE, borderRadius: '8px' });
      ttl = L.el('div', 'sans', root, 'Pedido de compra'); ab(ttl, { left: '190px', top: '780px', fontSize: '48px', fontWeight: 500, color: INK });
      tag = L.el('div', 'sans', root, 'exemplo'); ab(tag, { left: '740px', top: '790px', fontSize: '30px', color: MUT, border: '2px solid ' + EDGE, padding: '2px 16px', borderRadius: '6px' });
      R.forEach((n, i) => {
        const r = L.el('div', '', root); ab(r, { left: '190px', top: (900 + i * 120) + 'px', width: '700px', height: '90px' }); rowEls.push(r);
        r.innerHTML = '<div class="sans" style="position:absolute;left:0;top:20px;font-size:46px;color:' + INK + '">' + n + '</div>';
        const st = L.el('div', '', r, chk); ab(st, { right: '0', top: '14px', width: '62px', height: '62px' });
        const st2 = L.el('div', 'sans', r, 'Aprovado'); ab(st2, { right: '80px', top: '22px', fontSize: '40px', color: CY });
        rows.push({ st, st2 });
      });
      bar = box(root, 'Trilha de auditoria registrada', 540, 1420, 800, 96, 40); bar.style.borderColor = CY; bar.style.color = CY;
      foot = text(root, 'Cada aprovação fica registrada', { top: 1560, size: 46, color: INK });
    }, render(tl, t) {
      hd(t);
      pop(card, t, sc.start + 0.5, 40); rowEls.forEach((r) => pop(r, t, sc.start + 0.6, 20)); pop(ttl, t, sc.start + 0.6, 20); pop(tag, t, sc.start + 0.6, 20);
      rows.forEach((r, i) => { const at = E.carimbos[i]; const sp = L.springIn(t, at, 3.4, 0.5); r.st.style.opacity = t < at ? '0' : '1'; L.tf(r.st, { s: t < at ? 0 : 0.4 + 0.6 * Math.min(1.15, sp), o: t < at ? 0 : 1, origin: '50% 50%' }); pop(r.st2, t, at + 0.05, 10); });
      pop(bar, t, E.trilha, 30); pop(foot, t, E.trilha + 0.2, 30); fadeOut(root_, t, sc.end);
    } });
  })();

  // cta
  (function () {
    const sc = S('cta'); let logo, a, b, pill;
    registerScene({ id: 'cta', pre: 0.05, build(root) {
      logo = L.makeLogo(root, { height: 96, dark: true }); L.css(logo.box, { left: '0', width: '1080px', top: '540px', justifyContent: 'center' });
      a = title(root, 'Seu processo', 780, 120); b = title(root, 'está organizado?', 920, 120);
      pill = L.el('div', 'display', root, 'Comente CSC'); ab(pill, { left: '240px', top: '1190px', width: '600px', height: '130px', background: CY, color: '#012352', borderRadius: '65px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px', fontWeight: 600, letterSpacing: '-0.012em' });
    }, render(tl, t) {
      const sp = L.springIn(t, E.logo_in, 2.4, 0.5);
      L.tf(logo.box, { y: (1 - sp) * -120, s: 0.8 + 0.2 * sp, o: t < E.logo_in ? 0 : Math.min(1, (t - E.logo_in) / 0.1) });
      pop(a, t, E.logo_in + 0.3, 60); pop(b, t, E.logo_in + 0.45, 60); pop(pill, t, E.pill_in, 60);
    } });
  })();
})();
