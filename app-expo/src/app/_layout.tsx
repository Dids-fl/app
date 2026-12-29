import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { Platform, useColorScheme, useWindowDimensions } from "react-native";
import { ABAS, BarraCtx, DEMO_INICIAL } from "../components/pote";

export default function Layout() {
  const [barra, setBarra] = useState(true);
  const [demo, setDemo] = useState(DEMO_INICIAL);
  const ctx = useMemo(() => ({ barra, setBarra, demo, setDemo }), [barra, demo]);
  const escuro = useColorScheme() === "dark";
  /* no Android, o nome da aba cresce com a letra do celular e era cortado ("Progres…"): cresce só até "Progresso" caber na coluna */
  const { width, fontScale } = useWindowDimensions();
  const nome = Platform.OS === "android" ? { fontSize: Math.min(12 * fontScale, (width / ABAS.length - 8) / 5) / fontScale } : undefined;
  // Tocar no lembrete abre o Início, onde está o treino do dia.
  useEffect(() => {
    const toque = Notifications.addNotificationResponseReceivedListener(() => router.navigate("/"));
    return () => toque.remove();
  }, []);
  // Mesmas cores da aba selecionada no protótipo (--foco/--acao e --suave).
  const corAba = escuro ? "#A3E635" : "#3F6212";
  const fundoAba = escuro ? "#2A2A2C" : "#ECECF1";
  return (
    <BarraCtx.Provider value={ctx}>
      <StatusBar style="auto" />
      <NativeTabs hidden={!barra} minimizeBehavior="never" tintColor={corAba} indicatorColor={fundoAba} labelStyle={nome}>
        {ABAS.map(a => (
          <NativeTabs.Trigger key={a.rota} name={a.rota}>
            <NativeTabs.Trigger.Icon sf={{ default: a.sf, selected: a.sfSel }} md={a.md} />
            <NativeTabs.Trigger.Label>{a.nome}</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>
        ))}
      </NativeTabs>
    </BarraCtx.Provider>
  );
}
