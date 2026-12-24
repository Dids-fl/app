import * as Haptics from "expo-haptics";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from "react-native";
import type { PropsRoleta } from "./roletas";

const ALTO = 48;

const Item = memo(function Item({ t, i, fs, aceso, cor, ir }: { t: string; i: number; fs: number; aceso: boolean; cor: string; ir: (i: number) => void }) {
  return (
    <Pressable style={st.item} onPress={() => ir(i)}>
      <Text allowFontScaling={false} numberOfLines={1} style={{ color: cor, fontSize: fs, fontWeight: aceso ? "600" : "400", fontVariant: ["tabular-nums"] }}>{t}</Text>
    </Pressable>
  );
});

/* Android: a rolagem do próprio sistema, com a inércia, o encaixe, o esmaecido nas pontas e o tique do relógio dele */
export default function Roleta({ r, escuro, aoEscolher }: PropsRoleta) {
  const lista = useRef<ScrollViewInstance>(null), fim = useRef<ReturnType<typeof setTimeout> | null>(null);
  const atual = useRef(r.i), dito = useRef(r.i), pronta = useRef(false);
  const [aceso, setAceso] = useState(r.i);
  const [inicio] = useState({ x: 0, y: r.i * ALTO });
  const ultimo = r.itens.length - 1;

  const ir = useCallback((i: number, animado = true) => lista.current?.scrollTo({ y: i * ALTO, animated: animado }), []);
  /* a página mudou o valor (31 de fevereiro vira 28): a roleta acompanha */
  useEffect(() => {
    if (r.i === dito.current) return;
    dito.current = r.i;
    ir(r.i);
  }, [r.i, ir]);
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
        <Item key={i} t={t} i={i} fs={r.fs} ir={ir} aceso={i === aceso && i !== r.vazio}
          cor={i === aceso && i !== r.vazio ? (escuro ? "#FFFFFF" : "#111111") : (escuro ? "#A8A8AD" : "#5F5F66")} />
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({ item: { height: ALTO, alignItems: "center", justifyContent: "center" } });
