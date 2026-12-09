export {}; // модуль, чтобы имена не спорили с глобальными (open)
// Пружина: время отклика и затухание, прерывается в любой момент без рывка.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const $ = (s: string, r: ParentNode = document) => r.querySelector<HTMLElement>(s);
const $$ = (s: string, r: ParentNode = document) => [...r.querySelectorAll<HTMLElement>(s)];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
// Один кадр на всё: сначала шагают все пружины, потом один раз рисуются сцены
const moving = new Set<Spring>(), late = new Set<() => void>();
let raf = 0, was = 0, slow = 0, seen = 0;
// Firefox заметно тяжелее рисует размытие стекла поверх живого 3D: ему лёгкий режим сразу
if (CSS.supports('-moz-appearance', 'none')) document.documentElement.classList.add('lite');
const frame = (n: number) => {
  const raw = n - was, d = clamp(raw / 1000, 0.004, 0.05); was = n;
  // Слабый компьютер: если в движении больше трети кадров дольше 28 мс, упрощаем картинку один раз
  if (slow >= 0 && raw > 4 && raw < 500) { slow += raw > 28 ? 1 : 0; if (++seen === 90) { if (slow > 20) document.documentElement.classList.add('lite'); slow = -1; } }
  moving.forEach((s) => s.step(d));
  const l = [...late]; late.clear(); l.forEach((f) => f());
  raf = moving.size || late.size ? requestAnimationFrame(frame) : 0;
};
const wake = () => { if (!raf) { was = performance.now(); raf = requestAnimationFrame(frame); } };
class Spring {
  x: number; to: number; v = 0; k: number; c: number;
  constructor(v: number, public f: (v: number) => void, response = 0.5, damping = 0.82) {
    this.x = this.to = v;
    const w = (2 * Math.PI) / response; this.k = w * w; this.c = 2 * damping * w;
    f(v);
  }
  set(to: number, jump = false) {
    if (to === this.to && !jump && !moving.has(this) && this.x === to) return;
    this.to = to;
    if (jump || calm) { this.x = to; this.v = 0; moving.delete(this); this.f(to); return; }
    moving.add(this); wake();
  }
  step(d: number) {
    for (; d > 0; d -= 0.004) { const h = Math.min(d, 0.004); this.v += (-this.k * (this.x - this.to) - this.c * this.v) * h; this.x += this.v * h; }
    if (Math.abs(this.x - this.to) < 0.02 && Math.abs(this.v) < 0.5) { this.x = this.to; this.v = 0; moving.delete(this); }
    this.f(this.x);
  }
}
const onScroll = (f: () => void) => {
  let q = false;
  const g = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; f(); }); } };
  addEventListener('scroll', g, { passive: true }); addEventListener('resize', g); f();
};

// ---------- Островок
const isl = $('#isl')!, bar = $('.bar', isl)!, btn = $('button', bar)!, label = $('b', btn)!, note = $('i', bar)!, go = $('.go', bar) as HTMLAnchorElement, menu = $('.big', isl)!;
const home = { l: label.textContent!, n: note.textContent!, h: go.href };
const w = new Spring(isl.offsetWidth, (v) => (isl.style.width = v + 'px'), 0.46, 0.74);
const h = new Spring(52, (v) => (isl.style.height = v + 'px'), 0.46, 0.78);
const r = new Spring(26, (v) => (isl.style.borderRadius = v + 'px'), 0.46, 0.9);
let card: HTMLElement | null = null; // шаг разбора, который сейчас живёт внутри островка
const barW = () => { bar.style.minWidth = '0'; const x = Math.ceil(bar.getBoundingClientRect().width); bar.style.minWidth = ''; return Math.min(x, innerWidth - 24); };
let open = false, greet = false;
const shape = (jump = false) => {
  isl.classList.toggle('carded', !!card && !open && !greet);
  if (open) { w.set(menu.offsetWidth, jump); h.set(52 + menu.offsetHeight, jump); r.set(26, jump); }
  else if (greet) { w.set(Math.min(440, innerWidth - 24), jump); h.set(148, jump); r.set(48, jump); }
  else if (card) { w.set(card.parentElement!.offsetWidth, jump); h.set(52 + card.offsetHeight + 68, jump); r.set(32, jump); }
  else { w.set(barW(), jump); h.set(52, jump); r.set(26, jump); }
};
const toggle = (to: boolean, focus = false) => {
  if (to === open) return;
  open = to; if (to) endGreet();
  isl.classList.toggle('open', to); bar.classList.toggle('o', to); btn.setAttribute('aria-expanded', String(to)); shape();
  if (focus) (to ? $('a', menu)! : btn).focus({ preventScroll: true });
};
const endGreet = () => { greet = false; isl.classList.remove('greet'); };
btn.addEventListener('click', (e) => toggle(!open, e.detail === 0));
menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) toggle(false); });
// Тема: пусто = как в системе. Хранится только выбор, в localStorage.
const metas = [...document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')], tt = $('.tt', menu) as HTMLButtonElement;
// Одна круглая кнопка перебирает Авто → Светлая → Тёмная; значок и подпись показывают текущую
const MODES = ['', 'light', 'dark'], ICONS = [tt.innerHTML, '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'];
const names = tt.dataset.l!.split('|'), what = tt.title.split(':')[0];
const theme = (m: string) => { if (m) document.documentElement.dataset.theme = m; else delete document.documentElement.dataset.theme;
  metas.forEach((x, i) => (x.content = (m || (i ? 'dark' : 'light')) === 'dark' ? '#0e0e0f' : '#f5f5f4'));
  const i = MODES.indexOf(m); tt.innerHTML = ICONS[i]; tt.title = tt.ariaLabel = `${what}: ${names[i]}`; };
theme(document.documentElement.dataset.theme ?? '');
tt.addEventListener('click', () => { const m = MODES[(MODES.indexOf(document.documentElement.dataset.theme ?? '') + 1) % 3]; theme(m); try { m ? localStorage.setItem('theme', m) : localStorage.removeItem('theme'); } catch {} });
// Часы в Аликанте: видно, удобно ли сейчас писать
const clock = $('.clock', menu)!, hm = new Intl.DateTimeFormat(document.documentElement.lang, { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' });
const tick = () => { clock.firstElementChild!.textContent = hm.format(new Date()); };
tick(); clock.hidden = false; setInterval(tick, 30000);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) toggle(false, true); });
addEventListener('pointerdown', (e) => { if (!isl.contains(e.target as Node)) toggle(false); });
isl.addEventListener('focusout', (e) => { if (open && e.relatedTarget && !isl.contains(e.relatedTarget as Node)) toggle(false); });
const say = (l = home.l, n = home.n, href = home.h) => {
  if (label.textContent === l && note.textContent === n) return;
  label.textContent = l; note.textContent = n; go.href = href || home.h;
  if (!calm) [label, note].forEach((x) => x.animate([{ opacity: 0, filter: 'blur(4px)' }, { opacity: 1, filter: 'none' }], 260));
  shape();
};
shape(true);
document.fonts.ready.then(() => shape());
// Высоту меняет и адресная строка телефона: на неё не отвлекаемся
const onResize = (f: () => void) => { let a = innerWidth, b = innerHeight; addEventListener('resize', () => { if (innerWidth !== a || Math.abs(innerHeight - b) > 140) { a = innerWidth; b = innerHeight; f(); } }); };
onResize(() => shape(true));
const fresh = !document.referrer.startsWith(location.origin + '/');
if (fresh && !calm && !location.hash && scrollY < 10) {
  greet = true; isl.classList.add('greet'); shape();
  const stop = () => { if (greet) { endGreet(); shape(); } };
  setTimeout(stop, 1200); addEventListener('scroll', stop, { once: true, passive: true });
}

// ---------- Разделы: островок называет то, что на экране
const marks = $$('[data-isl]');
const follow = () => {
  const m = marks.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.5).at(-1);
  const d = m?.dataset;
  say(d?.isl || undefined, d ? d.note || '' : undefined, d?.wa);
};

// ---------- Ноутбук
type Pose = { bat: HTMLElement; pcb: HTMLElement; key: HTMLElement; scr: HTMLElement; o: HTMLElement };
const layers = (o: HTMLElement): Pose => ({ o, bat: $('.bat', o)!, pcb: $('.pcb', o)!, key: $('.key', o)!, scr: $('.scr', o)! });
const pose = (L: Pose, e: number, rx: number, rz: number, pre = '') => {
  const H = L.o.offsetWidth, z = (k: number) => k * e * H * 0.3;
  L.o.style.transform = `${pre} rotateX(${rx}deg) rotateZ(${rz}deg)`;
  L.bat.style.transform = `translateZ(${z(-1.1)}px)`;
  $('.sh', L.o)!.style.transform = `translateZ(${z(-1.1) - 40}px)`;
  $('.sh', L.o)!.style.opacity = String(1 - 0.8 * e); // иначе тень просвечивает сквозь полупрозрачные слои
  L.pcb.style.transform = `translateZ(${z(-0.25) + 3}px)`;
  L.key.style.transform = `translateZ(${z(0.55) + 8}px)`;
  L.scr.style.transformOrigin = '50% 100%';
  L.scr.style.transform = `translateZ(${z(1.35) + 12}px) translateY(${mix(-100, 0, e)}%) rotateX(${mix(-74, 0, e)}deg)`;
};

const scene = $('.scene');
if (scene && !calm) {
  const L = layers($('.obj', scene)!), pin = $('.pin', scene)!, hero = $('.hero', scene)!, box = $('.card', scene)!, calls = $$('.calls', scene), sh = $('.sh', L.o)!;
  const order = [L.scr, L.key, L.pcb, L.bat], T = $$('.t', box), tabs = $$('.tabs button', box), wires = scene.querySelector<SVGSVGElement>('.wires')!;
  const Z = [1.35, 0.55, -0.25, -1.1], base = [12, 8, 3, 0], SVG = 'http://www.w3.org/2000/svg';
  isl.append(box); // карточка шага переезжает в островок
  // Шаги щёлкают на порогах, а пружины доигрывают сами: ждать прокрутку не нужно
  const at = [0.3, 0.8, 1.3, 1.8, 2.3], total = 3.1;
  let s = -1, drag = 0;
  const anchors = order.map((l) => $$('.an', l));
  const lines = calls.map((c) => [...c.children].map(() => { const g = document.createElementNS(SVG, 'g'); g.innerHTML = '<path pathLength="1"/><circle r="4"/>'; wires.append(g); return g; }));
  let shown = true;
  const req = () => { if (shown) { late.add(draw); wake(); } };
  const val = (v: number, response: number, damping: number) => new Spring(v, req, response, damping);
  const E = val(0, 0.6, 0.8), F = val(0, 0.6, 0.85), X = val(64, 0.6, 0.82), Y = val(58, 0.6, 0.82), S = val(78, 0.6, 0.82);
  const K = order.map(() => val(0, 0.56, 0.78)), U = order.map(() => val(0, 0.3, 0.7)), tx = val(0, 0.7, 0.9), ty = val(0, 0.7, 0.9), dr = val(0, 0.6, 0.45), dy = val(0, 0.6, 0.6);
  let W = 1, PH = 1, w0 = 1, cw = 0; // размеры снимаются один раз, в кадре их не спрашиваем
  const size = () => { W = innerWidth; PH = pin.offsetHeight; L.o.style.removeProperty('--w'); w0 = L.o.offsetWidth; cw = 0; };
  let act = -1;
  // Слои не могут пройти друг сквозь друга. Деталь выезжает ящиком в своей плоскости (k 0…0.5) и только за краем стопки
  // поворачивается к зрителю (0.5…1). Следующая трогается, когда прошлая снова параллельна, стопка закрывается пустой.
  const gate = () => {
    const out = Math.max(...K.map((k) => k.x));
    E.set(act >= 0 || out > 3 ? 100 : 0);
    K.forEach((k, i) => k.set(i === act && E.x > 90 && K.every((o, j) => j === i || o.x < 48) ? 100 : 0));
    order.forEach((l, i) => l.classList.toggle('up', i === act && K[i].x > 55));
  };
  function draw() {
    gate();
    const e = clamp(E.x / 100, 0, 1.15), f = F.x / 100, small = W <= 800, sc = S.x / 100;
    const rx = mix(mix(58, 62, e) + ty.x, 72, f) + dy.x, rz = mix(mix(-18, -34, e), 0, f) + tx.x * (1 - f * 0.7) + dr.x;
    // Размер меняется настоящей шириной, без scale(): Firefox на части видеокарт рисует 2D-масштаб поверх 3D неверно
    const nw = Math.round(w0 * sc); if (nw !== cw) { cw = nw; L.o.style.setProperty('--w', nw + 'px'); }
    L.o.style.transform = `translate(-50%,-50%) translate(${(X.x / 100) * W}px,${(Y.x / 100) * PH}px)`;
    sh.style.transform = `rotateX(${rx}deg) rotateZ(${rz}deg) translateZ(${-1.1 * e * w0 * 0.3 - 40}px)`; sh.style.opacity = String(clamp(1 - 0.7 * e));
    const big = small ? [cw * 0.36, cw * 0.34, w0 * 0.62] : [W * 0.3, -cw * 0.02, w0 * 0.5];
    order.forEach((l, i) => {
      const k = clamp(K[i].x / 100, 0, 1.08), r = Math.max(0, k * 2 - 1), slide = Math.min(1, k * 2) * cw * 0.95;
      const z = Z[i] * e * w0 * 0.3 + base[i] + U[i].x * 0.5 * e;
      l.style.transform = `translate3d(${big.map((v) => (r * v).toFixed(1) + 'px').join()}) rotateX(${mix(rx, 34 + ty.x, r)}deg) rotateZ(${mix(rz, -10 + tx.x + dr.x, r)}deg) translate3d(0,${slide * (1 - r)}px,${z * (1 - r)}px)`
        + (i ? '' : ` translateY(${mix(-100, 0, e) + 50}%) rotateX(${mix(-74, 0, e)}deg) translateY(-50%)`);
    });
    const g = act;
    if (g >= 0 && lines[g] && !small && K[g].x > 55) {
      const o = pin.getBoundingClientRect(), rects = lines[g].map((_, j) => [anchors[g][j].getBoundingClientRect(), calls[g].children[j].getBoundingClientRect()]);
      rects.forEach(([a, b], j) => {
        const n = lines[g][j], x = a.left - o.left, y = a.top - o.top, X2 = b.left - o.left - 8, Y2 = b.top - o.top + b.height / 2;
        n.firstElementChild!.setAttribute('d', `M${x} ${y}L${Math.max(x, X2 - 40)} ${Y2}H${X2}`); n.lastElementChild!.setAttribute('cx', String(x)); n.lastElementChild!.setAttribute('cy', String(y));
      });
    }
    lines.forEach((ls, i) => ls.forEach((l) => l.classList.toggle('on', i === g && K[i].x > 60)));
  };
  size();
  new IntersectionObserver(([x]) => { shown = x.isIntersecting; req(); }).observe(scene); // вне экрана не считаем
  const step = (n: number, gone: boolean) => {
    const small = innerWidth <= 800, parts = n > 0 && n < 5;
    const next = n > 0 && !gone ? T[n - 1] : null;
    if (n !== s) {
      s = n;
      act = parts ? n - 1 : -1; F.set(n === 5 ? 100 : 0);
      X.set(small ? (parts ? 34 : 50) : n === 0 ? 66 : parts ? 25 : 50); const ph = PH, top = n ? T[n - 1].offsetHeight + 144 : 0; // низ раскрытого островка
      const floor = small && parts ? calls[n - 1].offsetTop : ph;
      Y.set(n === 0 ? (small ? 40 : 60) : ((parts ? (top + floor) / 2 - (small ? w0 * 0.07 : 0) : top + w0 * (small ? 0.84 : 0.77)) / ph) * 100);
      // под раскрытым островком места меньше на низких экранах: деталь уменьшается, чтобы не уйти за низ
      S.set(n === 0 ? (small ? 84 : 78) : parts ? (small ? 62 : 58 * Math.min(1, (ph - top) / (w0 * 0.97))) : 100);
      hero.classList.toggle('on', n === 0);
      calls.forEach((c, i) => c.classList.toggle('on', i === n - 1));
      tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n - 1))); T.forEach((t, i) => t.classList.toggle('on', i === n - 1));
      scene.classList.toggle('jday', n === 5);
      const d = n ? T[n - 1].dataset : {}; scene.dataset.isl = d.l || 'Sudonit'; scene.dataset.note = d.n || ''; scene.dataset.wa = d.w || '';
    }
    if (next !== card) { card = next; shape(); }
    follow();
  };
  onScroll(() => { const p = (scrollY - scene.offsetTop) / PH; const n = at.filter((x) => p >= x).length; step(n, p > total - 0.05); req(); });
  onResize(() => { const n = s; size(); s = -1; step(n, !card); });
  const jump = (i: number) => scrollTo({ top: scene.offsetTop + (at[i] + 0.2) * PH, behavior: 'smooth' });
  tabs.forEach((b, i) => b.addEventListener('click', () => jump(i)));
  order.forEach((l, i) => { l.addEventListener('click', () => { if (Math.abs(drag) < 6) jump(i); }); l.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && U[i].set(act < 0 ? 0 : 60)); l.addEventListener('pointerleave', () => U[i].set(0)); });
  // Ноутбук можно взять за любое место и крутить: вбок по кругу, мышью ещё и наклонять. Отпущенный, пружинит обратно
  L.o.addEventListener('dragstart', (e) => e.preventDefault()); // иначе экран утаскивается как картинка
  L.o.addEventListener('pointerdown', (e) => { if (e.button) return; const x0 = e.clientX, y0 = e.clientY, a = dr.x, b = dy.x; drag = 0;
    const mv = (m: PointerEvent) => { const dx = m.clientX - x0, d = m.clientY - y0; drag = Math.hypot(dx, d); dr.set(a + dx / 3, true); if (m.pointerType === 'mouse') dy.set(clamp(b - d / 4, -40, 25), true); },
      up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); dr.set((((dr.x % 360) + 540) % 360) - 180, true); dr.set(0); dy.set(0); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
  if (matchMedia('(hover:hover)').matches) pin.addEventListener('pointermove', (e) => { tx.set((e.clientX / innerWidth - 0.5) * 12); ty.set((0.5 - e.clientY / innerHeight) * 8); });
  // JustDay: просьба в островке меняет экран ноутбука
  const ans = $('.ans', box)!, im = $$('img', L.scr), bs = $$('.asks button', box);
  bs.forEach((b) => b.addEventListener('click', () => { ans.textContent = b.dataset.d!; im.forEach((x, i) => x.classList.toggle('on', i === +b.dataset.i!)); bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); dr.set(6, true); dr.set(0); shape(); }));
}
onScroll(follow);

// Ноутбук на страницах услуг: раскладывается при заходе, поворачивается прокруткой
$$('.phero .obj').forEach((o) => {
  if (calm) return;
  const L = layers(o), want = o.dataset.focus; let e = 0, rz = 0;
  const draw = () => pose(L, e, mix(58, 60, e), mix(-18, -32, e) + rz);
  const E = new Spring(0, (v) => { e = v / 100; draw(); }, 0.9, 0.86);
  setTimeout(() => { E.set(86); [L.scr, L.key, L.pcb, L.bat].forEach((l) => l.classList.toggle('dim', !l.classList.contains(want!))); }, 350);
  const Z = new Spring(0, (v) => { rz = v; draw(); }, 0.6, 0.95);
  onScroll(() => Z.set(scrollY / 24));
});

// ---------- Появление
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('[data-see]').forEach((x) => io.observe(x));

// ---------- Стекло
// Карта смещения считается от расстояния до края скруглённого прямоугольника. Приём подсмотрен у shuding/liquid-glass (MIT), код свой.
// Фильтр SVG внутри backdrop-filter умеет только Chromium, остальным достаётся обычное размытие.
const lens = (el: HTMLElement, id: string) => {
  const W = el.offsetWidth, H = el.offsetHeight, R = Math.min(parseFloat(getComputedStyle(el).borderRadius), H / 2), rim = Math.min(30, H / 2), c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!, im = x.createImageData(W, H);
  for (let j = 0, p = 0; j < H; j++) for (let i = 0; i < W; i++, p += 4) {
    const a = i + 0.5 - W / 2, b = j + 0.5 - H / 2, qx = Math.abs(a) - W / 2 + R, qy = Math.abs(b) - H / 2 + R, out = qx > 0 && qy > 0, l = Math.hypot(qx, qy) || 1;
    const d = out ? R - l : R - Math.max(qx, qy), nx = (out ? qx / l : qx > qy ? 1 : 0) * Math.sign(a), ny = (out ? qy / l : qx > qy ? 0 : 1) * Math.sign(b), f = clamp(1 - d / rim) ** 2 * 127;
    im.data[p] = 128 - nx * f; im.data[p + 1] = 128 - ny * f; im.data[p + 2] = 128; im.data[p + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  document.getElementById(id)?.closest('svg')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="${id}" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" width="${W}" height="${H}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);
  el.style.setProperty('--lens', `blur(3px) url(#${id})`);
};
const desk = $('.desk');
if (desk && !calm) {
  const isle = $('.isle', desk)!, chromium = !!(navigator as any).userAgentData?.brands?.some((b: any) => b.brand === 'Chromium');
  if (chromium && matchMedia('(hover:hover)').matches) {
    const all = () => [isle, ...$$('.chips label', desk)].forEach((g, i) => lens(g, 'lens' + i));
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); document.fonts.ready.then(all); onResize(all); } }, { rootMargin: '400px' }).observe(desk);
  }
  let a = 0, b = 0;
  const put = () => (isle.style.transform = `translate(${a}px,${b}px)`);
  const px = new Spring(0, (v) => { a = v; put(); }, 0.5, 0.5), py = new Spring(0, (v) => { b = v; put(); }, 0.5, 0.5);
  isle.addEventListener('pointerdown', (e) => {
    const x0 = e.clientX - a, y0 = e.clientY - b; isle.setPointerCapture(e.pointerId);
    const mv = (m: PointerEvent) => { const X = (desk.offsetWidth - isle.offsetWidth) / 2; px.set(clamp(m.clientX - x0, -X, X), true); py.set(clamp(m.clientY - y0, -24, desk.offsetHeight - isle.offsetHeight - 120), true); };
    const up = () => { isle.removeEventListener('pointermove', mv); px.set(0); py.set(0); };
    isle.addEventListener('pointermove', mv); isle.addEventListener('pointerup', up, { once: true }); isle.addEventListener('pointercancel', up, { once: true });
  });
}

// ---------- Демонстрации
$$('.copy').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.previousElementSibling!.textContent!); } catch { return; }
  const was = b.textContent; b.textContent = b.dataset.ok!; setTimeout(() => (b.textContent = was), 1600);
}));
$$('.d-fil').forEach((b) => {
  const hint = b.parentElement!.querySelector('.d-hint')!;
  const set = (on: boolean) => { b.setAttribute('aria-pressed', String(on)); hint.textContent = on ? b.dataset.on! : b.dataset.off!; };
  b.addEventListener('click', () => set(b.getAttribute('aria-pressed') !== 'true'));
});
$$('.d-jan').forEach((d) => {
  const inp = d.querySelector('input')!, ul = $('ul', d)!, li = $$('li', ul);
  const y = new Spring(0, (v) => (ul.style.transform = `translateY(${-v}px)`), 0.4, 0.85);
  const f = () => { const i = +inp.value; y.set(clamp(i * 40 - 180, 0, li.length * 40 + 64 - 484)); li.forEach((l, n) => l.classList.toggle('on', n === i)); inp.setAttribute('aria-valuetext', li[i].textContent!); };
  inp.addEventListener('input', f); f();
});
$$('.d-allo').forEach((d) => {
  const word = $('.w', d)!, [a, b] = d.querySelectorAll('input');
  const f = () => { word.style.fontWeight = a.value; word.style.setProperty('--rond', b.value); };
  a.addEventListener('input', f); b.addEventListener('input', f);
});
