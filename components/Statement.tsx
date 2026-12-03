import Image from "next/image";

/**
 * Full-bleed photo with one display line spread across the grid, after
 * edifis.ca's "Push ideas → forward". On scroll the two words travel apart
 * and the rule between them draws in (lib/motion.ts, data-spread).
 */
export function Statement() {
  return (
    <section className="statement field-ink" aria-label="We find water">
      <Image
        className="statement__photo"
        src="/images/hero.jpg"
        alt=""
        fill
        sizes="100vw"
        data-parallax
      />
      <p className="display statement__line" data-spread aria-hidden="true">
        <span data-spread-left>We find</span>
        <span className="statement__rule" data-spread-rule />
        <span data-spread-right>water</span>
      </p>
      <p className="visually-hidden">We find water.</p>
    </section>
  );
}
