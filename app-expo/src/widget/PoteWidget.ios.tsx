import { HStack, RoundedRectangle, Spacer, Text, VStack, ZStack } from "@expo/ui/swift-ui";
import { containerBackground, font, foregroundStyle, frame, lineLimit, minimumScaleFactor, widgetURL } from "@expo/ui/swift-ui/modifiers";
import { createWidget, type WidgetEnvironment } from "expo-widgets";
import { VAZIO, type QuadroWidget } from "./dados";

/* Roda fora do app, num ambiente isolado: tudo o que usa precisa estar aqui dentro ou vir em q. */
const Pote = (q: QuadroWidget, amb: WidgetEnvironment) => {
  "widget";
  const escuro = amb.colorScheme !== "light";
  const fundo = escuro ? "#1E1E1E" : "#FFFFFF", tinta = escuro ? "#FFFFFF" : "#111111", apoio = escuro ? "#AEAEB2" : "#5F5F64";
  const vidro = escuro ? "#3A3A3C" : "#E5E5EA", tampa = escuro ? "#38BDF8" : "#0369A1", moeda = "#FBBF24";
  const largo = amb.widgetFamily === "systemMedium";
  return (
    <VStack alignment="leading" spacing={3} modifiers={[containerBackground(fundo, "widget"), widgetURL("pote:///")]}>
      <HStack spacing={8}>
        <VStack spacing={2}>
          <RoundedRectangle cornerRadius={2} modifiers={[foregroundStyle(tampa), frame({ width: 22, height: 6 })]} />
          <ZStack alignment="bottom">
            <RoundedRectangle cornerRadius={8} modifiers={[foregroundStyle(vidro), frame({ width: 32, height: 36 })]} />
            <RoundedRectangle cornerRadius={6} modifiers={[foregroundStyle(moeda), frame({ width: 28, height: Math.round(32 * q.cheio) })]} />
          </ZStack>
        </VStack>
        <Text modifiers={[font({ size: 21, weight: "bold" }), foregroundStyle(tinta), lineLimit(1), minimumScaleFactor(0.7)]}>{q.valor}</Text>
        {largo ? <Spacer /> : null}
        {largo ? <Text modifiers={[font({ size: 16 }), foregroundStyle(apoio), lineLimit(1)]}>{q.semana}</Text> : null}
      </HStack>
      <Spacer />
      <Text modifiers={[font({ size: 13 }), foregroundStyle(apoio), lineLimit(1)]}>{q.dia}</Text>
      <Text modifiers={[font({ size: 16, weight: "semibold" }), foregroundStyle(tinta), lineLimit(largo ? 1 : 2), minimumScaleFactor(0.8)]}>{q.treino}</Text>
      <Text modifiers={[font({ size: 13 }), foregroundStyle(apoio), lineLimit(1), minimumScaleFactor(0.8)]}>{q.detalhe}</Text>
    </VStack>
  );
};
export default createWidget<QuadroWidget>("PoteWidget", Pote, VAZIO);
