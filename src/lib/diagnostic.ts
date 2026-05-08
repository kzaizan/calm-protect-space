export type Goal = "family" | "corporate" | "wealth";

export type DiagnosticInput = {
  goal: Goal;
  age: number;
  dependents: number; // for corporate, this = number of employees
  income: number; // annual USD (or avg payroll/employee for corporate)
  currentLife: number;
  currentMedical: number;
};

export type DiagnosticResult = {
  recommendedLife: number;
  recommendedMedical: number;
  recommendedSavings: number;
  lifeGap: number;
  medicalGap: number;
  protectionScore: number; // 0-100
  riskScore: number; // 0-100, higher = more risk
  metrics: {
    life: { current: number; ideal: number };
    medical: { current: number; ideal: number };
    savings: { current: number; ideal: number };
  };
};

const clamp = (n: number, min = 0, max = 100) => Math.max(min, Math.min(max, n));

/**
 * Compute the Strategic Protection diagnostic.
 *
 * Life: recommended = income * yearsMultiplier, where multiplier scales with
 *   dependents and goal. Gap = max(0, recommended - currentLife).
 * Medical: recommended limit derived from age & dependents (GMM risk score).
 * Savings: target accumulation pool ~ income * factor, scaled by years to 65.
 * Score: weighted coverage ratio across the three axes (0-100).
 */
export function computeDiagnostic(input: DiagnosticInput): DiagnosticResult {
  const age = Math.max(18, Math.min(80, input.age || 0));
  const dependents = Math.max(0, input.dependents || 0);
  const income = Math.max(0, input.income || 0);
  const currentLife = Math.max(0, input.currentLife || 0);
  const currentMedical = Math.max(0, input.currentMedical || 0);

  // --- Life: income * years multiplier ---
  // Base 10 years (per user spec), +1 year per dependent (max 5 extra),
  // wealth goal adds 2 years, corporate uses 6 years (group life standard).
  let years = 10;
  if (input.goal === "wealth") years += 2;
  if (input.goal === "corporate") years = 6;
  years += Math.min(5, dependents);
  const recommendedLife = income * years;
  const lifeGap = Math.max(0, recommendedLife - currentLife);

  // --- Medical (GMM): risk score based on age + dependents ---
  // Base limit USD 500k; scales with age band and dependents.
  const ageFactor =
    age < 35 ? 1 : age < 45 ? 1.25 : age < 55 ? 1.6 : age < 65 ? 2 : 2.5;
  const depFactor = 1 + Math.min(dependents, 5) * 0.15;
  const recommendedMedical = Math.round(500_000 * ageFactor * depFactor);
  const medicalGap = Math.max(0, recommendedMedical - currentMedical);

  // --- Savings / wealth accumulation target ---
  const yearsToRetirement = Math.max(5, 65 - age);
  const savingsFactor = input.goal === "wealth" ? 1.5 : 1;
  const recommendedSavings = Math.round(
    income * 0.15 * yearsToRetirement * savingsFactor,
  );

  // --- Coverage ratios (capped at 1.0 per axis) ---
  const lifeRatio = recommendedLife > 0 ? Math.min(1, currentLife / recommendedLife) : 1;
  const medicalRatio = recommendedMedical > 0 ? Math.min(1, currentMedical / recommendedMedical) : 1;
  // Savings: we don't capture current savings in this diagnostic, treat as 0 baseline.
  const savingsRatio = 0;

  // Weighted score, weights depend on goal.
  const weights =
    input.goal === "family"
      ? { life: 0.5, medical: 0.35, savings: 0.15 }
      : input.goal === "wealth"
        ? { life: 0.35, medical: 0.2, savings: 0.45 }
        : /* corporate */ { life: 0.4, medical: 0.5, savings: 0.1 };

  const protectionScore = clamp(
    Math.round(
      (lifeRatio * weights.life +
        medicalRatio * weights.medical +
        savingsRatio * weights.savings) *
        100,
    ),
  );

  const riskScore = clamp(100 - protectionScore);

  return {
    recommendedLife,
    recommendedMedical,
    recommendedSavings,
    lifeGap,
    medicalGap,
    protectionScore,
    riskScore,
    metrics: {
      life: { current: currentLife, ideal: recommendedLife },
      medical: { current: currentMedical, ideal: recommendedMedical },
      savings: { current: 0, ideal: recommendedSavings },
    },
  };
}

export function formatUSD(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1_000)}k`;
  return `$${Math.round(n)}`;
}
