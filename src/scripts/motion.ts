import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

/* ---------- Rail: the star follows the reader ---------- */
const rail = $('[data-rail]');
const railStar = $('[data-rail-star]');
const railLinks = $$<HTMLAnchorElement>('[data-rail-link]');
const sections = railLinks.map((a) => document.querySelector<HTMLElement>(a.hash)!).filter(Boolean);
const darkSections = $$('.on-dark');

function railPosition() {
  if (!rail || !railStar || !sections.length) return { y: 0, active: -1, dark: false };
  const mid = window.innerHeight * 0.5;
  const tops = sections.map((s) => s.getBoundingClientRect().top - mid);
  let y = 0;
  let active = -1;
  if (tops[0] > 0) y = 0;
  else {
    for (let i = 0; i < tops.length; i++) {
      if (tops[i] <= 0) active = i;
    }
    const next = tops[active + 1];
    const cur = tops[active];
    const frac = next !== undefined ? Math.min(1, -cur / (next - cur)) : 0;
    y = (active + frac) / (sections.length - 1);
  }
  const dark = darkSections.some((s) => {
    const r = s.getBoundingClientRect();
    return r.top <= mid && r.bottom >= mid;
  });
  return { y: Math.min(1, y), active, dark };
}

/* ---------- Copy e-mail ---------- */
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const label = $('[data-copy-label]', btn)!;
  const status = $('[data-copy-status]');
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      label.textContent = 'Kopyalandı';
      if (status) status.textContent = `${btn.dataset.copy} panoya kopyalandı.`;
    } catch {
      if (status) status.textContent = `Kopyalanamadı. Adresi elle seçebilirsiniz: ${btn.dataset.copy}`;
    }
    window.setTimeout(() => { label.textContent = 'E-postayı kopyala'; }, 2400);
  });
});

/* ---------- Motion ---------- */
const mm = gsap.matchMedia();

mm.add(
  {
    motion: '(prefers-reduced-motion: no-preference)',
    still: '(prefers-reduced-motion: reduce)',
    wide: '(min-width: 1024px)',
  },
  (ctx) => {
    const { motion } = ctx.conditions as { motion: boolean; still: boolean; wide: boolean };

    // rail
    if (rail && railStar) {
      const railH = () => rail.getBoundingClientRect().height;
      const moveY = motion ? gsap.quickTo(railStar, 'y', { duration: 0.6, ease: 'power3.out' }) : (v: number) => gsap.set(railStar, { y: v });
      const update = () => {
        const { y, active, dark } = railPosition();
        moveY(y * railH());
        rail.classList.toggle('text-white', dark);
        rail.classList.toggle('text-navy', !dark);
        railLinks.forEach((a, i) => (i === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      };
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
    }

    if (!motion) return;

    // Intro: one orchestrated moment, the emblem settling into its sky
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
    intro
      .from('[data-plate-img]', { scale: 1.07, opacity: 0, duration: 2.2, transformOrigin: '60% 55%' }, 0)
      .from('[data-hero-mark]', { opacity: 0, scale: 0.84, rotate: -16, duration: 1.8, transformOrigin: '50% 55%' }, 0.35)
      .from('[data-hero-word]', { clipPath: 'inset(0% 50% 0% 50%)', duration: 1.4, ease: 'expo.inOut' }, 0.7)
      .from('[data-hero-word] path', { opacity: 0, y: 140, stagger: 0.06, duration: 1.1 }, 0.85)
      .from('[data-intro="rule"]', { scaleX: 0, duration: 1.2, stagger: 0.08 }, 0.9)
      .from('[data-hero-side] > :not(.rule)', { opacity: 0, y: 14, stagger: 0.08, duration: 1 }, 1.05)
      .from('#site-header nav a, #site-header [data-menu-toggle]', { opacity: 0, y: -8, stagger: 0.05, duration: 0.9 }, 1.1)
      .from('[data-hero-chevron]', { opacity: 0, y: -10, duration: 1 }, 1.4);

    // Role cards: the visual's rules and card bars draw in once
    gsap.from('[data-roles-line]', {
      scaleX: 0,
      transformOrigin: (i: number) => (i < 2 ? '0% 50%' : '100% 50%'),
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: '#ekip', start: 'top 70%', once: true },
    });
    gsap.from('[data-role-bar]', {
      scaleX: 0,
      duration: 1,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: '[data-role-bar]', start: 'top 92%', once: true },
    });
  },
);

window.addEventListener('load', () => ScrollTrigger.refresh());
