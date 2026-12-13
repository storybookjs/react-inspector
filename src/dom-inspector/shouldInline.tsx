const TEXT_NODE_MAX_INLINE_CHARS = 80;

export const shouldInline = (data) =>
  // A shadow host always has expandable content in its shadow root,
  // even when it has no light-DOM children.
  !data.shadowRoot &&
  (data.childNodes.length === 0 ||
    (data.childNodes.length === 1 &&
      data.childNodes[0].nodeType === Node.TEXT_NODE &&
      data.textContent.length < TEXT_NODE_MAX_INLINE_CHARS));
