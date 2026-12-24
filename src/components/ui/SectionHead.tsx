type Props = {
  id: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** No bottom margin (when the next block sets its own spacing). */
  flush?: boolean;
  /** Align both columns to the top instead of the bottom. */
  top?: boolean;
};

/** Two-column section heading: H2 on the left, lede on the right. Stacks under 900px. */
export default function SectionHead({ id, title, lede, flush, top }: Props) {
  return (
    <div className={`shead${flush ? " flush" : ""}${top ? " top" : ""}`}>
      <h2 id={id}>{title}</h2>
      {typeof lede === "string" ? <p className="lede">{lede}</p> : lede}
    </div>
  );
}
