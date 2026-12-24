// ── anim-mm-dirac-delta: a charged ball becomes a point (blueprint §5, chapter H) ──
// The charge is always the same. The ball shrinks in four steps to a tenth of its radius, and its density grows a thousandfold: the
// shade is its logarithm, the number runs with it. The shell round it stands still, and so do the field's arrows on it, its size and
// the flux. In the end a dot with its sign, q δ³(r). A loop of 8 s. Reduced motion: the first and the last state side by side.
runAnim('anim-mm-dirac-delta',(cv,ctx,W,H,t)=>{
  const K=acadAnimK(ctx,W,H),C=ACAD_C,num=f=>'פי '+acadFx(Math.round(f),0);acadFrame(K);
  // the shell of radius S at (x, y), eight arrows of length A on it, and in it the ball: shr its radius as a share of the first one
  const shell=(x,y,S,A,shr)=>{
    const R=S*0.8*shr,f=1/shr**3,al=0.16+0.84*Math.log10(f)/3;
    ctx.save();ctx.beginPath();ctx.arc(x,y,R,0,6.2832);ctx.globalAlpha=al;ctx.fillStyle=C.APPROX;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=C.APPROX;ctx.lineWidth=1.4;ctx.stroke();
    ctx.setLineDash([5,4]);ctx.strokeStyle=C.INK2;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,S,0,6.2832);ctx.stroke();ctx.restore();
    for(let i=0;i<8;i++){const c=Math.cos(i*Math.PI/4),s=Math.sin(i*Math.PI/4);acadArrow(K,x+S*c,y-S*s,x+(S+A)*c,y-(S+A)*s,C.EXACT,{lw:2.4,head:8});}
    return f;};
  const sign=(x,y,al)=>acadText(K,'q δ³(r)',x,y-13,{col:C.INK,sz:13,bold:true,alpha:al});
  if(K.rm){
    const S=Math.min(46,W*0.13),A=16,y=68;
    [[K.rtl?0.74:0.26,1],[K.rtl?0.26:0.74,0.1]].forEach(([k,s])=>{const x=W*k,f=shell(x,y,S,A,s);if(s<1)sign(x,y,1);
      acadText(K,'צפיפות: '+num(f),x,y+S+A+19,{col:C.APPROX,sz:12,bold:true,maxW:W*0.48});acadText(K,'שטף: 4πk',x,y+S+A+38,{col:C.EXACT,sz:12,bold:true,maxW:W*0.48});});
    return;}
  // 0.8 s of rest, four steps of 1.25 s (0.8 s of way), the dot and its sign until 7.6 s, then back
  const s=((t%8)+8)%8,n=Math.max(0,Math.min(4,(s-0.8)/1.25)),i=Math.floor(n),q=i>=4?4:i+acadEase(Math.min(1,(n-i)/0.64)),shr=Math.pow(10,-q/4);
  const A=W<280?17:23,S=Math.min(58,H*0.31,(W-136)/2-A),x=Math.max(S+A+12,W/2-126),y=H/2,f=shell(x,y,S,A,shr);
  sign(x,y,Math.max(0,Math.min(1,(s-5.3)/0.6)));
  const x0=x+S+A+10,w=Math.min(W-6-x0,210),card={x:x0,w:w},row=(k,key,alt,val,col)=>acadRow(K,card,k,{key:key,alt:alt,val:val,valCol:col,valSz:13,keySz:11});
  row(y-32,'צפיפות','צפיפות',num(f),C.APPROX);row(y+6,'שדה בקליפה','שדה','k/r²',C.EXACT);row(y+44,'שטף','שטף','4πk',C.EXACT);
  const veil=Math.max(Math.max(0,(s-7.6)/0.4),Math.max(0,1-s/0.4));if(veil>0){ctx.save();ctx.globalAlpha=veil;ctx.fillStyle='#050f1a';ctx.fillRect(0,0,W,H);ctx.restore();}
});
