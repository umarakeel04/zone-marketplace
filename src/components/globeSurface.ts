import atlasUrl from "../assets/atlas.webp";

// The atlas holds relief and coastlines in a single channel. Longitude wraps
// across a power-of-two width so the texture can rotate without a seam.
const width = 2048;
const height = width / 2;
const tilt = 0.32;
const cos = Math.cos(tilt);
const sin = Math.sin(tilt);

export function project(x: number, y: number, z: number): [number, number, number] {
  return [x, y * cos + z * sin, z * cos - y * sin];
}

export async function loadAtlas() {
  const image = new Image();
  image.src = atlasUrl;
  await image.decode();
  const source = document.createElement("canvas");
  source.width = width;
  source.height = height;
  const ctx = source.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const map = new Uint8Array(width * height);
  for (let i = 0; i < map.length; i++) map[i] = pixels[i * 4];
  return map;
}

// Cache the sea and brass lighting model for each elevation and incident
// light level. Read the palette in native RGBA word order when painting.
function materials(tone: string) {
  const sea = [1, 3, 5].map((i) => parseInt(tone.slice(i, i + 2), 16));
  const colors = new Uint8ClampedArray(256 * 256 * 4);
  for (let l = 0; l < 256; l++) {
    for (let h = 0; h < 256; h++) {
      const i = (l * 256 + h) * 4;
      const light = l / 180;
      const land = Math.min(1, Math.max(0, (h - 66) / 46));
      const relief = (h - 180) * 1.05;
      const ocean = Math.min(24, h - 36);
      colors[i] = 3 + light * ((sea[0] + ocean) * (1 - land) + (221 + relief) * land);
      colors[i + 1] = 14 + light * ((sea[1] + ocean) * (1 - land) + (167 + relief) * land);
      colors[i + 2] = 13 + light * ((sea[2] + ocean) * (1 - land) + (92 + relief) * land);
      colors[i + 3] = 255;
    }
  }
  return new Uint32Array(colors.buffer);
}

// Precompute the inverse orthographic projection once per canvas size.
// Only the longitude changes during a drag or an automatic rotation.
export function globeSurface(size: number, map: Uint8Array, tone: string) {
  const disk = document.createElement("canvas");
  disk.width = disk.height = size;
  const ctx = disk.getContext("2d")!;
  const frame = ctx.createImageData(size, size);
  const pixels = new Uint32Array(frame.data.buffer);
  const lookup = new Uint32Array(pixels.length);
  const palette = materials(tone);
  for (let i = 0; i < pixels.length; i++) {
    const x = (2 * ((i % size) + 0.5)) / size - 1;
    const y = (2 * (Math.floor(i / size) + 0.5)) / size - 1;
    const depth = 1 - x * x - y * y;
    if (depth <= 0) continue;
    const z = Math.sqrt(depth);
    const u = Math.floor((Math.atan2(x, z * cos + y * sin) / (2 * Math.PI) + 0.5) * width);
    const v = Math.floor((Math.asin(y * cos - z * sin) / Math.PI + 0.5) * height);
    const key = Math.max(0, -0.51 * x - 0.54 * y + 0.65 * z);
    const rim = Math.pow(1 - z, 4);
    const shine = Math.pow(key, 16);
    const light = Math.min(255, 37 + key * 142 + rim * 100 + shine * 58);
    // 8 bits of light, 10 of latitude and 11 of longitude.
    lookup[i] = (light << 21) | (v << 11) | (u & (width - 1));
  }

  return (yaw: number) => {
    const offset = Math.round((-yaw * width) / (Math.PI * 2));
    for (let i = 0; i < pixels.length; i++) {
      const uv = lookup[i];
      if (uv === 0) continue;
      const index = (uv & 0x1ff800) | ((uv + offset) & (width - 1));
      pixels[i] = palette[((uv >>> 21) << 8) | map[index]];
    }
    ctx.putImageData(frame, 0, 0);
    return disk;
  };
}
