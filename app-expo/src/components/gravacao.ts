import { requireOptionalNativeModule } from "expo";
import { Platform } from "react-native";

/* A câmera do treino. Num app sem os módulos de câmera e galeria, a página não mostra a gravação. */
export const TEM_GRAVACAO = Platform.OS !== "web" && !!requireOptionalNativeModule("ExpoCamera") && !!requireOptionalNativeModule("ExpoMediaLibraryNext");

/* o que a página fica sabendo, em window.poteGravacao */
export type EstadoGravacao = "aberta" | "fechada" | "gravando" | "salvo" | "limite" | "erro" | "naosalvou" | "semcamera" | "semgaleria";

/* folha: há uma janela da página aberta, e a câmera sai da frente. base: altura, em pontos, da barra do descanso até o fim da tela */
export type PropsGravador = {
  folha: boolean;
  base: number;
  saindo: boolean;
  aoEstado: (e: EstadoGravacao) => void;
  aoFechar: () => void;
};
