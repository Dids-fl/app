import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

/* O iPhone não deixa a página vibrar: ela manda a duração do pulso, e aqui a duração vira força.
   No Android a própria página vibra, com a duração exata de cada pulso. */
export const TEM_TATIL = Platform.OS === "ios";

const { Light, Medium, Heavy } = Haptics.ImpactFeedbackStyle;

/* em desenvolvimento, o terminal do Expo mostra cada pedido e o erro do iPhone, se houver */
const conta = (ms: unknown, p: Promise<void>) => {
  p.then(() => { if (__DEV__) console.log(`[vibração] ${JSON.stringify(ms)} enviada`); },
    e => { if (__DEV__) console.warn(`[vibração] ${JSON.stringify(ms)} falhou: ${String(e)}`); });
};

/* ms é um número (um pulso) ou uma lista (uma comemoração: treino feito, descanso terminado) */
export function vibraNoCelular(ms: unknown) {
  if (!TEM_TATIL) return;
  if (Array.isArray(ms) || (typeof ms === "number" && ms >= 60)) { conta(ms, Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)); return; }
  if (typeof ms !== "number" || !(ms > 0)) return;
  conta(ms, Haptics.impactAsync(ms < 14 ? Light : ms < 26 ? Medium : Heavy));
}
