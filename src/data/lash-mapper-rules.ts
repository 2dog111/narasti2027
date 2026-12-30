export type EyeShape = 'almond' | 'round' | 'narrow' | 'downturned' | 'close_set' | 'wide_set';
export type LidType = 'open' | 'hooded' | 'asian_monolid' | 'deep_set' | 'downward_lashes';
export type LashDensity = 'fine' | 'medium' | 'dense';
export type StyleMood = 'old_money' | 'wet_look' | 'kylie_wispy' | 'fox_arrow' | 'bitter_chocolate';

export interface LashMapResult {
  archetypeRu: string;
  silhouetteRu: string;
  zonesMm: [number, number, number, number, number];
  curl: string;
  fiberDiameter: string;
  colorTone: string;
  recommendLed: boolean;
  ledSafetyNotice?: string;
  architectNoteRu: string;
  recommendedServiceSlug: string;
}

export function computeLashMap(
  eyeShape: EyeShape,
  lidType: LidType,
  density: LashDensity,
  mood: StyleMood,
  wantsLed: boolean
): LashMapResult {
  let silhouetteRu = 'Натуральный (Old Money)';
  let zones: [number, number, number, number, number] = [8, 9, 10, 11, 10];
  let curl = 'C или B';
  let architectNoteRu = 'Гармоничный баланс повторяет природную линию глаза без утяжеления.';

  if (eyeShape === 'round' || eyeShape === 'close_set') {
    silhouetteRu = 'Лиса / Стрелка';
    zones = [8, 9, 10, 12, 13];
    curl = 'L или M';
    architectNoteRu = 'Мягко вытягиваем внешний угол, визуально уравновешивая посадку глаз.';
  } else if (eyeShape === 'downturned') {
    silhouetteRu = 'Белка (лифтинг-эффект)';
    zones = [8, 10, 12, 13, 11];
    curl = 'L+ или M';
    architectNoteRu = 'Пик длины смещён к внешнему краю радужки, чтобы приподнять уголок без провисания.';
  } else if (eyeShape === 'narrow' || eyeShape === 'wide_set') {
    silhouetteRu = 'Открытый взгляд / Кукла';
    zones = [8, 10, 12, 10, 8];
    curl = 'C+ или D';
    architectNoteRu = 'Акцент в центральной зоне визуально раскрывает разрез и добавляет глубину.';
  }

  if (lidType === 'hooded') {
    silhouetteRu = 'Белка / Открытый взгляд (для нависшего века)';
    zones = [9, 11, 12, 12, 10];
    curl = 'L+, M или D';
    architectNoteRu = 'Изгиб уверенно выходит из-под складки века, оставаясь невесомым (1.5D–2D).';
  } else if (lidType === 'asian_monolid' || lidType === 'downward_lashes') {
    silhouetteRu = 'Открытый взгляд (лифтинг от корня)';
    zones = [8, 10, 12, 10, 8];
    curl = 'L или L+';
    architectNoteRu = 'Чистая геометрия основания L/L+ приподнимает прямо растущие ресницы без залома.';
  }

  let fiberDiameter = density === 'dense' ? '0,07–0,10 мм' : '0,07 мм';
  if (density === 'fine') {
    zones = zones.map((z) => Math.max(6, z - 1)) as [number, number, number, number, number];
    fiberDiameter = '0,05–0,07 мм (бережный вес)';
    architectNoteRu += ' Для тонких родных ресниц длина снижена на 1–2 мм для полной безопасности луковиц.';
  }

  let colorTone = 'Матовый глубокий чёрный';
  let archetypeRu = 'Тихий кашемир Old Money';
  let recommendedServiceSlug = '/narashchivanie-resnits/';

  if (mood === 'wet_look') {
    archetypeRu = 'Кинематографичный глянец (Wet Look)';
    zones = [zones[0], zones[1] + 1, zones[2] + 1, zones[3] + 1, zones[4]];
    recommendedServiceSlug = '/narashchivanie-resnits/effekty/';
  } else if (mood === 'kylie_wispy') {
    archetypeRu = 'Воздушные лучи Кайли (Wispy)';
    zones = [zones[0], zones[1] + 1, zones[2] + 2, zones[3] + 1, zones[4]];
    recommendedServiceSlug = '/narashchivanie-resnits/effekty/';
  } else if (mood === 'fox_arrow') {
    archetypeRu = 'Архитектурная графика (Лиса / Стрелка)';
    curl = 'L или M';
    recommendedServiceSlug = '/narashchivanie-resnits/effekty/';
  } else if (mood === 'bitter_chocolate') {
    archetypeRu = 'Тихий кашемир Old Money · Горький шоколад';
    colorTone = 'Горький шоколад / Эспрессо';
  }

  return {
    archetypeRu,
    silhouetteRu,
    zonesMm: zones,
    curl,
    fiberDiameter,
    colorTone,
    recommendLed: wantsLed,
    ledSafetyNotice: wantsLed
      ? 'Опция LED (+700 ₽): контакт с водой через 2 часа, чёрные защитные патчи. Перед процедурой проверим отсутствие светобоязни и недавней блефаропластики.'
      : undefined,
    architectNoteRu,
    recommendedServiceSlug: wantsLed ? '/narashchivanie-resnits/led/' : recommendedServiceSlug,
  };
}
