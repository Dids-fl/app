import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import { ESCONDIDA } from "../nucleo/escondida";
import { assinaPonte, chegouDaPonte, ligaPonte, querPonte } from "./pedidos";
import { doPote, POTE_URL } from "./pote";

/* um navegador sem tela: fica fora de vista e só faz contas. O endereço é o do Pote para alcançar os dados da versão antiga */
const HTML = `<!doctype html><meta charset="utf-8"><script>(()=>{const sai=m=>window.ReactNativeWebView.postMessage(JSON.stringify(m));window.__entra=(()=>{${ESCONDIDA.replace(/<\/script/gi, "<\\/script")}})()(sai);sai({pronta:1});})()</script>`;

export default function Ponte() {
  const quer = useSyncExternalStore(assinaPonte, querPonte, querPonte), web = useRef<{ injectJavaScript: (c: string) => void } | null>(null), [vez, setVez] = useState(0);
  const caiu = () => { ligaPonte(null); setVez(v => v + 1); };
  useEffect(() => () => ligaPonte(null), []);
  if (!quer) return null;
  return (
    <View style={st.fora} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <WebView key={vez} {...({ ref: web } as object)} source={{ html: HTML, baseUrl: POTE_URL }} javaScriptEnabled domStorageEnabled geolocationEnabled originWhitelist={["https://*", "about:*"]}
        onShouldStartLoadWithRequest={p => doPote(p.url) || /^about:/i.test(p.url)} setSupportMultipleWindows={false}
        onMessage={e => { const m = JSON.parse(e.nativeEvent.data); if (m.pronta) ligaPonte(t => web.current?.injectJavaScript(`window.__entra(${t.replace(/[\u2028\u2029]/g, "")});true;`)); else chegouDaPonte(m); }}
        onContentProcessDidTerminate={caiu} onRenderProcessGone={caiu} />
    </View>
  );
}
const st = StyleSheet.create({ fora: { position: "absolute", left: 0, top: 0, width: 1, height: 1, opacity: 0.01, overflow: "hidden" } });
