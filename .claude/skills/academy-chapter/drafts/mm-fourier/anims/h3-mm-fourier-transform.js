// ── anim-mm-fourier-transform: the taps move apart, the lines close up (blueprint §3, chapter H) ──
// Left, the steady motion of chapter C's mass (ω₀ = 10 rad/s, γ = 1.0 s⁻¹) under a tap every T; right, its lines at the multiples of 2π/T.
// T is 2, 4 and 8 s. To wait twice as long, every second tap grows weaker, down to nothing: the lines stay where they are, on the curve, and between
// every two a new one grows up to it. (With a weight 1 − s for every second tap, the lines per tap are X, and s/(2 − s) times X for the new ones.)
// Then the other taps leave the strip, the lines go, and the curve is drawn in full. 8 s, and almost two to look.
// Reduced motion: T = 8 s, and the curve in full.
runAnim('anim-mm-fourier-transform',(cv,ctx,W,H,t)=>{
  const K=acadAnimK(ctx,W,H),C=ACAD_C,PI2=2*Math.PI,ALL=9.8,still=K.rm,q=still?0:((t%ALL)+ALL)%ALL,ez=(a,b)=>acadEase((q-a)/(b-a));
  acadFrame(K);
  const W1=Math.sqrt(99),x=s=>s<0||s>9?0:Math.exp(-s)*Math.sin(W1*s),X=w=>2/Math.hypot(100-w*w,2*w);
  const line=(p,c,lw,al)=>{if(al!=null&&al<0.02)return;ctx.save();ctx.globalAlpha=al==null?1:al;ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.beginPath();p.forEach((z,i)=>i?ctx.lineTo(z[0],z[1]):ctx.moveTo(z[0],z[1]));ctx.stroke();ctx.restore();};
  const narrow=W<560,m=W*(narrow?0.44:0.46),A=acadFrameRect(K,10,32,m,H-32,0,17,-1.15,1.15),P=acadFrameRect(K,m+(narrow?14:30),22,W-12,H-32,0,20,0,0.108);
  const T0=still||q>=5.2?8:q<3?2:4,s0=still||q>=5.2?0:q<3?ez(1.5,3):ez(3.7,5.2),out=still?0:ez(6.4,7.6),full=still?1:ez(6.6,7.9);
  // the strip. The taps have been going on for a long time when it opens; at the end one is left. wt: how strong tap k is
  const wt=k=>k===0?1:(k%2?1-s0:1)*(1-out),steady=s=>{let y=0;for(let k=-5;k*T0<=s;k++)y+=wt(k)*x(s-k*T0);return y;},N=Math.round((A.x1-A.x0)*2),wave=[];
  for(let i=0;i<=N;i++)wave.push([A.X(17*i/N),A.Y(steady(17*i/N))]);
  line([[A.x0,A.Y(0)],[A.x1,A.Y(0)]],C.AXIS,1.1);
  line(wave,C.APPROX,1.6);
  for(let k=0;k*T0<=17.01;k++)if(wt(k)>0.02)acadArrow(K,A.X(k*T0),A.y1+17,A.X(k*T0),A.y1-5,C.INK,{lw:2.2,head:7,alpha:wt(k)});
  if(out<0.5)acadSpan(K,A.X(0),A.y0-9,A.X(T0*(1+s0)),A.y0-9,{label:'T',side:-1,col:C.INK2,lcol:C.INK});
  // the axis of frequency, the curve, and the lines under it
  line([[P.x0,P.y1],[P.x1,P.y1]],C.AXIS,1.1);
  acadCurve(K,P,X,{col:C.EXACT,step:1,lw:1.4+1.2*full,alpha:0.4+0.6*full,chevrons:false});
  acadText(K,'|X|',P.x0+2,P.y0+8,{sz:12,col:C.EXACT,align:'left',bold:true});acadText(K,'ω',P.x1,P.y1+16,{sz:12,col:C.INK2,align:'right'});
  if(out<0.98){
    const g=PI2/T0/2;                                                            // half the way between two lines: the places of the new ones
    for(let n=1;n*g<=20;n++){const w=n*g,h=n%2?s0/(2-s0):1,y=P.Y(X(w)*h),al=(1-out)*Math.min(1,(20-w)/0.6);if(!h)continue;line([[P.X(w),P.y1],[P.X(w),y]],C.APPROX,2,al);
      ctx.save();ctx.globalAlpha=al;ctx.fillStyle=C.APPROX;ctx.beginPath();ctx.arc(P.X(w),y,2.8,0,PI2);ctx.fill();ctx.restore();}
    if(out<0.5)acadSpan(K,P.X(g*(2-s0)),P.y1+7,P.X(2*g*(2-s0)),P.y1+7,{col:C.INK2,tick:3,label:'2π/T',lcol:C.INK});}
});
