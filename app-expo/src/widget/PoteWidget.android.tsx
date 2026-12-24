import { Box, Column, Row, Spacer, Text } from "@expo/ui/jetpack-compose";
import { background, cornerRadius, fillMaxSize, height, openURL, paddingAll, size, width } from "@expo/ui/jetpack-compose/modifiers";
import { createWidget, type WidgetEnvironment } from "expo-widgets";
import { VAZIO, type QuadroWidget } from "./dados";

/* No Android só valem alguns componentes e modificadores: veja a lista na documentação do expo-widgets. */
const Pote = (q: QuadroWidget, amb: WidgetEnvironment) => {
  "widget";
  const escuro = amb.colorScheme !== "light";
  const fundo = escuro ? "#1E1E1E" : "#FFFFFF", tinta = escuro ? "#FFFFFF" : "#111111", apoio = escuro ? "#AEAEB2" : "#5F5F64";
  const vidro = escuro ? "#3A3A3C" : "#E5E5EA", tampa = escuro ? "#38BDF8" : "#0369A1", moeda = "#FBBF24";
  const cheio = Math.round(32 * q.cheio);
  return (
    <Column modifiers={[fillMaxSize(), background(fundo), cornerRadius(21), paddingAll(13), openURL("pote:///")]}>
      <Row verticalAlignment="center">
        <Column horizontalAlignment="center">
          <Box modifiers={[size(22, 6), background(tampa), cornerRadius(2)]} />
          <Spacer modifiers={[height(2)]} />
          <Column modifiers={[size(32, 36), background(vidro), cornerRadius(8)]}>
            <Spacer modifiers={[height(36 - cheio)]} />
            <Box modifiers={[size(32, cheio), background(moeda), cornerRadius(8)]} />
          </Column>
        </Column>
        <Spacer modifiers={[width(8)]} />
        <Column>
          <Text color={tinta} maxLines={1} style={{ fontSize: 21, fontWeight: "bold" }}>{q.valor}</Text>
          <Text color={apoio} maxLines={1} style={{ fontSize: 13 }}>{q.semana}</Text>
        </Column>
      </Row>
      <Spacer modifiers={[height(8)]} />
      <Text color={apoio} maxLines={1} style={{ fontSize: 13 }}>{q.dia}</Text>
      <Text color={tinta} maxLines={1} style={{ fontSize: 16, fontWeight: "bold" }}>{q.treino}</Text>
      <Text color={apoio} maxLines={1} style={{ fontSize: 13 }}>{q.detalhe}</Text>
    </Column>
  );
};
export default createWidget<QuadroWidget>("PoteWidget", Pote, VAZIO);
