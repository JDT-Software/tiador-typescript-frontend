import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { NAV_LINKS } from "@/lib/site";

/** Forced line breaks; lib/motion.ts splits whatever lines actually render. */
const HEADLINE = ["Clean water,", "drilled with", "certainty."];

export function Hero() {
  return (
    <section className="hero field-ink" aria-labelledby="hero-title">
      <Image className="hero__photo" src="/images/gallery/project-3.jpg" alt="" fill sizes="100vw" priority />

      <div className="container hero__inner">
        <div className="hero__top">
          <h1 id="hero-title" className="display hero__title" data-lines>
            {HEADLINE.map((line) => (
              <span key={line} className="row">
                {line}
              </span>
            ))}
          </h1>
        </div>

        <div className="hero__bottom rule-top" data-fade>
          <div className="hero__intro">
            <p className="lead">
              Expert borehole drilling across South Africa, for your property, your business and your future. We
              don&apos;t just find water, we deliver certainty.
            </p>
            <a href="#contact" className="btn btn-primary">
              <span className="icon-label">Get a quote</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <nav className="hero__index" aria-label="On this page">
            <ul className="index-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
