import { Platform, TurboModuleRegistry } from "react-native";
import type * as HealthKit from "@kingstinct/react-native-healthkit";
import type * as HealthConnect from "react-native-health-connect";

/* Os dados de saúde do celular: app Saúde no iPhone, Health Connect no Android. O Pote só lê, nunca grava lá.
   Relógios e outros apps gravam nesses dois, então o treino do relógio chega por aqui.
   O que é lido vai para a página e não é guardado: a cada abertura o app lê de novo. */

export type TreinoLido = {
  id: string;
  k: string; // atividade do Pote
  modo?: string; // corrida: rua ou esteira; bike: rua ou indoor; natacao: piscina ou aberta
  pe?: "corrida" | "caminhada";
  dia: string;
  hora: string;
  t: number; // segundos
  m: number; // metros
  de: string; // o app ou relógio que gravou
};
export type Saude = {
  estado: "ok" | "negado" | "atualizar" | "indisponivel" | "erro";
  passos?: { dia: string; n: number }[]; // os últimos 7 dias, do mais antigo para hoje
  kcal?: number | null;
  peso?: { kg: number; dia: string } | null;
  treinos?: TreinoLido[];
};

/* o Expo Go não traz estes módulos: sem eles, a página não oferece a conexão */
const IOS = Platform.OS === "ios";
const MODULO = IOS ? "NitroModules" : Platform.OS === "android" ? "HealthConnect" : null;
export const TEM_SAUDE = !!MODULO && !!TurboModuleRegistry.get(MODULO);

/* carregados só quando existem: importar sem o módulo derrubaria o app */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const hk = () => require("@kingstinct/react-native-healthkit") as typeof HealthKit;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const hc = () => require("react-native-health-connect") as typeof HealthConnect;

const dd = (n: number) => String(n).padStart(2, "0");
const diaDe = (d: Date) => `${d.getFullYear()}-${dd(d.getMonth() + 1)}-${dd(d.getDate())}`;
const horaDe = (d: Date) => `${dd(d.getHours())}:${dd(d.getMinutes())}`;
/* os últimos 7 dias do calendário do celular; o de hoje termina agora */
function dias7() {
  const agora = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const ini = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - 6 + i);
    const fim = new Date(ini.getFullYear(), ini.getMonth(), ini.getDate() + 1);
    return { dia: diaDe(ini), ini, fim: i === 6 ? agora : fim };
  });
}
/* um dado sem permissão não impede os outros */
const ou = <T,>(p: Promise<T>, senao: T) => p.catch(() => senao);

type Ativ = Pick<TreinoLido, "k" | "modo" | "pe">;

/* ---------- iPhone ---------- */
const LER_HK = [
  "HKWorkoutTypeIdentifier",
  "HKQuantityTypeIdentifierStepCount",
  "HKQuantityTypeIdentifierActiveEnergyBurned",
  "HKQuantityTypeIdentifierBodyMass",
  "HKQuantityTypeIdentifierDistanceWalkingRunning",
  "HKQuantityTypeIdentifierDistanceCycling",
  "HKQuantityTypeIdentifierDistanceSwimming",
] as const;

function ativHk(tipo: number, dentro: boolean): Ativ | null {
  const A = hk().WorkoutActivityType;
  switch (tipo) {
    case A.running: return { k: "corrida", pe: "corrida", modo: dentro ? "esteira" : "rua" };
    case A.walking: case A.hiking: return { k: "corrida", pe: "caminhada", modo: dentro ? "esteira" : "rua" };
    case A.cycling: return { k: "bike", modo: dentro ? "indoor" : "rua" };
    case A.swimming: return { k: "natacao" };
    case A.cardioDance: case A.socialDance: case A.dance: case A.danceInspiredTraining: return { k: "danca" };
    case A.pilates: return { k: "pilates" };
    case A.traditionalStrengthTraining: return { k: "academia" };
    case A.functionalStrengthTraining: case A.crossTraining: case A.coreTraining: case A.highIntensityIntervalTraining: return { k: "funcional" };
    default: return null;
  }
}

async function leIphone(desde: Date): Promise<Saude> {
  const H = hk(), D = dias7();
  const soma = async (id: "HKQuantityTypeIdentifierStepCount" | "HKQuantityTypeIdentifierActiveEnergyBurned", unit: "count" | "kcal", startDate: Date, endDate: Date) =>
    (await H.queryStatisticsForQuantity(id, ["cumulativeSum"], { filter: { date: { startDate, endDate, strictStartDate: true } }, unit: unit as never })).sumQuantity?.quantity ?? 0;
  const [passos, kcal, peso, lidos] = await Promise.all([
    Promise.all(D.map(async d => ({ dia: d.dia, n: Math.round(await ou(soma("HKQuantityTypeIdentifierStepCount", "count", d.ini, d.fim), 0)) }))),
    ou(soma("HKQuantityTypeIdentifierActiveEnergyBurned", "kcal", D[6].ini, D[6].fim), 0),
    ou(H.getMostRecentQuantitySample("HKQuantityTypeIdentifierBodyMass", "kg"), undefined),
    ou(H.queryWorkoutSamples({ limit: 0, ascending: false, filter: { date: { startDate: desde, strictStartDate: true } } }), []),
  ]);
  const treinos: TreinoLido[] = [];
  for (const w of lidos) {
    const meta = w.metadata as { HKWasUserEntered?: unknown; HKIndoorWorkout?: unknown } | undefined;
    if (meta?.HKWasUserEntered) continue; // digitado à mão não é treino medido
    const a = ativHk(w.workoutActivityType, !!meta?.HKIndoorWorkout);
    if (!a) continue;
    treinos.push({ ...a, id: w.uuid, dia: diaDe(w.startDate), hora: horaDe(w.startDate), t: Math.round(w.duration.quantity), m: Math.round(w.totalDistance?.quantity ?? 0), de: w.sourceRevision?.source?.name ?? "" });
  }
  return { estado: "ok", passos, kcal: Math.round(kcal), peso: peso ? { kg: peso.quantity, dia: diaDe(peso.startDate) } : null, treinos };
}

/* ---------- Android ---------- */
const LER_HC = (["ExerciseSession", "Steps", "ActiveCaloriesBurned", "Weight", "Distance"] as const).map(recordType => ({ accessType: "read" as const, recordType }));

function ativHc(tipo: number): Ativ | null {
  const E = hc().ExerciseType;
  switch (tipo) {
    case E.RUNNING: return { k: "corrida", pe: "corrida" };
    case E.RUNNING_TREADMILL: return { k: "corrida", pe: "corrida", modo: "esteira" };
    case E.WALKING: case E.HIKING: return { k: "corrida", pe: "caminhada" };
    case E.BIKING: return { k: "bike", modo: "rua" };
    case E.BIKING_STATIONARY: return { k: "bike", modo: "indoor" };
    case E.SWIMMING_POOL: return { k: "natacao", modo: "piscina" };
    case E.SWIMMING_OPEN_WATER: return { k: "natacao", modo: "aberta" };
    case E.DANCING: return { k: "danca" };
    case E.PILATES: return { k: "pilates" };
    case E.STRENGTH_TRAINING: case E.WEIGHTLIFTING: return { k: "academia" };
    case E.HIGH_INTENSITY_INTERVAL_TRAINING: case E.BOOT_CAMP: return { k: "funcional" };
    case E.CALISTHENICS: return { k: "calistenia" };
    default: return null;
  }
}
const entre = (a: Date, b: Date) => ({ operator: "between" as const, startTime: a.toISOString(), endTime: b.toISOString() });

async function leAndroid(desde: Date): Promise<Saude> {
  const H = hc(), D = dias7(), agora = new Date();
  const mes = new Date(agora.getTime() - 29 * 864e5); // sem outra permissão, o Health Connect só mostra os últimos 30 dias
  const [passos, kcal, pesos, lidos] = await Promise.all([
    Promise.all(D.map(async d => ({ dia: d.dia, n: Math.round((await ou(H.aggregateRecord({ recordType: "Steps", timeRangeFilter: entre(d.ini, d.fim) }), null))?.COUNT_TOTAL ?? 0) }))),
    ou(H.aggregateRecord({ recordType: "ActiveCaloriesBurned", timeRangeFilter: entre(D[6].ini, D[6].fim) }), null),
    ou(H.readRecords("Weight", { timeRangeFilter: entre(mes, agora), ascendingOrder: false, pageSize: 1 }).then(r => r.records), []),
    ou(H.readRecords("ExerciseSession", { timeRangeFilter: entre(desde, agora), ascendingOrder: false, pageSize: 200 }).then(r => r.records), []),
  ]);
  const treinos: TreinoLido[] = [];
  for (const w of lidos) {
    const a = ativHc(w.exerciseType), id = w.metadata?.id;
    if (!a || !id || w.metadata?.recordingMethod === H.RecordingMethod.RECORDING_METHOD_MANUAL_ENTRY) continue;
    const ini = new Date(w.startTime), fim = new Date(w.endTime), origem = w.metadata?.dataOrigin;
    const mede = ["corrida", "natacao"].includes(a.k) || a.modo === "rua";
    /* a distância fica num registro à parte: soma só a do mesmo app, para não contar celular e relógio juntos */
    const dist = mede ? await ou(H.aggregateRecord({ recordType: "Distance", timeRangeFilter: entre(ini, fim), ...(origem ? { dataOriginFilter: [origem] } : {}) }), null) : null;
    treinos.push({ ...a, id, dia: diaDe(ini), hora: horaDe(ini), t: Math.round((fim.getTime() - ini.getTime()) / 1000), m: Math.round(dist?.DISTANCE?.inMeters ?? 0), de: "" });
  }
  const p = pesos[0];
  return { estado: "ok", passos, kcal: Math.round(kcal?.ACTIVE_CALORIES_TOTAL?.inKilocalories ?? 0), peso: p ? { kg: p.weight.inKilograms, dia: diaDe(new Date(p.time)) } : null, treinos };
}

/* pedir: mostra o pedido do celular. No iPhone, a Apple não conta o que a pessoa negou: o dado só chega vazio */
async function le(desde: Date, pedir: boolean): Promise<Saude> {
  if (IOS) {
    const H = hk();
    if (!H.isHealthDataAvailable()) return { estado: "indisponivel" };
    if (pedir) await H.requestAuthorization({ toRead: LER_HK });
    return leIphone(desde);
  }
  const H = hc(), st = await H.getSdkStatus();
  if (st === H.SdkAvailabilityStatus.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED) return { estado: "atualizar" };
  if (st !== H.SdkAvailabilityStatus.SDK_AVAILABLE || !(await H.initialize())) return { estado: "indisponivel" };
  const dadas = pedir ? await H.requestPermission(LER_HC) : await H.getGrantedPermissions();
  return dadas.some(p => p.accessType === "read") ? leAndroid(desde) : { estado: "negado" };
}

let indo: Promise<Saude> | null = null; // as abas podem pedir juntas: uma leitura serve às duas
export function leSaude(desde: unknown, pedir: boolean): Promise<Saude> {
  if (!TEM_SAUDE) return Promise.resolve({ estado: "indisponivel" });
  if (indo && !pedir) return indo;
  /* nunca mais que os 7 dias da semana, venha o que vier da página */
  const min = Date.now() - 8 * 864e5, d = new Date(Math.max(min, typeof desde === "number" && desde < Date.now() ? desde : min));
  const p = le(d, pedir).catch((): Saude => ({ estado: "erro" }));
  indo = p;
  p.finally(() => { if (indo === p) indo = null; });
  return p;
}

/* No Android, abre o Health Connect na lista de permissões. No iPhone não há atalho: a página explica o caminho */
export function abreAjustesSaude() {
  if (TEM_SAUDE && !IOS) try { hc().openHealthConnectSettings(); } catch { /* sem o Health Connect, não há o que abrir */ }
}
