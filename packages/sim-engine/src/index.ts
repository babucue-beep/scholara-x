export {
  QuadraticParabolaWidget,
  type QuadraticState,
  type QuadraticParabolaWidgetProps,
} from "./QuadraticParabolaWidget";
export {
  RayOpticsBenchWidget,
  type RayOpticsState,
  type RayOpticsBenchWidgetProps,
} from "./RayOpticsBenchWidget";

export interface SimWidgetMeta {
  id: string;
  title: string;
  subject: string;
}

export const SIM_WIDGETS: SimWidgetMeta[] = [
  {
    id: "quadratic-parabola-explorer",
    title: "Quadratic Parabola & Discriminant Explorer",
    subject: "MATH_041",
  },
  {
    id: "ray-optics-bench",
    title: "Ray Diagram & Focal Length Bench",
    subject: "SCI_086",
  },
];
