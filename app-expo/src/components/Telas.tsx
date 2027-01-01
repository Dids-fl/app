import { NATIVO, type Aba } from "./pote";
import type { ComponentType } from "react";

/* As telas nativas e as da página embutida são as mesmas. A chave fica até as nativas passarem por todos os testes no celular: EXPO_PUBLIC_POTE_NATIVO=sim */
/* eslint-disable @typescript-eslint/no-require-imports */
const Telas = (NATIVO ? require("./PoteNativo") : require("./PoteWeb")) as { default: ComponentType<{ aba: Aba }> };
export default Telas.default;
