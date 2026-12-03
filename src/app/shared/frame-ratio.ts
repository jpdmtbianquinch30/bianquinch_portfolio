/**
 * Proportions réelles (largeur / hauteur) des visuels de projets.
 * Le cadre d'un visuel suit sa propre proportion : plus de grandes bandes vides.
 * Pour un nouveau visuel, ajouter une ligne ici (sinon cadre 4/5 par défaut).
 */
const RATIOS: Record<string, number> = {
  quinch: 1.78,
  quizprojet: 0.67,
  parlemoi: 0.7,
  galsenhotel: 0.56,
  fxlip: 0.73,
  passy: 0.91,
  stephrem: 0.56,
  noeforms: 0.56,
  cashflow: 0.77,
  passybeauty: 0.65,
  chromadb: 0.8,
};

/** Proportion du cadre, bornée pour éviter les cadres trop hauts. */
export function frameRatio(src: string): number {
  const key = src.split('/').pop()?.replace(/\.\w+$/, '') ?? '';
  const r = RATIOS[key] ?? 0.8;
  return Math.min(Math.max(r, 0.6), 1.78);
}
