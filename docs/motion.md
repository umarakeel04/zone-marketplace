# Interactive motion

Move the mouse across the hero without pressing a button. The main product turns into the light, the opposing artwork moves in the other direction and the smaller objects travel farther. Scroll down, then reverse direction to scrub back through the same positions. LOOM, TABLE and SOUND each keep their own objects and palette.

## How it works

- The hero uses textured Three.js relief meshes with a limited viewing angle. The directional lights, mesh rotations, offsets and scale share the same camera input. The original drag and keyboard angle remains separate, so pointer movement never changes the slider value, category, search or filters.
- Category products move within their buttons. Featured, result and gallery photographs pan within clipped frames. The enquiry graphic, gallery products, coin case and footer mark move independently. Section headings use CSS view timelines where available.
- The informational storefront, badge and bag are geometric Three.js models. Their position, rotation and light respond to the camera. Pause freezes the network motion. Manual rotation stays available. The optional globe uses its existing projection and accepts the same pointer and scroll input.
- Mouse and pen movement feed one shared animation frame loop. Passive scroll events drive the same loop on touchscreens. No script captures the wheel or simulates scroll inertia. The controller reads the bounding rectangles of visible containers, then updates the renderer or local CSS properties. It stops requesting frames when the values settle. The globe has its own existing play/pause timer.
- React ref cleanup unregisters cards as filters change. The renderers release geometry, textures and contexts on unmount. A missing WebGL context keeps the layered image version. Reduced motion disables the new camera effects and scroll animations, including when the media preference changes during a visit.

## Verification

Run `npm test` after installing Chromium as described in the README. The checks in `tests/motion.spec.ts` cover changes in rendered hero pixels and storefront WebGL draws, a stable search box, pause, phone-sized fallback motion, changes to reduced motion, the category shelf, featured images, the requirement panel, results, the gallery and rewards.

The design references informed the movement and sequence. No reference footage, audio, branding or copy is distributed in the project.

## Browser checks

The production preview ran in Chromium with software WebGL. At 390 × 844, touch emulation changed LOOM to TABLE and SOUND, then scrolled vertically. A separate no-WebGL run verified 69 layouts across all three scenes at widths from 320 to 1920 px. Four additional viewport sizes were checked for horizontal overflow during motion through the directory, stories, rewards and footer.

In a desktop probe, the hero issued WebGL draw calls in response to pointer movement. The same probe observed zero additional hero draws for 700 ms after settling, zero after another pointer move with reduced motion enabled, and zero after moving the pointer over the listings with the hero offscreen. These are short activity checks. Actual frame rates on hardware GPUs, physical phones, Safari and Firefox remain unmeasured.

Suggested commit

```text
feat: respond to pointer and scroll across the IDZONE marketplace
```
