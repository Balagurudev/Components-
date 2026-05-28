export interface SpotlightGridItem {
  id?: string | number;
  stat?: string;
  label: string;
  desc: string;
}

export interface SpotlightGridProps {
  items: SpotlightGridItem[];
  columns?: 1 | 2 | 3 | 4;
  beamColor?: string;
}
