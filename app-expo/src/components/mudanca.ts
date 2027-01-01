import { Alert, Platform } from "react-native";
import { embrulho } from "../motor/navegador";
import { guardaBanco, type Guarda } from "./cofre";
import { pedePonte } from "./pedidos";

/* quem já usava o Pote tem os dados guardados na página de antes. Na primeira vez, eles são copiados para o cofre do app.
   Nada é apagado de lá: se algo der errado, a cópia antiga continua inteira */
const MARCA = "pote-nativo-v1", ESPERA = 6000;
export const precisaMudar = (g: Guarda) => Platform.OS !== "web" && g.getItem(MARCA) === null;
type Dados = { local: Record<string, string>; bancos: Record<string, Record<string, { id: string }[]>> };
async function tenta(g: Guarda) {
  for (let vez = 0; vez < 2; vez++) {
    try {
      const d = await Promise.race([pedePonte("guardados", []), new Promise((_, no) => setTimeout(() => no(new Error("demorou")), ESPERA))]) as Dados;
      for (const k in d.local) if (g.getItem(k) === null) g.setItem(k, d.local[k]);
      for (const n in d.bancos) { const b = embrulho.abre(d.bancos[n]) as Dados["bancos"][string]; if (Object.values(b).some(l => l.length)) await guardaBanco(n, Object.fromEntries(Object.entries(b).map(([k, l]) => [k, new Map(l.map(x => [x.id, x]))]))); }
      g.setItem(MARCA, new Date().toISOString()); g.agora(); return true;
    } catch (e) { console.warn("[pote] dados da versão anterior", e); }
  }
  return false;
}
/* se não der, quem decide é a pessoa: começar vazio sem avisar pareceria que o app perdeu tudo */
export async function traz(g: Guarda): Promise<void> {
  while (!await tenta(g)) {
    const denovo = await new Promise<boolean>(ok => Alert.alert("Seus dados não abriram", "Não deu para trazer o que já estava no Pote. Nada foi apagado.", [{ text: "Começar sem eles", style: "destructive", onPress: () => ok(false) }, { text: "Tentar de novo", onPress: () => ok(true) }], { cancelable: false }));
    if (!denovo) { g.setItem(MARCA, "sem"); g.agora(); return; }
  }
}
