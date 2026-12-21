/** Thin line between sections. Draws from the centre when it scrolls in, then a spark runs along it once. */
export function SectionDivider() {
  return (
    <div aria-hidden className="container-site">
      <div data-anim="line" className="section-line" />
    </div>
  );
}
