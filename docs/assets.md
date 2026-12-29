# The ZONE Window artwork

## Current edition

The product scenes, category miniatures and editorial illustrations are original OpenAI ImageGen artwork for this prototype. They illustrate activities and merchandise in the demo directory. They do not document the premises or inventory of a particular vendor. All files used at runtime are local.

| Collection | Content | Where it appears |
| --- | --- | --- |
| LOOM | Woven emerald bag, gold-edged cotton and thread spool | Textiles & Apparel |
| TABLE | Dosa, terracotta plate, steel chutney bowl and curry leaves | Restaurants |
| SOUND | Graphite headphones, portable speaker and earbud | Electronics |
| APPLE | Red apple with green leaves | Groceries |
| GIFT | Ruby box with satin ribbon | Gifts |
| Objects | 14 category objects, a yellow bag and an envelope | Category browser, requirements and profile gallery |
| Editorial | 32 WebP illustrations of goods, places and services | Featured businesses, directory and detail pages |

The hero uses the supplied cut-outs in `src/assets/window/` alongside newly generated apple, leaf, gift box and ribbon artwork. The picker uses separate 120-pixel thumbnails. Each file in `public/turns/` contains 60 frames at 30 fps with transparency. They are rendered approximations based on single-view references. The sides and backs are modeled, so the silhouettes and textures can differ from the original photographs. The browser displays the original cut-outs at rest.

`src/data/artwork.ts` selects editorial images by trading name, city and category. A supplied thumbnail URL takes priority. The six earlier category thumbnails remain available as backups. Some branches share imagery. A category illustration covers unavailable images.

The existing coin artwork was exported to WebP for the page and the zoom view. Its original PNG remains in the source tree. The story images and WebGL models still support the information sections.

The site uses a locally hosted variable [DM Sans](https://github.com/googlefonts/dm-fonts) Latin WOFF2 from Fontsource under the SIL Open Font License in `public/dm-OFL.txt`. The hero uses locally hosted Anton under the license in `public/anton-OFL.txt`.

## Creative references for the earlier layout

The five supplied recordings informed the fabric composition, separate food layers, surface highlights and changeover timing. The [Landing Love gallery](https://www.landing.love/categories/3d-website/), [Eduwerks](https://dribbble.com/shots/23812587-Eduwerks-Web-Design-for-Education-Website-E-Learning-Website) and [Cogni-wave](https://dribbble.com/shots/22786757-Cogni-wave-Web-Design-for-Mental-Health-Websites) informed the product framing, editorial scale, light colour fields and dark featured band. The broader Dribbble tag page returned an access challenge. No reference copy, footage, logos or shot imagery is distributed with this project.
