import { Backdrop, type Painter } from "./Backdrop";

const seed = (i: number) => Math.abs(3146.73 * Math.sin(73.7*i+429.1)) % 1;

// Leave the copy side dim. Each ribbon has a luminous spine, fine strands
// and a handful of moving glints that follow the same curve.
const lights: Painter = (ctx,t) => {
  for (let i=0; i<145; i++) {
    const x = 455 + 945*seed(i);
    const y = (715 + 700*seed(i+180) - (t*11)%715)%715;
    const r = 1 + 2.2*seed(i+782)**4;
    ctx.globalAlpha = .4 + .32*Math.sin(1.8*t + i);
    ctx.fillStyle = i%3 ? "#e0d4ff" : "#81ffdf";
    ctx.fillRect(x,y,r,r);
  }
  for (let k=0; k<2; k++) {
    const color = k ? "#37e2bf" : "#965aff";
    const y = (x: number, strand: number) => {
      const u = x/1400;
      const rise = Math.min(1,Math.max(0,(u-.19)*2.7));
      return 603 - 437 * u * rise + 61*Math.sin(7*u + t*.66 + 2*k)
        + rise*(70*Math.sin(9*u - t*.87 + k) + 53*(k-.5))
        + strand*(38+30*Math.cos(11*u + t*.74 + k));
    };
    ctx.strokeStyle = color;
    for (let i=-13; i<=13; i++) {
      ctx.lineWidth = i===0 ? 2 : .85;
      ctx.globalAlpha = i===0 ? .76 : .25 - Math.abs(i)*.013;
      ctx.shadowBlur = i===0 ? 15 : 0;
      ctx.shadowColor = color;
      ctx.beginPath();
      for (let x=0;x<=1400;x+=10) ctx.lineTo(x,y(x,i/13));
      ctx.stroke();
    }
    for(let i=0;i<450;i++) {
      const x = (seed(7*i)*1400+t*(48+seed(i)*67)+k*350)%1400;
      const h = 2*seed(i+1443)-1;
      const cy = y(x,h)+20*Math.sin(7*i+t)*Math.abs(h);
      const r = .8+1.8*seed(i+73)**5;
      ctx.globalAlpha = .42+.34*Math.sin(2*t+113*i);
      ctx.fillStyle = k ? "#98fff2" : "#c8acff";
      ctx.fillRect(x,cy,r,r);
    }
    for (let i=0;i<7;i++) {
      const x=(t*274+seed(i+22*k)*1400)%1400;
      const h=.6*Math.sin(.8*t+.53*i+k);
      ctx.globalAlpha=1;
      ctx.beginPath();
      ctx.arc(x,y(x,h),2,0,2*Math.PI);
      ctx.fillStyle="white";
      ctx.shadowBlur=10;
      ctx.fill();
      ctx.shadowBlur=0;
    }
  }
};

export default function CoinLights() {
  return <div className="coin-lights" aria-hidden="true"><Backdrop draw={lights} width={1400} height={700} /></div>;
}
