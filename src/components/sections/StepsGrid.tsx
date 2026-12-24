import SectionHead from "@/components/ui/SectionHead";
import type { Step } from "@/data/services";

type Props = { steps: Step[]; title: string; lede: string; id?: string };

/** Static step cards on an ink band (inner pages; no pin). */
export default function StepsGrid({ steps, title, lede, id = "h-steps" }: Props) {
  return (
    <section className="band dark-band" aria-labelledby={id}>
      <div className="wrap">
        <SectionHead id={id} title={title} lede={lede} />
        <ol className="grid-f steps-grid">
          {steps.map((s, i) => (
            <li key={s.title} className="card-s">
              <span className="n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
