import Image from "next/image";
import { SERVICES } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <p className="section-eyebrow">What we do</p>
          <h2 id="services-title" className="section-title">
            Drilling, testing and everything after
          </h2>
          <p className="section-lead">From the first survey to the pump on top, one team handles the whole borehole.</p>
        </div>

        <ul className="services-grid" data-reveal-group>
          {SERVICES.map((service, i) => {
            const featured = i === 0;
            const ServiceIcon = service.icon;
            return (
              <li
                key={service.slug}
                className={featured ? "service-card service-card--featured" : "service-card"}
                data-reveal-item
              >
                <div className="service-card__photo">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes={featured ? "(max-width: 600px) 90vw, 760px" : "(max-width: 600px) 90vw, 380px"}
                  />
                </div>
                <div className="service-card__body">
                  <span className="service-card__icon" aria-hidden="true">
                    <ServiceIcon size={22} weight="bold" />
                  </span>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__text">{service.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
