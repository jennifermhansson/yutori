import {
  Home,
  Pen,
  User,
  X,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  BedDouble,
  Lightbulb,
  Coffee,
  Droplets,
  Footprints,
  Sun,
  Wind,
  Sprout,
  Sparkles,
  Bird,
  Leaf,
  Rose,
} from "lucide-react";

export const Icons = {
  Profile: User,
  Start: Home,
  Edit: Pen,
  Close: X,
  Calendar: Calendar,
  ArrowLeft: ChevronLeft,
  ArrowRight: ChevronRight,
  Heart: Heart,
  Sleep: BedDouble,
  Insights: Lightbulb,
  wind: Wind,
  droplets: Droplets,
  coffee: Coffee,
  sun: Sun,
  heart: Heart,
  footprints: Footprints,
  sprout: Sprout,
  sparkles: Sparkles,
  Bird,
  Leaf: Leaf,
  Rose: Rose,
  
} as const;

export const insightIconMap = {
  wind: Icons.wind,
  droplets: Icons.droplets,
  coffee: Icons.coffee,
  sun: Icons.sun,
  heart: Icons.heart,
  footprints: Icons.footprints,
  sparkles: Icons.sparkles,

} as const;

export type InsightIconName = keyof typeof insightIconMap;
