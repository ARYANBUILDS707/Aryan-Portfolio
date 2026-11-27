/**
 * Open sky between two blocks of the continuous page (`.section-seam`,
 * height --seam-gap). Decorative and outside both sections, so anchor jumps
 * to the next section skip it and its own composition is untouched. Place
 * one between every pair of sections.
 */
export function SectionSeam() {
  return <div aria-hidden="true" className="section-seam" />;
}
