import { ArrowUpRight } from "lucide-react";

export default function AboutSection({ copy }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section className="about-section section-pad" id="about">
      <div className="about-copy">
        <span className="eyebrow">{copy.ourPoint}</span>
        <h2>{copy.ourTitle}</h2>
        <p>{copy.ourCopy}</p>
        <button className="text-link" onClick={scrollToTop}>
          {copy.readMore}
          <ArrowUpRight size={14} />
        </button>
      </div>
    </section>
  );
}
