import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

/* O iPhone não deixa a página vibrar: ela manda a duração do pulso, e aqui a duração vira força.
   No Android a própria página vibra, com a duração exata de cada pulso. */
export const TEM_TATIL = Platform.OS === "ios";

const { Soft, Light, Medium, Heavy } = Haptics.ImpactFeedbackStyle;

/* ms é um número (um pulso) ou uma lista (uma comemoração: treino feito, descanso terminado) */
export function vibraNoCelular(ms: unknown) {
  if (!TEM_TATIL) return;
  if (Array.isArray(ms) || (typeof ms === "number" && ms >= 60)) { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); return; }
  if (typeof ms !== "number" || !(ms > 0)) return;
  Haptics.impactAsync(ms < 12 ? Soft : ms < 20 ? Light : ms < 32 ? Medium : Heavy).catch(() => {});
}
