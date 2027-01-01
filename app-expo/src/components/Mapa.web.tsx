import { createElement, useEffect, useMemo, useRef } from "react";
import type { Ilha } from "./Mapa";
import { mapaHtml } from "./mapaHtml";

/* no computador (só para testes), o mapa fica numa moldura */
export default function Mapa({ ilha }: { ilha: Ilha }) {
  const ref = useRef<HTMLIFrameElement | null>(null), html = useMemo(() => mapaHtml(ilha.op, 2), [ilha]);
  useEffect(() => {
    const ouve = (e: MessageEvent) => { if (e.source !== ref.current?.contentWindow || !e.data?.mapa) return; const m = JSON.parse(e.data.mapa); if (m.pronto) ilha.liga(x => ref.current?.contentWindow?.postMessage(JSON.parse(JSON.stringify(x)), "*")); else ilha.recebe(m); };
    window.addEventListener("message", ouve); return () => window.removeEventListener("message", ouve);
  }, [ilha]);
  // eslint-disable-next-line react-hooks/refs -- é só entregue ao elemento, sem ser lida
  return createElement("iframe", { ref, srcDoc: html, title: "Mapa", style: { border: 0, width: "100%", height: "100%", background: "transparent" } });
}
