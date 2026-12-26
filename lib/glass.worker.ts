// Computes the breaking-glass sound off the main thread, so a click is never kept waiting for it.
import { glassBreak } from "./glass";

addEventListener("message", (e: MessageEvent<number>) => {
  const [l, r] = glassBreak(e.data);
  (self as unknown as { postMessage(m: unknown, t: Transferable[]): void }).postMessage([l, r], [l.buffer, r.buffer]);
});
