export type BaseLength = 'short_bob' | 'shoulders' | 'shoulder_blades' | 'below_blades';
export type HairDensity = 'fine' | 'medium' | 'thick';
export type HairGoal = 'temples_face' | 'volume_only' | 'length_and_volume' | 'max_hollywood';
export type TargetLengthCm = 40 | 50 | 60 | 70 | 80;
export type LifestylePref = 'high_ponytail_sport' | 'fast_no_heat' | 'sauna_scalp_masks' | 'master_choice';

export interface HairCalcResult {
  strandsRange: string;
  gramsRange: string;
  methodRu: string;
  methodNoteRu: string;
  hairCostRange: string;
  laborCostRange: string;
  durationRu: string;
  correctionIntervalRu: string;
  fineHairNotice?: string;
}

export function computeHairPlan(
  baseLength: BaseLength,
  bluntCut: boolean,
  density: HairDensity,
  goal: HairGoal,
  targetLength: TargetLengthCm,
  lifestyle: LifestylePref
): HairCalcResult {
  let minStrands = 120;
  let maxStrands = 160;
  let minGrams = 110;
  let maxGrams = 160;

  if (goal === 'temples_face') {
    minStrands = 30; maxStrands = 50; minGrams = 25; maxGrams = 45;
  } else if (goal === 'volume_only') {
    minStrands = 50; maxStrands = 80; minGrams = 80; maxGrams = 100;
  } else if (goal === 'max_hollywood') {
    minStrands = 160; maxStrands = 220; minGrams = 160; maxGrams = 230;
  }

  if (baseLength === 'short_bob' || bluntCut) {
    minStrands += 20; maxStrands += 30; minGrams += 20; maxGrams += 30;
  }
  if (density === 'thick') {
    minStrands += 25; maxStrands += 35; minGrams += 20; maxGrams += 30;
  }
  if (targetLength >= 60) {
    minGrams += 15; maxGrams += 25;
  }

  let methodRu = 'Итальянские микрокапсулы';
  let methodNoteRu = 'Незаметны в высоком хвосте и при занятиях спортом, капсула тонируется в цвет корня.';
  let laborCostRange = 'от 12 000 ₽';
  let durationRu = '2,5–4 часа';
  let correctionIntervalRu = 'каждые 2–3 месяца';
  let fineHairNotice: string | undefined;

  if (density === 'fine') {
    fineHairNotice =
      'Для тонких волос ограничиваем вес 1 пряди до 0,35–0,5 г (нанокапсулы / ультратонкие биоленты / гибридное зонирование), чтобы полностью исключить натяжение луковиц.';
  }

  if (lifestyle === 'fast_no_heat') {
    methodRu = 'Королевские и ультратонкие биоленты';
    methodNoteRu = 'Быстрая установка без нагрева, контакт с родными волосами всего 10–15%.';
    laborCostRange = 'от 10 000 ₽';
    durationRu = '45–60 минут';
    correctionIntervalRu = 'каждые 1,5–2,5 месяца';
  } else if (lifestyle === 'sauna_scalp_masks') {
    if (density === 'fine' || baseLength === 'short_bob') {
      methodRu = 'Гибридное зонирование (нанокапсулы + биоленты)';
      methodNoteRu =
        'Голливудские трессы не рекомендуются для тонких волос или короткого каре — гибридная схема безопаснее и незаметнее.';
      laborCostRange = 'от 14 000 ₽';
      durationRu = '2,5–3,5 часа';
      correctionIntervalRu = 'каждые 2–2,5 месяца';
    } else {
      methodRu = 'Голливудское трессовое наращивание (ручной тресс)';
      methodNoteRu = 'Без кератина, клея и нагрева — полная свобода масок на кожу головы, бани и сауны.';
      laborCostRange = 'от 11 000 ₽';
      durationRu = '1,5–2 часа';
      correctionIntervalRu = 'каждые 1,5–2 месяца';
    }
  } else if (density === 'fine') {
    methodRu = 'Нанокапсулы или гибридное зонирование';
    methodNoteRu = 'Невесомые нанокапсулы у лица и висков + ультратонкие биоленты или микрокапсулы на затылке.';
    laborCostRange = 'от 14 000 ₽';
    durationRu = '2,5–3,5 часа';
    correctionIntervalRu = 'каждые 2–2,5 месяца';
  }

  const pricePer100g = targetLength >= 60 ? 32000 : 24000;
  const hairMin = Math.round((minGrams / 100) * pricePer100g / 1000) * 1000;
  const hairMax = Math.round((maxGrams / 100) * (pricePer100g + 12000) / 1000) * 1000;

  return {
    strandsRange: `${minStrands}–${maxStrands} прядей`,
    gramsRange: `${minGrams}–${maxGrams} г`,
    methodRu,
    methodNoteRu,
    hairCostRange: `${hairMin.toLocaleString('ru-RU')} – ${hairMax.toLocaleString('ru-RU')} ₽`,
    laborCostRange,
    durationRu,
    correctionIntervalRu,
    fineHairNotice,
  };
}
