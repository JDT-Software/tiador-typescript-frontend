import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Motion rules (see .ux-profile.md):
 * - UI chrome (buttons, drawer, tooltips) is CSS on the 100-300ms tokens.
 * - Marketing reveals are the profile exception: headline lines rise out of
 *   their masks, photos open with a clip, the statement band is scrubbed by
 *   scroll. They run once, never block input, use ease-out only.
 * - Small items still use 8px fades with a 30ms stagger capped at 200ms.
 * - With prefers-reduced-motion nothing moves: content is simply there.
 */
export const MOTION = {
  duration: 0.3,
  ease: "power2.out",
  stagger: 0.03,
  staggerCap: 0.2,
  countUp: 0.8,
  /** Marketing reveals (profile exception). */
  reveal: 1,
  revealEase: "expo.out",
  lineStagger: 0.08,
  /** Section blocks that follow a headline: fade length, and how far they
   *  overlap the end of the line reveal. */
  fade: 0.6,
  fadeOverlap: 0.6,
} as const;

/** delay(i) = clamp(0, 200ms, i * 30ms): long lists don't turn into a slow cascade. */
const capStagger = gsap.utils.clamp(0, MOTION.staggerCap);
const cappedStagger = (i: number) => capStagger(i * MOTION.stagger);

let registered = false;

function register() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ duration: MOTION.duration, ease: MOTION.ease });
  registered = true;
}

const once = (trigger: Element, start = "top 85%") => ({ trigger, start, once: true });

/**
 * Wires up every animation inside `scope`, driven by data attributes so the
 * markup stays in server components:
 * - `data-lines`: SplitText splits the heading (or each `.row` in it) into the
 *   lines that actually render, and each line rises out of its own mask
 * - `data-fade`: fades up 8px
 * - `data-reveal-img`: the photo slides up into its (clipping) frame
 * - `data-reveal-group` > `data-reveal-item`: each fades up as it enters, batched
 * - `data-spread`: the two words travel apart and the rule draws, on scroll
 * - `data-parallax`: a full-bleed photo drifts slower than the page
 * - `data-countup="98" data-suffix="%"`: counts up from 0
 *
 * Returns a cleanup that reverts everything (safe under React strict mode).
 */
export function initMotion(scope: HTMLElement): () => void {
  register();
  const mm = gsap.matchMedia(scope);

  // One scoped query function: nothing outside <main> can be matched.
  const q = gsap.utils.selector(scope);

  mm.add("(prefers-reduced-motion: no-preference)", (_context, contextSafe) => {
    // Each headline gets a timeline: its lines rise, then the section's
    // [data-fade] blocks follow, overlapping the end of the lines (a timeline
    // instead of chained delays, so the order holds on any duration).
    const sequenced = new Set<Element>();
    q("[data-lines]").forEach((heading) => {
      const section = heading.closest("section");
      const fades = section
        ? gsap.utils.toArray<Element>("[data-fade]", section).filter((el) => !sequenced.has(el))
        : [];
      fades.forEach((el) => sequenced.add(el));

      // Forced breaks live in .row spans; split each so they stay separate.
      const rows = gsap.utils.toArray<HTMLElement>(".row", heading);

      // autoSplit re-splits after fonts load or the width changes; the
      // timeline is rebuilt in onSplit and returned so SplitText reverts the
      // old one and syncs progress. aria "none": the lines stay as readable
      // text, because aria-label on a <span> is ignored by many readers.
      // The split is reverted with the matchMedia context.
      SplitText.create(rows.length ? rows : heading, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        tag: "span",
        aria: "none",
        autoSplit: true,
        onSplit(self) {
          // ScrollTrigger on the timeline itself, never on its children.
          const tl = gsap.timeline({
            defaults: { duration: MOTION.reveal, ease: MOTION.revealEase, stagger: MOTION.lineStagger },
            scrollTrigger: once(heading, "top 90%"),
          });
          tl.addLabel("lines").from(self.lines, { yPercent: 105 }, "lines");
          if (fades.length) {
            tl.addLabel("fades", `-=${MOTION.fadeOverlap}`).from(
              fades,
              { autoAlpha: 0, y: 8, duration: MOTION.fade },
              "fades",
            );
          }
          return tl;
        },
      });
    });

    // Fades with no headline in their section reveal on their own.
    q("[data-fade]").forEach((el) => {
      if (sequenced.has(el)) return;
      gsap.from(el, { autoAlpha: 0, y: 8, duration: 0.6, scrollTrigger: once(el, "top 90%") });
    });

    // The photo slides up inside its frame (which clips it), so the stone
    // background reads as a wipe from the bottom. Transform only: animating
    // clip-path would repaint the whole photo every frame. clearProps hands
    // the transform back to CSS so the hover zoom works afterwards.
    q("[data-reveal-img]").forEach((frame) => {
      const img = frame.querySelector("img");
      if (!img) return;
      gsap.from(img, {
        yPercent: 100,
        duration: MOTION.reveal + 0.1,
        ease: MOTION.revealEase,
        clearProps: "transform",
        scrollTrigger: once(frame),
      });
    });

    // One trigger per item, batched: a tall list (services, 9 rows) reveals
    // each row as it actually scrolls into view, and rows that enter
    // together (the 4 process columns) share one stagger. The callback runs
    // after setup, so contextSafe keeps its tweens in this context for cleanup.
    const revealBatch = contextSafe!((batch: Element[]) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, stagger: cappedStagger, overwrite: true }),
    ) as ScrollTrigger.BatchCallback;
    q("[data-reveal-group]").forEach((group) => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal-item]", group);
      gsap.set(items, { autoAlpha: 0, y: 8 });
      ScrollTrigger.batch(items, { start: "top 90%", once: true, onEnter: revealBatch });
    });

    q("[data-spread]").forEach((line: HTMLElement) => {
      const band = line.parentElement ?? line;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: band, start: "top 80%", end: "center 50%", scrub: 0.6 },
      });
      // All three run together across the scroll range ("<" = with the previous).
      tl.from(line.querySelector("[data-spread-left]"), { xPercent: 40 })
        .from(line.querySelector("[data-spread-right]"), { xPercent: -40 }, "<")
        .from(line.querySelector("[data-spread-rule]"), { scaleX: 0 }, "<");
    });

    q("[data-parallax]").forEach((img: HTMLElement) => {
      const band = img.parentElement ?? img;
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.14 },
        {
          yPercent: 6,
          scale: 1.14,
          ease: "none",
          scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    const counters: HTMLElement[] = q("[data-countup]");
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
        scrollTrigger: once(el, "top 90%"),
      });
    });

    // gsap reverts its own tweens; the text we wrote by hand is put back here.
    // Web fonts can land after ScrollTrigger first measured the page; the
    // display headings change height when they do, so re-measure once. The
    // flag stops a late promise from touching a reverted context.
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      counters.forEach((el, i) => (el.textContent = finalText[i]));
    };
  });

  return () => mm.revert();
}
