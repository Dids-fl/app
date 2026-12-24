import type { QuadroWidget } from "./dados";

/* fora do iPhone e do Android não há widget */
const nada: { updateSnapshot(q: QuadroWidget): void; updateTimeline(l: { date: Date; props: QuadroWidget }[]): void } = { updateSnapshot() {}, updateTimeline() {} };
export default nada;
