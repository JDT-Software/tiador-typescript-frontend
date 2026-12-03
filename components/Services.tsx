import Image from "next/image";
import { SERVICES } from "@/lib/data";
import { SectionHead } from "./SectionHead";

/** Editorial index: one hairline row per service, title | text | photo. */
export function Services() {
  return (
    <section id="services" className="section field-paper" aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          id="services-title"
          title="Drilling, testing and everything after"
          lead="From the first survey to the pump on top, one team handles the whole borehole."
        />

        <ul className="service-list" data-reveal-group>
          {SERVICES.map((service) => (
            <li key={service.slug} className="service-row" data-reveal-item>
              <h3 className="service-row__title">{service.title}</h3>
              <p className="service-row__text">{service.description}</p>
              {/* Greyscale at rest; the colour copy cross-fades in on hover
                  (opacity only). Same src and sizes, so it is one download. */}
              <span className="service-row__img">
                <Image className="is-grey" src={service.image} alt="" fill sizes="(max-width: 760px) 40vw, 200px" />
                <Image className="is-colour" src={service.image} alt="" fill sizes="(max-width: 760px) 40vw, 200px" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
