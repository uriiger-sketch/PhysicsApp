// ── anim-mm-fourier-series: four arrows in a chain write an almost square wave (chapter H) ──
// Chapter B's turning arrows, each from the tip of the one before: 4/π, 4/3π, 4/5π, 4/7π long, turning at ω, 3ω, 5ω, 7ω. The height of the last
// tip goes across to the graph beside it, whose clock is the same angle. One period in 11 s: any
// quicker, and the last tip outruns the eye at the jumps. Then the wave stands with the square wave behind it.
// The scale holds the chain when it lies straight. Under reduced motion: the chain at T/8, and the whole wave.
runAnim('anim-mm-fourier-series',(cv,ctx,W,H,t)=>{
  const K=acadAnimK(ctx,W,H),C=ACAD_C,TP=2*Math.PI,ODD=[1,3,5,7],A=ODD.map(n=>4/Math.PI/n),REACH=A.reduce((a,b)=>a+b,0);
  // 1 s at rest · a turn of 11 s · the wave stands for 6 s, and fades in the last half second
  const T0=1,TURN=11,HOLD=6,ALL=T0+TURN+HOLD,q=K.rm?0:t%ALL,ph=K.rm?0.125:Math.min(1,Math.max(0,(q-T0)/TURN)),end=K.rm?1:acadEase(Math.min(1,Math.max(0,(q-T0-TURN)/0.8))),fade=1-acadEase(Math.min(1,Math.max(0,(q-ALL+0.5)/0.5)));
  simBg(ctx,W,H);
  const u=Math.min((W*0.56-14)/(2*REACH),(H-30)/2.75),ox=8+REACH*u,oy=H/2,gx=ox+REACH*u+14,P=acadFrameRect(K,gx,oy-1.35*u,W-10,oy+1.35*u,0,1,-1.35,1.35),x=ph;
  const line=(pts,col,lw,al,dash)=>{ctx.save();ctx.globalAlpha=al*fade;ctx.setLineDash(dash||[]);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.restore();};
  const f=z=>ODD.reduce((s,n,i)=>s+A[i]*Math.sin(TP*n*z),0),N=Math.max(60,Math.round((P.x1-P.x0)/1.5)),wave=(a,b)=>{const p=[];for(let i=Math.ceil(a*N);i<=b*N;i++)p.push([P.X(i/N),P.Y(f(i/N))]);p.push([P.X(b),P.Y(f(b))]);return p;};
  // the graph: one period, its middle line, the square wave when all is written
  line([[P.x0,oy],[P.x1,oy]],C.AXIS,1.2,1);line([[P.x0,P.y0],[P.x0,P.y1]],C.AXIS,1.2,1);
  acadText(K,'T',P.x1,oy-9,{sz:K.sz.tick,col:C.INK2,align:'right',alpha:fade});
  if(end>0)line([[0,0],[0,1],[0.5,1],[0.5,-1],[1,-1],[1,0]].map(p=>[P.X(p[0]),P.Y(p[1])]),C.INK,1.3,0.75*end);
  if(K.rm||x>0)line(wave(0,K.rm?1:x),C.APPROX,2.4,1);
  // the chain, and the circle of the first arrow
  ctx.save();ctx.globalAlpha=0.55*fade;ctx.strokeStyle=C.EDGE;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ox,oy,A[0]*u,0,TP);ctx.stroke();ctx.restore();
  line([[ox-REACH*u,oy],[ox+REACH*u,oy]],C.GRID,1,1);
  let px=ox,py=oy;const COL=[C.EXACT,C.PROBE,C.OK,C.INK];
  ODD.forEach((n,i)=>{const a=TP*n*ph,nx=px+A[i]*u*Math.cos(a),ny=py-A[i]*u*Math.sin(a);acadArrow(K,px,py,nx,ny,COL[i],{lw:i?2.2:2.6,alpha:fade,head:A[i]*u<13?0:null});px=nx;py=ny;});
  // the height goes across
  const ex=P.X(x);line([[px,py],[ex,py]],C.INK2,1.2,1-0.999*(K.rm?0:end),[3,3]);
  ctx.save();ctx.globalAlpha=fade;[[px,py,2.6],[ex,py,3.6]].forEach(p=>{ctx.fillStyle=C.APPROX;ctx.beginPath();ctx.arc(p[0],p[1],p[2],0,TP);ctx.fill();});ctx.restore();
});
