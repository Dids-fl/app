/* desenha no celular a lista que vivo.js calcula, só com peças do sistema: View, Text, TextInput, ScrollView, Image e desenhos em SVG.
   Aqui não há regra do app nem conta de lugar: cada peça já chega com posição, tamanho, cor e animação prontas */
/* eslint-disable react-hooks/refs -- o que a animação já mexeu fica anotado durante o desenho: esperar o efeito mostraria um quadro errado */
import { createContext, memo, startTransition, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentRef, type ComponentType, type ReactNode } from "react";
import { Image, Platform, Text, TextInput, View, type GestureResponderEvent, type TextStyle, type ViewStyle } from "react-native";
import Animated, { Easing, makeMutable, ReduceMotion, useAnimatedProps, useAnimatedScrollHandler, useAnimatedStyle, withRepeat, withSequence, withTiming, type SharedValue } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import * as SVG from "react-native-svg";
import type { Ilha } from "../components/Mapa";
import type { An, Letra, Mesa, No, Preso, Vivo } from "./tipos";

const WEB = Platform.OS === "web", IOS = Platform.OS === "ios";
const SEMPRE = { reduceMotion: ReduceMotion.Never } as const; // quem decide o movimento reduzido é o estilo, como sempre foi
/* a letra arredondada é a do sistema no iPhone; no Android, a do aparelho */
export const familia = (f: string) => f === "Caveat" ? "Caveat" : f === "redonda" ? (WEB ? 'ui-rounded,"SF Pro Rounded",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif' : IOS ? "ui-rounded" : undefined) : f === "monospace" ? (IOS ? "Menlo" : "monospace") : WEB ? 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif' : undefined;

/* ---------- a máquina: o que as peças dividem ---------- */
export type Maquina = {
  vivo: Vivo;
  campos: Map<number, { focus: () => void; blur: () => void }>;
  areas: Map<number, { vai: (x: number, y: number, suave: boolean) => void }>;
  rolagem: Map<number, SharedValue<number>>;
  embalado: { v: boolean };
  especial?: { mapa: ComponentType<{ ilha: Ilha }>; video: ComponentType };
};
export const fazMaquina = (vivo: Vivo): Maquina => ({ vivo, campos: new Map(), areas: new Map(), rolagem: new Map(), embalado: { v: false } });
const Maq = createContext<Maquina>(null as unknown as Maquina);

/* ---------- animação: percorre a tabela de quadros já pronta ---------- */
type M6 = number[];
const quadro = (q: number[][], f: number) => { "worklet"; const n = q.length - 1, x = Math.max(0, Math.min(n, f * n)), i = Math.min(n - 1, Math.floor(x)), k = x - i, a = q[i] ?? q[0], b = q[i + 1] ?? a; if (k === 0) return a; const r: number[] = []; for (let j = 0; j < a.length; j++) r.push(a[j] + (b[j] - a[j]) * k); return r; };
const noTempo = (an: An, c: "m" | "o" | "d" | "y" | "w" | "f" | "s", t: number) => { "worklet"; if (an.P && (t < an.P || !an.L)) { const q = an.antes?.[c]; if (!q) return null; return t >= an.P ? q[q.length - 1] : quadro(q, t * (q.length - (an.L ? 1 : 2)) / an.P / (q.length - 1)); } const q = an.depois?.[c]; return q ? quadro(q, (t - an.P) / an.L) : null; };
const matrizRN = (m: M6) => { "worklet"; return WEB ? [{ matrix3d: [m[0], m[1], 0, 0, m[2], m[3], 0, 0, 0, 0, 1, 0, m[4], m[5], 0, 1] }] : [{ matrix: [m[0], m[1], 0, 0, m[2], m[3], 0, 0, 0, 0, 1, 0, m[4], m[5], 0, 1] }]; };
const rgba = (f: number[]) => { "worklet"; return `rgba(${Math.round(f[0])},${Math.round(f[1])},${Math.round(f[2])},${f[3]})`; };
const PARADO: M6 = [1, 0, 0, 1, 0, 0];

/* a aba fora de vista não gasta bateria com o que se repete */
const Vista = createContext(true);
function useRelogio(an?: An) {
  const id = an?.id, vista = useContext(Vista), tocou = useRef("");
  // um relógio novo por animação: reaproveitar mostraria o fim da anterior por um quadro
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useMemo(() => makeMutable(0), [id]);
  useLayoutEffect(() => {
    if (!an || !vista) return;
    if (tocou.current === id) { if (!an.L) return; if (an.P) t.set(an.P); } // voltou para a aba: a entrada já foi vista, segue só a repetição
    const entra = an.P && tocou.current !== id; tocou.current = an.id;
    const linear = { easing: Easing.linear, ...SEMPRE };
    const volta = an.L ? withRepeat(withTiming(an.P + an.L, { duration: an.L, ...linear }), -1, false, undefined, ReduceMotion.Never) : null, ida = entra ? withTiming(an.P, { duration: an.P, ...linear }) : null;
    t.set(ida && volta ? withSequence(ReduceMotion.Never, ida, volta) : (volta ?? ida ?? 0));
    return () => { t.set(an.P); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, vista]);
  return t;
}

/* ---------- caixa ---------- */
const lugarDe = (n: No) => ({ position: "absolute" as const, left: n.x, top: n.y, width: n.w, height: n.h });
function estiloDe(n: No): ViewStyle { const { m, ...s } = n.s ?? {}; return { ...lugarDe(n), ...(s as ViewStyle), ...(m ? { transform: matrizRN(m) as never } : null) }; }
const ESCONDE = WEB ? { "aria-hidden": true } : ({ accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" } as const);
function acessoDe(n: No, q: Maquina) {
  const a = n.ac, passa = n.pn ? ({ pointerEvents: "none" } as const) : undefined; if (!a) return passa;
  if (a.esconde) return passa ? { ...ESCONDE, ...passa } : ESCONDE;
  if (a.viva) return { accessibilityLiveRegion: a.viva as "polite" } as const;
  const toca = a.toca, ativa = toca ? () => q.vivo.tocaUid(toca) : undefined;
  return { ...passa, accessible: true, accessibilityRole: a.papel as "button", accessibilityLabel: a.nome, accessibilityState: a.estado, ...(ativa && !WEB ? { onAccessibilityTap: ativa, accessibilityActions: [{ name: "activate" }], onAccessibilityAction: ativa } : null), ...(WEB && ativa ? { "data-uid": String(toca) } : null) };
}
const Filhos = ({ f }: { f?: No[] }) => f ? <>{f.map(x => <Peca key={x.k} n={x} />)}</> : null;

const Caixa = memo(function Caixa({ n }: { n: No }) {
  const q = useContext(Maq);
  return <View {...acessoDe(n, q)} style={estiloDe(n)}><Filhos f={n.f} /></View>;
});
/* caixa que se mexe. O que a animação já mexeu uma vez continua vindo dela: devolver menos deixaria o último valor preso */
const CaixaViva = memo(function CaixaViva({ n }: { n: No }) {
  const q = useContext(Maq), an = n.an, t = useRelogio(an), base = n.s?.m ?? PARADO, op = n.s?.opacity ?? 1, cor = n.s?.backgroundColor ?? "transparent";
  const teve = useRef({ f: false, w: false, y: false, s: false }); const ja = teve.current;
  for (const c of ["f", "w", "y", "s"] as const) if (an?.antes?.[c] || an?.depois?.[c]) ja[c] = true;
  const { f, w, y, s } = ja, W = n.w, Y = n.y;
  const estilo = useAnimatedStyle(() => {
    const k = t.get(), m = an ? noTempo(an, "m", k) : null, o = an ? noTempo(an, "o", k) : null, r: Record<string, unknown> = { transform: matrizRN(m ?? base), opacity: o ? o[0] : op };
    if (f) { const c = an ? noTempo(an, "f", k) : null; r.backgroundColor = c ? rgba(c) : cor; }
    if (w) { const c = an ? noTempo(an, "w", k) : null; r.width = c ? c[0] : W; }
    if (y) { const c = an ? noTempo(an, "y", k) : null; r.top = c ? c[0] : Y; }
    if (s) { const c = an ? noTempo(an, "s", k) : null; r.boxShadow = c ? `inset 0px 0px 0px ${c[0]}px ${rgba(c.slice(1))}` : "none"; }
    return r as ViewStyle;
  }, WEB ? [n, t, f, w, y, s] : undefined);
  return <Animated.View {...acessoDe(n, q)} style={[estiloDe(n), estilo]}><Filhos f={n.f} /></Animated.View>;
});
/* cabeçalho ou botão que gruda na borda enquanto a área rola */
const ZERO = makeMutable(0);
const CaixaPresa = memo(function CaixaPresa({ n }: { n: No }) {
  const q = useContext(Maq), p = n.preso as Preso, sv = q.rolagem.get(p.u) ?? ZERO;
  const estilo = useAnimatedStyle(() => {
    const r = sv.get(); let d = 0;
    if (p.top !== null && p.y < r + p.top) d = Math.min(r + p.top - p.y, Math.max(0, p.max - p.h - p.y));
    if (p.bottom !== null && p.y + p.h > r + p.H - p.bottom) d = Math.max(r + p.H - p.bottom - p.h - p.y, Math.min(0, p.min - p.y));
    return { transform: [{ translateY: d }] };
  }, WEB ? [n, sv] : undefined);
  return <Animated.View {...acessoDe(n, q)} style={[estiloDe(n), estilo]}><Filhos f={n.f} /></Animated.View>;
});

/* ---------- área que rola ---------- */
const Area = memo(function Area({ n }: { n: No }) {
  const q = useContext(Maq), uid = n.u as number, lado = !!n.rx && !n.ry, el = q.vivo.area(uid), ref = useRef<Animated.ScrollView>(null);
  const [sv] = useState(() => makeMutable(el?._sy ?? 0)), [inicio] = useState(() => ({ x: el?._sx ?? 0, y: el?._sy ?? 0 })), onde = useRef(inicio);
  q.rolagem.set(uid, sv);
  /* fila que corre de lado: a aba abre só com o que está perto da vista, e o resto entra logo depois. As dez disputas de uma vez atrasavam a abertura */
  const vista = useContext(Vista), [tudo, setTudo] = useState(!lado), perto = tudo ? n.f : n.f?.filter(x => x.x === undefined || (x.x < inicio.x + n.w * 1.5 && x.x + x.w > inicio.x - n.w));
  useEffect(() => { if (!vista || tudo) return; const t = setTimeout(() => startTransition(() => setTudo(true)), 600); return () => clearTimeout(t); }, [vista, tudo]);
  useLayoutEffect(() => {
    const vai = (x: number, y: number, suave: boolean) => { setTudo(true); onde.current = { x, y }; if (!suave) sv.set(y); ref.current?.scrollTo({ x, y, animated: suave }); };
    q.areas.set(uid, { vai }); const e = q.vivo.area(uid), o = onde.current;
    if (WEB && (o.x || o.y)) ref.current?.scrollTo({ ...o, animated: false }); // no computador, a área ignora o lugar inicial
    if (e && (Math.abs(e._sx - o.x) > 0.5 || Math.abs(e._sy - o.y) > 0.5)) vai(e._sx, e._sy, false); // a tela foi refeita: outra área no mesmo lugar
    return () => { q.areas.delete(uid); };
  }, [q, uid, sv]);
  const rolou = useCallback((x: number, y: number) => { onde.current = { x, y }; q.vivo.rolou(uid, x, y); }, [q, uid]);
  const aoRolar = useAnimatedScrollHandler({ onScroll: e => { sv.set(e.contentOffset.y); scheduleOnRN(rolou, e.contentOffset.x, e.contentOffset.y); } }, [rolou, sv]);
  const embala = (v: boolean) => () => { q.embalado.v = v; };
  return (
    <Animated.ScrollView ref={ref} {...acessoDe(n, q)} style={estiloDe(n)} horizontal={lado} scrollEnabled={!!(n.rx || n.ry)} contentOffset={inicio} onScroll={aoRolar} scrollEventThrottle={16}
      bounces={false} overScrollMode="never" nestedScrollEnabled directionalLockEnabled keyboardShouldPersistTaps="always" contentInsetAdjustmentBehavior="never" automaticallyAdjustKeyboardInsets={false}
      showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={!n.semBarra} snapToOffsets={n.para?.length ? n.para : undefined} decelerationRate={n.para?.length ? "fast" : "normal"}
      onScrollBeginDrag={() => { setTudo(true); q.vivo.toque.cancela(); }} onMomentumScrollBegin={embala(true)} onMomentumScrollEnd={embala(false)}>
      <View style={{ width: n.cw, height: n.ch2 }}><Filhos f={perto} /></View>
    </Animated.ScrollView>
  );
});

/* ---------- texto ---------- */
export const estiloLetra = (o: Letra): TextStyle => ({
  fontFamily: familia(o.f), fontSize: o.n, fontWeight: String(o.p) as "400", fontStyle: o.i ? "italic" : "normal", color: o.c, letterSpacing: o.e || undefined, fontVariant: o.t ? ["tabular-nums"] : undefined,
  textDecorationLine: o.d as "underline" | undefined, includeFontPadding: false, ...(WEB ? { lineHeight: undefined } : null),
});
/* a folga de lado evita cortar a última letra quando a conta fica um fio menor que a letra de verdade */
const FOLGA = 12;
const Texto = memo(function Texto({ n }: { n: No }) {
  return <Text allowFontScaling={false} numberOfLines={1} ellipsizeMode={n.corta ? "tail" : "clip"} style={[estiloLetra(n.fo as Letra), { position: "absolute", left: n.x, top: n.y, width: n.corta ? n.w : (n.w as number) + FOLGA, height: (n.h as number) + 2 }, WEB && { lineHeight: n.h, whiteSpace: "pre", maxWidth: "none" } as TextStyle]}>{n.s}</Text>;
});
/* número prateado: o degradê em faixas finas, cada uma mostrando o seu pedaço do mesmo texto */
const Prateado = memo(function Prateado({ n }: { n: No }) {
  const fo = n.fo as Letra, FAIXA = 1.5, de = Math.max(0, n.b - fo.n * 0.8), ate = Math.min(n.h, n.b + fo.n * 0.24), l = []; let junta: { y: number; h: number; c: string } | null = null;
  for (let y = de; y < ate; y += FAIXA) { const c = corEm(n.g.c, (y + FAIXA / 2 - n.g0) / n.gh); if (junta && junta.c === c) junta.h += FAIXA; else l.push(junta = { y, h: FAIXA, c }); }
  const e = estiloLetra(fo);
  return <View style={{ position: "absolute", left: n.x, top: n.y, width: n.w + FOLGA, height: n.h }}>{l.map((f, i) => <View key={i} style={{ position: "absolute", left: 0, top: f.y, width: n.w + FOLGA, height: f.h, overflow: "hidden" }}><Text allowFontScaling={false} numberOfLines={1} ellipsizeMode="clip" style={[e, { color: f.c, position: "absolute", left: 0, top: -f.y, width: n.w + FOLGA, height: n.h + 2 }, WEB && { lineHeight: n.h, whiteSpace: "pre", maxWidth: "none" } as TextStyle]}>{n.s}</Text></View>)}</View>;
});
function corEm(c: [number, string, number][], x: number) {
  let i = 0; while (i < c.length - 1 && x > c[i + 1][0]) i++; const a = c[i], b = c[Math.min(i + 1, c.length - 1)], k = b[0] > a[0] ? Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))) : 0;
  const n = (s: string) => (s.match(/[\d.]+/g) ?? []).map(Number), p = s16(a[1]) ?? n(a[1]), q = s16(b[1]) ?? n(b[1]); return `rgb(${[0, 1, 2].map(j => Math.round(p[j] + (q[j] - p[j]) * k)).join(",")})`;
}
const s16 = (s: string) => s[0] === "#" ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : null;

/* ---------- campo de texto ---------- */
const TECLADO: Record<string, string> = { numeric: "number-pad", decimal: "decimal-pad", email: "email-address", tel: "phone-pad", url: "url" };
const Campo = memo(function Campo({ n }: { n: No }) {
  const q = useContext(Maq), uid = n.u as number, [v, setV] = useState<string>(n.v), ref = useRef<ComponentRef<typeof TextInput>>(null), cheio = n.tipo === "textarea", fo = n.fo as Letra;
  const [veio, setVeio] = useState(n.v as string);
  if (veio !== n.v) { setVeio(n.v); setV(n.v); }
  useEffect(() => { const c = { focus: () => ref.current?.focus(), blur: () => ref.current?.blur() }; q.campos.set(uid, c); if (q.vivo.focado() === uid) c.focus(); return () => { if (q.campos.get(uid) === c) q.campos.delete(uid); }; }, [q, uid]);
  return <TextInput ref={ref} value={v} allowFontScaling={false} accessibilityLabel={n.nome || undefined} placeholder={n.ph || undefined} placeholderTextColor={n.phc} editable={!n.des} maxLength={n.mx} multiline={cheio}
    keyboardType={(TECLADO[n.im] ?? TECLADO[n.tipo] ?? "default") as "default"} returnKeyType={n.ek === "search" ? "search" : n.ek === "next" ? "next" : cheio ? undefined : "done"} submitBehavior={cheio ? "newline" : "submit"} autoCapitalize={(n.ca === "off" || n.ca === "none" || n.tipo === "email" ? "none" : n.ca || "sentences") as "none"} autoCorrect={n.tipo !== "email" && n.acp !== "off"} autoComplete={(n.acp === "given-name" ? "given-name" : n.acp === "family-name" ? "family-name" : n.acp === "email" ? "email" : "off") as "off"}
    selectionColor={n.cur} underlineColorAndroid="transparent"
    onChangeText={t => { setV(t); q.vivo.escreve(uid, t); const d = q.vivo.valor(uid); if (d !== undefined && d !== t) setV(d); }}
    onFocus={() => q.vivo.focou(uid)} onBlur={() => q.vivo.saiu(uid)} onSubmitEditing={() => q.vivo.tecla(uid, "Enter")}
    style={[estiloLetra(v ? fo : { ...fo, e: n.phe, n: n.phn }), { position: "absolute", left: n.x, top: n.y, width: n.w, height: n.h, padding: 0, margin: 0, borderWidth: 0, backgroundColor: "transparent", textAlign: (n.al === "center" || n.al === "right" ? n.al : "left") as "left", textAlignVertical: cheio ? "top" : "center", opacity: n.des ? 0.5 : 1 }, cheio && { paddingTop: n.pad[0], paddingRight: n.pad[1], paddingBottom: n.pad[2], paddingLeft: n.pad[3], lineHeight: n.lh }, WEB && { outlineStyle: "none", resize: "none" } as never]} />;
});

/* ---------- desenho ---------- */
 
const FORMAS: Record<string, ComponentType<any>> = { g: SVG.G, a: SVG.G, svg: SVG.Svg, path: SVG.Path, circle: SVG.Circle, ellipse: SVG.Ellipse, line: SVG.Line, rect: SVG.Rect, polyline: SVG.Polyline, polygon: SVG.Polygon, text: SVG.Text, tspan: SVG.TSpan, defs: SVG.Defs, linearGradient: SVG.LinearGradient, radialGradient: SVG.RadialGradient, stop: SVG.Stop, pattern: SVG.Pattern, clipPath: SVG.ClipPath, image: SVG.Image };
const G = Animated.createAnimatedComponent(SVG.G as ComponentType<any>);
const VIVAS: Record<string, ComponentType<any>> = { path: Animated.createAnimatedComponent(SVG.Path as ComponentType<any>), circle: Animated.createAnimatedComponent(SVG.Circle as ComponentType<any>), line: Animated.createAnimatedComponent(SVG.Line as ComponentType<any>), rect: Animated.createAnimatedComponent(SVG.Rect as ComponentType<any>), ellipse: Animated.createAnimatedComponent(SVG.Ellipse as ComponentType<any>), polyline: Animated.createAnimatedComponent(SVG.Polyline as ComponentType<any>) };
 
/* formas com nome de função, e não peças do React: o degradê e o recorte procuram os filhos diretos */
const montaForma = (n: No): ReactNode => n.t === "#" ? n.s as unknown as string : n.vivo ? <FormaViva key={n.k} n={n} /> : (C => C ? <C key={n.k} {...n.p} {...(n.t === "text" ? letraDe(n) : null)}>{n.f?.map(forma)}</C> : null)(FORMAS[n.t]);
/* forma que não mudou devolve o mesmo elemento, e o React nem olha para dentro dela: num quadro do porquinho, só se mexe o que andou */
const feitas = new WeakMap<No, ReactNode>();
const forma = (n: No): ReactNode => { let e = feitas.get(n); if (e === undefined) feitas.set(n, e = montaForma(n)); return e; };
/* no iPhone, o desenho só conhece a letra comum do sistema, não a arredondada */
const letraDe = (n: No) => n.p.fontFamily === "Caveat" ? { fontFamily: "Caveat", ...(WEB ? null : { fontWeight: "normal" }) } : { fontFamily: IOS ? undefined : familia(n.p.fontFamily) };
const lidas = (s?: string): M6 => s ? (s.match(/-?[\d.]+(?:e-?\d+)?/g) ?? []).map(Number) : PARADO;
const FormaViva = memo(function FormaViva({ n }: { n: No }) {
  const an = n.an, t = useRelogio(an), { transform, opacity, strokeDashoffset, ...p } = n.p, base = useMemo(() => lidas(transform), [transform]), op = opacity ?? 1, dash = strokeDashoffset ?? 0, V = VIVAS[n.t];
  const risca = useRef(false); if (an?.antes?.d || an?.depois?.d || strokeDashoffset) risca.current = true; const r = risca.current && !!V;
  const fora = useAnimatedProps(() => { const k = t.get(), m = (an ? noTempo(an, "m", k) : null) ?? base, o = an ? noTempo(an, "o", k) : null; return (WEB ? { transform: `matrix(${m.join(" ")})`, opacity: o ? o[0] : op } : { matrix: m, opacity: o ? o[0] : op }) as object; }, WEB ? [n, t, base] : undefined);
  const C = FORMAS[n.t]; if (!C) return null;
  return <G animatedProps={fora}>{r ? <Traco n={n} p={p} V={V} t={t} dash={dash} /> : n.t === "g" ? <SVG.G {...p}>{n.f?.map(forma)}</SVG.G> : <C {...p} {...(n.t === "text" ? letraDe(n) : null)}>{n.f?.map(forma)}</C>}</G>;
});
function Traco({ n, p, V, t, dash }: { n: No; p: object; V: ComponentType<any>; t: SharedValue<number>; dash: number }) {
  const an = n.an, traco = useAnimatedProps(() => { const d = an ? noTempo(an, "d", t.get()) : null; return { strokeDashoffset: d ? d[0] : dash }; }, WEB ? [n, t] : undefined);
  return <V {...p} animatedProps={traco} />;
}
const SEM_ASSINA = () => () => {};
const Desenho = memo(function Desenho({ n: veio }: { n: No }) {
  const mesa = veio.mesa as Mesa | undefined, pega = mesa?.pega ?? (() => veio), n = useSyncExternalStore(mesa?.assina ?? SEM_ASSINA, pega, pega);
  return <SVG.Svg width={n.w} height={n.h} viewBox={n.vb} preserveAspectRatio={n.par} style={{ position: "absolute", left: n.x, top: n.y, width: n.w, height: n.h, overflow: n.sobra ? "visible" : "hidden" }} pointerEvents="none" {...ESCONDE}>{n.f?.map(forma)}</SVG.Svg>;
});
/* desenho grande e parado (as cenas dos Amigos). O iPhone só pinta uma aba quando ela aparece, e mais de mil formas de uma vez seguravam a
   tela anterior depois do toque. Com a aba ainda fora da vista e a pessoa parada, o desenho vira uma foto, do mesmo tamanho e nitidez */
type Fotografo = (svg: SVG.Svg, w: number, h: number, pronta: (base64?: string) => void) => void;
const fotografa: Fotografo | undefined = IOS ? (svg, w, h, pronta) => svg.toDataURL(pronta, { width: w, height: h }) : __DEV__ && WEB ? (globalThis as { __poteFoto?: Fotografo }).__poteFoto : undefined; // no computador, só nos testes
let livre = 0;   // uma foto por vez
const Retrato = memo(function Retrato({ n: veio }: { n: No }) {
  const q = useContext(Maq), vista = useContext(Vista), mesa = veio.mesa as Mesa | undefined, pega = mesa?.pega ?? (() => veio), n = useSyncExternalStore(mesa?.assina ?? SEM_ASSINA, pega, pega);
  const svg = useRef<SVG.Svg>(null), pintado = useRef<No["f"]>(undefined), [foto, setFoto] = useState<{ f: No["f"]; w: number; uri: string; abriu: boolean } | null>(null), { f, w, h } = n, W = Math.ceil(w), H = Math.ceil(h), vale = foto && foto.f === f && foto.w === w ? foto : null;
  useEffect(() => {
    if (vista) { pintado.current = f; return; } if (vale || pintado.current === f || !fotografa) return; let vivo = true, t: ReturnType<typeof setTimeout>;
    const tenta = () => {
      const agora = Date.now(); if (agora < livre || !q.vivo.sossego() || !svg.current) { t = setTimeout(tenta, 250); return; } livre = agora + 5000;
      try { fotografa(svg.current, W, H, b => { livre = Date.now() + 250; if (__DEV__) console.log("[pote] cena pronta em", Date.now() - agora, "ms"); if (vivo && b) setFoto({ f, w, uri: "data:image/png;base64," + b.replace(/\s/g, ""), abriu: false }); }); } catch { livre = 0; } // sem foto, fica o desenho
    };
    t = setTimeout(tenta, 250); return () => { vivo = false; clearTimeout(t); };
  }, [q, vista, vale, f, w, W, H]);
  return <>
    {!vale?.abriu && <SVG.Svg ref={svg} width={w} height={h} viewBox={n.vb} preserveAspectRatio={n.par} style={{ position: "absolute", left: n.x, top: n.y, width: w, height: h, overflow: "hidden" }} pointerEvents="none" {...ESCONDE}>{f?.map(forma)}</SVG.Svg>}
    {vale && <Image source={{ uri: vale.uri }} resizeMode="stretch" fadeDuration={0} onLoad={() => setFoto(a => a && { ...a, abriu: true })} onError={() => setFoto(null)} style={{ position: "absolute", left: n.x, top: n.y, width: W, height: H }} {...ESCONDE} />}
  </>;
});
const Foto = memo(function Foto({ n }: { n: No }) {
  const q = useContext(Maq);
  return <Image source={{ uri: n.src }} resizeMode={n.fit === "cover" ? "cover" : n.fit === "contain" ? "contain" : "stretch"} onLoad={() => q.vivo.carregou(n.u, true)} onError={() => q.vivo.carregou(n.u, false)} style={{ position: "absolute", left: n.x, top: n.y, width: n.w, height: n.h, borderRadius: n.r }} />;
});

const Peca = memo(function Peca({ n }: { n: No }): ReactNode {
  const q = useContext(Maq);
  switch (n.t) {
    case "v": return n.preso ? <CaixaPresa n={n} /> : n.vivo ? <CaixaViva n={n} /> : <Caixa n={n} />;
    case "tx": return <Texto n={n} />; case "txg": return <Prateado n={n} />; case "svg": return n.parado ? <Retrato n={n} /> : <Desenho n={n} />;
    case "rol": return <Area n={n} />; case "campo": return <Campo n={n} />; case "img": return <Foto n={n} />;
    case "ilha": { const M = q.especial?.mapa; return M ? <View style={lugarDe(n)}><M ilha={n.ilha} /></View> : null; }
    case "video": { const C = q.especial?.video; return C ? <View style={lugarDe(n)}><C /></View> : null; }
    default: return null;
  }
});

/* ---------- a tela: recebe o dedo e entrega para vivo.js ---------- */
export default function Tela({ q, aba, ativa = true, espera, children }: { q: Maquina; aba: string; ativa?: boolean; espera?: ReactNode; children?: ReactNode }) {
  /* a aba que saiu de vista fica como estava, pronta para quando a pessoa voltar. Ao entrar, ela não pega a tela da aba anterior: mostra a sua última até a nova chegar */
  const ultima = useRef<No | null>(null), pega = useCallback(() => ativa && q.vivo.dona() === aba ? (ultima.current = q.vivo.cena()) : ultima.current, [q, ativa, aba]);
  /* a tela preparada antes do primeiro toque entra sem pressa: se a pessoa tocar em algo, o toque passa na frente */
  const [pronta, setPronta] = useState(() => q.vivo.pronta(aba)), cena = useSyncExternalStore(q.vivo.assina, pega, pega) ?? pronta ?? (ativa ? q.vivo.pronta(aba) : null), ref = useRef<ComponentRef<typeof View>>(null), canto = useRef({ x: 0, y: 0 }), T = q.vivo.toque;
  useEffect(() => { const larga = q.vivo.aoPreparar(a => { if (a === aba) startTransition(() => setPronta(q.vivo.pronta(aba))); }); return () => { larga(); }; }, [q, aba]);
  useEffect(() => { if (pronta) q.vivo.montou(); }, [q, pronta]);
  /* montada fora da vista, ela ainda não sabia onde ficava */
  const acha = useCallback(() => ref.current?.measureInWindow((x, y) => { canto.current = { x: x || 0, y: y || 0 }; }), []);
  useEffect(() => { if (!ativa) return; const t = requestAnimationFrame(acha); return () => cancelAnimationFrame(t); }, [ativa, acha]);
  const dedo = (f: (x: number, y: number, n: number) => void) => (e: GestureResponderEvent) => { const a = e.nativeEvent.changedTouches?.[0] ?? e.nativeEvent, w = a as unknown as { clientX?: number; clientY?: number }; f((WEB ? w.clientX ?? a.pageX : a.pageX) - canto.current.x, (WEB ? w.clientY ?? a.pageY : a.pageY) - canto.current.y, e.nativeEvent.touches?.length ?? 1); };
  return (
    <Maq.Provider value={q}><Vista.Provider value={ativa}>
      <View ref={ref} style={{ flex: 1, overflow: "hidden" }} onLayout={acha}
        onTouchStart={dedo((x, y, n) => { if (q.vivo.dona() === aba) T.inicio(x, y, n, q.embalado.v); })} onTouchMove={dedo((x, y) => T.move(x, y))} onTouchEnd={dedo((x, y) => T.fim(x, y))} onTouchCancel={() => T.cancela()}>
        {cena ? <Peca n={cena} /> : espera}
        {children}
      </View>
    </Vista.Provider></Maq.Provider>
  );
}
