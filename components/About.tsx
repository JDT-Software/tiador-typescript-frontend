import Image from "next/image";
import { STATS } from "@/lib/data";
import { SectionHead } from "./SectionHead";

/** Statement paragraph, then a sticky photo beside hairline stat rows. */
export function About() {
  return (
    <section id="about" className="section field-paper" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" title="23 years of finding water" />

        <p className="statement-text" data-fade>
          With over 23 years in the drilling industry, we provide reliable and efficient drilling solutions across
          South Africa. Our team uses modern equipment to deliver quality results on every project.
        </p>

        <div className="about__grid">
          <div className="about__photo" data-reveal-img>
            <Image
              src="/images/about-rig.jpg"
              alt="Tiador's hydraulic borehole drilling rig on site"
              fill
              sizes="(max-width: 860px) 90vw, 560px"
            />
          </div>

          <dl className="stat-rows">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-row rule-top">
                <dt className="label stat-row__label">{stat.label}</dt>
                <dd
                  className="stat-row__value"
                  data-countup={stat.value}
                  data-suffix={stat.value === undefined ? undefined : stat.suffix}
                >
                  {stat.display}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
