import { useState, type ComponentType } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { Escolha as Pedido } from "./liga";
import type { PropsRoleta } from "./roletas";

const dois = (n: number) => String(n).padStart(2, "0");
const HORAS = Array.from({ length: 24 }, (_, i) => dois(i)), MINUTOS = Array.from({ length: 60 }, (_, i) => dois(i)), DIAS = Array.from({ length: 31 }, (_, i) => dois(i + 1)), MESES = Array.from({ length: 12 }, (_, i) => dois(i + 1));

/* listas, horários e datas: a roleta do celular numa folha embaixo, como o iPhone faz com esses campos */
export default function Escolha({ p, escuro, largura, Roleta, aoFechar }: { p: Pedido; escuro: boolean; largura: number; Roleta: ComponentType<PropsRoleta>; aoFechar: () => void }) {
  const { bottom } = useSafeAreaInsets(), ano = new Date().getFullYear(), ANOS = Array.from({ length: 100 }, (_, i) => String(ano - 99 + i));
  const n = p.valor.match(/\d+/g)?.map(Number), cols = p.tipo === "lista" ? [p.itens] : p.tipo === "hora" ? [HORAS, MINUTOS] : [DIAS, MESES, ANOS];
  const [v, setV] = useState<number[]>(() => p.tipo === "lista" ? [p.i] : p.tipo === "hora" ? [n?.[0] ?? 8, n?.[1] ?? 0] : n?.length === 3 ? [n[2] - 1, n[1] - 1, n[0] - (ano - 99)] : [0, 0, 99]);
  const pronto = () => {
    if (p.tipo === "lista") p.aoEscolher({ i: v[0] });
    else if (p.tipo === "hora") p.aoEscolher({ valor: `${HORAS[v[0]]}:${MINUTOS[v[1]]}` });
    else { const a = ano - 99 + v[2], d = Math.min(v[0] + 1, new Date(a, v[1] + 1, 0).getDate()); p.aoEscolher({ valor: `${a}-${MESES[v[1]]}-${dois(d)}` }); }
    aoFechar();
  };
  const w = Math.floor((Math.min(largura, 480) - 42) / cols.length), cor = escuro ? "#FFFFFF" : "#121212";
  return (
    <Modal transparent animationType="slide" onRequestClose={aoFechar} supportedOrientations={["portrait"]}>
      <Pressable style={st.fora} accessibilityRole="button" accessibilityLabel="Fechar" onPress={aoFechar} />
      <View style={[st.folha, { backgroundColor: escuro ? "#1E1E1E" : "#FFFFFF", paddingBottom: bottom + 13 }]} accessibilityViewIsModal>
        <View style={st.topo}>
          <Text allowFontScaling={false} numberOfLines={1} style={[st.nome, { color: cor }]}>{p.rotulo}</Text>
          <Pressable accessibilityRole="button" style={st.ok} onPress={pronto}><Text allowFontScaling={false} style={[st.okTx, { color: escuro ? "#FC9850" : "#B45309" }]}>Pronto</Text></Pressable>
        </View>
        <View style={st.rodas}>{cols.map((itens, c) => <Roleta key={c} escuro={escuro} r={{ c: "c" + c, x: 0, y: 0, w, h: 216, i: v[c], fs: 21, nome: p.rotulo, itens }} aoEscolher={i => setV(a => a.map((x, k) => k === c ? i : x))} />)}</View>
      </View>
    </Modal>
  );
}
const st = StyleSheet.create({
  fora: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)" }, folha: { borderTopLeftRadius: 21, borderTopRightRadius: 21, paddingHorizontal: 21, paddingTop: 8 },
  topo: { flexDirection: "row", alignItems: "center", minHeight: 48 }, nome: { flex: 1, fontSize: 16, fontWeight: "600" }, ok: { minHeight: 48, minWidth: 48, justifyContent: "center", alignItems: "flex-end" }, okTx: { fontSize: 16, fontWeight: "700" }, rodas: { flexDirection: "row", justifyContent: "center" },
});
