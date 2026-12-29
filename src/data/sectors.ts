import type { DirectoryCategory } from "./marketplace";
import type { StaticImageData } from "next/image";
import headphones from "../assets/window/sound-1280.webp";
import soundSmall from "../assets/window/sound-640.webp";
import soundThumb from "../assets/window/sound-1280-thumb.webp";
import earbud from "../assets/window/earbud.webp";
import speaker from "../assets/window/speaker.webp";
import dosa from "../assets/window/table-1280.webp";
import tableSmall from "../assets/window/table-640.webp";
import tableThumb from "../assets/window/table-1280-thumb.webp";
import bowl from "../assets/window/chutney.webp";
import leafLeft from "../assets/window/leaf-left.webp";
import leafRight from "../assets/window/leaf-right.webp";
import cloth from "../assets/window/loom.webp";
import loomThumb from "../assets/window/loom-thumb.webp";
import spool from "../assets/window/spool.webp";
import bag from "../assets/window/bag.webp";
import apple from "../assets/window/apple.webp";
import appleThumb from "../assets/window/apple-thumb.webp";
import leaf from "../assets/window/apple-leaf.webp";
import gift from "../assets/window/gift.webp";
import giftThumb from "../assets/window/gift-thumb.webp";
import ribbon from "../assets/window/ribbon.webp";

type Layer = [
  photo: StaticImageData,
  x: number,
  y: number,
  size: number,
  depth: number,
  blur?: number,
  rotation?: number,
];
export type Sector = {
  word: string;
  name: string;
  category: DirectoryCategory;
  description: string;
  colour: string;
  light: string;
  gradient: [string, string];
  thumb: StaticImageData;
  small?: StaticImageData;
  layers: Layer[];
};

export const sectors: Sector[] = [
  {
    word: "SOUND",
    name: "Electronics",
    category: "Electronics",
    description:
      "Graphite headphones with brushed aluminium hinges, a woven speaker and an earbud.",
    colour: "#293c8e",
    light: "#c0cffa",
    gradient: ["#3d5ee0", "#0e1854"],
    thumb: soundThumb,
    small: soundSmall,
    layers: [
      [headphones, 57, 52, 74, 1],
      [earbud, 41, 25, 19, 2.1],
      [speaker, 72, 77, 25, 1.6],
    ],
  },
  {
    word: "TABLE",
    name: "Restaurants",
    category: "Restaurants",
    description: "Golden dosa, coconut chutney and curry leaves on a terracotta plate.",
    colour: "#9d3421",
    light: "#ffc5a2",
    gradient: ["#d4552a", "#4d1206"],
    thumb: tableThumb,
    small: tableSmall,
    layers: [
      [dosa, 59, 56, 74, 1],
      [bowl, 70, 24, 23, 1.8],
      [leafLeft, 40, 27, 11, 2.4],
      [leafRight, 43, 82, 12, 1.7, 2],
    ],
  },
  {
    word: "LOOM",
    name: "Textiles",
    category: "Textiles & Apparel",
    description: "Emerald Coimbatore cotton, gold selvedge and a woven handbag with a silk scarf.",
    colour: "#075641",
    light: "#b4e4ce",
    gradient: ["#14806a", "#032019"],
    thumb: loomThumb,
    layers: [
      [cloth, 59, 52, 74, 1],
      [spool, 71, 76, 28, 1.8],
      [bag, 71, 23, 21, 0.6, 3],
    ],
  },
  {
    word: "APPLE",
    name: "Groceries",
    category: "Groceries",
    description: "Fresh red apple with dewdrops and green leaves.",
    colour: "#616413",
    light: "#e3ec96",
    gradient: ["#87942b", "#202b04"],
    thumb: appleThumb,
    layers: [
      [apple, 57, 52, 69, 1],
      [leaf, 41, 30, 18, 1.8, 1, -24],
      [leaf, 72, 73, 25, 2.1, 0, 135],
    ],
  },
  {
    word: "GIFT",
    name: "Gifts",
    category: "Gifts",
    description: "Ruby gift box tied with a champagne gold satin bow.",
    colour: "#92224b",
    light: "#ffc5d5",
    gradient: ["#bf3865", "#420727"],
    thumb: giftThumb,
    layers: [
      [gift, 57, 52, 65, 1],
      [ribbon, 41, 26, 21, 0.7, 2, -39],
      [ribbon, 71, 77, 30, 1.9, 0, -28],
    ],
  },
];
