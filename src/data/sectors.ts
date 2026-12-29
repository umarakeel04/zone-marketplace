import type { DirectoryCategory } from "./marketplace";
import bag from "../assets/window/bag.webp";
import cloth from "../assets/window/loom.webp";
import spool from "../assets/window/spool.webp";
import dosa from "../assets/window/table.webp";
import bowl from "../assets/window/chutney.webp";
import leafLeft from "../assets/window/leaf-left.webp";
import leafRight from "../assets/window/leaf-right.webp";
import headphones from "../assets/window/sound.webp";
import speaker from "../assets/window/speaker.webp";
import earbud from "../assets/window/earbud.webp";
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
  poster: { small: string; large: string };
};

export const sectors: Sector[] = [
  {
    word: "LOOM",
    category: "Textiles & Apparel",
    action: "Explore textiles",
    description: "Emerald Coimbatore cotton, gold selvedge and a woven handbag with a silk scarf.",
    colour: "#075641",
    light: "#b4e4ce",
    objects: [bag, cloth, spool],
    poster: { small: loomSmall, large: loomLarge },
  },
  {
    word: "TABLE",
    category: "Restaurants",
    action: "Explore restaurants",
    description: "Golden dosa, coconut chutney and curry leaves on a terracotta plate.",
    colour: "#9d3421",
    light: "#ffc5a2",
    objects: [dosa, bowl, leafLeft, leafRight],
    poster: { small: tableSmall, large: tableLarge },
  },
  {
    word: "SOUND",
    category: "Electronics",
    action: "Explore electronics",
    description: "Graphite headphones with brushed aluminium hinges, a woven speaker and an earbud.",
    colour: "#293c8e",
    light: "#c0cffa",
    objects: [headphones, speaker, earbud],
    poster: { small: soundSmall, large: soundLarge },
  },
];
