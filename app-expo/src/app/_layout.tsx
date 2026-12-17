import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { ABAS, BarraCtx } from "../components/pote";

export default function Layout() {
  const [barra, setBarra] = useState(true);
  const ctx = useMemo(() => ({ barra, setBarra }), [barra]);
  return (
    <BarraCtx.Provider value={ctx}>
      <StatusBar style="auto" />
      <NativeTabs hidden={!barra} minimizeBehavior="never">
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
