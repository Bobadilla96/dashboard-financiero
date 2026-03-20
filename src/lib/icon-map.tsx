import {
  Briefcase,
  Car,
  ChartLine,
  CircleDollarSign,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  House,
  Laptop,
  Laptop2,
  PiggyBank,
  Plane,
  Shield,
  Shirt,
  Target,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
  UtensilsCrossed
} from 'lucide-react';
import { createElement } from 'react';
import type { SVGProps } from 'react';

const iconMap: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Car,
  House,
  Gamepad2,
  HeartPulse,
  GraduationCap,
  Shirt,
  Briefcase,
  Laptop2,
  ChartLine,
  CircleDollarSign,
  Shield,
  Plane,
  Laptop,
  Target,
  PiggyBank,
  TrendingUp,
  TrendingDown
};

export function getIconByName(name: string): LucideIcon {
  return iconMap[name] ?? CircleDollarSign;
}

interface IconByNameProps extends SVGProps<SVGSVGElement> {
  name: string;
}

export function IconByName({ name, ...props }: IconByNameProps) {
  return createElement(getIconByName(name), props);
}