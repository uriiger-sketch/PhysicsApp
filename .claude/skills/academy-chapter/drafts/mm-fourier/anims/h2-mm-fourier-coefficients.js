// ── anim-mm-fourier-coefficients: the square wave times tone 2, and times tone 3 (chapter H, lesson 2) ──
// One period. The tone lies over the square wave's outline; where the wave is −1 the tone is turned over, and that is the product.
// Its lobes are equal: one above the axis and one below it slide together and are gone. Of tone 2 nothing is left; of tone 3,
// two lobes of six, a third, and a mean of 2/3π = 0.21. Six seconds each, the last two at rest. Under reduced motion: both products, side by side.
runAnim('anim-mm-fourier-coefficients',(cv,ctx,W,H,t)=>{
  const K=acadAnimK(ctx,W,H),C=ACAD_C,HALF=6,q=t%(2*HALF),part=(a,b)=>u=>acadEase((u-a)/(b-a)),sz=K.sz.label;
  // the pairs that meet (a lobe above, a lobe below), and what stays; the lobes counted from 0
  const PAIRS={2:[[0,1],[3,2]],3:[[0,1],[5,4]]},STAY={2:[],3:[2,3]};
  simBg(ctx,W,H);
  const line=(p,col,lw,al)=>{ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();p.forEach((z,i)=>i?ctx.lineTo(z[0],z[1]):ctx.moveTo(z[0],z[1]));ctx.stroke();ctx.restore();};
  const scene=(n,x0,x1,u)=>{
    const P=acadFrameRect(K,x0,32,x1,H-28,0,1,-1.12,1.12),w=1/(2*n),on=part(0,0.6)(u),flip=part(0.9,2)(u),fill=part(1.8,2.3)(u),meet=part(2.6,3.6)(u),gone=part(3.6,4.1)(u),out=1-part(5.8,6)(u);
    line([[P.x0,P.Y(0)],[P.x1,P.Y(0)]],C.AXIS,1.2,out);
    line([[0,0],[0,1],[0.5,1],[0.5,-1],[1,-1],[1,0]].map(z=>[P.X(z[0]),P.Y(z[1])]),C.INK2,1.3,0.8*out);
    // the tone, and its second half turned over
    const f=x=>Math.sin(2*Math.PI*n*x)*(x>0.5?1-2*flip:1),pts=[];for(let i=0;i<=240;i++)pts.push([P.X(i/240),P.Y(f(i/240))]);
    line(pts,C.EXACT,2,on*out*(1-meet*0.999));
    const lobe=(i,up,dx,k)=>{
      const a=i*w,z=[];for(let j=0;j<=30;j++)z.push([P.X(a+dx+w*j/30),P.Y((up?1:-1)*k*Math.sin(Math.PI*j/30))]);
      const edge=()=>{ctx.beginPath();z.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();};
      ctx.save();ctx.globalAlpha=fill*out;edge();
      if(up){ctx.save();ctx.globalAlpha*=0.4;ctx.fillStyle=C.EXACT;ctx.fill();ctx.restore();}
      else{ctx.save();ctx.clip();ctx.strokeStyle=C.PROBE;ctx.lineWidth=1;ctx.beginPath();const h=P.y1-P.y0,s0=P.X(a+dx);for(let s=s0-h;s<P.X(a+dx+w);s+=5){ctx.moveTo(s,P.y1);ctx.lineTo(s+h,P.y0);}ctx.stroke();ctx.restore();}
      edge();ctx.strokeStyle=up?C.EXACT:C.PROBE;ctx.lineWidth=1.6;ctx.stroke();ctx.restore();};
    if(fill>0){PAIRS[n].forEach(p=>{if(gone<1)p.forEach((i,j)=>lobe(i,!j,(p[1-j]-i)*w/2*meet,1-gone));});STAY[n].forEach(i=>lobe(i,true,0,1));}
    acadText(K,n===2?'הגל הריבועי כפול צליל 2':'הגל הריבועי כפול צליל 3',(x0+x1)/2,18,{sz,col:C.INK,align:'center',maxW:x1-x0,alt:n===2?'כפול צליל 2':'כפול צליל 3',alpha:out});
    const say=K.rm?1:part(3.8,4.2)(u)*out;
    if(say>0)acadText(K,n===2?'הממוצע: 0':'הממוצע: 0.21',(x0+x1)/2,H-9,{sz,bold:true,col:C.INK,align:'center',alpha:say});};
  if(K.rm){const L=[10,W/2-10],R=[W/2+10,W-10];scene(2,...(K.rtl?R:L),2.5);scene(3,...(K.rtl?L:R),2.5);}
  else scene(q<HALF?2:3,Math.max(12,W/2-260),Math.min(W-12,W/2+260),q%HALF);
});
