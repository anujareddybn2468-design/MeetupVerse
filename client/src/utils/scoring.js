/**
 * Computes live normalized string: trim, uppercase, strip non-alphanumeric
 * e.g. "hello world!" -> "HELLOWORLD"
 */
export function normalizeAnswer(val) {
  return String(val || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

/**
 * Calculates score breakdown preview
 */
export function scorePreview({
  difficulty = "Easy",
  secondsRemaining = 0,
  timeLimitSec = 120,
  isFirstWithPartner = false,
  isCrossRole = false,
  hintsUsed = 0
}) {
  const basePoints = difficulty === "Hard" ? 40 : difficulty === "Medium" ? 20 : 10;
  
  // Speed bonus: +25% if solved in under half the time limit (meaning remaining > half)
  const isSpeedBonus = secondsRemaining > (timeLimitSec / 2);
  const speedBonus = isSpeedBonus ? Math.round(basePoints * 0.25) : 0;
  
  const newPartnerBonus = isFirstWithPartner ? 5 : 0;
  const crossRoleBonus = isCrossRole ? 5 : 0;
  
  // -25% per hint opened (max 2)
  const hintPenalty = Math.round(basePoints * 0.25 * Math.min(hintsUsed, 2));
  
  const total = Math.max(0, basePoints + speedBonus + newPartnerBonus + crossRoleBonus - hintPenalty);
  
  return {
    basePoints,
    speedBonus,
    isSpeedBonus,
    newPartnerBonus,
    crossRoleBonus,
    hintPenalty,
    hintsUsed,
    total
  };
}

/**
 * Calculates user level and progress percentage
 */
export function calculateLevel(points = 0) {
  if (points >= 500) {
    return { level: 5, title: "Legend", current: points, nextPoints: 500, progress: 100, isLegend: true };
  } else if (points >= 300) {
    const progress = Math.min(100, Math.round(((points - 300) / 200) * 100));
    return { level: 4, title: "Architect", current: points, nextPoints: 500, progress, isLegend: false };
  } else if (points >= 150) {
    const progress = Math.min(100, Math.round(((points - 150) / 150) * 100));
    return { level: 3, title: "Builder", current: points, nextPoints: 300, progress, isLegend: false };
  } else if (points >= 50) {
    const progress = Math.min(100, Math.round(((points - 50) / 100) * 100));
    return { level: 2, title: "Connector", current: points, nextPoints: 150, progress, isLegend: false };
  } else {
    const progress = Math.min(100, Math.round((points / 50) * 100));
    return { level: 1, title: "Newbie", current: points, nextPoints: 50, progress, isLegend: false };
  }
}
