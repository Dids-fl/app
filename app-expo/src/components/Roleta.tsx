import * as Haptics from "expo-haptics";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from "react-native";
import type { PropsRoleta } from "./roletas";

/* a mesma conta da página (ROLA_ALT): roleta baixa usa linhas menores, para os valores vizinhos aparecerem */
const altoDe = (h: number) => (h < 120 ? 32 : 48);

const Item = memo(function Item({ t, i, fs, aceso, cor, alto, ir }: { t: string; alto: number; i: number; fs: number; aceso: boolean; cor: string; ir: (i: number) => void }) {
  return (
    <Pressable style={[st.item, { height: alto }]} onPress={() => ir(i)}>
      <Text allowFontScaling={false} numberOfLines={1} style={{ color: cor, fontSize: fs, fontWeight: aceso ? "600" : "400", fontVariant: ["tabular-nums"] }}>{t}</Text>
    </Pressable>
  );
});

/* Android: a rolagem do próprio sistema, com a inércia, o encaixe, o esmaecido nas pontas e o tique do relógio dele */
export default function Roleta({ r, escuro, aoEscolher }: PropsRoleta) {
  const ALTO = altoDe(r.h);
  const lista = useRef<ScrollViewInstance>(null), fim = useRef<ReturnType<typeof setTimeout> | null>(null);
  const atual = useRef(r.i), dito = useRef(r.i), pronta = useRef(false);
  const [aceso, setAceso] = useState(r.i);
  const [inicio] = useState({ x: 0, y: r.i * ALTO });
  const ultimo = r.itens.length - 1;

  const ir = useCallback((i: number, animado = true) => lista.current?.scrollTo({ y: i * ALTO, animated: animado }), [ALTO]);
  /* a página mudou o valor (31 de fevereiro vira 28): a roleta acompanha */
  useEffect(() => {
    if (r.i === dito.current) return;
    dito.current = r.i;
    ir(r.i);
  }, [r.i, ir]);
  /* a altura das linhas mudou: volta ao mesmo valor, sem animar */
  useEffect(() => { if (pronta.current) ir(dito.current, false); }, [ALTO, ir]);
  useEffect(() => () => { if (fim.current) clearTimeout(fim.current); }, []);

  const aoRolar = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.max(0, Math.min(ultimo, Math.round(e.nativeEvent.contentOffset.y / ALTO)));
    if (i !== atual.current) {
      atual.current = i;
      setAceso(i);
      if (Platform.OS === "android") Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Clock_Tick).catch(() => {});
    }
    if (fim.current) clearTimeout(fim.current);
    fim.current = setTimeout(() => {
      if (atual.current === dito.current) return;
      dito.current = atual.current;
      aoEscolher(atual.current);
    }, 120);
  };
  const passo = (d: number) => ir(Math.max(0, Math.min(ultimo, atual.current + d)), false);

  return (
    <ScrollView
      ref={lista}
      style={{ width: r.w, height: r.h }}
      contentContainerStyle={{ paddingVertical: (r.h - ALTO) / 2 }}
      contentOffset={inicio}
      onLayout={() => { if (!pronta.current) { pronta.current = true; ir(dito.current, false); } }}
      snapToInterval={ALTO}
      fadingEdgeLength={ALTO}
      showsVerticalScrollIndicator={false}
      overScrollMode="never"
      scrollEventThrottle={16}
      onScroll={aoRolar}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={r.nome}
      accessibilityValue={{ text: r.itens[aceso] }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={e => passo(e.nativeEvent.actionName === "increment" ? 1 : -1)}
    >
      {r.itens.map((t, i) => (
        <Item key={i} t={t} i={i} fs={r.fs} alto={ALTO} ir={ir} aceso={i === aceso}
          cor={i === aceso ? (escuro ? "#FFFFFF" : "#111111") : (escuro ? "#A8A8AD" : "#5F5F66")} />
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({ item: { alignItems: "center", justifyContent: "center" } });
