import { FAQPageSchema } from "@/components/StructuredData";
import { Arrow } from "@/components/home/icons";
import { keepHyphens } from "@/components/home/text";

type Props = {
  eyebrow: string;
  questions: { q: string; a: string }[];
};

/** A way in's FAQ, every answer visible, with its FAQPage JSON-LD. */
export default function PathFaq({ eyebrow, questions }: Props) {
  return (
    <>
      <FAQPageSchema questions={questions} />
      <section id="faq" className="hv2-sec hv2-faq" aria-labelledby="pth-faq-title">
        <div className="hv2-wrap hv2-faq__grid">
          <div className="hv2-faq__intro">
            <p className="hv2-eyebrow">{eyebrow}</p>
            <h2 className="hv2-h2" id="pth-faq-title">
              Honest <em>answers.</em>
            </h2>
            <p className="hv2-lead">What people ask before they download.</p>
            <a className="hv2-textlink hv2-faq__all" href="/faq">
              Read the full FAQ <Arrow width={16} />
            </a>
          </div>
          <div className="hv2-faq__list">
            {questions.map((item) => (
              <div key={item.q} className="hv2-qa">
                <h3>{item.q}</h3>
                <p>{keepHyphens(item.a)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
