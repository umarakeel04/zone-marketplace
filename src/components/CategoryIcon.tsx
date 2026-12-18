import { ShoppingBasket, Laptop, Gift, Scissors, BedDouble, Utensils, HeartPulse, House, Car, Shirt, Factory, HardHat, GraduationCap, BriefcaseBusiness } from "lucide-react";
import { directoryCategories, type DirectoryCategory } from "../data/marketplace";
import type { CSSProperties } from "react";
const icons = {groceries:ShoppingBasket,electronics:Laptop,gifts:Gift,salons:Scissors,hotels:BedDouble,restaurants:Utensils,healthcare:HeartPulse,home:House,auto:Car,textile:Shirt,industrial:Factory,construction:HardHat,education:GraduationCap,business:BriefcaseBusiness};
export default function CategoryIcon({category, className = ""}: {category:DirectoryCategory; className?:string}) {
  const info = directoryCategories.find(c=>c.name===category)!;
  const Icon = icons[info.icon];
  return <span className={`category-icon ${className}`} style={{"--category-color":info.color} as CSSProperties}><Icon aria-hidden="true"/></span>;
}
