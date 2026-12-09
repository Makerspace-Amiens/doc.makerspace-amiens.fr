/*!
 * gcode-flow.js : animation pédagogique du trajet d'un programme G-code
 * MakerSpace UniLaSalle Amiens. Web Component autonome, sans dépendance.
 *
 * Utilisation :
 *   charger ce fichier une fois, puis : <gcode-flow></gcode-flow>
 *
 * Ce que montre l'animation, ligne par ligne :
 *   1. le logiciel d'envoi transmet la ligne à la carte (USB) ;
 *   2. la carte GRBL l'interprète et commande les moteurs ou la broche ;
 *   3. la carte répond « ok », le logiciel envoie la ligne suivante.
 * En parallèle : position de l'outil vue de dessus, hauteur Z, état de la broche.
 * Simplification assumée : en réalité GRBL reçoit plusieurs lignes d'avance
 * (tampon de planification) pour enchaîner les mouvements sans à-coups.
 *
 * Libellés en français, écrits dans ce script.
 */
(() => {
  'use strict';
  const TAG = 'gcode-flow';
  if (typeof window === 'undefined' || customElements.get(TAG)) return;

  const ACCENT = '#ef2e31';
  const RAPID = 3000; // vitesse des G0, mm/min

  // Programme : un carré de 40 mm fraisé à 1 mm de profondeur.
  const PROGRAM = [
    { code: 'G21 G90', target: 'carte',
      text: "Réglage interne : les distances sont en millimètres (G21) et les coordonnées absolues (G90). Rien ne bouge." },
    { code: 'G92 X0 Y0 Z0', target: 'carte',
      text: "La position actuelle de l'outil devient l'origine du programme (le zéro pièce). Rien ne bouge." },
    { code: 'G0 Z5', target: 'moteurs', to: { z: 5 }, rapid: true,
      text: "Déplacement rapide (G0) : l'outil monte à 5 mm au-dessus de la pièce, pour ne rien toucher en se déplaçant." },
    { code: 'G0 X10 Y10', target: 'moteurs', to: { x: 10, y: 10 }, rapid: true,
      text: "Déplacement rapide jusqu'au premier coin du carré. Les moteurs X et Y tournent en même temps." },
    { code: 'M3 S1000', target: 'broche', spindle: true,
      text: "La broche se met en marche (M3), à pleine puissance (S1000). C'est la seule ligne qui la concerne." },
    { code: 'G1 Z-1 F200', target: 'moteurs', to: { z: -1 }, feed: 200,
      text: "Déplacement de travail (G1), lent (F200 = 200 mm/min) : la fraise s'enfonce de 1 mm dans la matière." },
    { code: 'G1 X50 Y10 F600', target: 'moteurs', to: { x: 50, y: 10 }, feed: 600,
      text: "La fraise usine le premier côté à 600 mm/min. Seul le moteur X tourne." },
    { code: 'G1 X50 Y50', target: 'moteurs', to: { x: 50, y: 50 }, feed: 600,
      text: "Deuxième côté. La vitesse F600 reste active : inutile de la répéter." },
    { code: 'G1 X10 Y50', target: 'moteurs', to: { x: 10, y: 50 }, feed: 600,
      text: "Troisième côté." },
    { code: 'G1 X10 Y10', target: 'moteurs', to: { x: 10, y: 10 }, feed: 600,
      text: "Quatrième côté : le carré est fermé." },
    { code: 'G0 Z5', target: 'moteurs', to: { z: 5 }, rapid: true,
      text: "La fraise sort de la matière et remonte à 5 mm." },
    { code: 'M5', target: 'broche', spindle: false,
      text: "La broche s'arrête (M5)." },
    { code: 'G0 X0 Y0', target: 'moteurs', to: { x: 0, y: 0 }, rapid: true,
      text: "Retour rapide à l'origine. Le programme est terminé." },
  ];

  // Nœuds de la chaîne (coordonnées dans le SVG 800 x 120)
  const NODES = [
    { id: 'fichier', x: 70, label: 'Programme', sub: 'fichier .nc' },
    { id: 'envoi', x: 235, label: "Logiciel d'envoi", sub: 'UGS, gSender' },
    { id: 'carte', x: 440, label: 'Carte GRBL', sub: 'interprète la ligne' },
    { id: 'moteurs', x: 640, label: 'Moteurs X Y Z', sub: 'déplacent l’outil', y: 34 },
    { id: 'broche', x: 640, label: 'Broche', sub: 'M3 / M5', y: 92 },
  ];
  const NODE_W = 140, NODE_H = 46;

  const CSS = `
    :host { display: block; margin: 1.5rem 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #18181b; }
    .wrap { border: 1px solid #e4e4e7; border-radius: 12px; padding: 1rem; background: #fff; }
    svg { display: block; width: 100%; height: auto; }
    .node rect { fill: #fafafa; stroke: #d4d4d8; stroke-width: 1.5; transition: fill .2s, stroke .2s; }
    .node.on rect { fill: #fef2f2; stroke: ${ACCENT}; stroke-width: 2.5; }
    .node text { font-size: 14px; font-weight: 600; fill: #18181b; text-anchor: middle; }
    .node text.sub { font-size: 11px; font-weight: 400; fill: #71717a; }
    .link { stroke: #a1a1aa; stroke-width: 2; fill: none; }
    .link-label { font-size: 11px; fill: #71717a; text-anchor: middle; }
    .packet rect { fill: ${ACCENT}; }
    .packet text { font: 600 12px ui-monospace, Menlo, Consolas, monospace; fill: #fff; text-anchor: middle; dominant-baseline: middle; }
    .packet.ok rect { fill: #16a34a; }
    .main { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 1rem; margin-top: .75rem; }
    @media (max-width: 640px) { .main { grid-template-columns: 1fr; } }
    ol { margin: 0; padding: .5rem 0; list-style: none; counter-reset: l; background: #18181b; border-radius: 8px;
         font: 13px/1.7 ui-monospace, Menlo, Consolas, monospace; color: #d4d4d8; max-height: 330px; overflow: auto; }
    li { counter-increment: l; padding: 0 .75rem; white-space: nowrap; }
    li::before { content: counter(l); display: inline-block; width: 1.8em; color: #71717a; }
    li.done { color: #71717a; }
    li.cur { background: ${ACCENT}; color: #fff; }
    li.cur::before { color: #fff; }
    .view { display: flex; gap: .5rem; align-items: stretch; }
    .plate { flex: 1; border: 1px solid #e4e4e7; border-radius: 8px; background: #fafafa; }
    .zbox { width: 64px; display: flex; flex-direction: column; align-items: center; font-size: 11px; color: #71717a; }
    .zbox svg { flex: 1; width: 64px; }
    .state { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .5rem; font-size: 13px; }
    .pill { border: 1px solid #e4e4e7; border-radius: 999px; padding: .15rem .65rem; background: #fafafa; }
    .pill b { font-variant-numeric: tabular-nums; }
    .pill.spin-on { border-color: ${ACCENT}; background: #fef2f2; color: ${ACCENT}; font-weight: 600; }
    .explain { margin-top: .75rem; padding: .6rem .8rem; border-left: 4px solid ${ACCENT}; background: #fafafa; border-radius: 0 8px 8px 0; font-size: 15px; min-height: 2.6em; }
    .explain code { font: 600 14px ui-monospace, Menlo, Consolas, monospace; color: ${ACCENT}; }
    .controls { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; margin-top: .75rem; }
    button, select { font: inherit; font-size: 14px; border: 1px solid #d4d4d8; background: #fff; color: #18181b; border-radius: 8px; padding: .35rem .8rem; cursor: pointer; }
    button:hover { border-color: #a1a1aa; }
    button.primary { background: ${ACCENT}; border-color: ${ACCENT}; color: #fff; font-weight: 600; }
    button:disabled { opacity: .45; cursor: default; }
    .speed { margin-left: auto; font-size: 13px; color: #71717a; display: flex; gap: .4rem; align-items: center; }
    .note { margin: .6rem 0 0; font-size: 12px; color: #71717a; }
  `;

  const SVGNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = u => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const fmt = v => (Math.round(v * 10) / 10).toFixed(1);

  class GcodeFlow extends HTMLElement {
    connectedCallback() {
      if (this.root) return;
      this.root = this.attachShadow({ mode: 'open' });
      this.root.innerHTML = `
        <style>${CSS}</style>
        <div class="wrap">
          <svg class="chain" viewBox="0 0 800 126" role="img" aria-label="Chaîne de commande : programme, logiciel d'envoi, carte GRBL, moteurs et broche"></svg>
          <div class="main">
            <ol class="code" aria-label="Programme G-code"></ol>
            <div>
              <div class="view">
                <svg class="plate" viewBox="-8 -8 76 74" role="img" aria-label="Vue de dessus de la pièce"></svg>
                <div class="zbox"><span>Hauteur Z</span><svg class="zsvg" viewBox="0 0 64 200"></svg></div>
              </div>
              <div class="state">
                <span class="pill">X <b class="vx">0.0</b></span>
                <span class="pill">Y <b class="vy">0.0</b></span>
                <span class="pill">Z <b class="vz">0.0</b></span>
                <span class="pill spin">Broche : arrêt</span>
              </div>
            </div>
          </div>
          <div class="explain" aria-live="polite"></div>
          <div class="controls">
            <button class="primary play">Lecture</button>
            <button class="step">Ligne suivante</button>
            <button class="reset">Recommencer</button>
            <label class="speed">Vitesse
              <select class="spd"><option value="0.5">× 0,5</option><option value="1" selected>× 1</option><option value="2">× 2</option></select>
            </label>
          </div>
          <p class="note">Simplification : en réalité, la carte reçoit plusieurs lignes d'avance pour enchaîner les mouvements sans s'arrêter entre deux lignes.</p>
        </div>`;
      const $ = s => this.root.querySelector(s);
      this.ui = {
        chain: $('.chain'), code: $('.code'), plate: $('.plate'), zsvg: $('.zsvg'),
        vx: $('.vx'), vy: $('.vy'), vz: $('.vz'), spin: $('.spin'), explain: $('.explain'),
        play: $('.play'), step: $('.step'), reset: $('.reset'), spd: $('.spd'),
      };
      this.buildChain();
      this.buildCode();
      this.buildPlate();
      this.buildZ();
      this.ui.play.addEventListener('click', () => this.toggle());
      this.ui.step.addEventListener('click', () => this.stepOnce());
      this.ui.reset.addEventListener('click', () => this.reset());
      this.ui.spd.addEventListener('change', () => { this.speed = parseFloat(this.ui.spd.value); });
      this.speed = 1;
      this.reset();
    }

    disconnectedCallback() { cancelAnimationFrame(this.raf); }

    // ───────── construction ─────────
    buildChain() {
      const s = this.ui.chain;
      const pos = id => NODES.find(n => n.id === id);
      const yOf = n => n.y || 63;
      const f = pos('fichier'), e = pos('envoi'), c = pos('carte'), m = pos('moteurs'), b = pos('broche');
      const edge = (a, z) => {
        const x1 = a.x + NODE_W / 2, y1 = yOf(a), x2 = z.x - NODE_W / 2, y2 = yOf(z), xm = (x1 + x2) / 2;
        const d = y1 === y2 ? `M${x1} ${y1} H${x2}` : `M${x1} ${y1} H${xm} V${y2} H${x2}`;
        el('path', { class: 'link', d }, s);
      };
      edge(f, e); edge(e, c); edge(c, m); edge(c, b);
      el('text', { class: 'link-label', x: (e.x + c.x) / 2, y: 52 }, s).textContent = 'USB';
      this.nodeEls = {};
      NODES.forEach(n => {
        const g = el('g', { class: 'node' }, s);
        el('rect', { x: n.x - NODE_W / 2, y: yOf(n) - NODE_H / 2, width: NODE_W, height: NODE_H, rx: 8 }, g);
        el('text', { x: n.x, y: yOf(n) - 4 }, g).textContent = n.label;
        el('text', { class: 'sub', x: n.x, y: yOf(n) + 13 }, g).textContent = n.sub;
        this.nodeEls[n.id] = g;
      });
      this.packet = el('g', { class: 'packet', visibility: 'hidden' }, s);
      this.packetRect = el('rect', { x: -50, y: -11, width: 100, height: 22, rx: 11 }, this.packet);
      this.packetText = el('text', { x: 0, y: 1 }, this.packet);
      this.yChain = 63;
      this.xEnvoi = e.x + NODE_W / 2 - 50;
      this.xCarte = c.x - NODE_W / 2 + 50;
    }

    buildCode() {
      this.lines = PROGRAM.map(p => {
        const li = document.createElement('li');
        li.textContent = p.code;
        this.ui.code.appendChild(li);
        return li;
      });
    }

    buildPlate() {
      const s = this.ui.plate;
      // Repère Y vers le haut : on retourne le groupe.
      const g = el('g', { transform: 'translate(0 60) scale(1 -1)' }, s);
      for (let v = 0; v <= 60; v += 10) {
        el('line', { x1: v, y1: 0, x2: v, y2: 60, stroke: '#e4e4e7', 'stroke-width': .3 }, g);
        el('line', { x1: 0, y1: v, x2: 60, y2: v, stroke: '#e4e4e7', 'stroke-width': .3 }, g);
      }
      el('rect', { x: 0, y: 0, width: 60, height: 60, fill: 'none', stroke: '#a1a1aa', 'stroke-width': .4 }, g);
      el('line', { x1: 0, y1: 0, x2: 8, y2: 0, stroke: ACCENT, 'stroke-width': .8 }, g);
      el('line', { x1: 0, y1: 0, x2: 0, y2: 8, stroke: '#16a34a', 'stroke-width': .8 }, g);
      this.traces = el('g', {}, g);
      this.live = el('line', { stroke: ACCENT, 'stroke-width': 2.2, 'stroke-linecap': 'round', visibility: 'hidden' }, g);
      this.tool = el('circle', { r: 2.2, fill: '#fff', stroke: '#18181b', 'stroke-width': .7 }, g);
      const t = (txt, x, y, color) => { const e = el('text', { x, y, 'font-size': 4, fill: color || '#71717a', 'font-family': 'system-ui, sans-serif' }, s); e.textContent = txt; };
      t('X', 9.5, 61.5, ACCENT); t('Y', -3.5, 50, '#16a34a');
    }

    buildZ() {
      const s = this.ui.zsvg;
      // Z de +6 (haut) à -2 (bas) sur 200 px
      this.zToY = z => 20 + (6 - z) * 20;
      el('rect', { x: 8, y: this.zToY(0), width: 48, height: this.zToY(-2) - this.zToY(0) + 10, fill: '#e7d3b0' }, s);
      el('line', { x1: 4, y1: this.zToY(0), x2: 60, y2: this.zToY(0), stroke: '#a16207', 'stroke-width': 1.5 }, s);
      const lab = el('text', { x: 32, y: this.zToY(-1.6), 'font-size': 10, fill: '#78350f', 'text-anchor': 'middle' }, s);
      lab.textContent = 'matière';
      this.zTool = el('g', {}, s);
      el('rect', { x: 26, y: -60, width: 12, height: 60, fill: '#71717a', rx: 2 }, this.zTool);
      el('rect', { x: 29, y: -2, width: 6, height: 10, fill: '#3f3f46' }, this.zTool);
    }

    // ───────── état ─────────
    reset() {
      cancelAnimationFrame(this.raf);
      this.pos = { x: 0, y: 0, z: 0 };
      this.spindle = false;
      this.i = 0;
      this.phase = 'idle';
      this.running = false;
      this.stopAfterLine = false;
      this.traces.innerHTML = '';
      this.live.setAttribute('visibility', 'hidden');
      this.packet.setAttribute('visibility', 'hidden');
      this.lines.forEach(li => li.classList.remove('cur', 'done'));
      Object.values(this.nodeEls).forEach(n => n.classList.remove('on'));
      this.ui.explain.innerHTML = "Le programme ci-contre fraise un carré de 40 mm. <b>Lecture</b> le déroule en entier, <b>Ligne suivante</b> une ligne à la fois.";
      this.drawTool();
      this.updateButtons();
    }

    updateButtons() {
      const end = this.i >= PROGRAM.length && this.phase === 'idle';
      this.ui.play.textContent = this.running ? 'Pause' : (end ? 'Terminé' : 'Lecture');
      this.ui.play.disabled = end;
      this.ui.step.disabled = end || this.running;
    }

    toggle() {
      if (this.running) {
        this.running = false;
        cancelAnimationFrame(this.raf);
      } else {
        this.stopAfterLine = false;
        this.start();
      }
      this.updateButtons();
    }

    stepOnce() {
      if (this.running) return;
      this.stopAfterLine = true;
      this.start();
      this.updateButtons();
    }

    start() {
      if (this.i >= PROGRAM.length && this.phase === 'idle') return;
      this.running = true;
      if (this.phase === 'idle') this.beginLine();
      this.last = performance.now();
      const tick = now => {
        const dt = Math.min(100, now - this.last) * this.speed;
        this.last = now;
        this.advance(dt);
        if (this.running) this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }

    beginLine() {
      const p = PROGRAM[this.i];
      this.lines.forEach((li, k) => { li.classList.toggle('cur', k === this.i); li.classList.toggle('done', k < this.i); });
      this.lines[this.i].scrollIntoView({ block: 'nearest' });
      this.ui.explain.innerHTML = `<code>${p.code}</code> : ${p.text}`;
      this.phase = 'send';
      this.t = 0;
      this.dur = 700;
      this.packetText.textContent = p.code;
      const w = Math.max(60, p.code.length * 7.6 + 18);
      this.packetRect.setAttribute('x', -w / 2);
      this.packetRect.setAttribute('width', w);
      this.packet.classList.remove('ok');
      this.packet.setAttribute('visibility', 'visible');
      this.setNodes(['envoi']);
    }

    setNodes(ids) {
      Object.entries(this.nodeEls).forEach(([id, n]) => n.classList.toggle('on', ids.includes(id)));
    }

    advance(dt) {
      this.t += dt;
      const u = clamp(this.t / this.dur, 0, 1);
      const p = PROGRAM[this.i];
      if (this.phase === 'send') {
        this.movePacket(this.xEnvoi + (this.xCarte - this.xEnvoi) * ease(u));
        if (u >= 1) {
          this.packet.setAttribute('visibility', 'hidden');
          this.phase = 'exec';
          this.t = 0;
          this.from = { ...this.pos };
          this.target = { ...this.pos, ...(p.to || {}) };
          const d = Math.hypot(this.target.x - this.from.x, this.target.y - this.from.y, this.target.z - this.from.z);
          if (p.feed) this.feed = p.feed;
          const v = p.rapid ? RAPID : (this.feed || 600);
          // Durée d'animation : proportionnelle au temps réel, ramenée dans une plage lisible.
          this.dur = p.to ? clamp((d / v) * 60000 * 0.35, 500, 2600) : 700;
          this.setNodes(['carte', p.target === 'carte' ? null : p.target].filter(Boolean));
          if ('spindle' in p) this.spindle = p.spindle;
        }
      } else if (this.phase === 'exec') {
        if (p.to) {
          const k = p.rapid ? ease(u) : u;
          this.pos = {
            x: this.from.x + (this.target.x - this.from.x) * k,
            y: this.from.y + (this.target.y - this.from.y) * k,
            z: this.from.z + (this.target.z - this.from.z) * k,
          };
          this.drawLive();
        }
        this.drawTool();
        if (u >= 1) {
          if (p.to) this.commitTrace();
          this.phase = 'ack';
          this.t = 0;
          this.dur = 500;
          this.packetText.textContent = 'ok';
          this.packetRect.setAttribute('x', -22);
          this.packetRect.setAttribute('width', 44);
          this.packet.classList.add('ok');
          this.packet.setAttribute('visibility', 'visible');
          this.setNodes(['carte']);
        }
      } else if (this.phase === 'ack') {
        this.movePacket(this.xCarte + (this.xEnvoi - this.xCarte) * ease(u));
        if (u >= 1) {
          this.packet.setAttribute('visibility', 'hidden');
          this.setNodes([]);
          this.lines[this.i].classList.remove('cur');
          this.lines[this.i].classList.add('done');
          this.i++;
          this.phase = 'idle';
          if (this.i >= PROGRAM.length) {
            this.running = false;
            this.ui.explain.innerHTML = "Programme terminé : le carré est fraisé et l'outil est revenu à l'origine. <b>Recommencer</b> pour le revoir.";
          } else if (this.stopAfterLine) {
            this.running = false;
            this.ui.explain.innerHTML += ' <i>La carte a répondu « ok » : la ligne suivante peut partir.</i>';
          } else {
            this.beginLine();
          }
          this.updateButtons();
        }
      }
    }

    movePacket(x) { this.packet.setAttribute('transform', `translate(${x} ${this.yChain})`); }

    cutting() { return this.spindle && this.pos.z < 0; }

    drawLive() {
      const p = PROGRAM[this.i];
      const cut = this.spindle && Math.max(this.from.z, this.target.z) < 0;
      this.live.setAttribute('x1', this.from.x); this.live.setAttribute('y1', this.from.y);
      this.live.setAttribute('x2', this.pos.x); this.live.setAttribute('y2', this.pos.y);
      this.styleSeg(this.live, cut, p.rapid);
      this.live.setAttribute('visibility', 'visible');
    }

    styleSeg(line, cut, rapid) {
      line.setAttribute('stroke', cut ? ACCENT : '#a1a1aa');
      line.setAttribute('stroke-width', cut ? 2.2 : .6);
      if (rapid || !cut) line.setAttribute('stroke-dasharray', '1.5 1.5'); else line.removeAttribute('stroke-dasharray');
    }

    commitTrace() {
      const p = PROGRAM[this.i];
      if (this.from.x !== this.target.x || this.from.y !== this.target.y) {
        const cut = this.spindle && Math.max(this.from.z, this.target.z) < 0;
        const l = el('line', { x1: this.from.x, y1: this.from.y, x2: this.target.x, y2: this.target.y, 'stroke-linecap': 'round' }, this.traces);
        this.styleSeg(l, cut, p.rapid);
      }
      this.live.setAttribute('visibility', 'hidden');
    }

    drawTool() {
      this.tool.setAttribute('cx', this.pos.x);
      this.tool.setAttribute('cy', this.pos.y);
      this.tool.setAttribute('fill', this.cutting() ? ACCENT : '#fff');
      this.zTool.setAttribute('transform', `translate(0 ${this.zToY(this.pos.z) - 8})`);
      this.ui.vx.textContent = fmt(this.pos.x);
      this.ui.vy.textContent = fmt(this.pos.y);
      this.ui.vz.textContent = fmt(this.pos.z);
      this.ui.spin.textContent = this.spindle ? 'Broche : en marche' : 'Broche : arrêt';
      this.ui.spin.classList.toggle('spin-on', this.spindle);
    }
  }

  customElements.define(TAG, GcodeFlow);
})();
