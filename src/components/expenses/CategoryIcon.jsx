import React from 'react';
import {
  Home,
  Zap,
  Droplets,
  Wifi,
  ShoppingCart,
  Wrench,
  Flame,
  Sparkles,
  Package,
  Receipt,
} from 'lucide-react';

const ICON_MAP = {
  rent: Home,
  electricity: Zap,
  water: Droplets,
  wifi: Wifi,
  groceries: ShoppingCart,
  maintenance: Wrench,
  gas: Flame,
  cleaning: Sparkles,
  supplies: Package,
  other: Receipt,
};

export function CategoryIcon({ category, size = 16, color = 'currentColor' }) {
  const Icon = ICON_MAP[category] || Receipt;
  return <Icon size={size} color={color} aria-hidden="true" />;
}
