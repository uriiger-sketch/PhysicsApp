// ── mm-fourier.mm-dirac-delta: kicks and pushes (blueprint §5, chapter H) ──
// A mass on a spring, 0.25 kg and 25 N/m, no damping: ω₀ = 10 rad/s, 628 ms a period. One kick of 0.50 N·s gives it 20 cm.
// ״דחיפה״: the same impulse spread evenly over τ. The share of a kick's swing that is left is |sin x / x|, x = ωτ/2; a second mass, 14 times
// faster (45 ms a period), gets the same push, and its swing (1.43 cm) is drawn 14 times larger, so that one kick is the same length for both.
// ״מכות״: equal kicks at t_k; what is left is |Σ e^{−iω₀t_k}|. The motion is the closed form of each; every moment of a force adds its arrow.
// Colours: amber what pushes (the block, the kicks, their arrows), cyan and white how the two masses answer (the mass, its trace, its sum).
SIM_PACE['mm-dirac-delta']=0.25;
ACAD_SIMS['mm-dirac-delta']=function(canvas){
  var K=acadCanvas(canvas,430,390),ctx=K.ctx,C=ACAD_C,W=K.W,H=K.H,tk=K.sz.tick,kept=K.kept||{},TAU='mm-dd-tau',PI2=2*Math.PI;
  var SLOW=0.010,FAST=0.140,T0=PI2/SLOW,END=700,P0=0.5;                                       // rad/ms · ms · the strip's end · N·s
  // the places: the masses with their arrows, the strip of time over the trace, the status line
  var TOP={x:6,y:6,w:W-12,h:K.ph?150:176},ST={x:6,y:H-38,w:W-12,h:32},SB={x:6,y:TOP.y+TOP.h+6,w:W-12};SB.h=ST.y-6-SB.y;
  var x0=20,x1=W-20,yA=SB.y+92,FH=62,PX=(x1-x0)/END,X=function(t){return x0+PX*t;},TR={y:yA+20,h:SB.y+SB.h-6-yA-20};

  // ── what the learner made. A run: {tau | ks, t (ms), on, judged, done, stale (a setting was changed after it), chip} ──
  var tab=kept.tab||'p',stage=kept.stage||null,ks=kept.ks||[0,150,600],sel=kept.sel||1,runs=kept.runs||{p:null,k:null},drag=false,grip=0,fresh=false,last={};
  var nk=function(){return kit.solved(1)?3:2;},plan=function(){return ks.slice(0,nk());};

  // ── the physics: places in units of the swing that one kick gives ──
  var pushed=function(w,tau,t){return t<=0?0:((t<tau?1:Math.cos(w*(t-tau)))-Math.cos(w*t))/(w*tau);};
  var kicked=function(k,t){return k.reduce(function(s,a){return s+(t>a?Math.sin(SLOW*(t-a)):0);},0);};
  var share=function(w,tau){var x=w*tau/2;return Math.abs(Math.sin(x)/x);};
  var turn=function(a){return [Math.cos(a),-Math.sin(a)];};                                   // e^{−ia}: a later kick turns its arrow clockwise
  var total=function(k){return k.reduce(function(s,a){var q=turn(SLOW*a);return [s[0]+q[0],s[1]+q[1]];},[0,0]);};
  var over=function(r){return r.ks?r.ks[r.ks.length-1]:r.tau;};                                 // the last kick, or the end of the push
  var left=function(r,w){if(!r.ks)return share(w||SLOW,r.tau);var s=total(r.ks);return Math.hypot(s[0],s[1]);};
  var at=function(r,w){return r.ks?kicked(r.ks,r.t):r.done&&w===FAST?left(r,w):pushed(w,r.tau,r.t);};
  // a run ends two periods of the slow mass after the force is over, where that mass turns round
  var until=function(r){
    var t=over(r)+2*T0,s=r.ks?total(r.ks):turn(SLOW*r.tau/2),n;if(left(r)<0.005)return t;
    n=Math.ceil((SLOW*t+Math.atan2(s[1],s[0])-Math.PI/2)/Math.PI);return (Math.PI/2+n*Math.PI-Math.atan2(s[1],s[0]))/SLOW;};
  // what is printed, and so what is judged
  var pct=function(v,d){return acadShown(100*v,d);};

  // ── the missions: judged on the printed numbers, half a period after the force is over (at once when the run is cut) ──
  var kit=simKit(canvas,{missions:[
    {id:'two',
     text:'שתי מסות מקבלות אותה דחיפה. לאיטית זמן מחזור של 628 ms, ולמהירה 45 ms. בחרו משך דחיפה שהוא כמעט מכה בשביל האיטית (98.0% לפחות), ומשאיר את המהירה כמעט במנוחה (12.0% לכל היותר).',
     hint:'מה ראיתם בדחיפה שנמשכה מחזור שלם?',
     why:'״קצר״ אינו תכונה של הדחיפה, אלא יחס בין המשך שלה לזמן המחזור של מי שמקבל אותה. לאיטית 45 ms הם פחות מעשירית מחזור, ולכן זו מכה. למהירה זה מחזור שלם, ולכן זה כלום. כך בוחרים פטיש לפעמון.',
     done:function(s){return s.tab==='p'&&s.a.v>=98&&s.b.v<=12;}},
    {id:'stop',
     text:'המסה קיבלה מכה ברגע 0. תנו לה עוד מכה אחת, שווה לראשונה ובאותו כיוון, שתעצור אותה: שתישאר עד 15% מהתנודה.',
     hint:'מכה באותו כיוון יכולה גם לבלום. מתי?',
     why:'אחרי חצי מחזור המסה חוזרת דרך נקודת ההתחלה, באותה מהירות ובכיוון ההפוך. אותה מכה מאפסת אותה. בחצים: הזווית היא 180°, והשניים מתקזזים. זוכרים את הילדה על הנדנדה? לכן דחיפות בקצב כפול כמעט לא הזיזו אותה.',
     done:function(s){return s.tab==='k'&&s.n===2&&s.a.v<=15;}},
    {id:'three',
     text:'עכשיו שלוש מכות שוות, כולן באותו כיוון, והראשונה ברגע 0. שהמסה תעמוד אחרי השלישית: עד 15% מהתנודה.',
     hint:'שני חצים שווים מתקזזים כשהם מנוגדים. איך צריכים לעמוד שלושה?',
     why:'שלושה חצים שווים נסגרים למשולש, והזווית בין אחד לבא אחריו היא 120°: שליש מחזור. ארבעה ייסגרו לריבוע, ודחיפה רצופה לעיגול. זה החץ המסתובב מפרק ב׳, והוא מלווה אותנו עד השורה האחרונה של הקורס.',
     done:function(s){return s.tab==='k'&&s.n===3&&s.a.v<=15;}}],
    onSolve:function(i){fresh=true;if(i===1){sel=2;ks[2]=Math.max(ks[2],ks[1]+10);names();}K.dirty=true;}});
  var chipOf=function(s){
    if(s.tab==='p'){
      if(s.a.v>=98&&s.b.v<=12)return {text:'איטית '+s.a.t+'%, מהירה '+s.b.t+'%',state:'ok'};
      if(kit.solved(0))return {text:'איטית '+s.a.t+'%, מהירה '+s.b.t+'%',state:'info'};
      return s.a.v<98?{text:'לאיטית נשארו '+s.a.t+'%; צריך 98.0% לפחות',alt:'איטית '+s.a.t+'%; צריך 98.0% לפחות',state:'todo'}
        :{text:'למהירה נשארו '+s.b.t+'%; צריך 12.0% לכל היותר',alt:'מהירה '+s.b.t+'%; צריך עד 12.0%',state:'todo'};}
    if(s.a.v<=15)return {text:'נשארו '+s.a.t+'%: המסה כמעט עומדת',state:'ok'};
    if(kit.solved(2))return {text:'נשארו '+s.a.t+'% מתנודה של מכה אחת',alt:'נשארו '+s.a.t+'%',state:'info'};
    return s.a.v<=30?{text:'כמעט: נשארו '+s.a.t+'%, וצריך עד 15%',alt:'כמעט: נשארו '+s.a.t+'%',state:'todo'}
      :{text:'נשארו '+s.a.t+'%; צריך עד 15%',state:'todo'};};
  var judge=function(r){
    var s=r.ks?{tab:'k',n:r.ks.length,a:pct(left(r),0)}:{tab:'p',a:pct(left(r,SLOW),1),b:pct(left(r,FAST),1)};
    r.judged=true;fresh=false;kit.check(s);r.chip=chipOf(s);if(!fresh)acadSay(kit,r.chip.text);K.dirty=true;};

  // ── a run: begun, cut, over ──
  var finish=function(r){if(!r.judged)judge(r);r.t=until(r);r.on=false;r.done=true;K.dirty=true;};
  var start=function(){
    var r;K.note=null;
    if(tab==='p'){stage=null;r=runs.p={tau:acadV(TAU,5),t:0,on:true};}else r=runs.k={ks:plan(),t:0,on:true};
    if(K.rm)finish(r);};
  var touched=function(){var r=runs[tab];if(tab==='p'&&stage){stage=null;runs.p=null;}else if(r){r.on=false;r.stale=true;r.chip=null;}K.note=null;K.dirty=true;};

  // ── the prediction: one mass, the short kick, the long push. The answer plays the push of one period ──
  var ONE=['mm-dd-push',TAU],MANY=['mm-dd-dn','mm-dd-up','mm-dd-go'];
  var rows=function(){var on=!G.shut&&stage!=='rev';acadShow(ONE,on&&tab==='p');acadShow(MANY,on&&tab==='k');acadDragHint(K,on&&tab==='k');};
  var shown=function(){var r=runs.p;stage='shown';r.t=END;r.on=false;r.done=true;rows();acadSay(kit,'הכוח נפסק והמסה עומדת. נשארו 0.0%.');K.dirty=true;};
  var G=acadGate(K,kit,{ids:[],open:function(){
    acadLock(K,'sk-mm-dd-k',false);if(tab!=='p'){tab='p';tabs.set('mm-dd-p',true);}
    stage='rev';runs.p={tau:T0,t:0,on:true};if(K.rm)shown();else rows();}});
  var tabs=kit.tabs({label:'דחיפה אחת או כמה מכות',value:'mm-dd-'+tab,items:[{id:'mm-dd-p',label:'דחיפה'},{id:'mm-dd-k',label:'מכות'}],
    onChange:function(v){if(K.host&&K.host._simReplay){tabs.set('mm-dd-'+tab,true);return;}
      var r=runs[tab];if(stage==='rev')shown();else if(r&&r.on)finish(r);tab=v.slice(-1);K.note=null;rows();K.dirty=true;}});
  if(G.shut)acadLock(K,'sk-mm-dd-k',true,G.tell);
  if(!K.kept)acadSetSlider(TAU,5,0);                                                            // "start again" keeps the sliders
  // the screen was turned in the middle of a run: its end
  if(stage==='rev')shown();['p','k'].forEach(function(q){if(runs[q]&&runs[q].on)finish(runs[q]);});
  rows();
  G.ask({q:'המסה נחה. מכה קצרה מעניקה לה תנודה של 20 cm. עכשיו נותנים לה אותו מתקף בדיוק, אבל מורחים אותו: כוח חלש וקבוע שנמשך זמן מחזור אחד שלה. מה תעשה המסה אחרי שהכוח ייפסק?',
    opts:['תתנודד ב־20 cm, כי המתקף אותו מתקף','תתנודד יותר, כי הכוח פעל עליה זמן רב','תעמוד במקום','תתנודד פחות, כי הכוח היה חלש'],correct:2,
    why:'כל רגע של הדחיפה הוא מכה קטנה, ומוסיף חץ קטן. במשך מחזור שלם החצים פונים לכל הכיוונים, והשרשרת נסגרת לעיגול: הסכום 0. אפשר לומר זאת גם אחרת. הדחיפה היא אות, ובספקטרום שלה חסרה דווקא התדירות של המסה הזאת.'});

  // ── the hand, the keys, the buttons ──
  var HY=yA-58,put=function(i,v){
    var lo=i===2?ks[1]+10:10,hi=i===1&&nk()===3?ks[2]-10:END;v=Math.max(lo,Math.min(hi,10*Math.round(v/10)));
    if(v===ks[i])return;ks[i]=v;touched();};
  var tell=function(){acadSay(kit,(sel===2?'מכה 3: ':'מכה 2: ')+ks[sel]+' ms');};
  var names=function(){                                          // the two buttons move the kick that is chosen, and say which
    [['mm-dd-dn',['מכה 2 \u2212','מכה 3 \u2212'],['מכה 2 מוקדמת יותר ב־10 מילישניות','מכה 3 מוקדמת יותר ב־10 מילישניות']],
     ['mm-dd-up',['מכה 2 +','מכה 3 +'],['מכה 2 מאוחרת יותר ב־10 מילישניות','מכה 3 מאוחרת יותר ב־10 מילישניות']]].forEach(function(q){
      var b=document.getElementById('btn-'+q[0]);if(b){b.textContent=q[1][sel-1];b.setAttribute('aria-label',q[2][sel-1]);}});};
  var near=function(p){
    var b=0,d=K.hitR+0.01;if(tab!=='k'||G.shut)return 0;
    for(var i=1;i<nk();i++){var e=Math.hypot(p.x-X(ks[i]),p.y-HY);if(e<d||(e===d&&i===sel)){d=e;b=i;}}return b;};
  simDrag(canvas,K.dpr,{hit:function(p){return near(p)>0;},
    down:function(p){var i=near(p);if(!i)return;sel=i;names();drag=true;grip=p.x-X(ks[i]);canvas.style.cursor='grabbing';K.dirty=true;},
    move:function(p){if(drag)put(sel,(p.x-grip-x0)/PX);},up:function(){if(drag){drag=false;tell();K.dirty=true;}}});
  canvas.addEventListener('mousemove',function(e){if(!drag)canvas.style.cursor=near(simPointerXY(canvas,K.dpr,e))?'grab':'default';});
  var inp=document.getElementById('inp-'+TAU);if(inp)inp.addEventListener('input',function(){if(K.host&&K.host._simReplay)return;if(!G.shut)touched();});
  acadNudge(K,TAU,{dn:'דחיפה קצרה יותר במילישנייה',up:'דחיפה ארוכה יותר במילישנייה'});
  [['mm-dd-dn',-10],['mm-dd-up',10]].forEach(function(q){acadPress(K,q[0],function(){put(sel,ks[sel]+q[1]);tell();});});names();
  var state=function(q){return function(){var r=runs[q];return {state:r&&r.on?'run':'',skip:function(){finish(r);}};};};
  var goP=acadRunBtn(K,'mm-dd-push',state('p'),{run:'דחפו',skip:'⏭ לסוף',go:start}),goK=acadRunBtn(K,'mm-dd-go',state('k'),{run:'הריצו',skip:'⏭ לסוף',go:start});
  acadKeys(K,kit,function(e){
    var h={ArrowRight:1,ArrowLeft:-1}[e.key]||0,n=e.key==='Tab'?sel+(e.shiftKey?-1:1):0;
    if(G.shut||stage==='rev'){if(!h&&e.key!=='Enter')return false;if(G.shut)G.tell();else shown();return true;}
    if(e.key==='Enter'){(tab==='p'?goP:goK).press();return true;}
    if(tab==='p'){if(!h)return false;acadSetSlider(TAU,Math.max(5,Math.min(200,acadV(TAU,5)+h*(e.shiftKey?10:1))),0);touched();acadSay(kit,'משך הדחיפה: '+acadV(TAU,5)+' ms');return true;}
    if(n>0&&n<nk()){sel=n;names();tell();K.dirty=true;return true;}
    if(!h)return false;put(sel,ks[sel]+h*(e.shiftKey?50:10));tell();return true;});
  K.keep({get tab(){return tab;},get stage(){return stage;},get ks(){return ks;},get sel(){return sel;},get runs(){return runs;}});

  // ── drawing: small parts ──
  var ln=function(p,col,lw,o){o=o||{};ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';if(o.al!=null)ctx.globalAlpha=o.al;if(o.dash)ctx.setLineDash(o.dash);
    ctx.beginPath();p.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.restore();};
  var tip=function(x,y,a,s,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(s*0.5,0);ctx.lineTo(-s*0.5,s*0.45);ctx.lineTo(-s*0.5,-s*0.45);ctx.closePath();ctx.fill();ctx.restore();};
  var txt=function(t,x,y,o){o=o||{};if(!o.sz)o.sz=tk;if(!o.col)o.col=C.INK2;return acadText(K,t,x,y,o);};
  // an area under a force: hatched; cut near its top when it is taller than the strip
  var block=function(x,yb,w,h,max,al){
    var cut=h>max,hh=cut?max:h;ctx.save();ctx.globalAlpha=al==null?1:al;ctx.beginPath();ctx.rect(x,yb-hh,w,hh);ctx.fillStyle='rgba(251,191,36,.22)';ctx.fill();
    ctx.save();ctx.clip();ctx.strokeStyle=C.APPROX;ctx.lineWidth=1;ctx.beginPath();for(var s=-hh;s<w;s+=5){ctx.moveTo(x+s,yb);ctx.lineTo(x+s+hh,yb-hh);}ctx.stroke();ctx.restore();
    ctx.strokeStyle=C.APPROX;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,yb);ctx.lineTo(x,yb-hh);if(!cut)ctx.lineTo(x+w,yb-hh);else ctx.moveTo(x+w,yb-hh);ctx.lineTo(x+w,yb);ctx.stroke();ctx.restore();
    if(cut)[0,5].forEach(function(d){ln([[x-4,yb-hh+13-d],[x+w+4,yb-hh+9-d]],d?C.INK2:C.INK2,1.3);});
    return hh;};
  // the mass: its floor, the marks of one kick's swing, its own swing's two ends; o: {xl, xr, y, n (kicks at most), col, v (its place), A, coils, amp, push, span}
  var mass=function(o){
    var wall=o.xl+10,half=11,eq=wall+(o.xr-wall)*0.53,A0=Math.min(240/(o.n+0.7),(o.xr-eq-half-3)/o.n,(eq-wall-half-22)/o.n),fl=o.y+half+1,x=eq+A0*o.v,i;wall=Math.max(wall,eq-A0*o.n-90);
    [-1,1].forEach(function(s){ln([[eq+s*A0,o.y-half-5],[eq+s*A0,fl]],C.INK3,1.2,{dash:[3,3]});});
    if(o.A!=null&&o.A*A0>=1)[-1,1].forEach(function(s){i=eq+s*A0*o.A;ctx.save();ctx.setLineDash([3,3]);ctx.strokeStyle=o.col;ctx.globalAlpha=0.75;ctx.lineWidth=1.4;acadRR(ctx,i-half,o.y-half,2*half,2*half,4);ctx.stroke();ctx.restore();});
    acadSpring(K,{x0:wall,x:x,y:o.y,size:2*half,eq:eq,fx1:o.xr,coils:o.coils||9,amp:o.amp||6,col:o.col});
    if(o.push)acadArrow(K,x-16,o.y-half-8,x+18,o.y-half-8,C.APPROX,{lw:3});
    acadSpan(K,eq,fl+11,eq+A0,fl+11,{col:C.INK3,tick:3});txt(o.span,eq-7,fl+11+tk*0.36,{align:'right'});
    return {eq:eq,A0:A0,x:x};};
  // the sum of a chain, from its start to its end. Beside the chain where that is nearly straight; a disc where it is closed
  var sum=function(p,col,small){
    var a=p[0],b=p[p.length-1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),far=0;
    if(L<6){acadMarker(K,a[0],a[1],'disc',col,{r:small?2.5:5});return;}
    p.forEach(function(q){var d=((q[0]-a[0])*dy-(q[1]-a[1])*dx)/L;if(Math.abs(d)>Math.abs(far))far=d;});
    var d=L<20?0:Math.max(0,10-Math.abs(far))*(far<0?1:-1);                                            // to the side the chain does not take (a straight one: under it)
    acadArrow(K,a[0]+d*dy/L,a[1]-d*dx/L,b[0]+d*dy/L,b[1]-d*dx/L,col,L<16?{lw:2.4,head:Math.max(5,L*0.6)}:{lw:3});};
  // a chain of very many arrows: one line, a head every 24 px or so, and one at its end
  var snake=function(p,col,small){
    var s=0,i,d,next=small?1e9:24,all=0,a;for(i=1;i<p.length;i++)all+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
    ln(p,C.BG,small?3.6:5.4);ln(p,col,small?1.4:2.4);
    for(i=1;i<p.length;i++){d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);s+=d;a=Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0]);
      if(s>=next&&s<all-13){next=s+24;tip(p[i][0],p[i][1],a,8,col);}
      if(i===p.length-1&&all>=10)tip(p[i][0],p[i][1],a,small?6:10,col);}};
  // the little arrows of a push, up to its share u: points in units of one kick's arrow
  var little=function(w,tau,u,n){var p=[],i,a;for(i=0;i<=n;i++){a=w*tau*u*i/n;p.push([Math.sin(a)/(w*tau),(Math.cos(a)-1)/(w*tau)]);}return p;};
  var legend=function(b,name,alt){
    var q=function(t){return [{mark:'line',col:C.APPROX,t:t},{mark:'line',col:C.EXACT,t:'הסכום'}];},l=q(name);if(acadLegend(K,0,0,l,{measure:true})>b.w-16)l=q(alt);acadLegend(K,b.x+b.w-8,b.y+b.h-9,l);};

  // ── one mass and a large box for its arrows (the kicks, and the push of the prediction) ──
  var single=function(r,now){
    var cw=K.ph?Math.min(TOP.h,W*0.41):TOP.h+40,b={x:TOP.x+TOP.w-cw,y:TOP.y,w:cw,h:TOP.h},a={x:TOP.x,y:TOP.y,w:TOP.w-b.w-6,h:TOP.h},live=r&&!r.stale,big=tab==='p',n=big?1.06:r&&live?r.ks.length:nk();
    acadCard(K,a.x,a.y,a.w,a.h);acadCard(K,b.x,b.y,b.w,b.h);
    var on=live&&(r.on||r.done),hit=on&&(big?r.t<r.tau:r.ks.some(function(k){return r.t>=k&&r.t<k+45;}));
    acadRow(K,a,a.y+20,{key:'נשאר מהתנודה של מכה אחת',alt:'נשאר',val:now?now.a.t+'%':'\u2013',valCol:C.EXACT});
    mass({xl:a.x,xr:a.x+a.w-6,y:a.y+a.h*0.56,n:n,col:C.EXACT,v:on?at(r,SLOW):0,A:now&&!r.on?left(r):null,push:hit&&r.on,span:'20 cm'});
    var h=b.h-24,cx=b.x+b.w/2,p,i,s,ox,oy,at0=function(q){return [ox+s*q[0],oy-s*q[1]];};
    if(big){                                                    // sixteen arrows for the sixteen parts of the period
      var u=Math.min(1,r.t/r.tau),m=16*u,D=Math.min(h-22,b.w-26);s=D*Math.PI;ox=cx;oy=b.y+12+(h-22-D)/2;p=[];
      for(i=0;i<=Math.floor(m+1e-9);i++){var a1=PI2*i/16;p.push([Math.sin(a1)/PI2,(Math.cos(a1)-1)/PI2]);}
      if(m-Math.floor(m)>1e-6){a1=PI2*u;p.push([Math.sin(a1)/PI2,(Math.cos(a1)-1)/PI2]);}
      p=p.map(at0);for(i=1;i<p.length;i++)acadArrow(K,p[i-1][0],p[i-1][1],p[i][0],p[i][1],C.APPROX,{lw:2.4,head:8});
      if(p.length>1)sum(p,C.EXACT);legend(b,'חץ לכל רגע','רגע');return;}
    var list=live?r.ks:plan();p=[[0,0]];list.forEach(function(k){var q=turn(SLOW*k),e=p[p.length-1];p.push([e[0]+q[0],e[1]+q[1]]);});
    var xs=p.map(function(q){return q[0];}),ys=p.map(function(q){return q[1];}),lo=Math.min,hi=Math.max;
    s=Math.min(b.w-24,h-10)/(list.length===2?2.12:3.12);
    ox=list.length===2?cx-s:cx-s*(lo.apply(null,xs)+hi.apply(null,xs))/2;oy=b.y+4+h/2+(list.length===2?0:s*(lo.apply(null,ys)+hi.apply(null,ys))/2);
    p=p.map(at0);var came=on?list.filter(function(k){return r.t>=k;}).length:0,off=list.map(function(){return 0;});
    for(i=1;i<list.length;i++)if(Math.cos(SLOW*(list[i]-list[i-1]))<-0.985){off[i-1]=3;off[i]=3;}                   // folded back on the one before it: side by side
    for(i=list.length-1;i>=0;i--){var A=p[i],B=p[i+1],f=off[i],nx=(B[1]-A[1])/s,ny=-(B[0]-A[0])/s;acadArrow(K,A[0]+f*nx,A[1]+f*ny,B[0]+f*nx,B[1]+f*ny,C.APPROX,{lw:2.6,alpha:i<came?1:0.45});}
    if(came)sum(p.slice(0,came+1),C.EXACT);legend(b,'חץ לכל מכה','מכה');};

  // ── two masses, each with its own arrows ──
  var pair=function(r,now){
    var h=(TOP.h-4)/2,cw=Math.min(200,Math.max(96,TOP.w*0.3)),live=r&&!r.stale,on=live&&(r.on||r.done);
    [{w:SLOW,col:C.EXACT,name:'האיטית, מחזור 628 ms',alt:'האיטית, 628 ms',span:'20 cm',coils:9,amp:6,val:now&&now.a},
     {w:FAST,col:C.INK,name:'המהירה, מחזור 45 ms',alt:'המהירה, 45 ms',span:'1.43 cm',coils:14,amp:5,val:now&&now.b}].forEach(function(m,i){
      var y=TOP.y+i*(h+4),c={x:TOP.x,y:y,w:TOP.w-cw-4,h:h},b={x:TOP.x+TOP.w-cw,y:y,w:cw,h:h};
      acadCard(K,c.x,c.y,c.w,c.h);acadCard(K,b.x,b.y,b.w,b.h);
      acadRow(K,c,y+16,{key:m.name,alt:m.alt,val:m.val?m.val.t+'%':'\u2013',valCol:m.col});
      mass({xl:c.x,xr:c.x+c.w-6,y:y+h*0.53,n:1.06,col:m.col,v:on?at(r,m.w):0,A:now&&!r.on?left(r,m.w):null,push:on&&r.on&&r.t<Math.max(r.tau,45),span:m.span,coils:m.coils,amp:m.amp});
      // the arrows: one kick's arrow is s long
      var s=Math.min((b.w-18)/1.22,(b.h-16)/0.74),ox=b.x+9+0.21*s+(b.w-18-1.22*s)/2,oy=b.y+9,z=function(q){return [ox+s*q[0],oy-s*q[1]];};
      if(on){var u=Math.min(1,r.t/r.tau);if(u>0){var p=little(m.w,r.tau,u,Math.max(24,Math.ceil(m.w*r.tau*u*8))).map(z);var few=s/(m.w*r.tau)<9;snake(p,C.APPROX,few);sum(p,m.col,few);}}
      else{acadArrow(K,ox,oy+4,ox+s,oy+4,C.APPROX,{lw:2.2,dash:[4,3],alpha:0.6});txt('חץ של מכה',ox+s/2,oy+22,{maxW:b.w-10,alt:'מכה'});}});};

  // ── the strip: what pushes, against time; under it the place of the mass, on the same axis ──
  var strip=function(r){
    var i,j,yb=TR.y+TR.h,live=r&&!r.stale,big=tab==='p'&&!!stage,n=2;
    acadCard(K,SB.x,SB.y,SB.w,SB.h);ln([[x0,yA],[x1+8,yA]],C.AXIS,1.4);tip(x1+9,yA,0,8,C.INK3);
    for(i=0;i<=7;i++)ln([[X(100*i),yA],[X(100*i),yA+4]],C.AXIS,1.2);
    var e=acadMeasure(K,'700 ms',tk,false);txt('700 ms',x1+12,yA+4+tk,{align:'right',col:C.INK3});
    [0,200,400,600].forEach(function(v){if(X(v)+acadMeasure(K,String(v),tk,false)/2+6<x1+12-e)txt(String(v),X(v),yA+4+tk,{col:C.INK3});});
    txt('F',x0-9,yA-FH+4,{col:C.INK3});
    if(tab==='p'){
      var tau=big?r.tau:acadV(TAU,5),w=PX*tau,F=1000*P0/tau,q=acadShown(F,F>=10?1:2,function(v){return acadFx(v*Math.round(tau)/1000,2)==='0.50';});
      if(F>=99.95)q=acadShown(F,0);
      block(x0,yA,w,big?5:FH*45*PX/w,FH);if(big)acadSpan(K,x0,yA-14,x0+w,yA-14,{col:C.INK2,label:'מחזור אחד',side:-1});
      acadRow(K,SB,SB.y+17,{key:'המתקף, השטח שמתחת לגרף',alt:'המתקף, השטח',keyCol:C.INK2,val:q.t+' N · '+Math.round(tau)+' ms = 0.50 N·s',valCol:C.APPROX});
      ln([[X(tau),yA],[X(tau),yb]],C.INK3,1,{dash:[2,4],al:0.8});}
    else{
      n=plan().length;var t3=live&&r.ks.length<n;                 // the third kick has just come: not yet part of what was run
      for(i=0;i<n;i++){var x=X(ks[i]),wait=i===2&&t3;
        ln([[x,yA],[x,yb]],C.INK3,1,{dash:[2,4],al:0.8});acadArrow(K,x,yA,x,yA-42,C.APPROX,{lw:3,head:10,alpha:wait?0.5:1});
        if(i){acadHandle(K,x,HY,C.PROBE,{active:sel===i&&(drag||n>2),focus:K.kbdFocus()&&sel===i});K.tags.push([x-15,HY-15,30,30]);}}
      // the moments over the handles: the later one keeps its place, the other gives way
      var right=SB.x+SB.w-4,yl=HY-20;for(i=n-1;i>0;i--){var s=ks[i]+' ms',b=sel===i,wd=acadMeasure(K,s,tk,b),c=Math.max(SB.x+4+wd/2,Math.min(right-wd/2,X(ks[i])));
        txt(s,c,yl,{bold:b,col:b?C.INK:C.INK2});right=c-wd/2-8;}}
    // the trace; of a run whose setting was changed since, a shade is left
    var rowsT=tab==='p'&&!big?[[SLOW,C.EXACT],[FAST,C.INK]]:[[SLOW,C.EXACT]],hh=(TR.h-(rowsT.length-1)*4)/rowsT.length;
    rowsT.forEach(function(m,j){
      var y=TR.y+j*(hh+4),reach=tab==='k'?(r?Math.max(r.ks.length,1):n):1,Q=acadFrameRect(K,x0,y,x1,y+hh,0,END,-1.06*reach,1.06*reach);
      ln([[x0,Q.Y(0)],[x1,Q.Y(0)]],C.GRID,1);txt('x',x0-9,Q.Y(0)+tk*0.3,{col:m[1]});
      if(big){acadCurve(K,Q,function(t){return Math.sin(SLOW*t);},{col:C.INK3,lw:1.2,dash:[3,3],chevrons:false});acadTag(K,Q,Q.X(157),Q.Y(1),'אחרי מכה קצרה',{col:C.INK2,prefer:'se',rings:[4]});}
      if(r)acadCurve(K,Q,function(t){return r.ks?kicked(r.ks,t):pushed(m[0],r.tau,t);},{col:m[1],lw:j?1.4:2,step:j?0.7:1.5,to:Math.min(END,r.t),alpha:r.stale?0.35:1,chevrons:false});});
    if(live&&r.on&&r.t<=END)ln([[X(r.t),yA-FH],[X(r.t),yb]],C.INK,1.3,{al:0.8});};

  // ── before the answer: the mass, what a short kick gives it, and two forces of one area ──
  var question=function(){
    var a={x:TOP.x,y:TOP.y,w:TOP.w,h:K.ph?112:128},g={x:6,y:a.y+a.h+6,w:W-12};g.h=ST.y-6-g.y;var m,i;
    acadCard(K,a.x,a.y,a.w,a.h);acadCard(K,g.x,g.y,g.w,g.h);
    txt('המסה נחה. מקווקו: קצות התנודה אחרי מכה קצרה',W/2,a.y+20,{sz:K.sz.label,maxW:a.w-16,alt:'מקווקו: התנודה אחרי מכה קצרה',keep:true});
    m=mass({xl:a.x,xr:a.x+a.w-6,y:a.y+a.h*0.58,n:1.06,col:C.EXACT,v:0,A:1,span:'20 cm'});
    // two graphs of force against time, on the same scales: the areas are equal
    var yb=g.y+g.h-34,h=Math.min(128,g.h-34-34),kw=12,small=74,all=Math.min(g.w,440),gx=g.x+(g.w-all)/2,big=all-small-34,wT=big-30,kx=K.rtl?gx+all-small+6:gx+22,lx=K.rtl?gx+22:gx+small+34,nm=function(t,u,x,y,o){txt(t,x,y,o);};
    [[kx,small-18],[lx,big-8]].forEach(function(q){ln([[q[0],yb-h-10],[q[0],yb],[q[0]+q[1],yb]],C.AXIS,1.4);tip(q[0],yb-h-12,-Math.PI/2,8,C.INK3);tip(q[0]+q[1]+2,yb,0,8,C.INK3);txt('F',q[0]-9,yb-h-6,{col:C.INK3});txt('t',q[0]+q[1],yb-8,{col:C.INK3});});
    block(kx,yb,kw,h,h);block(lx,yb,wT,h*kw/wT,h);
    txt('מכה קצרה',kx+(small-18)/2,yb+tk+6,{col:C.INK,maxW:small+6});
    acadSpan(K,lx,yb+9,lx+wT,yb+9,{col:C.INK2,label:'מחזור אחד',side:1,lcol:C.INK});
    txt('כוח חלש, אותו שטח',lx+wT/2,yb-h*kw/wT-12,{col:C.INK,sz:K.sz.label,maxW:wT-8});};

  var pace=function(){var b=K.host&&K.host.querySelector('.sim-sp[aria-pressed="true"]');return b?+b.dataset.k:0.25;};
  var draw=function(){
    acadFrame(K);
    var r=runs[tab],live=r&&!r.stale,open=!G.shut,big=tab==='p'&&!!stage,now=null,n=nk(),chip=null,t;
    if(live&&(r.judged||(big&&r.t>=r.tau)))now=r.ks?{a:pct(left(r),0),v:left(r).toFixed(2)}:{a:pct(left(r,SLOW),1),b:pct(left(r,FAST),1)};
    if(!open)question();
    else{if(tab==='k'||big)single(r,now);else pair(r,now);strip(r);if(live)chip=r.chip;}
    if(stage==='shown'&&big)chip={text:'הכוח נפסק, והמסה עומדת',state:'info'};
    t=pace();
    acadStatus(K,ST,{chip:open?chip:null,hint:tab==='p'?'חיצים: משך הדחיפה · Enter: לדחוף':n>2?'חיצים: להזיז את המכה · Tab: מכה אחרת · Enter: להריץ':'חיצים: להזיז את המכה · Enter: להריץ',
      text:!open?'מה תעשה המסה אחרי הכוח הארוך?':big?'כל רגע של הדחיפה מוסיף חץ קטן'
        :tab==='k'?(n>2?'גררו את מכה 2 ואת מכה 3, והריצו':'גררו את המכה השנייה, והריצו')
        :t===0.25?'הזמן מואט פי 4, והתנודה של המהירה מוגדלת פי 14':t===0.5?'הזמן מואט פי 2, והתנודה של המהירה מוגדלת פי 14':'התנודה של המהירה מוגדלת פי 14',
      alt:!open||big||tab==='k'?null:t===0.25?'מואט פי 4. המהירה מוגדלת פי 14':t===0.5?'מואט פי 2. המהירה מוגדלת פי 14':'המהירה מוגדלת פי 14'});
    // the model line: its number only of what was run
    if(!open)acadModel(kit,kit.m('p = 0.50 N·s'));
    else if(big)acadModel(kit,(now?kit.m('|sin x / x| = 0.000'):kit.m('|sin x / x|'))+' · '+kit.m('x = ω₀τ/2'));
    else if(tab==='p')acadModel(kit,now?'איטית '+kit.m(left(r,SLOW).toFixed(3))+' · מהירה '+kit.m(left(r,FAST).toFixed(3)):kit.m('|sin x / x|')+' · '+kit.m('x = ωτ/2'));
    else acadModel(kit,(live?r.ks.length:n)>2?kit.m('|1 + e^{−iω₀t₂} + e^{−iω₀t₃}|'+(now?' = '+now.v:'')):kit.m('|1 + e^{−iω₀t₂}|'+(now?' = '+now.v:'')));
    kit.label(!open?'מסה על קפיץ, במנוחה. מכה קצרה נותנת לה תנודה של 20 cm. לידה שני גרפים של כוח מול זמן, ששטחם שווה: מכה קצרה, וכוח חלש שנמשך זמן מחזור אחד.'
      :big?'מסה על קפיץ, ודחיפה חלשה שנמשכת זמן מחזור אחד. '+(stage==='shown'?'הכוח נפסק, והמסה עומדת. שרשרת החצים סגורה.':'')
      :tab==='p'?'שתי מסות על קפיצים, איטית ומהירה, מקבלות אותה דחיפה, שנמשכת '+acadV(TAU,5)+' ms.'+(now?' נשארו לאיטית '+now.a.t+'%, ולמהירה '+now.b.t+'%.':'')
      :'מסה על קפיץ מקבלת מכות שוות ברגעים '+plan().join(', ')+' ms.'+(now?' נשארו '+now.a.t+'% מתנודה של מכה אחת.':''));
    goP.update();goK.update();
    last={shut:G.shut,tab:tab,stage:stage,tau:acadV(TAU,5),ks:plan(),sel:sel,n:n,t:r?r.t:null,on:!!(r&&r.on),judged:!!(live&&r.judged),done:!!(live&&r.done),stale:!!(r&&r.stale),
      a:now?now.a.v:null,b:now&&now.b?now.b.v:null,chip:chip,x:live?at(r,SLOW):0,xf:live&&!r.ks?at(r,FAST):null,end:live&&!stage?until(r):null,note:K.note&&performance.now()<K.note.until?K.note.text:null};};
  canvas._probe=function(){return JSON.parse(JSON.stringify(last));};
  canvas._dbg=function(){return {x0:x0,px:PX,hy:HY,ya:yA,tr:TR};};
  acadLoop(K,draw,function(dt){
    var r=runs[tab];if(!r||!r.on)return false;r.t+=1000*dt;
    if(stage==='rev'){if(r.t>=END)shown();return true;}
    if(!r.judged&&r.t>=over(r)+T0/2)judge(r);if(r.t>=until(r))finish(r);return true;});
};
ACAD_CTRL['mm-dirac-delta']=function(){
  return rng('mm-dd-tau',5,200,5,1,'משך הדחיפה',' ms')+btn('mm-dd-tau-dn','\u2212','btn-secondary')+btn('mm-dd-tau-up','+','btn-secondary')+btn('mm-dd-push','דחפו','btn-primary')+
    btn('mm-dd-dn','מכה 2 \u2212','btn-secondary')+btn('mm-dd-up','מכה 2 +','btn-secondary')+btn('mm-dd-go','הריצו','btn-primary');
};
