import { Backdrop, type Painter } from "./Backdrop";

const { sin, cos, PI } = Math;
const seed = (i: number) => Math.abs(sin(i * 13.554 + 8.44) * 1316.33) % 1;

const sound: Painter = (c,t) => {
  for (let i = -6; i <= 6; i++) {
    c.beginPath();
    for (let x = 0; x <= 848; x += 4) {
      const y = 310 + 7 * i + 42 * sin(.023 * x - 3 * t + .14 * i)
        + 54 * sin(.009 * x + 1.52 * t + .19 * i);
      c.lineTo(x, y);
    }
    c.strokeStyle = i ? "#7752d650" : "#7752d6a0";
    c.lineWidth = i ? 1.25 : 2.5;
    c.stroke();
  }
};

const table: Painter = (c,t) => {
  for (let i = 0; i < 5; i++) {
    const u = (t * .45 + i * .21) % 1;
    const x = 312 + i * 42, y = 214 - u * 96;
    c.globalAlpha = .87 * sin(PI * u);
    c.beginPath();
    c.moveTo(x,y);
    c.bezierCurveTo(x + 58, y - 60, x - 51, y - 76, x + 6, y - 117);
    c.strokeStyle = "#ffffffce";
    c.lineWidth = 5;
    c.stroke();
  }
  for (let i = 0; i < 18; i++) {
    const a = seed(i) * PI * 2, u = (t * .2 + seed(i + 2)) % 1;
    c.globalAlpha = sin(PI * u);
    c.beginPath();
    c.arc(424 + cos(a) * (301 + 80 * seed(i+4)), 352 + sin(a) * 196 - 102*u, 2 + 3*seed(i+33), 0, 2*PI);
    c.fillStyle = "#71391d";
    c.fill();
  }
};

const loom: Painter = (c,t) => {
  for (let i = -4; i <= 4; i++) {
    const wave = 24 * sin(1.75 * t + i * .22);
    c.beginPath();
    c.moveTo(40, 201 + i * 3);
    c.bezierCurveTo(215, -60 + wave + i * 5, 452, 566 + i * 13, 662, 328 + i * 7);
    c.bezierCurveTo(861, 112 + i * 2, 677, 63 + wave, 707, 218);
    c.bezierCurveTo(727, 333, 842, 445, 798, 506 + wave + i * 5);
    c.strokeStyle = i ? "#c18c3d7a" : "#a27325";
    c.lineWidth = i ? 1.15 : 3;
    c.stroke();
  }
  c.fillStyle = "#b38534";
  for (const [x,y,size] of [[132,128,43],[101,149,21],[726,489,41],[770,460,24]]) {
    c.font = (size * (1 + .15 * sin(t * 3 + x))) + "px serif";
    c.fillText("✦",x,y);
  }
};

const apple: Painter = (c,t) => {
  for (let i = 1; i < 28; i++) {
    const a = seed(i)*PI*2 + t*.17, r = 237 + seed(i+3)*141;
    const x = 424 + cos(a)*r, y = 300 + sin(a)*r*.71 + 12*sin(i+2*t);
    const radius = 3 + seed(i+7)**3 * 20;
    const fill = c.createRadialGradient(x-radius*.3,y-radius*.4,0,x,y,radius);
    fill.addColorStop(0,"white");
    fill.addColorStop(.58,"#b8cc6d26");
    fill.addColorStop(.87,"#72944787");
    fill.addColorStop(1,"#ffffffd4");
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x,y,radius,0,2*PI);
    c.fill();
  }
};

const gift: Painter = (c,t) => {
  for (let i = 0; i < 50; i++) {
    const u = (seed(i+9) + t * (.19 + .07*seed(i))) % 1;
    const x = (seed(i) - .5)*756 + 33*cos(6*u+i);
    if (Math.abs(x) < 160) continue;
    c.save();
    c.globalAlpha = Math.min(1,u*6,(1-u)*6);
    c.translate(424+x,22+u*556);
    c.rotate(i+6*u);
    c.fillStyle = ["#e6a136","#d33368","#fff5cb","#cc7f2f"][i%4];
    c.fillRect(-4,-9,1+8*Math.abs(cos(i+u*13)),11+9*seed(i+2));
    c.restore();
  }
};

const themes: Record<string, Painter> = { SOUND: sound, TABLE: table, LOOM: loom, APPLE: apple, GIFT: gift };
export function WindowBackdrop({ theme }: { theme: string }) {
  return <Backdrop width={848} height={600} draw={themes[theme]} />;
}
