import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { ABAS, BarraCtx } from "../components/pote";

export default function Layout() {
  const [barra, setBarra] = useState(true);
  const ctx = useMemo(() => ({ barra, setBarra }), [barra]);
  const escuro = useColorScheme() === "dark";
  // Mesmas cores da aba selecionada no protótipo (--foco/--acao e --suave).
  const corAba = escuro ? "#A3E635" : "#3F6212";
  const fundoAba = escuro ? "#1C2614" : "#ECFCCB";
  return (
    <BarraCtx.Provider value={ctx}>
      <StatusBar style="auto" />
      <NativeTabs hidden={!barra} minimizeBehavior="never" tintColor={corAba} indicatorColor={fundoAba}>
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
