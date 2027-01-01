import { useMemo, useRef } from "react";
import { PixelRatio } from "react-native";
import { WebView } from "react-native-webview";
import { mapaHtml } from "./mapaHtml";
import { POTE_URL } from "./pote";

export type Ilha = { op: object; recebe: (m: object) => void; liga: (f: (m: object) => void) => void };
/* um dedo rola a tela, dois dedos movem o mapa: é o próprio mapa que separa os gestos */
export default function Mapa({ ilha }: { ilha: Ilha }) {
  const web = useRef<{ injectJavaScript: (c: string) => void } | null>(null), html = useMemo(() => mapaHtml(ilha.op, PixelRatio.get()), [ilha]);
  return <WebView {...({ ref: web } as object)} source={{ html, baseUrl: POTE_URL }} style={{ flex: 1, backgroundColor: "transparent" }} scrollEnabled={false} javaScriptEnabled originWhitelist={["https://*", "about:*"]} setSupportMultipleWindows={false}
    onShouldStartLoadWithRequest={p => p.isTopFrame === false || p.url === POTE_URL || /^about:/i.test(p.url)} accessibilityLabel="Mapa com o trajeto"
    onMessage={e => { const m = JSON.parse(e.nativeEvent.data); if (m.pronto) ilha.liga(x => web.current?.injectJavaScript(`window.__faz(${JSON.stringify(x)});true;`)); else ilha.recebe(m); }} />;
}
