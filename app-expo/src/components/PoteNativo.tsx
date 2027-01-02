import type React from "react";
import * as ImagePicker from "expo-image-picker";
import { useFonts } from "expo-font";
import { router, useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AccessibilityInfo, Appearance, AppState, BackHandler, Keyboard, Linking, Platform, Share, StyleSheet, useColorScheme, useWindowDimensions, View } from "react-native";
import { initialWindowMetrics, useSafeAreaInsets } from "react-native-safe-area-context";
import { Regua } from "../motor/medida";
import Tela from "../motor/Tela";
import { atualizaWidget } from "../widget";
import { compartilhaCopia, compartilhaImagem, dataURL, nativo, rotaDe, Tremor } from "./celular";
import Escolha from "./Escolha";
import Esqueleto, { marcaEntrada } from "./Esqueleto";
import { TEM_GRAVACAO, type EstadoGravacao } from "./gravacao";
import { agendaLembretes, avisaDescanso, confereLembretes, type Lembrete } from "./lembretes";
import Camera from "./Camera";
import Mapa from "./Mapa";
import { precisaMudar, traz } from "./mudanca";
import { cofre, liga, type Escolha as Pedido, type Ligado, type Recado, type TelaDoCelular } from "./liga";
import { DEV, useBarra, type Aba } from "./pote";
import { leRoletas, TEM_ROLETAS, type PropsRoleta, type Roleta } from "./roletas";
import { abreAjustesSaude, leSaude } from "./saude";
import { vibraNoCelular } from "./tatil";

/* O Pote nativo: as mesmas regras e o mesmo estilo do protótipo, desenhados com peças do celular (src/motor). Não há página web.
   Os recados são os mesmos que a página trocava com o app: a lista deles está em PoteWeb.tsx */

// eslint-disable-next-line @typescript-eslint/no-require-imports
const RoletaDoCelular = (require("./Roleta") as { default: React.ComponentType<PropsRoleta> }).default;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const Gravacao = TEM_GRAVACAO ? (require("./Gravador") as typeof import("./Gravador")) : null;
const Gravador = Gravacao?.default;
const ANDROID = Platform.OS === "android", IOS = Platform.OS === "ios";

/* um Pote para todas as abas; trocar de demonstração ou apagar tudo começa outro */
let ligado: { l: Ligado; demo: string } | null = null, vez = 0, aparencia: string | null = null; const ouvintes = new Set<() => void>();
const assina = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; };
const mostra = () => { for (const f of ouvintes) f(); }, qual = () => ligado?.l ?? null;
const recomeca = () => { ligado?.l.q.vivo.pausa(true); ligado = null; vez++; for (const f of ouvintes) f(); };
const conforto = { calmo: false, contraste: false }, especial = { mapa: Mapa, video: Camera };
/* na primeira vez, espera os dados da versão anterior chegarem antes de ligar as regras */
let pronto: boolean | null = null, trazendo: Promise<void> | null = null; const estaPronto = () => pronto ??= !precisaMudar(cofre());

/* depois que a primeira aba abre, as outras ficam prontas nesta ordem, com o app parado. Amigos vai na frente: é a que mais pesa */
const PREPARA = ["amigos", "treino", "calorias", "perfil", "inicio"];

export default function PoteNativo({ aba }: { aba: Aba }) {
  const geracao = useSyncExternalStore(assina, () => vez, () => vez), { barra, setBarra, demo, setDemo, setTemaEscuro: setTemaDoApp } = useBarra();
  const insets = useSafeAreaInsets(), sistemaEscuro = useColorScheme() === "dark", { fontScale } = useWindowDimensions();
  const l = useSyncExternalStore(assina, qual, qual), [area, setArea] = useState<{ w: number; h: number } | null>(null), [aVista, setAVista] = useState(false), focada = useRef(false);
  const [temaEscuro, setTemaEscuro] = useState<boolean | null>(null), escuro = temaEscuro ?? sistemaEscuro;
  const [roletas, setRoletas] = useState<Roleta[]>([]), [corte, setCorte] = useState(0), [tremor, setTremor] = useState({ c: "", vez: 0 }), [veu, setVeu] = useState(false), [pedido, setPedido] = useState<Pedido | null>(null);
  const [gravador, setGravador] = useState<{ folha: boolean; base: number; saindo: boolean } | null>(null), camera = useRef<"fechada" | "pedindo" | "aberta">("fechada");
  const topo = ANDROID ? insets.top : 0, pe = initialWindowMetrics?.insets.bottom ?? 0, folga = IOS && barra ? Math.max(insets.bottom, pe + 49) : 0;

  /* o que muda a tela por fora: tamanho, relógio, tema, letra, teclado, conforto */
  const tela = useRef<TelaDoCelular | null>(null);
  if (area) tela.current = { ...(tela.current ?? { teclado: 0 }), w: area.w, h: area.h, topo: IOS ? insets.top : 0, pe: IOS ? insets.bottom : 0, escuro: sistemaEscuro, ...conforto };
  const inicial = useRef({ fontScale, sistemaEscuro }); inicial.current = { fontScale, sistemaEscuro };
  const pegaLigado = useCallback(() => {
    if (!tela.current) return null;
    if (!ligado || ligado.demo !== demo) ligado = { demo, l: liga({ ...nativo(aba, inicial.current.fontScale, inicial.current.sistemaEscuro), roletas: TEM_ROLETAS }, tela.current, demo, recomeca) };
    ligado.l.q.especial = especial;
    if (DEV && Platform.OS === "web") (globalThis as Record<string, unknown>).__pote = ligado.l.q.vivo; // só para os testes no computador
    return ligado.l;
  }, [aba, demo]);
  const muda = useCallback((n: Partial<TelaDoCelular>) => { if (tela.current) Object.assign(tela.current, n); ligado?.l.q.vivo.muda(n); }, []);

  const avisaGravacao = useCallback((e: EstadoGravacao) => ligado?.l.chama("poteGravacao", e), []);
  const saiDaCamera = useCallback(() => { if (camera.current === "pedindo") camera.current = "fechada"; setGravador(g => g && { ...g, saindo: true }); }, []);
  const fechouCamera = useCallback(() => { camera.current = "fechada"; setGravador(null); avisaGravacao("fechada"); }, [avisaGravacao]);

  const recado = useCallback(async (m: Recado) => {
    const chama = (f: string, ...a: unknown[]) => ligado?.l.chama(f, ...a);
    switch (m.tipo) {
      case "barra": setBarra(!!m.vis); if (m.vis) marcaEntrada(true); break;
      case "aba": { const r = rotaDe(String(m.t)); if (r) router.navigate(r as never); break; }
      case "demo": if (DEV) setDemo(String(m.modo || "")); break;
      case "tema": setTemaEscuro(!!m.escuro); setTemaDoApp(!!m.escuro); if (IOS) { const a = m.doCelular === false ? (m.escuro ? "dark" : "light") : "auto"; if (a !== aparencia) Appearance.setColorScheme(aparencia = a); } break; // repetir a cada aba redesenhava o app inteiro
      case "veu": setVeu(!!m.vis); break;
      case "sair": if (ANDROID) BackHandler.exitApp(); break;
      case "ajustes": Linking.openSettings().catch(() => {}); break;
      case "lembretes": if (Array.isArray(m.lista)) chama("poteLembretes", await agendaLembretes(m.lista as Lembrete[], m.pedir !== false)); break;
      case "descanso": if (typeof m.em === "number") avisaDescanso(m.em, typeof m.corpo === "string" ? m.corpo : ""); break;
      case "saude": if (m.ajustes) abreAjustesSaude(); else chama("poteSaude", await leSaude(m.desde, !!m.pedir)); break;
      case "roletas": setRoletas(a => leRoletas(m.roletas, a)); setCorte(typeof m.corte === "number" ? m.corte : 0); break;
      case "rolaTreme": setTremor(t => ({ c: String(m.c), vez: t.vez + 1 })); break;
      case "gravar": {
        if (!Gravacao) break; if (!m.abre) { saiDaCamera(); break; }
        const lugar = { folha: !!m.folha, base: typeof m.base === "number" ? m.base : 0, saindo: false };
        if (camera.current === "aberta") { setGravador(g => g && lugar); break; } if (camera.current === "pedindo") break;
        camera.current = "pedindo"; const pode = await Gravacao.pedeGravacao().catch(() => "semcamera" as const);
        if ((camera.current as string) !== "pedindo") { avisaGravacao("fechada"); break; }
        if (pode !== "ok") { camera.current = "fechada"; avisaGravacao(pode); break; }
        camera.current = "aberta"; setGravador(lugar); avisaGravacao("aberta"); break;
      }
      case "tatil": vibraNoCelular(m.ms); break;
      case "widget": atualizaWidget(m.quadros); break;
      case "convidar": if (m.texto) Share.share({ message: String(m.texto) }).catch(() => {}); break;
      case "compartilhar": if (typeof m.img === "string" && m.img.startsWith("data:image/png;base64,")) chama("poteCompartilhou", await compartilhaImagem(m.img).catch(() => false)); break;
      case "arquivo": if (typeof m.texto === "string") { if (!m.texto) marcaEntrada(false); chama("poteArquivo", await compartilhaCopia(m.texto).catch(() => false)); } break;
      case "galeria": { const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 1 }); if (r.canceled || !r.assets?.[0]) break; const url = await dataURL(r.assets[0].uri, 1600, 0.85).catch(() => null); if (url) chama("poteGaleriaFoto", url); break; }
    }
  }, [avisaGravacao, saiDaCamera, setBarra, setDemo, setTemaDoApp]);

  /* a aba à vista liga o Pote, mostra a sua tela e recebe os recados */
  const [letras, semLetras] = useFonts({ Caveat: require("../../assets/fonts/Caveat-Bold.ttf") }), [dados, setDados] = useState(estaPronto), temArea = !!area && dados && (letras || !!semLetras);
  useEffect(() => { if (!dados) (trazendo ??= traz(cofre()).then(() => { pronto = true; })).then(() => setDados(true)); }, [dados]);
  useFocusEffect(useCallback(() => {
    if (!temArea) return;
    focada.current = true; setAVista(true);
    let larga: (() => void) | undefined;
    /* primeiro a aba aparece, com a sua última tela ou o desenho de espera; a conta vem no quadro seguinte. Quem só passou por ela não a paga */
    const quadro = requestAnimationFrame(() => {
      const x = pegaLigado(); if (!x) return; mostra();
      larga = x.assume({ recado, escolhe: setPedido });
      x.q.vivo.pausa(false); x.chama("poteAba", aba, true); x.q.vivo.prepara(PREPARA);
    });
    const voltar = BackHandler.addEventListener("hardwareBackPress", () => { ligado?.l.chama("poteVoltar"); return true; });
    return () => { cancelAnimationFrame(quadro); focada.current = false; setAVista(false); setRoletas([]); saiDaCamera(); voltar.remove(); larga?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [temArea, pegaLigado, recado, saiDaCamera, aba, geracao]));

  const { w, h } = area ?? { w: 0, h: 0 }, ti = IOS ? insets.top : 0, pi = IOS ? insets.bottom : 0;
  useEffect(() => { if (l && aVista && w) { l.q.vivo.w.document.documentElement.style.setProperty("--pad-abas", folga + "px"); muda({ w, h, topo: ti, pe: pi, escuro: sistemaEscuro }); } }, [l, aVista, w, h, ti, pi, folga, sistemaEscuro, muda]);
  useEffect(() => { if (aVista) l?.chama("poteLetra", fontScale); }, [l, aVista, fontScale]);
  useEffect(() => { if (aVista) l?.chama("poteTema", sistemaEscuro); }, [l, aVista, sistemaEscuro]);
  useEffect(() => {
    const poe = (k: "calmo" | "contraste") => (v: boolean) => { conforto[k] = v; if (focada.current) muda({ [k]: v }); };
    AccessibilityInfo.isReduceMotionEnabled().then(poe("calmo")).catch(() => {}); const a = [AccessibilityInfo.addEventListener("reduceMotionChanged", poe("calmo"))];
    if (IOS) { AccessibilityInfo.isDarkerSystemColorsEnabled().then(poe("contraste")).catch(() => {}); a.push(AccessibilityInfo.addEventListener("darkerSystemColorsChanged", poe("contraste"))); }
    const abre = Keyboard.addListener(IOS ? "keyboardWillChangeFrame" : "keyboardDidShow", e => { if (focada.current) setTeclado(e.endCoordinates.screenY); }), fecha = Keyboard.addListener(IOS ? "keyboardWillHide" : "keyboardDidHide", () => setTeclado(null));
    const volta = AppState.addEventListener("change", e => { if (e === "active" && focada.current) { confereLembretes()?.then(x => ligado?.l.chama("poteLembretes", x)); ligado?.l.chama("poteSaudeVer"); } });
    return () => { a.forEach(x => x.remove()); abre.remove(); fecha.remove(); volta.remove(); };
  }, [muda]);
  /* no iPhone o teclado cobre a tela, e as regras sabem quanto; no Android a tela encolhe */
  const [teclado, setTeclado] = useState<number | null>(null), [alto, setAlto] = useState(0), coberto = aVista && teclado !== null ? Math.max(0, alto - teclado) : 0;
  useEffect(() => { if (IOS && aVista) muda({ teclado: coberto }); }, [coberto, aVista, muda]);

  const fundo = escuro ? "#121212" : "#F2F2F2", espera = <Esqueleto aba={aba} escuro={escuro} topo={ANDROID ? 0 : insets.top} ativo={aVista} />;
  return (
    <View style={{ flex: 1, backgroundColor: fundo, paddingTop: topo, paddingBottom: ANDROID ? coberto : 0 }} onLayout={e => setAlto(e.nativeEvent.layout.height)}>
      {aVista && <StatusBar style={escuro ? "light" : "dark"} />}
      <View style={st.tela} onLayout={e => { const { width, height } = e.nativeEvent.layout; if (width && height) setArea(a => a && a.w === width && a.h === height ? a : { w: width, h: height }); }}>
        {l && <Tela key={geracao + demo} q={l.q} aba={aba} ativa={aVista} espera={espera}>
          {roletas.length > 0 && (
            <View style={[st.roletas, corte > 0 && { bottom: undefined, height: corte }]} pointerEvents="box-none">
              {roletas.map(r => (
                <View key={r.c} style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, opacity: r.fraco ? 0.6 : 1 }} onTouchStart={() => l.q.vivo.w.document.activeElement?.blur?.()}>
                  <Tremor vez={tremor.c === r.c ? tremor.vez : 0}><RoletaDoCelular r={r} escuro={escuro} aoEscolher={i => { setRoletas(x => x.map(o => (o.c === r.c ? { ...o, i } : o))); l.chama("poteRoleta", r.c, i); }} /></Tremor>
                </View>
              ))}
            </View>
          )}
        </Tela>}
        {!l && espera}
        {l && aVista && <Regua med={l.med} />}
      </View>
      {topo > 0 && veu && <View pointerEvents="none" style={[st.veu, { height: topo }]} />}
      {Gravador && gravador && <Gravador {...gravador} base={Math.max(folga, gravador.base)} aoEstado={avisaGravacao} aoFechar={fechouCamera} />}
      {pedido && <Escolha p={pedido} escuro={escuro} largura={w} Roleta={RoletaDoCelular} aoFechar={() => setPedido(null)} />}
    </View>
  );
}
const st = StyleSheet.create({
  tela: { flex: 1 }, roletas: { ...StyleSheet.absoluteFill, overflow: "hidden" },
  veu: { position: "absolute", top: 0, left: 0, right: 0, backgroundColor: "rgba(0,0,0,0.6)" },
});
