import { useEffect, useSyncExternalStore } from "react";
import { ESCONDIDA } from "../nucleo/escondida";
import { assinaPonte, chegouDaPonte, ligaPonte, querPonte } from "./pedidos";

/* no computador (só para testes), o próprio navegador faz as contas da peça escondida */
export default function Ponte() {
  const quer = useSyncExternalStore(assinaPonte, querPonte, querPonte);
  useEffect(() => {
    if (!quer) return;
    const entra = new Function(ESCONDIDA)()((m: object) => chegouDaPonte(JSON.parse(JSON.stringify(m)))) as (m: object) => void;
    ligaPonte(t => entra(JSON.parse(t)));
    return () => ligaPonte(null);
  }, [quer]);
  return null;
}
