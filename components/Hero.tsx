import Image from "next/image";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="hero__photo"
        src="/images/hero.jpg"
        alt=""
        fill
        sizes="100vw"
        priority
        style={{ objectFit: "cover" }}
      />
      <div className="container">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title" data-reveal="hero">
            Clean water for your property, your business, your future
          </h1>
          <p className="hero__lead" data-reveal="hero">
            Expert borehole drilling across South Africa. We don&apos;t just find water, we deliver certainty.
          </p>
          <div className="hero__actions" data-reveal="hero">
            <a href="#contact" className="btn btn-primary">
              Get a quote
            </a>
            <a href="#services" className="btn btn-ghost">
              See our services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
