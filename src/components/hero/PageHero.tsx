import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";

type Props = {
  breadcrumbs: Crumb[];
  title: React.ReactNode;
  lede: React.ReactNode;
  /** Buttons under the lede. */
  children?: React.ReactNode;
  /** Right-hand visual: renders the split layout (stacks under 900px). */
  visual?: React.ReactNode;
  /** Gives the text more of the width than the visual. */
  wideText?: boolean;
};

/** Inner-page hero: breadcrumb, H1, lede, actions; optional visual on the right. */
export default function PageHero({ breadcrumbs, title, lede, children, visual, wideText }: Props) {
  const text = (
    <div>
      <Breadcrumbs items={breadcrumbs} />
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      {children && <div className="acts">{children}</div>}
    </div>
  );
  return (
    <header className="ph">
      <div className={`wrap${visual ? " ph-split" : ""}${wideText ? " wide-text" : ""}`}>
        {text}
        {visual && <div className="ph-vis">{visual}</div>}
      </div>
    </header>
  );
}
