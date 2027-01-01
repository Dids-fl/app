import { uuid } from "expo-modules-core";

/* números sorteados pelo sistema, para códigos e senhas: vêm do gerador de identificadores do celular.
   De cada identificador saem os 14 bytes inteiramente sorteados (os bytes 6 e 8 carregam a versão dele) */
export const idAoAcaso = () => uuid.v4();
export function bytesAoAcaso<T extends Uint8Array>(a: T): T {
  for (let i = 0; i < a.length;) { const h = uuid.v4().replace(/-/g, ""); for (let j = 0; j < 16 && i < a.length; j++) if (j !== 6 && j !== 8) a[i++] = parseInt(h.slice(j * 2, j * 2 + 2), 16); }
  return a;
}
