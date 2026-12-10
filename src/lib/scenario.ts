/* The simplified model behind the interactive scenario on the home and simulations pages. */

export const levers = [
  { key: "renewables", label: "Renewable energy", hint: "Share of electricity from solar and wind" },
  { key: "recycling", label: "Waste recovered", hint: "Share of production waste reused or recycled" },
  { key: "local", label: "Local sourcing", hint: "Share of materials bought from nearby suppliers" },
  { key: "efficiency", label: "Efficiency budget", hint: "Investment in more efficient machinery" },
] as const;

export type LeverKey = (typeof levers)[number]["key"];
export type Levers = Record<LeverKey, number>;

export const defaults: Levers = { renewables: 20, recycling: 30, local: 25, efficiency: 10 };

const BASELINE_EMISSIONS = 10_000; // tCO2e per year

export function simulate({ renewables, recycling, local, efficiency }: Levers) {
  const reduction = 0.45 * renewables + 0.15 * recycling + 0.12 * local + 0.18 * efficiency; // max 90%
  const emissions = Math.round(BASELINE_EMISSIONS * (1 - reduction / 100));
  const overspend = Math.max(0, efficiency - 70) * 0.25 + Math.max(0, renewables - 85) * 0.2;
  const margin = 8 + 0.03 * renewables + 0.02 * recycling - 0.035 * local + 0.05 * efficiency - overspend;
  const esg = Math.min(100, Math.round(20 + 0.3 * renewables + 0.2 * recycling + 0.15 * local + 0.15 * efficiency));
  return { emissions, margin: Math.round(margin * 10) / 10, esg, reduction: Math.round(reduction) };
}

export function marginStatus(margin: number) {
  return margin >= 10 ? "Healthy" : margin >= 7 ? "Stable" : "Under pressure";
}
