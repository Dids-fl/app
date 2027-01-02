import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { Platform, useColorScheme, useWindowDimensions } from "react-native";
import { DESCANSO } from "../components/lembretes";
import { ABAS, BarraCtx, DEMO_INICIAL, NATIVO } from "../components/pote";
import Ponte from "../components/Ponte";

/* dois toques seguidos na barra: a resposta do primeiro chega depois do segundo e levava a pessoa de volta para a aba anterior.
   Assim o celular recusa a resposta atrasada, e vale o último toque */
const DA_BARRA = { rejectStaleNavStateUpdates: true };

export default function Layout() {
  /* a barra só aparece quando a página pede: quem ainda não fez o cadastro não a vê na abertura */
  const [barra, setBarra] = useState(false);
  /* o tema escolhido no Perfil, que pode ser diferente do celular */
  const [temaEscuro, setTemaEscuro] = useState<boolean | null>(null);
  const [demo, setDemo] = useState(DEMO_INICIAL);
  const ctx = useMemo(() => ({ barra, setBarra, demo, setDemo, temaEscuro, setTemaEscuro }), [barra, demo, temaEscuro]);
  const sistemaEscuro = useColorScheme() === "dark";
  const escuro = temaEscuro ?? sistemaEscuro;
  /* no Android, o nome da aba cresce com a letra do celular e era cortado ("Calor…"): cresce só até o nome mais comprido caber na coluna */
  const { width, fontScale } = useWindowDimensions();
  const letra = { fontSize: Math.min(12 * fontScale, (width / ABAS.length - 8) / 5) / fontScale };
  // Tocar no lembrete abre o Início, onde está o treino do dia. O aviso de descanso volta para o treino.
  useEffect(() => {
    const toque = Notifications.addNotificationResponseReceivedListener((r) => router.navigate(r.notification.request.identifier === DESCANSO ? "/treino" : "/"));
    return () => toque.remove();
  }, []);
  // Mesmas cores da aba selecionada no protótipo (--foco e --suave).
  const corAba = escuro ? "#FC9850" : "#D96500";
  const fundoAba = escuro ? "#2A2A2A" : "#EBEBEB";
  /* no Android, a barra seguia só o tema do celular: as cores vão escritas. No iPhone, o sistema já a adapta ao que está atrás */
  const cores = Platform.OS === "android" ? {
    backgroundColor: escuro ? "#1E1E1E" : "#FFFFFF",
    iconColor: { default: escuro ? "#D2D2D2" : "#494949", selected: corAba },
    labelStyle: { default: { ...letra, color: escuro ? "#D2D2D2" : "#494949" }, selected: { ...letra, color: corAba } },
    rippleColor: fundoAba,
  } : {};
  return (
    <BarraCtx.Provider value={ctx}>
      <StatusBar style="auto" />
      <NativeTabs hidden={!barra} minimizeBehavior="never" labelVisibilityMode="labeled" tintColor={corAba} indicatorColor={fundoAba} unstable_nativeProps={DA_BARRA} {...cores}>
        {ABAS.map(a => (
          <NativeTabs.Trigger key={a.rota} name={a.rota}>
            <NativeTabs.Trigger.Icon sf={{ default: a.sf, selected: a.sfSel }} md={a.md} />
            <NativeTabs.Trigger.Label>{a.nome}</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>
        ))}
      </NativeTabs>
      {NATIVO && <Ponte />}
    </BarraCtx.Provider>
  );
}
