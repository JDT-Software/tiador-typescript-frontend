import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Motion rules for the whole site (from the UX audit):
 * - only transform and opacity animate (autoAlpha = opacity + visibility)
 * - UI transitions are 0.1–0.3s, ease-out on enter; no back/elastic/bounce
 * - list stagger is at most 0.03s per item
 * - with prefers-reduced-motion nothing moves: content is simply there
 *
 * The count-up is the one longer tween. It animates a number, not layout,
 * and at 0.3s it would be over before anyone saw it.
 */
export const MOTION = {
  duration: 0.3,
  ease: "power2.out",
  stagger: 0.03,
  heroStep: 0.08,
  countUp: 0.8,
} as const;

let registered = false;

function register() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ duration: MOTION.duration, ease: MOTION.ease });
  registered = true;
}

/**
 * Wires up every animation inside `scope`, driven by data attributes so the
 * markup stays in server components:
 * - `data-reveal="hero"`: fades up in document order on load
 * - `data-reveal-group` > `data-reveal-item`: fades up, staggered, on scroll
 * - `data-countup="98" data-suffix="%"`: counts up from 0 on scroll
 *
 * Returns a cleanup that reverts everything (safe under React strict mode).
 */
export function initMotion(scope: HTMLElement): () => void {
  register();
  const mm = gsap.matchMedia(scope);

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(scope.querySelectorAll("[data-reveal='hero']"), {
      autoAlpha: 0,
      y: 16,
      stagger: MOTION.heroStep,
    });

    scope.querySelectorAll("[data-reveal-group]").forEach((group) => {
      gsap.from(group.querySelectorAll("[data-reveal-item]"), {
        autoAlpha: 0,
        y: 12,
        stagger: MOTION.stagger,
        scrollTrigger: { trigger: group, start: "top 85%", once: true },
      });
    });

    const counters = Array.from(scope.querySelectorAll<HTMLElement>("[data-countup]"));
    const finalText = counters.map((el) => el.textContent);
    counters.forEach((el) => {
      const target = Number(el.dataset.countup);
      const suffix = el.dataset.suffix ?? "";
      const counter = { n: 0 };
      el.textContent = `0${suffix}`;
      gsap.to(counter, {
        n: target,
        duration: MOTION.countUp,
        ease: "power1.out",
        snap: { n: 1 },
        onUpdate: () => {
          el.textContent = `${counter.n}${suffix}`;
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    // gsap reverts its own tweens; the text we wrote by hand is put back here.
    return () => counters.forEach((el, i) => (el.textContent = finalText[i]));
  });

  return () => mm.revert();
}
