import { useEffect, useState, type ReactNode } from "react";
import { Animated, Platform } from "react-native";
import { File, Paths } from "expo-file-system";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as Sharing from "expo-sharing";
import { TEM_GRAVACAO } from "./gravacao";
import { ABAS, DEV, type Aba } from "./pote";
import { TEM_ROLETAS } from "./roletas";
import { TEM_SAUDE } from "./saude";
import { TEM_TATIL } from "./tatil";
import { TEM_WIDGET } from "../widget";

/* o que a tela nativa e a página embutida usam do celular, do mesmo jeito */
export const nativo = (aba: Aba, letra: number, escuro: boolean) => ({ abas: true, aba, ativa: false, galeria: true, lembretes: true, descanso: true, compartilha: true, arquivo: true, convida: true, widget: TEM_WIDGET, tatil: TEM_TATIL, roletas: TEM_ROLETAS, gravar: TEM_GRAVACAO, saude: TEM_SAUDE, sistema: Platform.OS, letra, escuro, loja: !DEV, dev: DEV });
export const rotaDe = (t: string) => { const a = ABAS.find(x => x.t === t); return a ? (a.rota === "index" ? "/" : `/${a.rota}`) : null; };

export async function dataURL(uri: string, largura: number, qualidade: number) {
  const ctx = ImageManipulator.manipulate(uri);
  ctx.resize({ width: largura });
  const img = await ctx.renderAsync();
  const r = await img.saveAsync({ base64: true, compress: qualidade, format: SaveFormat.JPEG });
  return r.base64 ? `data:image/jpeg;base64,${r.base64}` : null;
}

/* a imagem chega da página como texto: vira arquivo temporário e vai para a folha de compartilhar do celular */
export async function compartilhaImagem(url: string) {
  if (!(await Sharing.isAvailableAsync())) return false;
  const img = await ImageManipulator.manipulate(url).renderAsync();
  const { uri } = await img.saveAsync({ format: SaveFormat.PNG });
  await Sharing.shareAsync(uri, { mimeType: "image/png", UTI: "public.png", dialogTitle: "Compartilhar o recibo" });
  return true;
}

/* a cópia dos dados vira um arquivo temporário e vai para a folha de compartilhar: a pessoa salva ou manda para o outro celular.
   Não dá para apagar logo depois, porque o outro programa ainda pode estar lendo: cada cópia substitui a anterior, e excluir a conta apaga */
export async function compartilhaCopia(texto: string) {
  const arq = new File(Paths.cache, "pote-meus-dados.json");
  if (!texto) { if (arq.exists) arq.delete(); return true; }
  if (!(await Sharing.isAvailableAsync())) return false;
  arq.create({ overwrite: true });
  await arq.write(texto);
  await Sharing.shareAsync(arq.uri, { mimeType: "application/json", dialogTitle: "Salvar a cópia dos dados" });
  return true;
}

/* chacoalha para os lados, no mesmo ritmo da página, quando falta responder */
export function Tremor({ vez, children }: { vez: number; children: ReactNode }) {
  const [x] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!vez) return;
    const a = Animated.sequence([-8, 8, -5, 8, -8, 4, 0].map(toValue => Animated.timing(x, { toValue, duration: 60, useNativeDriver: true })));
    a.start();
    return () => { a.stop(); x.setValue(0); };
  }, [vez, x]);
  return <Animated.View style={{ transform: [{ translateX: x }] }}>{children}</Animated.View>;
}
