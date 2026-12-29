# The ZONE Window artwork

## Current edition

The product scenes, category miniatures and editorial illustrations are original OpenAI ImageGen artwork for this prototype. They illustrate activities and merchandise in the demo directory. They do not document the premises or inventory of a particular vendor. All files used at runtime are local.

| Collection | Content | Where it appears |
| --- | --- | --- |
| LOOM | Woven emerald bag, gold-edged cotton and thread spool | Textiles & Apparel |
| TABLE | Dosa, terracotta plate, steel chutney bowl and curry leaves | Restaurants |
| SOUND | Graphite headphones, portable speaker and earbud | Electronics |
| Objects | 14 category objects, a yellow bag and an envelope | Category browser, requirements and profile gallery |
| Editorial | 32 WebP illustrations of goods, places and services | Featured businesses, directory and detail pages |

The transparent product layers in `src/assets/window/` are mapped onto separately contoured meshes. The cloth also uses a procedural weave texture. Perspective changes are limited to the photographed side. A small or large poster shows the lead object in browsers without WebGL. The secondary objects remain separate. The window has no ring, including in the fallback images.

`src/data/artwork.ts` selects editorial images by trading name, city and category. A supplied thumbnail URL takes priority. The six earlier category thumbnails remain available as backups. Some branches share imagery. A category illustration covers unavailable images.

The existing coin artwork was exported to WebP for the page and the zoom view. Its original PNG remains in the source tree. The earlier atlas, story images and WebGL models still support the globe and information sections.

The site uses a locally hosted variable [DM Sans](https://github.com/googlefonts/dm-fonts) Latin WOFF2 from Fontsource under the SIL Open Font License in `public/dm-OFL.txt`. Previous typefaces are retained in the source archive for continuity.

## Creative references

The five supplied recordings informed the fabric composition, separate food layers, surface highlights and changeover timing. The [Landing Love gallery](https://www.landing.love/categories/3d-website/), [Eduwerks](https://dribbble.com/shots/23812587-Eduwerks-Web-Design-for-Education-Website-E-Learning-Website) and [Cogni-wave](https://dribbble.com/shots/22786757-Cogni-wave-Web-Design-for-Mental-Health-Websites) informed the product framing, editorial scale, light colour fields and dark featured band. The broader Dribbble tag page returned an access challenge. No reference copy, footage, logos or shot imagery is distributed with this project.
