import { ActionSheetIOS, Alert, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { File } from "expo-file-system";
import { dataURL } from "./celular";

export type Escolhido = { url?: string; texto?: string; nome: string; tipo?: string };
const LADO = 1600;

/* no lugar do menu do navegador: câmera ou fotos */
const deOnde = () => new Promise<"camera" | "fotos" | null>(ok => {
  if (Platform.OS === "ios") ActionSheetIOS.showActionSheetWithOptions({ options: ["Cancelar", "Tirar foto", "Escolher das fotos"], cancelButtonIndex: 0 }, i => ok(i === 1 ? "camera" : i === 2 ? "fotos" : null));
  else if (Platform.OS === "web") ok("fotos");
  else Alert.alert("Adicionar foto", undefined, [{ text: "Cancelar", style: "cancel", onPress: () => ok(null) }, { text: "Escolher das fotos", onPress: () => ok("fotos") }, { text: "Tirar foto", onPress: () => ok("camera") }], { cancelable: true, onDismiss: () => ok(null) });
});
async function foto(onde: "camera" | "fotos"): Promise<Escolhido | null> {
  if (onde === "camera" && !(await ImagePicker.requestCameraPermissionsAsync()).granted) { Alert.alert("Câmera sem permissão", "Permita a câmera nos ajustes do celular ou escolha uma foto."); return null; }
  const op = { mediaTypes: ["images"] as ImagePicker.MediaType[], quality: 1 }, r = onde === "camera" ? await ImagePicker.launchCameraAsync(op) : await ImagePicker.launchImageLibraryAsync(op), a = r.canceled ? null : r.assets?.[0];
  if (!a) return null;
  const maior = Math.max(a.width || LADO, a.height || LADO), url = await dataURL(a.uri, Math.round((a.width || LADO) * Math.min(1, LADO / maior)), 0.9);
  return url ? { url, nome: "foto.jpg", tipo: "image/jpeg" } : null;
}
async function copia(): Promise<Escolhido | null> {
  if (Platform.OS === "web") return new Promise(ok => { const i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.id = "arquivo-de-teste"; i.style.display = "none"; i.onchange = async () => { const f = i.files?.[0]; i.remove(); ok(f ? { texto: await f.text(), nome: f.name, tipo: f.type } : null); }; document.body.append(i); });
  const r = await File.pickFileAsync({ mimeTypes: ["application/json", "text/plain"] }); if (r.canceled) return null;
  return { texto: await r.result.text(), nome: r.result.name, tipo: "application/json" };
}
export async function escolheArquivo({ tipos, camera }: { tipos: string; camera: boolean }): Promise<Escolhido | null> {
  try { if (!/image/.test(tipos)) return await copia(); const onde = camera ? await deOnde() : "fotos"; return onde && await foto(onde); } catch (e) { console.warn("[pote] arquivo", e); return null; }
}
