import { Host, Picker, Text } from "@expo/ui/swift-ui";
import { allowsTightening, clipped, font, frame, labelsHidden, minimumScaleFactor, pickerStyle, tag } from "@expo/ui/swift-ui/modifiers";
import type { PropsRoleta } from "./roletas";

/* a roleta da Apple: desenho, inércia, estalo e vibração são do iPhone.
   Com letra grande ou tela estreita, o valor encolhe em vez de virar "20..." */
export default function Roleta({ r, escuro, aoEscolher }: PropsRoleta) {
  return (
    <Host style={{ width: r.w, height: r.h }} colorScheme={escuro ? "dark" : "light"} ignoreSafeArea="all">
      <Picker
        label={r.nome}
        selection={String(r.i)}
        onSelectionChange={(v: string) => aoEscolher(Number(v))}
        modifiers={[pickerStyle("wheel"), labelsHidden(), frame({ width: r.w, height: r.h }), clipped()]}
      >
        {r.itens.map((t, i) => (
          <Text key={i} modifiers={[tag(String(i)), font({ size: r.fs }), allowsTightening(true), minimumScaleFactor(0.6)]}>{t}</Text>
        ))}
      </Picker>
    </Host>
  );
}
