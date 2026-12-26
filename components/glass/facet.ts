// Which "How I build" card is active. The travelling cube reads it to turn toward the card and
// light the points of the card's colour. dx and dy say where the card sits from the cube's centre
// (-1 left or above, 1 right or below).
export type FacetState = "verified" | "uncertain" | "human" | "record";
export const facet: { on: null | { state: FacetState; dx: number; dy: number } } = { on: null };
