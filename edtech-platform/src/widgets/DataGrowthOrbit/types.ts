import { ElementType } from "react";

export interface OrbitNode {
  text: string;
  icon: ElementType;
}

export interface DataGrowthOrbitProps {
  /** Array of nodes to display on the orbit path */
  nodes: OrbitNode[];
  /** The small label at the top, e.g. "[ Data Growth ]" */
  badgeText?: string;
  /** The main heading text */
  heading: string;
}
