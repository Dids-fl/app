import type React from "react";
import * as ImagePicker from "expo-image-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { router, useFocusEffect } from "expo-router";
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Animated, Appearance, AppState, BackHandler, Keyboard, Linking, Platform, Pressable, Share, StyleSheet, Text, useColorScheme, useWindowDimensions, View } from "react-native";
import { initialWindowMetrics, useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView, type WebViewMessageEvent } from "react-native-webview";
import { StatusBar } from "expo-status-bar";
import type { WebViewHttpErrorEvent } from "react-native-webview/lib/WebViewTypes";
import Esqueleto, { marcaEntrada } from "./Esqueleto";
import { agendaLembretes, avisaDescanso, confereLembretes, type EstadoLembretes, type Lembrete } from "./lembretes";
import { PAGINA } from "../pagina/pagina";
import { atualizaWidget, TEM_WIDGET } from "../widget";
import { TEM_GRAVACAO, type EstadoGravacao } from "./gravacao";
import { leRoletas, TEM_ROLETAS, type PropsRoleta, type Roleta } from "./roletas";
import { abreAjustesSaude, leSaude, TEM_SAUDE } from "./saude";
import { TEM_TATIL, vibraNoCelular } from "./tatil";
import { ABAS, DEV, doPote, EMBUTIDA, mensagemDoPote, POTE_URL, urlDo, useBarra, type Aba } from "./pote";

/* Cada aba é uma cópia da página. O contrato com ela está no index.html do protótipo:
   - window.poteNativo = { abas, aba, ativa, galeria, lembretes, descanso, compartilha, arquivo, convida, widget, tatil, roletas, gravar, saude, sistema, letra, escuro, loja, dev } antes de a página carregar;
   - window.poteAba(aba, ativa) quando a aba aparece ou sai de cena;
   - mensagens da página: barra (mostrar/esconder), aba (trocar), galeria,
     lembretes (lista para agendar; com pedir, mostra o pedido do celular), descanso (a hora do aviso de fim do descanso; 0 cancela), convidar (texto do convite), widget (o pote e os treinos dos próximos 7 dias), demo (trocar de demonstração, só em desenvolvimento), ajustes (abrir os do celular),
     saude (ler os dados do app Saúde ou do Health Connect; com pedir, mostra o pedido do celular; com ajustes, abre o Health Connect),
     tatil (vibrar, só no iPhone), roletas (o lugar e os valores das roletas de "Sobre você"; lista vazia tira todas), rolaTreme (chacoalhar a roleta sem resposta), compartilhar (o recibo do treino, em PNG), arquivo (a cópia dos dados, em JSON; texto vazio apaga a que ficou), tema (claro ou escuro, para a barra de status), veu (há uma janela aberta: o app escurece a faixa do relógio), gravar (abre ou fecha a câmera do treino, por cima da página) e sair;
   - respostas do app: window.poteGaleriaFoto(dataURL), window.poteLembretes(estado), window.poteRoleta(campo, posição), window.poteCompartilhou(deu certo), window.poteArquivo(deu certo), window.poteSaude(dados) e window.poteGravacao(estado);
   - window.poteSaudeVer() quando a pessoa volta ao app: a página decide se pede os dados de novo;
   - window.poteLetra(escala) quando a pessoa muda o tamanho da letra nos ajustes do celular;
   - window.poteTema(escuro) quando o celular muda de claro para escuro, ou o contrário;
   - window.poteVoltar() quando a pessoa toca no Voltar do Android. */

/* sem o módulo da Apple, importar a roleta derrubaria o app: só carregamos quando ele existe */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const RoletaDoCelular = TEM_ROLETAS ? (require("./Roleta") as { default: React.ComponentType<PropsRoleta> }).default : null;

/* o mesmo vale para a câmera do treino */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const Gravacao = TEM_GRAVACAO ? (require("./Gravador") as typeof import("./Gravador")) : null;
const Gravador = Gravacao?.default;

const js = (v: unknown) => JSON.stringify(v);
const ANDROID = Platform.OS === "android";
const nativo = (aba: Aba, letra: number, escuro: boolean) => ({ abas: true, aba, ativa: false, galeria: true, lembretes: true, descanso: true, compartilha: true, arquivo: true, convida: true, widget: TEM_WIDGET, tatil: TEM_TATIL, roletas: TEM_ROLETAS, gravar: TEM_GRAVACAO, saude: TEM_SAUDE, sistema: Platform.OS, letra, escuro, loja: !DEV, dev: DEV });
/* No Android, o código que o app põe antes da página pode chegar atrasado: a página se achava num navegador e mostrava a própria barra
   embaixo da barra do celular. Na página embutida, o recado vai escrito dentro dela, e js/carga.js o lê antes de tudo */
const comNativo = (aba: Aba, letra: number, escuro: boolean) => PAGINA.replace("<head>", () => `<head><meta name="pote-nativo" content="${js(nativo(aba, letra, escuro)).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">`);
const rotaDe = (t: string) => { const a = ABAS.find(x => x.t === t); return a ? (a.rota === "index" ? "/" : `/${a.rota}`) : null; };

async function dataURL(uri: string, largura: number, qualidade: number) {
  const ctx = ImageManipulator.manipulate(uri);
  ctx.resize({ width: largura });
  const img = await ctx.renderAsync();
  const r = await img.saveAsync({ base64: true, compress: qualidade, format: SaveFormat.JPEG });
  return r.base64 ? `data:image/jpeg;base64,${r.base64}` : null;
}

/* a imagem chega da página como texto: vira arquivo temporário e vai para a folha de compartilhar do celular */
async function compartilhaImagem(url: string) {
  if (!(await Sharing.isAvailableAsync())) return false;
  const img = await ImageManipulator.manipulate(url).renderAsync();
  const { uri } = await img.saveAsync({ format: SaveFormat.PNG });
  await Sharing.shareAsync(uri, { mimeType: "image/png", UTI: "public.png", dialogTitle: "Compartilhar o recibo" });
  return true;
}

/* a cópia dos dados vira um arquivo temporário e vai para a folha de compartilhar: a pessoa salva ou manda para o outro celular.
   Não dá para apagar logo depois, porque o outro programa ainda pode estar lendo: cada cópia substitui a anterior, e excluir a conta apaga */
async function compartilhaCopia(texto: string) {
  const arq = new File(Paths.cache, "pote-meus-dados.json");
  if (!texto) { if (arq.exists) arq.delete(); return true; }
  if (!(await Sharing.isAvailableAsync())) return false;
  arq.create({ overwrite: true });
  await arq.write(texto);
  await Sharing.shareAsync(arq.uri, { mimeType: "application/json", dialogTitle: "Salvar a cópia dos dados" });
  return true;
}

/* chacoalha para os lados, no mesmo ritmo da página, quando falta responder */
function Tremor({ vez, children }: { vez: number; children: React.ReactNode }) {
  const [x] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!vez) return;
    const a = Animated.sequence([-8, 8, -5, 8, -8, 4, 0].map(toValue => Animated.timing(x, { toValue, duration: 60, useNativeDriver: true })));
    a.start();
    return () => { a.stop(); x.setValue(0); };
  }, [vez, x]);
  return <Animated.View style={{ transform: [{ translateX: x }] }}>{children}</Animated.View>;
}

export default function PoteWeb({ aba }: { aba: Aba }) {
  const web = useRef<{ injectJavaScript: (c: string) => void } | null>(null);
  const focada = useRef(false);
  const [focadaNaTela, setFocadaNaTela] = useState(false);
  const carregada = useRef(false);
  const [erro, setErro] = useState(false);
  const [chave, setChave] = useState(0);
  const [roletas, setRoletas] = useState<Roleta[]>([]);
  const [corte, setCorte] = useState(0);
  const [tremor, setTremor] = useState({ c: "", vez: 0 });
  const [gravador, setGravador] = useState<{ folha: boolean; base: number; saindo: boolean } | null>(null);
  const camera = useRef<"fechada" | "pedindo" | "aberta">("fechada");
  /* a aba aberta carrega primeiro; as outras entram depois, uma de cada vez, para não disputar a internet e o processador */
  const [montada, setMontada] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMontada(true), 2500 + 1200 * ABAS.findIndex(a => a.t === aba));
    return () => clearTimeout(t);
  }, [aba]);
  const { barra, setBarra, demo, setDemo, setTemaEscuro: setTemaDoApp } = useBarra();
  const insets = useSafeAreaInsets();
  const sistemaEscuro = useColorScheme() === "dark";
  const { fontScale } = useWindowDimensions();
  const [escuroInicial] = useState(sistemaEscuro);
  const [letraInicial] = useState(fontScale); // trocar a fonte da página a recarregaria: as mudanças de letra vão por poteLetra
  const embutida = EMBUTIDA && !demo;
  const fonte = useMemo(() => embutida ? { html: ANDROID ? comNativo(aba, letraInicial, escuroInicial) : PAGINA, baseUrl: POTE_URL } : { uri: urlDo(demo) }, [embutida, demo, aba, letraInicial, escuroInicial]);
  /* no Android, a página desenha até as bordas e não sabe do relógio nem do teclado: o app separa os dois espaços */
  const [alto, setAlto] = useState(0);
  const [teclado, setTeclado] = useState<number | null>(null); // onde o teclado começa
  const [veu, setVeu] = useState(false);
  useEffect(() => {
    if (!ANDROID) return;
    const abre = Keyboard.addListener("keyboardDidShow", e => setTeclado(e.endCoordinates.screenY));
    const fecha = Keyboard.addListener("keyboardDidHide", () => setTeclado(null));
    return () => { abre.remove(); fecha.remove(); };
  }, []);
  const topo = ANDROID ? insets.top : 0;
  const coberto = ANDROID && focadaNaTela && teclado !== null ? Math.max(0, alto - teclado) : 0;
  // A pessoa pode escolher no Perfil um tema diferente do celular: a página avisa.
  const [temaEscuro, setTemaEscuro] = useState<boolean | null>(null);
  const escuro = temaEscuro ?? sistemaEscuro;

  /* no iOS a barra de abas fica por cima do conteúdo: a página ganha esse espaço no fim.
     Dentro das abas, a margem de baixo já vem com a barra somada: é a altura real dela. Se ainda não veio, vale a margem do aparelho mais os 49 da barra */
  const pe = initialWindowMetrics?.insets.bottom ?? 0;
  const folga = Platform.OS === "ios" && barra ? Math.max(insets.bottom, pe + 49) : 0;
  const injeta = useCallback((c: string) => web.current?.injectJavaScript(`try{${c}}catch(e){};true;`), []);
  useEffect(() => { injeta(`window.poteLetra && window.poteLetra(${fontScale});`); }, [fontScale, injeta]);
  useEffect(() => { injeta(`window.poteTema && window.poteTema(${sistemaEscuro});`); }, [sistemaEscuro, injeta]);
  const sincronizaAba = useCallback(() => {
    if (!carregada.current) return;
    injeta(`window.poteAba && window.poteAba(${js(aba)}, ${focada.current});`);
    if (!focada.current) return;
    // A página publicada pode ainda ficar sem cadastro ao reler o estado vazio.
    injeta(`if (typeof S !== 'undefined' && !S.ob && !S.q && typeof novoQ === 'function') {
      S.q = novoQ('ob'); desenhar(true);
    }`);
  }, [aba, injeta]);

  const avisaGravacao = useCallback((estado: EstadoGravacao) => injeta(`window.poteGravacao && window.poteGravacao(${js(estado)});`), [injeta]);
  /* a janela salva o que estiver gravando e só então chama fechouCamera */
  const saiDaCamera = useCallback(() => {
    if (camera.current === "pedindo") camera.current = "fechada";
    setGravador(g => g && { ...g, saindo: true });
  }, []);
  const fechouCamera = useCallback(() => { camera.current = "fechada"; setGravador(null); avisaGravacao("fechada"); }, [avisaGravacao]);

  useFocusEffect(
    useCallback(() => {
      focada.current = true;
      setFocadaNaTela(true);
      setMontada(true);
      sincronizaAba();
      // O Voltar do Android é da página: ela fecha a folha, volta uma tela ou avisa para sair.
      const voltar = BackHandler.addEventListener("hardwareBackPress", () => {
        if (!carregada.current) return false;
        injeta("window.poteVoltar && window.poteVoltar();");
        return true;
      });
      return () => { focada.current = false; setFocadaNaTela(false); saiDaCamera(); voltar.remove(); sincronizaAba(); };
    }, [sincronizaAba, injeta, saiDaCamera]),
  );

  /* o celular fechou a página para liberar memória: sem isto, a aba fica em branco. A aba à vista recarrega já; as outras, quando a pessoa voltar a elas */
  const paginaCaiu = useCallback(() => {
    carregada.current = false;
    setRoletas([]);
    saiDaCamera();
    setChave(k => k + 1);
    if (!focada.current) setMontada(false);
  }, [saiDaCamera]);

  const avisaLembretes = useCallback((estado: EstadoLembretes) => {
    injeta(`window.poteLembretes && window.poteLembretes(${js(estado)});`);
  }, [injeta]);

  useEffect(() => {
    const ouvinte = AppState.addEventListener("change", estado => {
      if (estado === "active" && focada.current && carregada.current) { confereLembretes()?.then(avisaLembretes); injeta("window.poteSaudeVer && window.poteSaudeVer();"); }
    });
    return () => ouvinte.remove();
  }, [avisaLembretes, injeta]);

  useEffect(() => { injeta(`document.documentElement.style.setProperty('--pad-abas', '${folga}px');`); }, [folga, injeta]);

  // A página pode restaurar outra aba no primeiro desenho. Só a ativamos depois de carregar.
  const antes = `
    window.poteNativo = ${js(nativo(aba, fontScale, sistemaEscuro))};
    document.addEventListener('DOMContentLoaded', function () {
      var s = document.createElement('style');
      s.textContent = '.abas-nativas #app>main::after{content:"";display:block;height:var(--pad-abas,0px)}';
      document.head.appendChild(s);
      document.documentElement.style.setProperty('--pad-abas', '${folga}px');
    });
    true;`;

  const aoMensagem = async (e: WebViewMessageEvent) => {
    if (!mensagemDoPote(e.nativeEvent.url)) return; // só a página do Pote usa a câmera, as fotos e os avisos
    let m: { tipo?: string; vis?: boolean; t?: string; lista?: Lembrete[]; modo?: string; img?: string; escuro?: boolean; doCelular?: boolean; pedir?: boolean; texto?: string; quadros?: unknown; ms?: unknown; roletas?: unknown; corte?: unknown; c?: unknown; abre?: boolean; folha?: boolean; base?: unknown; desde?: unknown; ajustes?: boolean; em?: unknown; corpo?: unknown };
    try { m = JSON.parse(e.nativeEvent.data); } catch { return; }
    if (m.tipo === "barra" && focada.current && carregada.current) { setBarra(!!m.vis); if (m.vis) marcaEntrada(true); }
    else if (m.tipo === "aba" && focada.current && carregada.current && m.t) { const r = rotaDe(m.t); if (r) router.navigate(r as never); }
    else if (m.tipo === "demo" && DEV) setDemo(m.modo || "");
    /* no iPhone, a barra de abas é do sistema e seguia o tema do celular: com o app claro num celular escuro, ela ficava cinza com ícones brancos */
    else if (m.tipo === "tema") { setTemaEscuro(!!m.escuro); if (focada.current) { setTemaDoApp(!!m.escuro); if (Platform.OS === "ios") Appearance.setColorScheme(m.doCelular === false ? (m.escuro ? "dark" : "light") : "auto"); } }
    else if (m.tipo === "veu") setVeu(!!m.vis);
    else if (m.tipo === "sair" && focada.current) BackHandler.exitApp();
    else if (m.tipo === "ajustes") Linking.openSettings().catch(() => {});
    else if (m.tipo === "lembretes" && focada.current && Array.isArray(m.lista)) avisaLembretes(await agendaLembretes(m.lista, m.pedir !== false));
    else if (m.tipo === "descanso" && focada.current && typeof m.em === "number") avisaDescanso(m.em, typeof m.corpo === "string" ? m.corpo : "");
    else if (m.tipo === "saude" && focada.current) {
      if (m.ajustes) return abreAjustesSaude();
      const dados = await leSaude(m.desde, !!m.pedir);
      injeta(`window.poteSaude && window.poteSaude(${js(dados)});`);
    }
    else if (m.tipo === "roletas" && RoletaDoCelular) { if (focada.current) { setRoletas(antes => leRoletas(m.roletas, antes)); setCorte(typeof m.corte === "number" ? m.corte : 0); } }
    else if (m.tipo === "rolaTreme" && focada.current) setTremor(t => ({ c: String(m.c), vez: t.vez + 1 }));
    else if (m.tipo === "gravar" && Gravacao && focada.current) {
      if (!m.abre) return saiDaCamera();
      const lugar = { folha: !!m.folha, base: typeof m.base === "number" ? m.base : 0, saindo: false };
      if (camera.current === "aberta") return setGravador(g => g && lugar);
      if (camera.current === "pedindo") return;
      camera.current = "pedindo";
      const pode = await Gravacao.pedeGravacao().catch(() => "semcamera" as const);
      if ((camera.current as string) !== "pedindo") return avisaGravacao("fechada"); // a pessoa saiu da tela enquanto o celular perguntava
      if (pode !== "ok") { camera.current = "fechada"; return avisaGravacao(pode); }
      camera.current = "aberta";
      setGravador(lugar);
      avisaGravacao("aberta");
    }
    else if (m.tipo === "tatil" && focada.current) vibraNoCelular(m.ms);
    else if (m.tipo === "widget" && focada.current) atualizaWidget(m.quadros);
    else if (m.tipo === "convidar" && focada.current && m.texto) Share.share({ message: m.texto }).catch(() => {});
    else if (m.tipo === "compartilhar" && focada.current && m.img?.startsWith("data:image/png;base64,")) {
      const ok = await compartilhaImagem(m.img).catch(() => false);
      injeta(`window.poteCompartilhou && window.poteCompartilhou(${ok});`);
    } else if (m.tipo === "arquivo" && focada.current && typeof m.texto === "string") {
      if (!m.texto) marcaEntrada(false); // conta excluída: a próxima abertura volta ao começo
      const ok = await compartilhaCopia(m.texto).catch(() => false);
      injeta(`window.poteArquivo && window.poteArquivo(${ok});`);
    } else if (m.tipo === "galeria") {
      const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 1 });
      if (r.canceled || !r.assets?.[0]) return;
      const url = await dataURL(r.assets[0].uri, 1600, 0.85).catch(() => null);
      if (url) injeta(`window.poteGaleriaFoto && window.poteGaleriaFoto(${js(url)});`);
    }
  };

  // O mesmo --fundo da página: a barra de status (hora, sinal, bateria) some na tela.
  const fundo = escuro ? "#121212" : "#F2F2F2";
  if (erro) return (
    <View style={[st.centro, { backgroundColor: fundo }]}>
      <Text style={[st.txt, { color: escuro ? "#fff" : "#111" }]}>Não deu para abrir o Pote. Confira a internet.</Text>
      <Pressable accessibilityRole="button" style={st.btn} onPress={() => { setErro(false); setChave(k => k + 1); }}>
        <Text style={st.btnTxt}>Tentar de novo</Text>
      </Pressable>
    </View>
  );
  const esqueleto = <Esqueleto aba={aba} escuro={escuro} topo={ANDROID ? 0 : insets.top} ativo={focadaNaTela} />;
  if (!montada) return <View style={{ flex: 1, backgroundColor: fundo, paddingTop: topo }}>{esqueleto}</View>;
  return (
    <View style={{ flex: 1, backgroundColor: fundo, paddingTop: topo, paddingBottom: coberto }} onLayout={e => setAlto(e.nativeEvent.layout.height)}>
      {focadaNaTela && <StatusBar style={escuro ? "light" : "dark"} />}
      <View style={st.pagina}>
      <WebView
        key={`${chave}-${demo}`}
        {...({ ref: web } as object)}
        source={fonte}
        onShouldStartLoadWithRequest={p => {
          if (p.isTopFrame === false || doPote(p.url) || /^(about|blob|data):/i.test(p.url)) return true;
          if (/^(https?|mailto|tel):/i.test(p.url)) Linking.openURL(p.url).catch(() => {}); // o resto abre fora do Pote
          return false;
        }}
        style={{ flex: 1, backgroundColor: fundo }}
        injectedJavaScriptBeforeContentLoaded={ANDROID && embutida ? undefined : antes}
        onLoadStart={() => { carregada.current = false; setRoletas([]); }}
        onLoad={() => { carregada.current = true; injeta(`window.poteLetra && window.poteLetra(${fontScale}); window.poteTema && window.poteTema(${sistemaEscuro});`); sincronizaAba(); }}
        onMessage={aoMensagem}
        onContentProcessDidTerminate={paginaCaiu}
        onRenderProcessGone={paginaCaiu}
        onError={() => { setErro(true); setBarra(true); }}
        onHttpError={(e: WebViewHttpErrorEvent): void => { if (e.nativeEvent.statusCode >= 500) { setErro(true); setBarra(true); } }}
        startInLoadingState
        renderLoading={(): React.ReactElement => <View style={[st.carregando, { backgroundColor: fundo }]}>{esqueleto}</View>}
        textZoom={100} // a página cuida da letra: no Android, o aumento do sistema entraria duas vezes
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={["https://*", "http://*", "about:*", "blob:*", "data:*", "mailto:*", "tel:*"]}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        geolocationEnabled
        mediaCapturePermissionGrantType="grant"
        allowsBackForwardNavigationGestures={false}
        contentInsetAdjustmentBehavior="never"
        bounces={false}
        overScrollMode="never"
        setSupportMultipleWindows={false}
        allowFileAccess
      />
      {RoletaDoCelular && roletas.length > 0 && (
        // o Continuar fica por cima: a roleta some ao passar por trás dele
        <View style={[st.roletas, corte > 0 && { bottom: undefined, height: corte }]} pointerEvents="box-none">
          {roletas.map(r => (
            // tocar na roleta guarda o teclado, como em qualquer tela do celular
            <View key={r.c} style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, opacity: r.fraco ? 0.6 : 1 }} 
              onTouchStart={() => injeta("document.activeElement && document.activeElement.blur();")}>
              <Tremor vez={tremor.c === r.c ? tremor.vez : 0}><RoletaDoCelular r={r} escuro={escuro} aoEscolher={i => {
                setRoletas(l => l.map(o => (o.c === r.c ? { ...o, i } : o)));
                injeta(`window.poteRoleta && window.poteRoleta(${js(r.c)}, ${js(i)});`);
              }} /></Tremor>
            </View>
          ))}
        </View>
      )}
      </View>
      {topo > 0 && veu && <View pointerEvents="none" style={[st.veu, { height: topo }]} />}
      {Gravador && gravador && <Gravador {...gravador} base={Math.max(folga, gravador.base)} aoEstado={avisaGravacao} aoFechar={fechouCamera} />}
    </View>
  );
}

const st = StyleSheet.create({
  pagina: { flex: 1 },
  veu: { position: "absolute", top: 0, left: 0, right: 0, backgroundColor: "rgba(0,0,0,0.6)" }, // o mesmo escuro da página atrás das janelas
  roletas: { ...StyleSheet.absoluteFill, overflow: "hidden" },
  carregando: { ...StyleSheet.absoluteFill }, // por cima da página: lado a lado, cada uma ficava com metade da tela
  centro: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 16 },
  txt: { fontSize: 17, textAlign: "center" },
  btn: { backgroundColor: "#111", borderRadius: 12, paddingHorizontal: 20, paddingVertical: 12 },
  btnTxt: { color: "#fff", fontSize: 17, fontWeight: "600" },
});
