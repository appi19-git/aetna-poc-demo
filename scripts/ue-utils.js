/**
 * Universal Editor helpers. On ue.da.live the page HTML carries data-aue-* (and
 * data-richtext-*) instrumentation; blocks that replace elements while decorating
 * must move it to the new element, or the editor loses track of that content.
 */

/**
 * Moves attributes from one element to another.
 * @param {Element} from the element to move attributes from
 * @param {Element} to the element to move attributes to
 * @param {string[]} [attributes] names to move (all attributes when omitted)
 */
export function moveAttributes(from, to, attributes) {
  if (!from || !to) return;
  const names = attributes || [...from.attributes].map(({ nodeName }) => nodeName);
  names.forEach((attr) => {
    const value = from.getAttribute(attr);
    if (value !== null) {
      to.setAttribute(attr, value);
      from.removeAttribute(attr);
    }
  });
}

/**
 * Moves the Universal Editor instrumentation from one element to another.
 * Does nothing outside the editor (no instrumentation attributes present).
 * @param {Element} from the element to move instrumentation from
 * @param {Element} to the element to move instrumentation to
 */
export function moveInstrumentation(from, to) {
  if (!from || !to) return;
  moveAttributes(
    from,
    to,
    [...from.attributes]
      .map(({ nodeName }) => nodeName)
      .filter((attr) => attr.startsWith('data-aue-') || attr.startsWith('data-richtext-')),
  );
}
