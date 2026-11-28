import { Pickaxe } from "lucide-react";

/*
 * Lime divider under the Contact heading (ref): a pixel dot, a line, a small
 * diamond, a pickaxe (a builder's tool, for "Let's Build"), then the same in
 * mirror. Decorative; drawn from the lime token.
 */
export function ContactDivider() {
  return (
    <div aria-hidden="true" className="contact-divider">
      <span className="contact-divider__dot" />
      <span className="contact-divider__line" />
      <span className="contact-divider__gem" />
      <Pickaxe className="contact-divider__tool" strokeWidth={2.5} />
      <span className="contact-divider__gem" />
      <span className="contact-divider__line" />
      <span className="contact-divider__dot" />
    </div>
  );
}
