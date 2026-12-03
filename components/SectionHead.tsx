/** The editorial section header: a hairline, a large sentence-case heading and an optional lead. */
export function SectionHead({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <header className="section-head rule-top">
      <h2 id={id} className="heading" data-lines>
        {title}
      </h2>
      {lead && <p className="lead section-head__lead">{lead}</p>}
    </header>
  );
}
