import { Camera, CameraView, type CameraType } from "expo-camera";
import { requireOptionalNativeModule } from "expo";
import { File } from "expo-file-system";
import { Asset, requestPermissionsAsync } from "expo-media-library";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { useEffect, useRef, useState } from "react";
import { Animated, AppState, Linking, Platform, Pressable, StyleSheet, Text, View, type GestureResponderEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { PropsGravador } from "./gravacao";

/* A câmera do treino, numa janela pequena por cima da página: a pessoa grava e marca as séries sem sair do Pote.
   O vídeo vai para a galeria do celular e o arquivo temporário é apagado. Nada sai do aparelho.
   Começa sem som: ligar o microfone para a música de quem treina e pede mais uma permissão. */

const LARG = 112, ALT = 200, BEIRA = 8, LIMITE_S = 600;
const tela = requireOptionalNativeModule<{ activate?: (t: string) => Promise<unknown>; deactivate?: (t: string) => Promise<unknown> }>("ExpoKeepAwake");
const relogio = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const entre = (v: number, min: number, max: number) => Math.max(min, Math.min(Math.max(min, max), v));

/* câmera e galeria são pedidas antes de abrir: gravar e só depois descobrir que não dá para salvar perderia o vídeo */
export async function pedeGravacao(): Promise<"ok" | "semcamera" | "semgaleria"> {
  if (!(await Camera.requestCameraPermissionsAsync()).granted) return "semcamera";
  // do Android 11 em diante, salvar um arquivo do próprio app na galeria não pede permissão
  if (Platform.OS === "android" && Platform.Version >= 30) return "ok";
  return (await requestPermissionsAsync(true)).granted ? "ok" : "semgaleria";
}

function Icone({ nome, cor = "#fff" }: { nome: SymbolViewProps["name"]; cor?: string }) {
  return <SymbolView name={nome} size={22} tintColor={cor} />;
}

export default function Gravador({ folha, base, saindo, aoEstado, aoFechar }: PropsGravador) {
  const topo = useSafeAreaInsets().top + BEIRA; // abaixo do relógio e do recorte da tela
  const cam = useRef<CameraView | null>(null);
  const parar = useRef(false);
  const inicio = useRef({ x: 0, y: 0 });
  const [fase, setFase] = useState<"abrindo" | "pronta" | "gravando" | "salvando" | "falhou">("abrindo");
  const [lado, setLado] = useState<CameraType>("back");
  const [som, setSom] = useState(false);
  const [micNegado, setMicNegado] = useState(false);
  const [seg, setSeg] = useState(0);
  const [arquivo, setArquivo] = useState<string | null>(null);
  const [area, setArea] = useState({ w: 0, h: 0 });
  const [solta, setSolta] = useState<{ x: number; y: number } | null>(null); // onde a pessoa largou a janela
  const [arraste] = useState(() => new Animated.ValueXY());

  /* à esquerda, para o botão de concluir a série, que fica à direita, continuar livre */
  const maxX = area.w - LARG - BEIRA, maxY = area.h - ALT - BEIRA;
  const x = solta ? entre(solta.x, BEIRA, maxX) : BEIRA, y = solta ? entre(solta.y, topo, maxY) : entre(area.h - ALT - BEIRA - base, topo, maxY);

  useEffect(() => {
    tela?.activate?.("pote-gravacao")?.catch(() => {});
    // com o app fora da tela, o celular corta a câmera: fecha o vídeo antes, para não perder o que já foi gravado
    const ouvinte = AppState.addEventListener("change", e => { if (e === "background") { parar.current = true; cam.current?.stopRecording(); } });
    return () => { ouvinte.remove(); tela?.deactivate?.("pote-gravacao")?.catch(() => {}); };
  }, []);

  /* a página pediu para fechar (o treino acabou ou a pessoa mudou de aba): primeiro salva o que estava gravando.
     Um vídeo que não foi salvo segura a janela, para a pessoa decidir */
  useEffect(() => {
    if (!saindo) return;
    if (fase === "gravando") cam.current?.stopRecording();
    else if (fase === "abrindo" || fase === "pronta") aoFechar();
  }, [saindo, fase, aoFechar]);

  const guarda = async (uri: string, noLimite: boolean) => {
    setFase("salvando");
    try {
      await Asset.create(uri);
      try { new File(uri).delete(); } catch { /* o celular limpa a pasta temporária sozinho */ }
      setArquivo(null);
      setFase("pronta");
      aoEstado(noLimite ? "limite" : "salvo");
    } catch {
      setArquivo(uri);
      setFase("falhou");
      aoEstado("naosalvou");
    }
  };
  const grava = async () => {
    if (fase !== "pronta" || !cam.current) return;
    parar.current = false;
    setSeg(0);
    setFase("gravando");
    aoEstado("gravando");
    const t0 = Date.now();
    const v = await cam.current.recordAsync({ maxDuration: LIMITE_S }).catch(() => undefined);
    if (v?.uri) return guarda(v.uri, Date.now() - t0 >= LIMITE_S * 1000);
    setFase("pronta");
    aoEstado("erro");
  };
  const descarta = () => {
    try { if (arquivo) new File(arquivo).delete(); } catch { /* idem */ }
    setArquivo(null);
    setFase("pronta");
  };
  const trocaSom = async () => {
    if (som) return setSom(false);
    const p = await Camera.requestMicrophonePermissionsAsync();
    if (p.granted) { setSom(true); setMicNegado(false); }
    else if (micNegado) Linking.openSettings().catch(() => {}); // segundo toque depois de negar
    else setMicNegado(true);
  };

  const pega = (e: GestureResponderEvent) => { inicio.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY }; };
  const andou = (e: GestureResponderEvent) => ({ x: e.nativeEvent.pageX - inicio.current.x, y: e.nativeEvent.pageY - inicio.current.y });
  const larga = (e: GestureResponderEvent) => {
    const d = andou(e), fim = x + d.x;
    arraste.setValue({ x: 0, y: 0 });
    setSolta({ x: fim + LARG / 2 < area.w / 2 ? BEIRA : maxX, y: entre(y + d.y, topo, maxY) }); // encosta no lado mais perto
  };

  const gravando = fase === "gravando", some = folha && fase !== "falhou";
  return (
    <View style={st.area} pointerEvents="box-none" onLayout={e => setArea({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {area.h > 0 && (
        <Animated.View
          style={[st.janela, { left: x, top: y, transform: arraste.getTranslateTransform() }, some && st.some]}
          pointerEvents={some ? "none" : "auto"}
          accessibilityElementsHidden={some}
          importantForAccessibility={some ? "no-hide-descendants" : "auto"}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          onResponderGrant={pega}
          onResponderMove={e => arraste.setValue(andou(e))}
          onResponderRelease={larga}
          onResponderTerminate={larga}
        >
          <CameraView
            ref={cam}
            style={StyleSheet.absoluteFill}
            mode="video"
            facing={lado}
            mute={!som}
            videoQuality="1080p"
            ratio="16:9"
            onCameraReady={() => setFase(f => (f === "abrindo" ? "pronta" : f))}
            onMountError={() => { aoEstado("erro"); aoFechar(); }}
            onRecordingProgress={p => {
              setSeg(Math.floor(p.duration));
              if (saindo || parar.current) cam.current?.stopRecording(); // o pedido de parar chegou antes de a gravação começar
            }}
          />
          {fase === "falhou" ? (
            <View style={st.falhou}>
              <Text maxFontSizeMultiplier={1.2} style={st.txt} accessibilityRole="alert">O vídeo não foi salvo.</Text>
              <Pressable accessibilityRole="button" style={({ pressed }) => [st.largo, pressed && st.apertado]} onPress={() => { if (arquivo) guarda(arquivo, false); }}><Text maxFontSizeMultiplier={1.2} style={st.largoTxt}>Tentar de novo</Text></Pressable>
              <Pressable accessibilityRole="button" style={({ pressed }) => [st.largo, st.vazado, pressed && st.apertado]} onPress={descarta}><Text maxFontSizeMultiplier={1.2} style={st.txt}>Descartar</Text></Pressable>
            </View>
          ) : (
            <>
              <View style={st.linha} pointerEvents="box-none">
                {gravando || fase === "salvando" ? <Text maxFontSizeMultiplier={1.4} style={st.tempo}>{gravando ? relogio(seg) : "Salvando"}</Text> : (
                  <>
                    <Pressable accessibilityRole="button" accessibilityLabel="Fechar câmera" style={({ pressed }) => [st.bot, pressed && st.apertado]} onPress={aoFechar}><Icone nome={{ ios: "xmark", android: "close" }} /></Pressable>
                    <Pressable accessibilityRole="switch" accessibilityState={{ checked: som }} accessibilityLabel={micNegado ? "Gravar com som. Microfone bloqueado, toque para abrir os ajustes" : "Gravar com som"} style={({ pressed }) => [st.bot, pressed && st.apertado]} onPress={trocaSom}>
                      <Icone nome={som ? { ios: "mic.fill", android: "mic" } : { ios: "mic.slash.fill", android: "mic_off" }} cor={micNegado ? "#FFB4AB" : "#fff"} />
                    </Pressable>
                  </>
                )}
              </View>
              <View style={[st.linha, st.baixo]} pointerEvents="box-none">
                {!gravando && fase !== "salvando" && (
                  <Pressable accessibilityRole="button" accessibilityLabel={lado === "back" ? "Usar a câmera da frente" : "Usar a câmera de trás"} style={({ pressed }) => [st.bot, pressed && st.apertado]} onPress={() => setLado(l => (l === "back" ? "front" : "back"))}><Icone nome={{ ios: "arrow.triangle.2.circlepath.camera", android: "flip_camera_android" }} /></Pressable>
                )}
                {fase !== "salvando" && (
                  <Pressable accessibilityRole="button" accessibilityLabel={gravando ? "Parar e salvar" : "Gravar"} disabled={fase === "abrindo"} style={({ pressed }) => [st.rec, gravando && st.recMeio, (pressed || fase === "abrindo") && st.apertado]} onPress={gravando ? () => cam.current?.stopRecording() : grava}>
                    <View style={gravando ? st.parar : st.bola} />
                  </Pressable>
                )}
              </View>
            </>
          )}
        </Animated.View>
      )}
      {some && gravando && (
        <Pressable accessibilityRole="button" accessibilityLabel="Parar e salvar" style={({ pressed }) => [st.pilula, { top: topo }, pressed && st.apertado]} onPress={() => cam.current?.stopRecording()}>
          <View style={st.parar} /><Text style={st.txt}>{relogio(seg)}</Text>
        </Pressable>
      )}
    </View>
  );
}

const st = StyleSheet.create({
  area: { ...StyleSheet.absoluteFill },
  janela: { position: "absolute", width: LARG, height: ALT, borderRadius: 21, overflow: "hidden", backgroundColor: "#121212", borderWidth: 1, borderColor: "rgba(255,255,255,0.35)" },
  some: { opacity: 0 },
  linha: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 48 },
  baixo: { position: "absolute", left: 0, right: 0, bottom: 0, minHeight: 56 },
  bot: { width: 48, height: 48, alignItems: "center", justifyContent: "center", borderRadius: 24, backgroundColor: "rgba(0,0,0,0.45)" },
  rec: { width: 48, height: 48, margin: 3, borderRadius: 24, borderWidth: 3, borderColor: "#fff", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.45)" },
  recMeio: { marginLeft: "auto", marginRight: "auto" },
  bola: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#E5302A" },
  parar: { width: 21, height: 21, borderRadius: 5, backgroundColor: "#E5302A" },
  tempo: { flex: 1, textAlign: "center", color: "#fff", fontSize: 16, fontWeight: "600", fontVariant: ["tabular-nums"], textShadowColor: "#000", textShadowRadius: 5 },
  txt: { color: "#fff", fontSize: 16, textAlign: "center" },
  falhou: { ...StyleSheet.absoluteFill, padding: 5, gap: 5, justifyContent: "center", backgroundColor: "#121212" },
  largo: { minHeight: 48, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: "#FC9850" },
  largoTxt: { color: "#121212", fontSize: 16, fontWeight: "600", textAlign: "center" },
  vazado: { backgroundColor: "#2A2A2A" },
  pilula: { position: "absolute", alignSelf: "center", minHeight: 48, paddingHorizontal: 21, borderRadius: 24, flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#121212" },
  apertado: { opacity: 0.6 },
});
