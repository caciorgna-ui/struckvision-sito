// Valori presi dal componente Figma "V7 / Intrecci" (sezione 1440×1100)
export type P = [number, number];
export const SVC_ORDER = ["Art Direction", "Production", "Identity", "Website", "Social Media", "Product Development", "Visual Merchandising", "Events"];
export const SVC_W: Record<string, number> = { "Art Direction": 141, Production: 120, Identity: 106, Website: 99, "Social Media": 134, "Product Development": 184, "Visual Merchandising": 191, Events: 92 };
export const IDLE_A: Record<string, P> = {
  "Art Direction": [661, 325], Production: [841, 389], Identity: [924, 545], Website: [849, 701], "Social Media": [659, 765], "Product Development": [457, 701], "Visual Merchandising": [386, 545], Events: [499, 389],
  "Department 5": [837, 129], "Take It Easy": [1068, 212], "Progetto Auto": [1227, 362], Arca: [1283, 549], Cultura: [1225, 736], "Moku Store": [1065, 885], "Victoria Arduino": [835, 967], "Keen Italia": [579, 967], Stanley: [348, 884], "Fiorin Fiorello × Sease": [189, 734], "Hoka Lift Milano": [133, 547], "Nuova Simonelli": [191, 360], Saucony: [351, 211], Impresoft: [581, 129],
};
export const IDLE_B: Record<string, P> = {
  "Art Direction": [683, 319], Production: [861, 399], Identity: [931, 565], Website: [838, 719], "Social Media": [637, 771], "Product Development": [436, 691], "Visual Merchandising": [379, 525], Events: [510, 371],
  "Department 5": [801, 111], "Take It Easy": [1045, 184], "Progetto Auto": [1223, 329], Arca: [1299, 518], Cultura: [1258, 713], "Moku Store": [1108, 875], "Victoria Arduino": [878, 972], "Keen Italia": [615, 985], Stanley: [371, 912], "Fiorin Fiorello × Sease": [193, 767], "Hoka Lift Milano": [117, 578], "Nuova Simonelli": [158, 383], Saucony: [308, 221], Impresoft: [538, 124],
};
// Step 1: servizi come puntini 18×18
export const STEP1: Record<string, P> = { "Art Direction": [711, 331], Production: [888, 395], Identity: [961, 551], Website: [888, 707], "Social Media": [711, 771], "Product Development": [534, 707], "Visual Merchandising": [461, 551], Events: [534, 395] };
export const HUB = { step0: [702, 549, 36, 24], step1: [700, 548, 40, 26], step2: [694, 544, 52, 34], idleA: [698, 547, 44, 29], idleB: [688, 540, 64, 42] } as const;
// Stato "Focus": servizio al centro, altri in cerchio
export const FOCUS_RING: Record<string, P> = { "Art Direction": [661, 95], Production: [1088, 227], Identity: [1274, 545], Website: [1096, 863], "Social Media": [659, 995], "Product Development": [209, 863], "Visual Merchandising": [36, 545], Events: [252, 227] };
export const FOCUS_CENTER: Record<string, P> = { "Art Direction": [653, 540], Production: [656, 540], Identity: [667, 540], Website: [665, 540], "Social Media": [651, 540], "Product Development": [623, 540], "Visual Merchandising": [626, 540], Events: [669, 540] };
const K = ["Department 5", "Take It Easy", "Progetto Auto", "Arca", "Cultura", "Moku Store", "Victoria Arduino", "Keen Italia", "Stanley", "Fiorin Fiorello × Sease", "Hoka Lift Milano", "Nuova Simonelli", "Saucony", "Impresoft"];
const F = (a: number[]) => Object.fromEntries(K.map((k, i) => [k, [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]]])) as Record<string, [number, number, number]>;
export const FOCUS_PROJ: Record<string, Record<string, [number, number, number]>> = {
  "Art Direction": F([883,-56,0, 765,267,1, 1035,508,1, 1488,550,0, 1410,818,0, 853,804,1, 880,1153,0, 471,746,1, 220,1032,0, 417,414,1, -72,546,0, 6,278,0, 223,62,0, 536,-57,0]),
  Production: F([765,267,1, 1196,64,0, 978,385,1, 1488,550,0, 1410,818,0, 1033,597,1, 880,1153,0, 897,781,1, 651,829,1, 4,816,0, 438,711,1, 383,499,1, 519,315,1, 536,-57,0]),
  Identity: F([883,-56,0, 765,267,1, 1035,508,1, 1488,550,0, 853,804,1, 1193,1034,0, 880,1153,0, 533,1152,0, 220,1032,0, 471,746,1, 417,414,1, 6,278,0, 223,62,0, 536,-57,0]),
  Website: F([765,267,1, 1196,64,0, 1412,280,0, 651,829,1, 1410,818,0, 1193,1034,0, 880,1153,0, 533,1152,0, 220,1032,0, 4,816,0, -72,546,0, 6,278,0, 223,62,0, 536,-57,0]),
  "Social Media": F([765,267,1, 1018,451,1, 961,731,1, 1488,550,0, 1410,818,0, 651,829,1, 880,1153,0, 533,1152,0, 220,1032,0, 4,816,0, 398,645,1, 6,278,0, 455,365,1, 536,-57,0]),
  "Product Development": F([883,-56,0, 1196,64,0, 1412,280,0, 1488,550,0, 765,267,1, 1193,1034,0, 880,1153,0, 533,1152,0, 961,731,1, 4,816,0, 398,645,1, 6,278,0, 223,62,0, 536,-57,0]),
  "Visual Merchandising": F([883,-56,0, 1196,64,0, 1412,280,0, 1488,550,0, 1410,818,0, 765,267,1, 880,1153,0, 961,731,1, 220,1032,0, 4,816,0, 398,645,1, 6,278,0, 223,62,0, 536,-57,0]),
  Events: F([883,-56,0, 1196,64,0, 1412,280,0, 1488,550,0, 1410,818,0, 765,267,1, 880,1153,0, 533,1152,0, 1018,451,1, 961,731,1, 651,829,1, 398,645,1, 455,365,1, 536,-57,0]),
};
// Foto mostrate nei quadratini dello schema (dal file Figma)
export const NET_IMG: Record<string, string | null> = { "Department 5": "122", "Take It Easy": "013", "Progetto Auto": "133", Arca: "025", Cultura: "135", "Moku Store": "048", "Victoria Arduino": "053", "Keen Italia": "062", Stanley: "188", "Fiorin Fiorello × Sease": null, "Hoka Lift Milano": "170", "Nuova Simonelli": "144", Saucony: "069", Impresoft: null };
