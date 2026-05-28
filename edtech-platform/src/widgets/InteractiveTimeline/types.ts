import React from "react";

export interface TimelineEntry {
  /** The title of the step, displayed on the left side (or top on mobile) */
  title: string;
  /** The main content block (can contain text, images, etc.) */
  content: React.ReactNode;
}

export interface TimelineProps {
  /** Array of entries to display in the scrollable timeline */
  data: TimelineEntry[];
  /** Optional custom background color for the dots, defaults to #03010a */
  dotBgColor?: string;
  /** Optional custom color for the title text and the moving gradient line, defaults to #5586ff */
  primaryColor?: string;
}
