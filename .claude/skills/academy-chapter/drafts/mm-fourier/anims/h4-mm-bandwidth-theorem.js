// ── anim-mm-bandwidth-theorem: waves of several colours, and their sum (blueprint §4, chapter H) ──
// Every wave has a crest in the middle. Five waves, k₀ + jδ, with a bell of weights: their sum is a packet, and where all five meet again,
// 2π/δ away on either side, another one. Then a wave between every two, over the same band: the copies move twice as far away, out of the
// picture. Then the nine waves spread over twice the band: the packet is half as long. In the end the first sum stands over the last.
// The axis is x, in space. A loop of 9 s. Reduced motion: the end.
runAnim('anim-mm-bandwidth-theorem',(cv,ctx,W,H,t)=>{
  const K=acadAnimK(ctx,W,H),C=ACAD_C,s=((t%9)+9)%9,still=K.rm,cx=W/2,X=0.36*W,D=2*Math.PI/X,K0=2*Math.PI/(0.039*W);   // X: from one meeting place of the five to the next, px
  acadFrame(K);
  const clamp=u=>Math.max(0,Math.min(1,u)),more=still?1:acadEase((s-2.2)/0.8),wide=still?1:acadEase((s-4.2)/1.9),end=still?1:acadEase((s-6.9)/0.7);
  const hue=u=>'hsl('+Math.round(u<0?120+u*120:120+u*130)+',85%,62%)';                       // red: long waves; blue: short ones
  const curve=(f,y,A,col,lw,al)=>{ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();
    for(let x=5;x<=W-5;x+=0.75){const v=y-A*f(x-cx);if(x>5)ctx.lineTo(x,v);else ctx.moveTo(x,v);}ctx.stroke();ctx.restore();};
  // the waves: j = −4 … 4 in steps of δ/2, those with odd j come later (g: how far they have come); b widens the band
  const set=(g,b)=>{const q=[];for(let j=-4;j<=4;j++){const w=Math.exp(-j*j/16)*(j%2?g:1);if(w>0)q.push({j,k:K0+j*D/2*b,w});}return q;};
  const sum=q=>{const n=q.reduce((a,o)=>a+o.w,0);return x=>q.reduce((a,o)=>a+o.w*Math.cos(o.k*x),0)/n;};
  const q=set(more,1+wide),top=21,mid=H*0.62;
  // thin waves one above another, long ones at the top
  if(end<1)q.forEach(o=>{const row=4+o.j,y=top+8+row*(mid-top-22)/8;curve(x=>Math.cos(o.k*x),y,3.6*Math.sqrt(o.w),hue(o.j/4*(1+wide)/2),1.2,(1-end)*(o.j%2?more:1));});
  const y1=mid+(H-mid)/2-4,A1=(H-mid)/2-9;
  curve(sum(q),y1,A1,C.EXACT,2,1);
  if(end>0)curve(sum(set(0,1)),top+(mid-top)/2-1,A1,C.INK,2,end);
  const say=(a,y,al)=>{if(al>0)acadText(K,a,W-8,y,{sz:12,bold:true,col:C.INK,align:'right',alpha:al,maxW:W-20});};
  const A=1-clamp((s-2.2)/0.3),B=clamp((s-2.5)/0.3)*(1-clamp((s-4.2)/0.3)),Z=clamp((s-4.5)/0.3)*(1-clamp((s-6.9)/0.3));
  if(!still){say('5 גלים',14,A);say('9 גלים, אותה רצועה',14,B);say('9 גלים, רצועה רחבה פי 2',14,Z);}
  say('5 גלים',14,end);say('9 גלים, רצועה רחבה פי 2',mid-8,end);
  ctx.save();ctx.strokeStyle=C.AXIS;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(8,H-6);ctx.lineTo(W-20,H-6);ctx.stroke();ctx.restore();acadText(K,'x',W-12,H-3,{sz:12,col:C.INK2,align:'center'});
  const veil=still?0:Math.max(clamp((s-8.65)/0.35),clamp(1-s/0.35));if(veil>0){ctx.save();ctx.globalAlpha=veil;ctx.fillStyle='#050f1a';ctx.fillRect(0,0,W,H);ctx.restore();}
});
