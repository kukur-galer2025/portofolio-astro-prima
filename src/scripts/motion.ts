// Client-side motion: scroll reveal, number count-up, card spotlight and photo tilt.
// Runs on every page (re-initialised after each client-router navigation) and does nothing
// beyond revealing content when the visitor prefers reduced motion.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

const STAGGER_MS = 90;
const MAX_DELAY_MS = 540;

function revealTargets(): HTMLElement[] {
  const singles = document.querySelectorAll<HTMLElement>("[data-reveal]");
  const children = document.querySelectorAll<HTMLElement>("[data-stagger] > *");
  return [...singles, ...children];
}

function markDone(el: HTMLElement, delay: number) {
  window.setTimeout(() => {
    el.classList.add("reveal-done");
    el.style.removeProperty("--reveal-delay");
  }, delay + 950);
}

function initReveal(): () => void {
  const targets = revealTargets();
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed", "reveal-done"));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      // Elements that enter together cascade in document order.
      const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      entering.forEach((el, i) => {
        const delay = Math.min(i * STAGGER_MS, MAX_DELAY_MS);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.classList.add("is-revealed");
        markDone(el, delay);
        io.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  targets.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** Animates "12", "30+", "3.94" … from zero. The final value is already in the HTML. */
function initCountUp(): () => void {
  const els = document.querySelectorAll<HTMLElement>("[data-count]");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) return () => {};

  const frames = new Set<number>();
  const run = (el: HTMLElement) => {
    const text = el.textContent?.trim() ?? "";
    const m = text.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (!m) return;
    const target = parseFloat(m[1].replace(",", "."));
    const decimals = (m[1].split(/[.,]/)[1] ?? "").length;
    const sep = m[1].includes(",") ? "," : "."; // keep "98,81%" in Indonesian
    const suffix = m[2];
    const format = (n: number) => n.toFixed(decimals).replace(".", sep) + suffix;
    const duration = 1600;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(2, -10 * t); // easeOutExpo
      el.textContent = t === 1 ? text : format(target * eased);
      if (t < 1) frames.add(requestAnimationFrame(step));
    };
    el.textContent = format(0);
    frames.add(requestAnimationFrame(step));
  };

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        run(e.target as HTMLElement);
        io.unobserve(e.target);
      }),
    { threshold: 0.6 }
  );
  els.forEach((el) => io.observe(el));
  return () => {
    io.disconnect();
    frames.forEach(cancelAnimationFrame);
  };
}

/** Endless decorative animations only run while they're near the viewport. */
const ENDLESS = ".blob, .marquee-track, .glow-pulse, .animate-float, .dot-ping, .animate-ping";
function initOffscreenPause(): () => void {
  if (reduceMotion.matches || !("IntersectionObserver" in window)) return () => {};
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)),
    { rootMargin: "80px" }
  );
  document.querySelectorAll(ENDLESS).forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** Cursor-following glow on `.spotlight` cards (one delegated listener). */
function onPointerMove(e: PointerEvent) {
  const target = e.target as Element | null;
  const card = target?.closest<HTMLElement>(".spotlight");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Gentle 3D tilt on `[data-tilt]` elements. */
function initTilt(): () => void {
  if (reduceMotion.matches || !finePointer.matches) return () => {};
  const cleanups: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    const max = Number(el.dataset.tilt) || 6;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${x * max * 2}deg`);
      el.style.setProperty("--rx", `${-y * max * 2}deg`);
    };
    const leave = () => {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    });
  });
  return () => cleanups.forEach((fn) => fn());
}

let teardown: (() => void)[] = [];

document.addEventListener("pointermove", onPointerMove, { passive: true });

document.addEventListener("astro:page-load", () => {
  teardown = [initReveal(), initCountUp(), initTilt(), initOffscreenPause()];
});

document.addEventListener("astro:before-swap", () => {
  teardown.forEach((fn) => fn());
  teardown = [];
});
