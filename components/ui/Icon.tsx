import {
  UtensilsCrossed,
  Sun,
  Sofa,
  Cake,
  Users,
  Heart,
  Moon,
  PartyPopper,
  Star,
  MessageSquareQuote,
  Camera,
  HandHeart,
  Leaf,
  BadgeIndianRupee,
  Sparkles,
  Briefcase,
  Wine,
  type LucideIcon,
} from "lucide-react";

// String → icon map so data files can stay serialisable (CMS-friendly).
const icons: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Sun,
  Sofa,
  Cake,
  Users,
  Heart,
  Moon,
  PartyPopper,
  Star,
  MessageSquareQuote,
  Camera,
  HandHeart,
  Leaf,
  BadgeIndianRupee,
  Sparkles,
  Briefcase,
  Wine,
};

export function Icon({
  name,
  className,
  size = 22,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp className={className} size={size} aria-hidden />;
}
