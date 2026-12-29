(()=>{"use strict";module.exports=["[externals]/three [external] (three, esm_import, [project]/node_modules/three)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
var mod = await __turbopack_context__.y("three-055b82e065a9f10e");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),"[externals]/three/addons/geometries/RoundedBoxGeometry.js [external] (three/addons/geometries/RoundedBoxGeometry.js, esm_import, [project]/node_modules/three)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
var mod = await __turbopack_context__.y("three-055b82e065a9f10e/addons/geometries/RoundedBoxGeometry.js");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),"[project]/src/components/createScene.ts [ssr] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "createScene",
    ()=>createScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__ = __turbopack_context__.i("[externals]/three [external] (three, esm_import, [project]/node_modules/three)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$external$5d$__$28$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__ = __turbopack_context__.i("[externals]/three/addons/geometries/RoundedBoxGeometry.js [external] (three/addons/geometries/RoundedBoxGeometry.js, esm_import, [project]/node_modules/three)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$external$5d$__$28$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$external$5d$__$28$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
function createScene(index, base, tint) {
    const r = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["WebGLRenderer"]({
        alpha: true,
        antialias: true
    }), s = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Scene"](), c = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["OrthographicCamera"](-4.15, 4.15, 3.55, -4.75, 0.1, 100);
    r.setSize(560, 560, false);
    r.shadowMap.enabled = true;
    r.shadowMap.type = __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["PCFSoftShadowMap"];
    c.position.set(6, 6, 11);
    c.lookAt(0, 2, 0);
    const g = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Group"]();
    s.add(g, new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["HemisphereLight"](0xfffaff, 0xd1eeee, 1.85));
    const light = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["DirectionalLight"](0xfff5de, 2.4);
    light.position.set(-4, 9, 5);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.bias = -0.0004;
    light.shadow.normalBias = 0.015;
    s.add(light);
    const paint = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Color"](base);
    const lightPaint = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Color"](tint);
    const middle = paint.clone().lerp(lightPaint, 0.33).getHex();
    const white = 0xfffaf0, green = paint.getHex(), dark = paint.clone().multiplyScalar(0.27).getHex(), gold = 0xff9419;
    function add(geo, color, x, y, z) {
        const m = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Mesh"](geo, new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["MeshStandardMaterial"]({
            color,
            roughness: 0.52
        }));
        m.position.set(x, y, z);
        m.castShadow = m.receiveShadow = true;
        g.add(m);
        return m;
    }
    function box(x, y, z, w, h, d, col, b = 0.06) {
        return add(new __TURBOPACK__imported__module__$5b$externals$5d2f$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$external$5d$__$28$three$2f$addons$2f$geometries$2f$RoundedBoxGeometry$2e$js$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["RoundedBoxGeometry"](w, h, d, 4, b), col, x, y, z);
    }
    function ball(x, y, z, a, b, d, col) {
        const m = add(new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["SphereGeometry"](1, 36, 26), col, x, y, z);
        m.scale.set(a, b, d);
        return m;
    }
    if (index === 0) {
        box(0, -0.15, 0, 5.7, 0.43, 4.5, green, 0.2);
        box(0, 0.03, 0, 5.8, 0.34, 4.6, lightPaint.getHex(), 0.16);
        box(0, 1.58, -0.25, 4, 2.8, 2.7, white, 0.17);
        box(0, 3, -0.25, 4.25, 0.26, 2.95, green, 0.12);
        box(0, 3.15, -0.25, 4.32, 0.22, 3, middle, 0.1);
        box(0, 3.26, -0.25, 3.94, 0.04, 2.65, green);
        for (const [x, w, y, h, z] of [
            [
                -0.68,
                2.14,
                1.26,
                1.63,
                1.12
            ],
            [
                1.15,
                1.08,
                1.16,
                1.97,
                1.12
            ],
            [
                2,
                1.55,
                1.4,
                1.42,
                -0.28
            ]
        ]){
            const side = x == 2;
            function pane(a, b, width, height, depth, col) {
                const m = box(x + (side ? depth : a), b, z + (side ? -a : depth), width, height, 0.08, col);
                if (side) m.rotation.y = Math.PI / 2;
            }
            pane(0, y, w, h, 0, dark);
            pane(0, y, w - 0.17, h - 0.17, 0.05, middle);
            pane(0, y, 0.06, h, 0.1, dark);
            for (const a of [
                -0.24,
                -0.13
            ])pane(a, y, 0.05, h * 0.58, 0.11, white);
        }
        box(-0.68, 0.46, 1.28, 2.32, 0.13, 0.44, white);
        box(1.15, 0.25, 1.4, 1.34, 0.18, 0.74, white);
        ball(0.84, 1.12, 1.31, 0.07, 0.07, 0.07, gold);
        for(let i = -4; i <= 4; i++){
            const col = i % 2 ? white : green, x = i * 0.48;
            box(x, 2.61, 1.38, 0.495, 0.22, 1.14, col, 0.08).rotation.x = 0.53;
            box(x, 2.22, 1.84, 0.49, 0.42, 0.23, col, 0.115);
            ball(x, 2.11, 1.84, 0.244, 0.22, 0.116, col);
        }
        for (const [x, z, h] of [
            [
                -2.34,
                1.25,
                0.95
            ],
            [
                2.37,
                0.84,
                1.12
            ],
            [
                2.39,
                -1.12,
                1.43
            ]
        ]){
            add(new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["CylinderGeometry"](0.31, 0.23, 0.48, 36), 0xffaa51, x, 0.44, z);
            ball(x, 0.58 + h * 0.5, z, 0.39, h * 0.6, 0.39, 0x27be76);
        }
        for (const [x, y, z, w] of [
            [
                -1.23,
                0.54,
                1.7,
                0.6
            ],
            [
                -0.66,
                0.45,
                1.74,
                0.43
            ]
        ]){
            box(x, y, z, w, w, 0.48, 0xf7aa52);
            box(x, y, z, w * 0.24, w + 0.012, 0.49, 0xffdc8b);
        }
        const pin = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Group"]();
        g.add(pin);
        const shape = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Shape"]();
        shape.moveTo(0, -1);
        shape.bezierCurveTo(-0.25, -0.69, -0.75, -0.13, -0.75, 0.27);
        shape.absarc(0, 0.27, 0.75, Math.PI, 0, true);
        shape.bezierCurveTo(0.75, -0.13, 0.25, -0.69, 0, -1);
        const hole = new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Path"]();
        hole.absarc(0, 0.27, 0.34, 0, Math.PI * 2, false);
        shape.holes.push(hole);
        pin.add(add(new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["ExtrudeGeometry"](shape, {
            depth: 0.2,
            bevelSegments: 6,
            bevelSize: 0.065,
            bevelThickness: 0.07,
            curveSegments: 40
        }), gold, 0, 0, 0));
        pin.scale.setScalar(0.87);
        pin.position.set(0, 4.35, -0.2);
        pin.rotation.y = 0.21;
    } else {
        c.position.set(index === 1 ? -4 : 5, 4.7, 12);
        c.lookAt(0, 2, 0);
        const enamel = green, mint = middle, ice = lightPaint.getHex();
        if (index === 1) {
            box(0, 1.6, 0, 5.7, 4, 0.48, enamel, 0.23);
            box(0, 1.6, 0.22, 5.52, 3.82, 0.23, ice, 0.11);
            box(0, 3.58, 0, 1.28, 1, 0.66, dark, 0.18);
            box(0, 3.62, 0.36, 0.84, 0.16, 0.1, white);
            box(0, 4.24, -0.08, 0.72, 1.25, 0.23, middle);
            ball(-1.37, 1.76, 0.37, 1.05, 1.05, 0.11, lightPaint.getHex());
            ball(-1.37, 2.03, 0.52, 0.41, 0.41, 0.22, enamel);
            ball(-1.37, 1.21, 0.5, 0.73, 0.39, 0.21, enamel);
            for(let i = 0; i < 3; i++)box(1 - i * 0.15, 2.36 - i * 0.54, 0.39, 2.36 - i * 0.3, 0.22, 0.14, i ? middle : dark);
            for(let i = 0; i < 10; i++)box(-2.13 + i * 0.23, 0.32, 0.37, i % 3 ? 0.09 : 0.17, 0.4, 0.08, dark);
            for(let i = 0; i < 12; i++)ball(1.91 + 0.84 * Math.sin(i * Math.PI / 6), 0.44 + 0.84 * Math.cos(i * Math.PI / 6), 0.62, 0.36, 0.36, 0.25, mint);
            ball(1.91, 0.44, 0.65, 1, 1, 0.31, mint);
            box(1.55, 0.32, 0.99, 0.73, 0.2, 0.15, white, 0.07).rotation.z = -0.8;
            box(2.13, 0.47, 0.99, 1.18, 0.2, 0.15, white, 0.07).rotation.z = 0.86;
        } else {
            box(0, 1.08, 0, 4.4, 3.65, 2.05, enamel, 0.24);
            box(0, 2.89, 0, 4.02, 0.08, 1.66, dark);
            for (const z of [
                -0.78,
                0.78
            ]){
                add(new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["TorusGeometry"](1, 0.15, 20, 60, Math.PI), gold, 0, 3.45, z);
                for (const x of [
                    -1,
                    1
                ])box(x, 3.17, z, 0.3, 0.75, 0.3, gold, 0.15);
            }
            for (const x of [
                -1,
                1
            ])ball(x, 2.43, 1.03, 0.16, 0.16, 0.07, gold);
            ball(0, 1, 1.04, 0.91, 0.91, 0.12, white);
            for (const y of [
                0.6,
                1.4
            ])box(0, y, 1.19, 0.93, 0.19, 0.12, enamel);
            box(0, 1, 1.19, 1.18, 0.19, 0.12, enamel).rotation.z = 0.83;
            box(1.92, -0.04, 1.12, 1.65, 1.39, 1.5, 0xff9d32, 0.13);
            box(1.92, -0.04, 1.12, 0.34, 1.42, 1.52, 0xffdf84);
            box(1.92, 0.53, 1.12, 1.69, 0.31, 1.53, gold);
            for (const x of [
                -1,
                1
            ])add(new __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["TorusGeometry"](0.25, 0.08, 12, 36), gold, 1.92 + x * 0.26, 0.91, 1.12).rotation.z = x * 0.5;
        }
    }
    // Rendering is on-demand: the React component decides when the angle changes.
    function draw(yaw, { x, y, travel } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["resting"]) {
        const side = index === 1 ? -1 : 1;
        g.rotation.set(y * 0.14, yaw + x * 0.42 + side * travel * 0.65, -x * 0.045);
        g.position.set(x * 0.18, -y * 0.14 + travel * 0.28, 0);
        light.position.set(-4 + x * 3, 9 - y * 2, 5);
        r.render(s, c);
    }
    function dispose() {
        const geometries = new Set();
        const materials = new Set();
        s.traverse((obj)=>{
            if (obj instanceof __TURBOPACK__imported__module__$5b$externals$5d2f$three__$5b$external$5d$__$28$three$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$three$29$__["Mesh"]) {
                geometries.add(obj.geometry);
                (Array.isArray(obj.material) ? obj.material : [
                    obj.material
                ]).forEach((material)=>materials.add(material));
            }
        });
        geometries.forEach((geo)=>geo.dispose());
        materials.forEach((material)=>material.dispose());
        light.shadow.dispose();
        r.dispose();
        r.forceContextLoss();
    }
    return {
        canvas: r.domElement,
        draw,
        dispose
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/src/components/pageMotion.ts [ssr] (ecmascript)",((__turbopack_context__) => {


// Coordinates are normalized to [-1, 1]. A section enters at -1, passes
// through zero at the viewport centre, and leaves at +1. The hero starts at 0.
__turbopack_context__.s([
    "depthRef",
    ()=>depthRef,
    "paintDepth",
    ()=>paintDepth,
    "resting",
    ()=>resting,
    "watchMotion",
    ()=>watchMotion
]);
const resting = {
    x: 0,
    y: 0,
    travel: 0
};
const layers = new Map();
const visible = new Set();
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let pointer;
let raf = 0, last = 0;
const viewport = new IntersectionObserver((entries)=>{
    for (const entry of entries){
        if (!layers.has(entry.target)) continue;
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
    }
    schedule();
});
function schedule() {
    if (!raf && visible.size && !document.hidden && !reduced.matches) raf = requestAnimationFrame(render);
}
function clamp(n) {
    return Math.max(-1, Math.min(1, n));
}
// Blend a common camera movement with a stronger response near each product.
// Read the stationary parent, never the transformed artwork inside it.
function target(el, hero) {
    if (hero) {
        // Keep cursor tilt relative to the viewport as the user scrolls past.
        return pointer ? {
            x: clamp(2 * pointer.x / innerWidth - 1),
            y: clamp(2 * pointer.y / innerHeight - 1),
            travel: 0
        } : resting;
    }
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const travel = clamp((innerHeight - 2 * cy) / (innerHeight + rect.height));
    if (!pointer) return {
        x: 0,
        y: 0,
        travel
    };
    const dx = (pointer.x - cx) / Math.max(85, rect.width * 0.5);
    const dy = (pointer.y - cy) / Math.max(85, rect.height * 0.5);
    const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 2);
    return {
        x: clamp((2 * pointer.x / innerWidth - 1) * (1 - influence * 0.7) + dx * influence),
        y: clamp((2 * pointer.y / innerHeight - 1) * (1 - influence * 0.7) + dy * influence),
        travel
    };
}
function render(now) {
    raf = 0;
    if (document.hidden || reduced.matches) return;
    const dt = last ? now - last : 16;
    last = now;
    const follow = 1 - Math.exp(-dt / 95);
    const scroll = 1 - Math.exp(-dt / 52);
    let settling = false;
    function ease(a, b, amount) {
        if (Math.abs(a - b) < 0.002) return b;
        settling = true;
        return a + (b - a) * amount;
    }
    const changed = [];
    for (const el of visible){
        const layer = layers.get(el);
        const from = layer.current;
        const to = target(el, layer.hero);
        if (from.x === to.x && from.y === to.y && from.travel === to.travel) continue;
        layer.current = {
            x: ease(from.x, to.x, follow),
            y: ease(from.y, to.y, follow),
            travel: ease(from.travel, to.travel, scroll)
        };
        changed.push(layer);
    }
    // Complete all layout reads before writing styles or issuing WebGL draws.
    for (const layer of changed)layer.paint(layer.current);
    if (settling) schedule();
    else last = 0;
}
function move(e) {
    if (!e.isPrimary || e.pointerType === "touch" || e.buttons) return;
    pointer = {
        x: e.clientX,
        y: e.clientY
    };
    schedule();
}
function leave() {
    pointer = undefined;
    schedule();
}
function reset() {
    cancelAnimationFrame(raf);
    raf = last = 0;
    // A preference change can be delivered after the first new pointer event.
    // Keep that location when resuming, but drop it when the tab goes away.
    if (document.hidden || !layers.size) pointer = undefined;
    if (reduced.matches) {
        for (const layer of layers.values()){
            layer.current = resting;
            layer.paint(resting);
        }
    } else schedule();
}
function watchMotion(el, paint, hero = false) {
    if (!layers.size) {
        window.addEventListener("pointermove", move, {
            passive: true
        });
        window.addEventListener("blur", leave);
        document.documentElement.addEventListener("pointerleave", leave);
        document.addEventListener("scroll", schedule, {
            capture: true,
            passive: true
        });
        window.addEventListener("resize", schedule);
        reduced.addEventListener("change", reset);
        document.addEventListener("visibilitychange", reset);
    }
    layers.set(el, {
        paint,
        hero,
        current: resting
    });
    viewport.observe(el);
    return ()=>{
        viewport.unobserve(el);
        layers.delete(el);
        visible.delete(el);
        if (layers.size) return;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("blur", leave);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.removeEventListener("scroll", schedule, true);
        window.removeEventListener("resize", schedule);
        reduced.removeEventListener("change", reset);
        document.removeEventListener("visibilitychange", reset);
        reset();
    };
}
function paintDepth(el, pose) {
    el.style.setProperty("--look-x", pose.x.toFixed(4));
    el.style.setProperty("--look-y", pose.y.toFixed(4));
    el.style.setProperty("--travel", pose.travel.toFixed(4));
}
function depthRef(el) {
    if (el) return watchMotion(el, (pose)=>paintDepth(el, pose));
}
})];})()

//# sourceMappingURL=%5Broot-of-the-server%5D__0d4fx7oyemxbk._.js.map