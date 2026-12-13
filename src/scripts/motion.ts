import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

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
    wide: '(min-width: 768px) and (min-aspect-ratio: 4/5)',
  },
  (ctx) => {
    const { motion, wide } = ctx.conditions as { motion: boolean; still: boolean; wide: boolean };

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

    // Smooth scrolling: wheel and trackpad glide instead of stepping section by section.
    // Touch keeps the phone's own scrolling.
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // pause while the phone menu is open, however it gets closed
    const toggle = $('[data-menu-toggle]');
    const menuWatch = new MutationObserver(() => (toggle?.getAttribute('aria-expanded') === 'true' ? lenis.stop() : lenis.start()));
    if (toggle) menuWatch.observe(toggle, { attributes: true, attributeFilter: ['aria-expanded'] });

    // Intro: the sky opens, the emblem settles, the headline rises out of its mask
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
    intro
      .from('[data-plate-img]', { scale: 1.06, opacity: 0, duration: 2.2, transformOrigin: '70% 45%' }, 0)
      .from('[data-hero-mark]', { opacity: 0, scale: 0.84, rotate: -16, duration: 1.8, transformOrigin: '50% 55%' }, 0.45)
      .from('[data-hero-word]', { clipPath: 'inset(0% 50% 0% 50%)', duration: 1.4, ease: 'expo.inOut' }, 0.8)
      .from('[data-hero-word] path', { opacity: 0, y: 140, stagger: 0.06, duration: 1.1 }, 0.95)
      .from('#site-header [data-head-item], #site-header [data-menu-toggle]', { opacity: 0, y: -10, stagger: 0.05, duration: 0.9 }, 0.2)
      .from('[data-intro="rule"]', { scaleX: 0, duration: 1.2 }, 0.35)
      .from('.hero-title .hl-m', { yPercent: 112, stagger: 0.11, duration: 1.3 }, 0.4)
      .from('[data-hero-fade]', { opacity: 0, y: 16, stagger: 0.09, duration: 1.1 }, 0.55)
      .from('[data-hero-cue] > *', { opacity: 0, y: -10, stagger: 0.08, duration: 1 }, 1.3);

    // Leaving the hero: the art sinks slower than the page and its words lift away,
    // so the hero dissolves into the mist instead of sliding off like a slide
    if (wide) {
      const leave = { trigger: '#ust', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-visual', { yPercent: 14, ease: 'none', scrollTrigger: leave });
      gsap.to('[data-hero-side], [data-hero-cue]', { y: -60, autoAlpha: 0, ease: 'none', scrollTrigger: { ...leave, end: '55% top' } });
    }

    // The sky pans slowly from the phoenix down toward the mountain while the
    // roles and the sponsor call pass over it
    gsap.fromTo('[data-sky-pan]', { yPercent: 0 }, {
      yPercent: -23,
      ease: 'none',
      scrollTrigger: { trigger: '#gok', start: 'top top', end: 'bottom bottom', scrub: true },
    });

    // Headings rise line by line out of a mask
    $$('[data-split-title]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
      gsap.from(split.lines, {
        yPercent: 105,
        duration: 1.2,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      });
    });

    $$('[data-fade]').forEach((el) => {
      gsap.from(el, { autoAlpha: 0, y: 18, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    // Role rows: each rule draws, then its words settle in
    $$('[data-role-row]').forEach((row) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 86%', once: true } });
      tl.from($('[data-role-rule]', row), { scaleX: 0, transformOrigin: '0% 50%', duration: 1.1, ease: 'expo.out' }, 0)
        .from(row.querySelectorAll(':scope > :not([data-role-rule])'), { autoAlpha: 0, x: -14, stagger: 0.07, duration: 0.9, ease: 'expo.out' }, 0.12);
    });

    return () => {
      gsap.ticker.remove(tick);
      menuWatch.disconnect();
      lenis.destroy();
    };
  },
);

window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
