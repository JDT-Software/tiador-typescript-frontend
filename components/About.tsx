import Image from "next/image";
import { STATS } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__text">
          <div>
            <p className="section-eyebrow">About us</p>
            <h2 id="about-title" className="section-title">
              23 years of finding water
            </h2>
          </div>
          <p>
            With over 23 years in the drilling industry, we provide reliable and efficient drilling solutions across
            South Africa.
          </p>
          <p>Our team uses modern equipment to deliver quality results on every project.</p>

          <dl className="stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat">
                <dt className="stat__label">{stat.label}</dt>
                <dd
                  className="stat__value"
                  data-countup={stat.value}
                  data-suffix={stat.value === undefined ? undefined : stat.suffix}
                >
                  {stat.display}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about__photo">
          <Image
            src="/images/about-rig.jpg"
            alt="Tiador's hydraulic borehole drilling rig on site"
            fill
            sizes="(max-width: 860px) 90vw, 540px"
          />
        </div>
      </div>
    </section>
  );
}
