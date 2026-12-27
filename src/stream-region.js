export const tagName = `stream-region`

class StreamTarget extends HTMLElement { }

if (!window.customElements.get(tagName)) {
  window.customElements.define(tagName, StreamTarget);
}
