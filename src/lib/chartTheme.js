// Chart colors, as literal hex — not CSS custom properties. Recharts (SVG)
// needs resolved color values for its own internal calculations (gradients,
// active-dot fills), so these mirror the tokens in src/index.css rather
// than referencing var(--color-*) directly in chart props.
export const CHART_COLOR_TRAINING = "#4FA3E0"; // sky — training/performance
export const CHART_COLOR_RECOVERY = "#5E9E4A"; // meadow — recovery/wellness
export const CHART_COLOR_MUTED = "#4d5b66";
export const CHART_COLOR_GOAL = "#111111"; // granite — sub-3 reference line

export const CHART_AXIS_PROPS = {
  stroke: CHART_COLOR_MUTED,
  fontSize: 12,
  tickLine: false,
  axisLine: { stroke: "rgba(17, 17, 17, 0.16)" },
};
