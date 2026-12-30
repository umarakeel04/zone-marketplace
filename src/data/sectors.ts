import type { DirectoryCategory } from "./marketplace";
import type { StaticImageData } from "next/image";
import headphones from "../assets/window/sound-1280.webp";
import soundSmall from "../assets/window/sound-640.webp";
import soundThumb from "../assets/window/sound-1280-thumb.webp";
import earbud from "../assets/window/earbud.webp";
import dosa from "../assets/window/table-1280.webp";
import tableSmall from "../assets/window/table-640.webp";
import tableThumb from "../assets/window/table-1280-thumb.webp";
import leafLeft from "../assets/window/leaf-left.webp";
import leafRight from "../assets/window/leaf-right.webp";
import cloth from "../assets/window/loom.webp";
import loomThumb from "../assets/window/loom-thumb.webp";
import spool from "../assets/window/spool.webp";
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
      "Graphite headphones framed by earbuds and a sound wave.",
    colour: "#293c8e",
    light: "#c0cffa",
    gradient: ["#3d5ee0", "#0e1854"],
    thumb: soundThumb,
    small: soundSmall,
    layers: [
      [headphones, 50, 50, 100, 1],
      [earbud, 0, 70, 20, 1.6, 0, -26],
      [earbud, 96, 23, 16, 1.9, 0, 32],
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
      [dosa, 50, 50, 100, 1],
      [leafLeft, 5, 22, 20, 1.7, 0, -12],
      [leafRight, 99, 41, 18, 2.1, 0, 42],
      [leafRight, 7, 78, 18, 1.5, 0, -75],
    ],
  },
  {
    word: "LOOM",
    name: "Textiles",
    category: "Textiles & Apparel",
    description: "Emerald Coimbatore cotton with a gold selvedge and a spool of thread.",
    colour: "#075641",
    light: "#b4e4ce",
    gradient: ["#14806a", "#032019"],
    thumb: loomThumb,
    layers: [
      [cloth, 50, 50, 100, 1],
      [spool, 1, 76, 27, 1.7, 0, -14],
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
      [apple, 50, 50, 100, 1],
      [leaf, 5, 21, 24, 2, 0, -15],
      [leaf, 96, 69, 30, 1.8, 0, 160],
      [leaf, 7, 82, 16, 1.6, 0, 25],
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
      [gift, 50, 50, 100, 1],
      [ribbon, 4, 29, 36, 1.8, 0, 43],
      [ribbon, 97, 72, 35, 1.5, 0, -49],
    ],
  },
];
