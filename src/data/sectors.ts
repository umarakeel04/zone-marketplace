import type { DirectoryCategory } from "./marketplace";
import cloth from "../assets/window/loom.webp";
import dosa from "../assets/window/table.webp";
import leafLeft from "../assets/window/leaf-left.webp";
import leafRight from "../assets/window/leaf-right.webp";
import headphones from "../assets/window/sound.webp";
import loomSmall from "../assets/window/loom-640.webp";
import loomLarge from "../assets/window/loom-1280.webp";
import tableSmall from "../assets/window/table-640.webp";
import tableLarge from "../assets/window/table-1280.webp";
import soundSmall from "../assets/window/sound-640.webp";
import soundLarge from "../assets/window/sound-1280.webp";

export type Sector = {
  word: "LOOM" | "TABLE" | "SOUND";
  category: DirectoryCategory;
  action: string;
  description: string;
  colour: string;
  light: string;
  objects: string[];
  poster: { small: string; large: string; anchor: string };
};

export const sectors: Sector[] = [
  {
    word: "LOOM",
    category: "Textiles & Apparel",
    action: "Explore textiles",
    description: "Emerald Coimbatore cotton with a gold woven border threaded through a silver ring.",
    colour: "#073D32",
    light: "#38836a",
    objects: [cloth],
    poster: { small: loomSmall, large: loomLarge, anchor: "50% 52%" },
  },
  {
    word: "TABLE",
    category: "Restaurants",
    action: "Explore restaurants",
    description: "Golden dosa, coconut chutney and curry leaves on a terracotta plate framed in silver.",
    colour: "#681C26",
    light: "#b44630",
    objects: [dosa, leafLeft, leafRight],
    poster: { small: tableSmall, large: tableLarge, anchor: "50% 56%" },
  },
  {
    word: "SOUND",
    category: "Electronics",
    action: "Explore electronics",
    description: "Graphite headphones with brushed aluminium hinges suspended in a silver ring.",
    colour: "#122344",
    light: "#415f90",
    objects: [headphones],
    poster: { small: soundSmall, large: soundLarge, anchor: "50% 48%" },
  },
];
