// Efectos del sitio. Se vuelven a ejecutar en cada navegación (cambio de idioma).
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => window.matchMedia('(pointer: fine)').matches;

let cleanups: Array<() => void> = [];
const on = <K extends keyof WindowEventMap>(t: Window, ev: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
  t.addEventListener(ev, fn as EventListener, opts);
  cleanups.push(() => t.removeEventListener(ev, fn as EventListener));
};

function formatNumber(n: number, lang: string) {
  return n.toLocaleString(lang === 'en' ? 'en-US' : 'es-CL');
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const lang = el.dataset.lang ?? document.documentElement.lang;
  if (reduce()) { el.textContent = prefix + formatNumber(target, lang) + suffix; return; }
  const start = performance.now();
  const dur = 1600;
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = prefix + formatNumber(Math.round(target * eased), lang) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
      io.unobserve(el);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());
}

function setupTyping() {
  const box = document.querySelector<HTMLElement>('[data-roles]');
  const out = box?.querySelector<HTMLElement>('.typed');
  if (!box || !out || reduce()) return;
  const roles: string[] = JSON.parse(box.dataset.roles || '[]');
  let i = 0, j = roles[0].length, deleting = true, timer = 0;
  const tick = () => {
    const word = roles[i];
    j += deleting ? -1 : 1;
    out.textContent = word.slice(0, j);
    let wait = deleting ? 35 : 70;
    if (!deleting && j === word.length) { deleting = true; wait = 1800; }
    else if (deleting && j === 0) { deleting = false; i = (i + 1) % roles.length; wait = 300; }
    timer = window.setTimeout(tick, wait);
  };
  timer = window.setTimeout(tick, 2200);
  cleanups.push(() => clearTimeout(timer));
}

function setupPointer() {
  if (!fine() || reduce()) return;
  const root = document.documentElement;
  on(window, 'pointermove', (e) => {
    root.style.setProperty('--mx', e.clientX + 'px');
    root.style.setProperty('--my', e.clientY + 'px');
    const t = e.target as HTMLElement;
    const spot = t.closest?.('.spot') as HTMLElement | null;
    if (spot) {
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--x', e.clientX - r.left + 'px');
      spot.style.setProperty('--y', e.clientY - r.top + 'px');
    }
  }, { passive: true });

  document.querySelectorAll<HTMLElement>('.tilt').forEach((card) => {
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    };
    const leave = () => { card.style.transform = ''; };
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
  });

  document.querySelectorAll<HTMLElement>('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

function setupScroll() {
  const nav = document.querySelector<HTMLElement>('.nav');
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.links a')];
  const sections = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute('href')!)).filter(Boolean) as HTMLElement[];
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    nav?.style.setProperty('--p', String(max > 0 ? scrollY / max : 0));
    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === current));
  };
  update();
  on(window, 'scroll', update, { passive: true });
}

function setupTheme() {
  const btn = document.getElementById('theme');
  btn?.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = dark ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch {}
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reduce()) doc.startViewTransition(apply); else apply();
  });
}

function setupCopy() {
  document.querySelectorAll<HTMLAnchorElement>('[data-copy]').forEach((a) => {
    a.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(a.dataset.copy!);
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = a.dataset.copied || 'OK';
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 1800);
      } catch {}
    });
  });
}

function setupLightbox() {
  const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
  if (!dlg) return;
  const img = dlg.querySelector('img')!;
  const cap = dlg.querySelector('p')!;
  document.querySelectorAll<HTMLButtonElement>('.zoom').forEach((b) => {
    b.addEventListener('click', () => {
      img.src = b.dataset.src || '';
      img.alt = b.dataset.caption || '';
      cap.textContent = b.dataset.caption || '';
      dlg.showModal();
    });
  });
  dlg.querySelector('.lb-close')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}

let started = false;
function init() {
  started = true;
  cleanups.forEach((c) => c());
  cleanups = [];
  document.documentElement.classList.add('js');
  setupReveal();
  setupTyping();
  setupPointer();
  setupScroll();
  setupTheme();
  setupCopy();
  setupLightbox();
}

document.addEventListener('astro:page-load', init);
// Respaldo: si el enrutador no dispara el evento (por ejemplo, en un entorno embebido), inicia igual.
if (document.readyState !== 'loading') setTimeout(() => { if (!started) init(); }, 300);
else document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (!started) init(); }, 300));
// Mantiene el tema elegido al cambiar de idioma.
document.addEventListener('astro:after-swap', () => {
  try {
    const t = localStorage.getItem('theme');
    if (t) document.documentElement.dataset.theme = t;
  } catch {}
  document.documentElement.classList.add('js');
});
