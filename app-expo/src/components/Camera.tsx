import { Camera, CameraView } from "expo-camera";
import { useEffect, useRef, useState } from "react";
import { Platform, View } from "react-native";
import { dataURL } from "./celular";

/* a câmera da tela Calorias. As regras (calorias.js) pedem como pediam ao navegador: abrir, esperar a imagem, fotografar, ler o código, acender o flash */
type Lido = { valor: string; desde: number; em: number; x?: number; y?: number };
let vista: CameraView | null = null, pronta = false, lido: Lido | null = null, acende: ((v: boolean) => void) | null = null; const espera = new Set<{ ok: () => void; no: (e: Error) => void }>();
const larga = (e: Error) => { for (const q of espera) q.no(e); espera.clear(); };
export const camera = {
  async abre() { if (!(await Camera.requestCameraPermissionsAsync()).granted) throw new Error("NotAllowedError"); },
  ligada: () => pronta, temFlash: () => Platform.OS !== "web",
  pronta: () => pronta ? Promise.resolve() : new Promise<void>((ok, no) => { espera.add({ ok, no }); }),
  fecha() { pronta = false; lido = null; acende?.(false); larga(new Error("fechada")); },
  flash(v: boolean) { acende?.(v); },
  codigo: () => lido && Date.now() - lido.em < 700 ? { ...lido, ha: lido.em - lido.desde } : null,
  async tira(lado: number, qualidade = 0.88) { const f = await vista?.takePictureAsync({ quality: 1, shutterSound: false }); if (!f) return null; return dataURL(f.uri, Math.round(f.width * Math.min(1, lado / Math.max(f.width, f.height))), qualidade); },
};
const TIPOS = { barcodeTypes: ["ean13", "ean8", "upc_a"] as ("ean13" | "ean8" | "upc_a")[] };
export default function CameraDaTela() {
  const ref = useRef<CameraView | null>(null), [luz, setLuz] = useState(false);
  useEffect(() => { acende = setLuz; return () => { acende = null; vista = null; pronta = false; larga(new Error("fechada")); }; }, []);
  return (
    <View style={{ flex: 1, backgroundColor: "#151515", overflow: "hidden" }} pointerEvents="none">
      <CameraView ref={ref} style={{ flex: 1 }} facing="back" enableTorch={luz} animateShutter={false} barcodeScannerSettings={TIPOS}
        onCameraReady={() => { vista = ref.current; pronta = true; for (const q of espera) q.ok(); espera.clear(); }} onMountError={e => larga(new Error(e.message))}
        onBarcodeScanned={r => { const b = r.bounds, tem = !!b?.size?.width; const em = Date.now(); lido = { valor: r.data, em, desde: lido?.valor === r.data && em - lido.em < 700 ? lido.desde : em, ...(tem ? { x: b.origin.x + b.size.width / 2, y: b.origin.y + b.size.height / 2 } : null) }; }} />
    </View>
  );
}
