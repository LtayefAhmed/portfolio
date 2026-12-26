// Runs f once the current interaction's response has been painted, so heavy work (a page-wide
// restyle, a modal opening) never delays the first visible answer to a click or a key.
export const afterPaint = (f: () => void) => requestAnimationFrame(() => setTimeout(f, 0));
