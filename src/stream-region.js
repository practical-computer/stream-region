export const tagName = `stream-region`

class streamRegion extends HTMLElement { }

if (!window.customElements.get(tagName)) {
  window.customElements.define(tagName, streamRegion);
}
