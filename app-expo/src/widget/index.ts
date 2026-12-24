import { requireOptionalNativeModule } from "expo";
import { Platform } from "react-native";
import { leQuadros, VAZIO } from "./dados";

/* O Expo Go não traz o módulo de widgets. Lá, importar o pacote derrubaria o app, então só carregamos quando ele existe. */
export const TEM_WIDGET = Platform.OS !== "web" && !!requireOptionalNativeModule("ExpoWidgets");

export function atualizaWidget(lista: unknown) {
  if (!TEM_WIDGET) return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const widget = (require("./PoteWidget") as typeof import("./PoteWidget")).default;
    const quadros = leQuadros(lista);
    // O Android não troca de quadro sozinho: mostra o de hoje até o app abrir de novo.
    if (Platform.OS === "android" || !quadros.length) widget.updateSnapshot(quadros[0] ?? VAZIO);
    else widget.updateTimeline(quadros.map(q => ({ date: new Date(q.em), props: q })));
  } catch (e) {
    if (__DEV__) console.warn("widget", e);
  }
}
