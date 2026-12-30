// An abstract wireframe landscape, rendered once per size, with no animation loop.
const canvas = document.getElementById("surface");
const ctx = canvas.getContext("2d");
function draw() {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!ctx || !width || !height) return;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.scale(canvas.width / 640, canvas.height / 430);
  const line = ctx.createLinearGradient(48,0,608,0);
  ["#635bdc","#a38aff","#d4b3ff","#8a85ff","#65baff"].forEach((c,i) => line.addColorStop(i/4,c));
  const peak = (x,z,cx,cz,sx,sz) => Math.exp(-(((x-cx)/sx)**2 + ((z-cz)/sz)**2));
  function point(x,z) {
    const h = 166*peak(x,z,.60,.44,.155,.26)
            + 93*peak(x,z,.29,.53,.15,.20)
            + 72*peak(x,z,.83,.65,.17,.2)
            + 21*Math.sin(x*11+z*6)*Math.sin(z*5+.7);
    return [x*660-8+(z-.5)*100, 153+213*z-h+26*Math.cos(5*x+2*z)];
  }
  // Sweep back to front so that each ridge hides the grid behind it.
  const steps = 100;
  for (let row=0; row<=72; row++) {
    const z = row/72;
    ctx.beginPath();
    for (let i=0; i<=steps; i++) ctx.lineTo(...point(i/steps,z));
    ctx.strokeStyle = line;
    ctx.lineWidth = .95;
    ctx.globalAlpha = .25 + .61*Math.sin(z*Math.PI);
    ctx.stroke();
    ctx.lineTo(720,470);
    ctx.lineTo(-100,470);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#0c0c15";
    ctx.fill();
    if (row === 72) break;
    ctx.beginPath();
    for (let i=0; i<=steps; i++) {
      const x=i/steps;
      ctx.moveTo(...point(x,z));
      ctx.lineTo(...point(x,z+1/72));
    }
    ctx.globalAlpha = .4;
    ctx.lineWidth = .68;
    ctx.stroke();
  }
  for (const [x,z] of [[.29,.53],[.6,.435],[.82,.66]]) {
    const [a,b]=point(x,z);
    const glow=ctx.createRadialGradient(a,b,0,a,b,22);
    glow.addColorStop(0,"#d4bcff"); glow.addColorStop(.21,"#ac84ffa8"); glow.addColorStop(1,"#835cff00");
    ctx.fillStyle=glow;
    ctx.fillRect(a-22,b-22,44,44);
    ctx.beginPath();
    ctx.arc(a,b,3.3,0,Math.PI*2);
    ctx.fillStyle="#fff";
    ctx.fill();
  }
}
if (ctx) new ResizeObserver(draw).observe(canvas);
