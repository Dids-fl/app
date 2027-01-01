import { File, Paths } from "expo-file-system";
import { useEffect, useState } from "react";
import { AccessibilityInfo, Animated, StyleSheet, View, type DimensionValue, type ViewStyle } from "react-native";
import type { Aba } from "./pote";

/* O desenho de cada aba enquanto a página carrega: os mesmos blocos, nos mesmos lugares da tela pronta, para nada pular quando ela chega.
   As medidas vêm da página (margem 21, canto 21): se uma aba mudar de forma lá, mude aqui também */

/* quem nunca passou do cadastro vê o esqueleto da abertura, e não o do Início. A marca é um arquivo vazio no celular */
const marca = () => new File(Paths.document, "pote-entrou");
let entrou: boolean | null = null;
const jaEntrou = () => {
  if (entrou === null) try { entrou = marca().exists; } catch { entrou = false; }
  return entrou;
};
export function marcaEntrada(sim: boolean) {
  if (jaEntrou() === sim) return;
  entrou = sim;
  try { if (sim) marca().create({ overwrite: true }); else marca().delete(); } catch { /* sem a marca, só muda o desenho de espera */ }
}

/* respira devagar; com movimento reduzido, fica parado */
function usePulso(ativo: boolean) {
  const [v] = useState(() => new Animated.Value(1));
  const [calmo, setCalmo] = useState(true);
  useEffect(() => {
    let vivo = true;
    AccessibilityInfo.isReduceMotionEnabled().then(r => { if (vivo) setCalmo(r); }).catch(() => {});
    return () => { vivo = false; };
  }, []);
  useEffect(() => {
    if (calmo || !ativo) return;
    const a = Animated.loop(Animated.sequence([0.45, 1].map(toValue => Animated.timing(v, { toValue, duration: 700, useNativeDriver: true }))));
    a.start();
    return () => { a.stop(); v.setValue(1); };
  }, [ativo, calmo, v]);
  return v;
}

export default function Esqueleto({ aba, escuro, topo, ativo }: { aba: Aba; escuro: boolean; topo: number; ativo: boolean }) {
  const opacity = usePulso(ativo);
  const osso = escuro ? "#2E2E2E" : "#E4E4E4", cartao = escuro ? "#1E1E1E" : "#FFFFFF";
  /* B: um bloco; T: uma linha de texto; K: um cartão com coisas dentro */
  const B = ({ w = "100%", h, r = 21, s }: { w?: DimensionValue; h: number; r?: number; s?: ViewStyle }) => <View style={[{ width: w, height: h, borderRadius: r, backgroundColor: osso }, s]} />;
  const T = ({ w, h = 16, s }: { w: DimensionValue; h?: number; s?: ViewStyle }) => B({ w, h, r: 5, s });
  const K = ({ h, s, children }: { h?: number; s?: ViewStyle; children?: React.ReactNode }) => <View style={[{ height: h, borderRadius: 21, backgroundColor: cartao, padding: 21, overflow: "hidden" }, s]}>{children}</View>;
  const pessoa = (i: number) => <View key={i} style={[st.lin, { height: 55 }]}>{T({ w: 21 })}{B({ w: 48, h: 48, r: 24 })}<View style={st.vao}>{T({ w: "65%" })}</View>{T({ w: 55 })}</View>;

  const telas: Record<Aba | "abertura", () => React.ReactNode> = {
    abertura: () => <>
      {T({ w: 89, h: 34 })}
      {T({ w: "68%", h: 21, s: { marginTop: 55 } })}
      {T({ w: "92%", s: { marginTop: 13 } })}
      {T({ w: "55%", s: { marginTop: 8 } })}
      <View style={[st.vao, st.cena]}>{B({ w: 178, h: 144, r: 72 })}{B({ w: 84, h: 122 })}</View>
      {B({ h: 55 })}
      {B({ h: 55, s: { marginTop: 8, marginBottom: 34 } })}
    </>,
    inicio: () => <>
      {B({ h: 179 })}
      {K({ h: 319, s: { marginTop: 13 }, children: <>
        {T({ w: 110 })}
        <View style={[st.lin, { marginTop: 21, height: 55 }]}>{B({ w: 52, h: 52, r: 26 })}<View style={st.vao}>{T({ w: "60%", h: 21 })}{T({ w: "85%", s: { marginTop: 8 } })}</View></View>
        {[21, 8, 8].map((marginTop, i) => <View key={i}>{B({ h: i ? 48 : 52, s: { marginTop } })}</View>)}
      </> })}
      <View style={[st.lin, { marginTop: 8, gap: 8 }]}>{[0, 1, 2].map(i => <View key={i} style={st.vao}>{K({ h: 126, s: st.meio, children: <>{B({ w: 48, h: 48, r: 24 })}{T({ w: 55, s: { marginTop: 13 } })}</> })}</View>)}</View>
      {T({ w: 110, h: 21, s: { marginTop: 34 } })}
    </>,
    treino: () => <>
      {T({ w: 196, h: 34, s: { marginTop: 24 } })}
      {K({ h: 86, s: { marginTop: 25, padding: 5, flexDirection: "row", gap: 5 }, children: <>{B({ w: "23%", h: 76, r: 16 })}{[0, 1, 2].map(i => <View key={i} style={[st.vao, st.meio]}>{B({ w: 21, h: 21, r: 8 })}{T({ w: 55, h: 13, s: { marginTop: 8 } })}</View>)}</> })}
      {K({ h: 206, s: { marginTop: 21 }, children: <>{T({ w: 89 })}{T({ w: "60%", h: 26, s: { marginTop: 13 } })}{T({ w: "75%", s: { marginTop: 13 } })}{B({ h: 52, s: { marginTop: 21 } })}</> })}
      {T({ w: 144, h: 21, s: { marginTop: 21 } })}
      {K({ s: { marginTop: 13, paddingVertical: 8 }, children: [0, 1, 2].map(i => <View key={i} style={[st.lin, { height: 64 }]}><View style={st.vao}>{T({ w: "55%" })}{T({ w: "80%", h: 13, s: { marginTop: 8 } })}</View>{B({ w: 34, h: 34, r: 17 })}</View>) })}
    </>,
    amigos: () => <>
      {T({ w: 178, h: 21 })}
      {T({ w: 144, s: { marginTop: 8 } })}
      {K({ h: 60, s: { marginTop: 23, padding: 6, flexDirection: "row" }, children: B({ w: "50%", h: 48, r: 16 }) })}
      {T({ w: 89, h: 21, s: { marginTop: 27 } })}
      {B({ h: 246, s: { marginTop: 13 } })}
      <View style={[st.meio, { marginTop: 13 }]}>{T({ w: 153, h: 8 })}</View>
      {T({ w: "62%", h: 21, s: { marginTop: 21 } })}
      {K({ s: { marginTop: 13, paddingVertical: 8, paddingHorizontal: 13 }, children: [0, 1, 2, 3].map(pessoa) })}
    </>,
    calorias: () => <>
      {T({ w: 178, h: 34 })}
      <View style={[st.lin, { marginTop: 21, height: 142, justifyContent: "center", gap: 26 }]}>
        <View style={{ width: 142, height: 142, borderRadius: 71, borderWidth: 13, borderColor: osso }} />
        <View style={{ flex: 1, gap: 8 }}>{[0, 1, 2].map(i => <View key={i} style={st.lin}>{B({ w: 42, h: 42, r: 21 })}<View style={st.vao}>{T({ w: "80%" })}</View></View>)}</View>
      </View>
      {B({ h: 52, s: { marginTop: 8 } })}
      {B({ h: 52, r: 26, s: { marginTop: 21 } })}
      {K({ h: 160, s: { marginTop: 38, paddingHorizontal: 13, paddingVertical: 16 }, children: <>{T({ w: "85%" })}<View style={[st.lin, { marginTop: 18, gap: 5 }]}>{[0, 1, 2, 3, 4].map(i => <View key={i} style={st.vao}>{B({ h: 68 })}</View>)}</View></> })}
      {T({ w: 178, h: 21, s: { marginTop: 21 } })}
      {[13, 8, 8].map((marginTop, i) => <View key={i}>{K({ h: 63, s: { marginTop }, children: T({ w: "40%", h: 21 }) })}</View>)}
    </>,
    perfil: () => <>
      <View style={[st.lin, { height: 72 }]}>{B({ w: 72, h: 72, r: 36 })}<View style={st.vao}>{T({ w: 110, h: 34 })}{T({ w: 89, s: { marginTop: 8 } })}</View>{B({ w: 48, h: 48, r: 24 })}</View>
      <View style={[st.lin, { marginTop: 21, gap: 8 }]}>{[0, 1, 2].map(i => <View key={i} style={st.vao}>{K({ h: 74, s: { padding: 13 }, children: <>{T({ w: 55, h: 21 })}{T({ w: 72, h: 13, s: { marginTop: 8 } })}</> })}</View>)}</View>
      {K({ h: 185, s: { marginTop: 13 }, children: <>{T({ w: 128, h: 21 })}<View style={[st.lin, { marginTop: 26, gap: 5 }]}>{[0, 1, 2, 3, 4, 5, 6].map(i => <View key={i} style={st.vao}>{B({ h: 55, r: 13 })}</View>)}</View>{T({ w: "65%", s: { marginTop: 13 } })}</> })}
      {K({ h: 322, s: { marginTop: 21 }, children: <>{T({ w: 128, h: 21 })}{T({ w: 110, s: { marginTop: 21 } })}{T({ w: 110, h: 34, s: { marginTop: 13 } })}{B({ h: 144, r: 13, s: { marginTop: 21 } })}</> })}
    </>,
  };
  const qual = aba === "inicio" && !jaEntrou() ? "abertura" : aba;
  return (
    <Animated.View accessible accessibilityRole="progressbar" accessibilityLabel="Carregando" style={[st.tela, { opacity, paddingTop: topo + 13 }]}>
      {telas[qual]()}
    </Animated.View>
  );
}

const st = StyleSheet.create({
  tela: { flex: 1, paddingHorizontal: 21, overflow: "hidden" },
  lin: { flexDirection: "row", alignItems: "center", gap: 13 },
  vao: { flex: 1 },
  meio: { alignItems: "center", justifyContent: "center" },
  cena: { flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: 21, paddingBottom: 89 },
});
