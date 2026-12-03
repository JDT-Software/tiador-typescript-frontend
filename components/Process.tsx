import { PROCESS } from "@/lib/data";

/**
 * Stone field. A giant spread display line (like edifis.ca's "Innovation
 * thrives here"), then the four steps in hairline columns.
 */
export function Process() {
  return (
    <section id="process" className="section field-stone" aria-labelledby="process-title">
      <div className="container">
        <h2 id="process-title" className="display process__title rule-top" data-lines>
          <span className="row">From survey</span>
          <span className="row process__title-indent">to supply</span>
        </h2>

        <ol className="process-steps" data-reveal-group>
          {PROCESS.map((step) => (
            <li key={step.title} className="process-step rule-top" data-reveal-item>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
