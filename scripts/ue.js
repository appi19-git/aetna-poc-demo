/**
 * Universal Editor support, loaded only on *.ue.da.live (see scripts.js).
 * Blocks move their own instrumentation while decorating (scripts/ue-utils.js);
 * this file keeps the page in step with edits made in the editor.
 */

const setupUEEventHandlers = () => {
  // When an image is replaced, drop the old responsive sources so the new image shows.
  document.body.addEventListener('aue:content-patch', ({ detail: { patch, request } }) => {
    let element = document.querySelector(`[data-aue-resource="${request?.target?.resource}"]`);
    if (element && element.getAttribute('data-aue-prop') !== patch.name) {
      element = element.querySelector(`[data-aue-prop="${patch.name}"]`);
    }
    if (element?.getAttribute('data-aue-type') !== 'media') return;

    const picture = element.tagName === 'IMG' ? element.closest('picture') : element;
    picture?.querySelectorAll('source').forEach((source) => source.remove());
    picture?.querySelector('img')?.removeAttribute('srcset');
  });

  // Selecting a carousel slide in the editor's content tree shows that slide.
  document.body.addEventListener('aue:ui-select', ({ detail }) => {
    const resource = detail?.resource;
    if (!resource) return;
    const element = document.querySelector(`[data-aue-resource="${resource}"]`);
    const slide = element?.closest('.carousel-slide');
    if (!slide) return;
    const block = slide.closest('.carousel');
    const index = Number(slide.dataset.slideIndex);
    block?.querySelectorAll('.carousel-slide-indicator button')[index]?.click();
  });
};

export default function initUniversalEditor() {
  setupUEEventHandlers();
}
