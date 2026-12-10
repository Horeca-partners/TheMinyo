// The block that opens a section: a small label, then an optional title and
// line of text, with an optional action (such as a link) on the right.
export default function SectionIntro({ eyebrow, title, text, action }) {
  return (
    <div className="section-intro">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        {title && <h1>{title}</h1>}
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}
