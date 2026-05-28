import React from "react";

export interface StackingCardItem {
  num: string;
  title: string;
  desc: string;
  color: string;
  icon: React.ElementType;
}

export interface StackingCardsProps {
  /** Array of card data */
  items: StackingCardItem[];
  /** Title for the left sticky panel */
  title: React.ReactNode;
  /** Subtext for the left sticky panel */
  subtitle: React.ReactNode;
  /** The small index number or badge text on top of the left panel */
  badgeText?: string;
}
