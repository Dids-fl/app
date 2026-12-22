import * as Notifications from "expo-notifications";
import { AndroidImportance, IosAuthorizationStatus } from "expo-notifications";
import { Platform } from "react-native";

/* Lembretes de treino: a página manda a lista dos próximos avisos e o app agenda no celular.
   São notificações locais, sem servidor. A cada lista nova, as antigas saem e as novas entram. */

export type Lembrete = { em: number; titulo: string; corpo: string };
export type EstadoLembretes = "ok" | "negado" | "vazio" | "erro";

const CANAL = "treinos";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function permitido(pedir: boolean) {
  // No Android 13+, o pedido de permissão só aparece depois que existe um canal.
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CANAL, {
      name: "Lembretes de treino",
      importance: AndroidImportance.HIGH,
    });
  }
  const vale = (p: Notifications.NotificationPermissionsStatus) =>
    p.granted || p.ios?.status === IosAuthorizationStatus.PROVISIONAL;
  const atual = await Notifications.getPermissionsAsync();
  if (vale(atual) || !pedir || !atual.canAskAgain) return vale(atual);
  return vale(await Notifications.requestPermissionsAsync());
}

let agendada: string | null = null; // lista que já está no celular
let ultima: Lembrete[] | null = null; // última lista recebida da página
let fila: Promise<unknown> = Promise.resolve();

async function agenda(lista: Lembrete[], pedir: boolean): Promise<EstadoLembretes> {
  const chave = JSON.stringify(lista);
  try {
    if (!(await permitido(pedir && lista.length > 0))) {
      agendada = null;
      return lista.length ? "negado" : "vazio";
    }
    if (chave !== agendada) {
      agendada = null;
      await Notifications.cancelAllScheduledNotificationsAsync();
      for (const l of lista) {
        if (l.em <= Date.now()) continue;
        await Notifications.scheduleNotificationAsync({
          content: { title: l.titulo, body: l.corpo, sound: true },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: l.em, channelId: CANAL },
        });
      }
      agendada = chave;
    }
    return lista.length ? "ok" : "vazio";
  } catch {
    return "erro";
  }
}

/* As cinco abas podem mandar listas quase juntas: uma de cada vez, para não misturar cancelar e agendar. */
function naFila(tarefa: () => Promise<EstadoLembretes>) {
  const r = fila.then(tarefa);
  fila = r;
  return r;
}

export function agendaLembretes(lista: Lembrete[]) {
  ultima = lista;
  return naFila(() => agenda(lista, true));
}

/* Ao voltar para o app, confere de novo a permissão, que pode ter mudado nos ajustes do celular. */
export function confereLembretes(): Promise<EstadoLembretes> | null {
  const lista = ultima;
  return lista ? naFila(() => agenda(lista, false)) : null;
}
