// ── mm-fourier.mm-bandwidth-theorem: a flash in glass, and a map of tones (blueprint §4, chapter H) ──
// ״הבזק״: a flash of light round 800 nm, a bell whose |f|² has the width t₀. 5 mm of glass delay the short waves more than the long ones, by
// G = 180 fs² in all; a bounce on one of the mirrors takes 40 fs² back. Out comes √(t₀² + (G/2t₀)²), with the same Δω = 1/(2t₀).
// The packet is its envelope, coloured by its local frequency, ω₀ + (s/(1+s²))·t/(2t₀²) with s = G/(2t₀²): the colours are enlarged (full red
// and full blue two widths from the middle, from s = 3 on). It flies to the right in both editions, so its right end is the one that is ahead.
// ״מפה״: a recording of two tones, 500 and 545 Hz, and after them two clicks, seen through a bell window; |S(t, ω)|² is added up from it.
// The first tab waits for the prediction. A flash is judged when it stands behind the glass, a window when the slider is let go.
SIM_PACE['mm-bandwidth-theorem']=1;
ACAD_SIMS['mm-bandwidth-theorem']=function(canvas){
  var w0=canvas.offsetWidth||(canvas.parentElement&&canvas.parentElement.offsetWidth)||720,lay=w0<680;
  var K=acadCanvas(canvas,lay?372:430,372),ctx=K.ctx,C=ACAD_C,W=K.W,H=K.H,tk=K.sz.tick,kept=K.kept||{},E=1e-9,T2=2*Math.PI,IT='mm-bw-t',IB='mm-bw-b',IW='mm-bw-w';
  var BAR={x:6,y:H-34,w:W-12,h:30},SD=lay?null:{x:W-296,y:0,w:290};

  // ── the flash ──
  var GLASS=180,BOUNCE=40,OM=T2*299.792458/800,FLY=2.5;                                       // fs² · fs² · rad/fs · s
  var outOf=function(t0,G){return Math.sqrt(t0*t0+G*G/(4*t0*t0));};
  var over=function(r){return GLASS-BOUNCE*r.n;};
  // what is printed: the width behind the glass, and Δω with as many decimals as the product needs that is printed beside them
  var nums=function(r){
    var o=acadShown(outOf(r.t0,over(r)),1),d=1/(2*r.t0),p=(o.v*Number(d.toFixed(5))).toFixed(2);
    return {o:o,p:p,d:acadShown(d,3,function(v){return (o.v*v).toFixed(2)===p&&(r.t0*v).toFixed(2)==='0.50';})};};

  // ── what the learner made. run: the flash that was sent {t0, n, t, on, done}; prev: the one before it ──
  var tab=kept.tab||'a',stage=kept.stage==='rev'?'end':kept.stage||'ask',u=stage==='ask'?0:2.5,run=kept.run||null,prev=kept.prev||null,chip=kept.chip||null,chipB=kept.chipB||null,fresh=-1,last={};
  var now=function(){return {t0:acadV(IT,20),n:kit.solved(0)?Math.round(acadV(IB,0)):0};};
  var gaps=function(s){return {c:acadShown(50/s,1),t:acadShown(T2*45*2*s/1000,1)};};           // in σ: the clicks by the width in time, the tones by the width in frequency

  // ── the missions, on the numbers as they are printed ──
  var MS=[
    {id:'shortest',
     text:'איזה הבזק ייצא מהזכוכית הקצר ביותר?',
     hint:'מה מאריך הבזק קצר מאוד, ומה מאריך הבזק שכבר נכנס ארוך?',
     why:'קצר יותר בכניסה פירושו יותר צבעים, והזכוכית מפזרת אותם. ארוך יותר בכניסה פירושו פשוט ארוך יותר. הטוב ביותר באמצע: שם הזכוכית מוסיפה בדיוק כמו מה שנכנס, וההבזק יוצא ארוך פי √2. מיקרוסקופ לייזר שיש בו עדשות זכוכית משלם את המחיר הזה.',
     done:function(s){return s.tab==='a'&&s.n===0&&s.o<=13.5+E;}},
    {id:'mirrors',
     text:'יש גם מראות מיוחדות, שמחזירות את הגלים הקצרים מעט לפני הארוכים. קבלו ביציאה הבזק של 5.0 fs או פחות.',
     hint:'מראה אינה מוסיפה צבעים. מה צריך להיות בהבזק עוד בכניסה?',
     why:'הזכוכית לא הרסה דבר. Δω לא השתנתה בה, ורק המכפלה גדלה. במראות שבסימולציה 4 או 5 החזרות אוספות את הצבעים בחזרה, והמכפלה יורדת לכיוון ½. מתחת לזה אי אפשר: כדי לקבל 5 fs צריך להביא צבעים ל־5 fs כבר בכניסה. עודף מראות מפזר אותם שוב, בסדר הפוך.',
     done:function(s){return s.tab==='a'&&s.n>0&&s.o<=5+E;}},
    {id:'window',
     text:'בהקלטה שני צלילים שנבדלים ב־45 Hz, ואחריהם שתי נקישות במרחק 50 ms. מצאו חלון שמפריד בשני הזוגות: מרחק של 5.0σ לפחות בכל אחד.',
     hint:'חלון קצר מפריד נקישות. מה הוא עושה לצלילים?',
     why:'זו גם התשובה לצליל הקצר מתחילת השיעור. הכתם שעל המפה יכול להיות צר או נמוך, אבל לא שניהם. בין הזוגות יש 50 ms על 283 rad/s, מכפלה של 14.1, והדרישה שלכם צרכה 12.5. אילו נבדלו הצלילים רק ב־36 Hz, לא היה חלון שמספיק. ובחלון קצר הם לא נעלמים: הם הופכים לפעימות, 45 בשנייה.',
     done:function(s){return s.tab==='b'&&s.c>=5-E&&s.t>=5-E;}}];
  var kit=simKit(canvas,{missions:MS,onSolve:function(i){fresh=i;if(i===0){rows();first();}K.dirty=true;}});
  var item=function(i){return kit.el&&kit.el.querySelectorAll('.sk-m')[i];};
  // under the second mission, as long as the first is open
  var first=function(){
    var li=item(1),p=li&&li.querySelector('.sk-tx'),o=li&&li.querySelector('.mm-bw-first');if(!p)return;
    if(kit.solved(0)||kit.solved(1)){if(o)o.remove();return;}
    if(o)return;o=document.createElement('span');o.className='mm-bw-first';o.textContent='קודם משימה 1';
    o.style.cssText='display:table;margin-top:5px;padding:1px 9px;border:1px solid currentColor;border-radius:99px;font-size:.8em;opacity:.85';p.appendChild(o);};

  // ── the verdicts ──
  var chipOf=function(r,q){
    var o=q.o,G=over(r);
    if(fresh===0)return {text:(o.v<=13.4+E?o.t+' fs, הקצר ביותר':o.t+' fs, כמעט הקצר ביותר')+'. עכשיו יש גם מראות',alt:o.t+' fs. עכשיו יש גם מראות',state:'ok'};
    if(fresh===1)return {text:o.t+' fs: המראות אספו את הצבעים',state:'ok'};
    if(!kit.solved(0))return {text:o.v<15?o.t+' fs. אפשר עוד קצת פחות':'יצא הבזק של '+o.t+' fs. אפשר קצר יותר',state:'info'};
    if(kit.solved(1))return {text:'נכנס '+acadFx(r.t0,1)+' fs, יצא '+o.t+' fs',state:'info'};
    if(!r.n)return {text:'בלי מראות יצאו '+o.t+' fs; צריך 5.0 או פחות',alt:'יצאו '+o.t+' fs; צריך 5.0',state:'info'};
    if(Math.abs(G)<=20)return {text:o.t+' fs. המראות מסודרות, אבל אין כאן די צבעים',alt:o.t+' fs. אין כאן די צבעים',state:'info'};
    return {text:G<0?o.t+' fs. עכשיו הכחול מקדים':o.t+' fs. האדום עדיין מקדים',state:'info'};};
  var judge=function(r){
    var q=nums(r);fresh=-1;
    kit.check({tab:'a',n:r.n,o:q.o.v});chip=chipOf(r,q);
    if(fresh<0)acadSay(kit,kit.solved(1)?chip.text:'נכנס הבזק של '+acadFx(r.t0,1)+' fs. '+chip.text);K.dirty=true;};
  var judgeB=function(){
    if(tab!=='b')return;var s=acadV(IW,3),g=gaps(s);fresh=-1;kit.check({tab:'b',c:g.c.v,t:g.t.v});
    chipB=g.c.v>=5-E&&g.t.v>=5-E?{text:'שני הזוגות נפרדים: '+g.t.t+'σ ו־'+g.c.t+'σ',state:'ok'}:kit.solved(2)?null
      :g.t.v<3?{text:'הנקישות נפרדות, והצלילים התמזגו',state:'todo'}:g.c.v<3?{text:'הצלילים נפרדים, והנקישות התמזגו',state:'todo'}
      :g.t.v<5?{text:'הצלילים: '+g.t.t+'σ; צריך 5.0σ',state:'todo'}:{text:'הנקישות: '+g.c.t+'σ; צריך 5.0σ',state:'todo'};
    if(fresh<0)acadSay(kit,'חלון '+acadFx(s,1)+' ms. בין הצלילים '+g.t.t+' סיגמה, בין הנקישות '+g.c.t+' סיגמה.'+(chipB?' '+chipB.text:''));K.dirty=true;};

  // ── a flash is sent, cut short, over; the reveal of the prediction ──
  var finish=function(){if(!run||run.done)return;run.on=false;run.done=true;run.t=FLY;judge(run);};
  var send=function(){K.note=null;stage='free';if(run&&run.done)prev={t0:run.t0,n:run.n};chip=null;run=now();run.t=0;run.on=true;if(K.rm)finish();K.dirty=true;};
  var touched=function(){if(K.host&&K.host._simReplay)return;if(stage==='end')stage='free';if(run&&run.done)prev={t0:run.t0,n:run.n};run=null;chip=null;K.note=null;K.dirty=true;};
  var shown=function(){stage='end';u=FLY;rows();acadSay(kit,'ההבזק של 3 fs יצא 30.1 fs, וההבזק של 20 fs יצא 20.5 fs.');K.dirty=true;};
  var rows=function(){
    var a=tab==='a'&&(stage==='end'||stage==='free');
    acadShow([IT,'mm-bw-go'],a);acadShow(IB,a&&kit.solved(0));acadShow(IW,tab==='b');acadDragHint(K,false);};
  var G=acadGate(K,kit,{ids:[],open:function(){if(tab!=='a'){tab='a';tabs.set('mm-bw-a',true);}S.clear();run=prev=chip=null;stage='rev';u=0;rows();if(K.rm)shown();K.dirty=true;}});
  var tabs=kit.tabs({label:'תצוגה',value:'mm-bw-'+tab,items:[{id:'mm-bw-a',label:'הבזק'},{id:'mm-bw-b',label:'מפה'}],
    onChange:function(v){
      if(K.host&&K.host._simReplay){tabs.set('mm-bw-'+tab,true);return;}
      if(S.due())S.up();if(stage==='rev')shown();else finish();
      tab=v.slice(-1);K.note=null;rows();K.dirty=true;}});
  var S=acadSettle(K,[IW],judgeB);
  [IT,IB].forEach(function(id){var e=document.getElementById('inp-'+id);if(e)e.addEventListener('input',touched);});
  (function(){var e=document.getElementById('inp-'+IW);if(e)e.addEventListener('input',function(){if(K.host&&K.host._simReplay)return;chipB=null;K.dirty=true;});})();
  acadNudge(K,IT,{dn:'הבזק קצר יותר בחצי פמטו־שנייה',up:'הבזק ארוך יותר בחצי פמטו־שנייה'});
  acadNudge(K,IB,{dn:'החזרה אחת פחות',up:'עוד החזרה אחת'});
  acadNudge(K,IW,{dn:'חלון קצר יותר בחצי מילישנייה',up:'חלון ארוך יותר בחצי מילישנייה'});
  var go=acadRunBtn(K,'mm-bw-go',function(){return {state:run&&run.on?'run':'',skip:finish};},{run:'שלחו',skip:'⏭ לסוף',gate:G,go:send});
  if(!K.kept){acadSetSlider(IT,20,1);acadSetSlider(IB,0,0);acadSetSlider(IW,3,1);}
  G.ask({q:'שני הבזקים באורך גל מרכזי של 800 nm נכנסים ללוחות זכוכית זהים. אחד נמשך 3 fs והאחר 20 fs. בזכוכית גלים קצרים (״כחולים״) איטיים מעט מגלים ארוכים (״אדומים״). איזה מהם יוצא קצר יותר?',
    opts:['זה שנכנס ארוך יותר','זה שנכנס קצר יותר, כי שניהם מתארכים באותה מידה','שניהם יוצאים באותו אורך: את האורך קובעת הזכוכית','כל אחד יוצא כמו שנכנס, כי הזכוכית שקופה'],correct:0,
    why:'הבזק של 3 fs עשוי מרצועה רחבה של אורכי גל, וההפרש ביניהם בזכוכית גדול: בזכוכית שבסימולציה הוא יוצא 30 fs. בהבזק של 20 fs כל הגלים כמעט באותו אורך, והוא יוצא 20.5 fs. קצר בזמן, רחב בתדירות, ולכן פגיע.'});
  if(!G.shut&&stage==='ask')stage='free';
  if(run&&run.on){kit.arm();finish();}                                                        // the screen was turned in mid-flight: its end
  K.keep({get tab(){return tab;},get stage(){return stage;},get run(){return run;},get prev(){return prev;},get chip(){return chip;},get chipB(){return chipB;}});
  rows();first();
  var mir=kit.solved(0)&&stage==='free'?1:0;                                                  // the mirrors' place in the lane, 0 → 1 when they come; none in the question and its answer

  // ── drawing: a lane with its glass ──
  var line=function(p,col,lw,o){o=o||{};ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';if(o.al!=null)ctx.globalAlpha=o.al;if(o.dash)ctx.setLineDash(o.dash);
    ctx.beginPath();p.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.restore();};
  var hue=function(q,a){q=Math.max(-1,Math.min(1,q));return 'hsla('+Math.round(q<0?120+q*120:120+q*130)+',85%,58%,'+(a==null?1:a)+')';};      // −1 red, long waves; 1 blue, short ones
  // the scale holds the longest flash that can come out (30.1 fs; with the mirrors 50.1), and one of 20 fs before the glass
  var CUT=2.9,placeOf=function(b,m){
    var sl=lay?30:46,mr=m?(lay?46:80):0,g=8,M=m?50.1:30.1,s=(b.w-4*g-6-sl-(m?mr+g:0))/(2*CUT*(20+M)),xi=b.x+g+20*CUT*s,g0=xi+20*CUT*s+g,m0=g0+sl+g;
    return [s,xi,g0,g0+sl,m0,m0+mr,b.x+b.w-g-6-M*CUT*s];};
  var place=function(b){var p=placeOf(b,0),q=placeOf(b,1),e=acadEase(mir),v=p.map(function(x,i){return x+(q[i]-x)*e;});return {s:v[0],xi:v[1],g0:v[2],g1:v[3],m0:v[4],m1:v[5],xo:v[6]};};
  var part=function(x,a,b){return b-a<1?0:Math.max(0,Math.min(1,(x-a)/(b-a)));};
  // the packet at (x, y): hh is the half height of a flash before the glass; its energy stays, so a longer one is lower
  var packet=function(x,y,t0,D,s,hh,o){
    var q=D/(2*t0*t0),out=outOf(t0,D),A=hh*Math.sqrt(t0/out),L=CUT*out*s,k=Math.min(1,Math.abs(q)/3)*(q<0?-1:1),i,j,X,g;
    ctx.save();ctx.beginPath();
    for(j=0;j<=121;j++){i=j<=60?j:121-j;X=(i/30-1)*L;g=A*Math.exp(-Math.pow(X/s/out/2,2));if(j&&!(o&&j===61))ctx.lineTo(x+X,j<=60?y-g:y+g);else ctx.moveTo(x+X,j<=60?y-g:y+g);}
    if(o){ctx.setLineDash([3,3]);ctx.strokeStyle=C.INK3;ctx.lineWidth=1.2;ctx.stroke();}
    else{g=ctx.createLinearGradient(x-L,0,x+L,0);for(i=0;i<=12;i++)g.addColorStop(i/12,hue(-k*(i/6-1)*CUT/2,Math.min(1,Math.min(i,12-i)/2.2)));ctx.globalAlpha=0.88;ctx.fillStyle=g;ctx.fill();}
    ctx.restore();return out;};
  // o: {t0, n, t (s; null before it is sent), done, d (decimals of the number before the glass), prev}
  var lane=function(b,o){
    var p=place(b),yt=b.y+22,yb=b.y+b.h-20,y=(yt+yb)/2,hh=(yb-yt)/2-3,e=acadEase(mir),x=p.xi+(p.xo-p.xi)*(o.done?1:o.t==null?0:Math.min(1,o.t/FLY)),i;
    acadCard(K,b.x,b.y,b.w,b.h);
    line([[b.x+6,y],[b.x+b.w-12,y]],C.INK3,1,{dash:[2,4],al:0.7});
    ctx.save();ctx.fillStyle=C.INK3;ctx.beginPath();ctx.moveTo(b.x+b.w-5,y);ctx.lineTo(b.x+b.w-12,y-4);ctx.lineTo(b.x+b.w-12,y+4);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(148,190,220,.17)';ctx.strokeStyle='rgba(148,190,220,.6)';ctx.lineWidth=1.2;ctx.fillRect(p.g0,yt,p.g1-p.g0,yb-yt);ctx.strokeRect(p.g0,yt,p.g1-p.g0,yb-yt);ctx.restore();
    acadText(K,'זכוכית',(p.g0+p.g1)/2,yb+14,{sz:tk,col:C.INK2,align:'center'});
    if(e>0){                                                    // two mirrors, and between them as many bounces as were chosen
      var h=(yb-yt)/2-6,z=[[p.m0-4,y]];for(i=0;i<o.n;i++)z.push([p.m0+(p.m1-p.m0)*(i+0.5)/o.n,y+(i%2?1:-1)*(h-3)]);z.push([p.m1+4,y]);
      [-1,1].forEach(function(q){line([[p.m0,y+q*h],[p.m1,y+q*h]],C.INK2,3,{al:e*(o.n?1:0.5)});});if(o.n)line(z,C.INK2,1.2,{al:0.8*e});
      acadText(K,'מראות',(p.m0+p.m1)/2,yb+14,{sz:tk,col:C.INK2,align:'center',alpha:e});}
    if(o.leg)acadText(K,'הצבעים מוגזמים',b.x+b.w-10,yb+14,{sz:tk,col:C.INK2,align:'right',maxW:b.x+b.w-(e>0?p.m1:p.g1)-34,keep:true});
    if(o.prev&&o.t==null){var w=packet(p.xo,y,o.prev.t0,over(o.prev),p.s,hh,true);
      acadText(K,'הקודם: \u2066'+acadFx(o.prev.t0,1)+' → '+acadFx(w,1)+' fs\u2069',b.x+b.w-8,b.y+16,{sz:tk,col:C.INK2,align:'right',maxW:b.x+b.w-p.g0-8,keep:true});}
    var went=x>p.xi+0.5,D=GLASS*part(x,p.g0,p.g1)-BOUNCE*o.n*part(x,p.m0,p.m1);
    if(went)packet(p.xi,y,o.t0,0,p.s,hh,true);
    packet(x,y,o.t0,D,p.s,hh);
    acadText(K,acadFx(o.t0,o.d)+' fs',p.xi,b.y+16,{sz:K.sz.label+1,bold:!went,col:went?C.INK2:C.INK,align:'center'});
    if(went&&x>p.g0){var t=acadFx(outOf(o.t0,D),1)+' fs',m=acadMeasure(K,t,K.sz.hero,true)/2;acadText(K,t,Math.max(p.g0+m,Math.min(b.x+b.w-8-m,x)),b.y+17,{sz:K.sz.hero,bold:true,align:'center'});}
    return {x:x,D:D,s:p.s};};
  // the spectrum: |F|² against the frequency, its axis in wavelengths; glass and mirrors leave it as it is
  var spectrum=function(b,t0){
    var P=acadFrameRect(K,b.x+10,b.y+26,b.x+b.w-10,b.y+b.h-24,1.9,2.81,0,1.06),d=1/(2*t0),f=function(w){return Math.exp(-Math.pow((w-OM)/d,2)/2);},i,x;
    acadCard(K,b.x,b.y,b.w,b.h);acadText(K,'הספקטרום',K.rtl?b.x+b.w-10:b.x+10,b.y+17,{sz:K.sz.label,col:C.INK2,align:K.rtl?'right':'left'});
    var im=acadOnce(K,'spec '+[t0,P.x0,P.x1,P.y0,P.y1].join(),function(){                       // a picture for each flash, drawn once
      var a=document.createElement('canvas'),k=K.dpr||2,c,g,q,X0=P.x0-2,Y0=P.y0-2;a.width=Math.ceil((P.x1-P.x0+4)*k);a.height=Math.ceil((P.y1-P.y0+4)*k);c=a.getContext('2d');c.setTransform(k,0,0,k,-X0*k,-Y0*k);
      g=c.createLinearGradient(P.X(OM-0.42),0,P.X(OM+0.42),0);for(q=0;q<=12;q++)g.addColorStop(q/12,hue(q/6-1));
      c.beginPath();for(q=P.x0;q<P.x1+1;q++){x=Math.min(q,P.x1);c.lineTo(x,P.Y(f(P.Xinv(x))));}c.strokeStyle=C.INK;c.lineWidth=1.4;c.lineJoin='round';
      c.save();c.lineTo(P.x1,P.y1);c.lineTo(P.x0,P.y1);c.closePath();c.globalAlpha=0.8;c.fillStyle=g;c.fill();c.restore();
      c.beginPath();for(q=P.x0;q<P.x1+1;q++){x=Math.min(q,P.x1);c.lineTo(x,P.Y(f(P.Xinv(x))));}c.stroke();return {a:a,x:X0,y:Y0,w:a.width/k,h:a.height/k};});
    ctx.drawImage(im.a,im.x,im.y,im.w,im.h);line([[P.x0,P.y1],[P.x1,P.y1]],C.AXIS,1.2);
    [950,900,850,800,750,700].forEach(function(l){x=P.X(OM*800/l);line([[x,P.y1],[x,P.y1+4]],C.AXIS,1.2);acadText(K,String(l),x,P.y1+5+tk,{sz:tk,col:C.INK2,align:'center'});});
    acadText(K,'nm',P.x1,P.y1+5+tk,{sz:tk,col:C.INK2,align:'right'});
    var y=P.Y(Math.exp(-0.5));x=P.X(OM+d);acadSpan(K,P.X(OM),y,x,y,{col:C.INK,tick:3});acadText(K,'Δω',x+7,y+tk*0.36,{sz:tk,bold:true,align:'left'});};
  var drawFlash=function(){
    var o={fly:null,out:null},gone,q,r,h;
    if(stage!=='free'){
      h=(H-34-18)/2;var t=stage==='ask'?null:u;
      [3,20].forEach(function(t0,i){lane({x:6,y:6+i*(h+6),w:W-12,h:h},{t0:t0,n:0,t:t,done:stage==='end',d:0,leg:stage!=='ask'&&!i});});
      acadModel(kit,kit.m('Δt·Δω ≥ ½'));
      acadStatus(K,BAR,{text:stage==='ask'?'שני לוחות זכוכית זהים, 5 mm':'מודל: עיכוב שגדל בקו ישר עם התדירות',alt:'מודל: עיכוב לינארי'});
      kit.label(stage==='ask'?'שני הבזקים, של 3 ושל 20 פמטו־שניות, כל אחד לפני לוח זכוכית. הלוחות זהים.':'שני הבזקים עברו בזכוכית. זה של 3 פמטו־שניות יצא 30.1, אדום מלפנים וכחול מאחור. זה של 20 יצא 20.5.');
      if(stage==='rev')kit.label('שני הבזקים עוברים בלוחות זכוכית זהים.');
      return o;}
    r=run||now();q=nums(r);gone=!!(run&&run.done);
    var LB={x:6,y:6,w:W-12,h:lay?134:176},SB={x:6,y:LB.y+LB.h+6,w:lay?W-12:W-12-SD.w-6};SB.h=(lay?H-82:H-40)-SB.y;
    var f=lane(LB,{t0:r.t0,n:r.n,t:run?run.t:null,done:gone,d:1,prev:prev,leg:!!run});spectrum(SB,r.t0);
    var a=acadFx(r.t0,1),w1='\u2066'+a+' → '+(gone?q.o.t:'?')+' fs\u2069',w2='\u2066'+q.d.t+' rad/fs\u2069',w3='\u20660.50 → '+(gone?q.p:'?')+'\u2069';
    if(lay){var hw=(W-12)/2-4,A={x:K.rtl?W/2+4:6,w:hw},B={x:K.rtl?6:W/2+4,w:hw};
      acadRow(K,{x:6,w:W-12},H-64,{key:'Δt, מהכניסה ליציאה',alt:'Δt',val:w1});acadRow(K,A,H-44,{key:'Δω',val:w2});acadRow(K,B,H-44,{key:'Δt·Δω',val:w3});}
    else{SD.y=SB.y;SD.h=SB.h;acadCard(K,SD.x,SD.y,SD.w,SD.h);var y=SD.y+34;
      acadRow(K,SD,y,{key:'Δt, מהכניסה ליציאה',alt:'Δt',val:w1});acadRow(K,SD,y+30,{key:'Δω',val:w2});acadRow(K,SD,y+60,{key:'המכפלה Δt·Δω',alt:'Δt·Δω',val:w3});
      acadText(K,'אדום: גלים ארוכים. כחול: גלים קצרים',SD.x+SD.w/2,SD.y+SD.h-16,{col:C.INK2,sz:K.sz.label,align:'center',maxW:SD.w-16,keep:true});}
    acadStatus(K,BAR,{chip:chip,text:'מודל: עיכוב שגדל בקו ישר עם התדירות',alt:'מודל: עיכוב לינארי'});
    acadModel(kit,kit.m('Δt·Δω = '+(gone?q.p:'0.50'))+' · '+kit.m('Δω = '+q.d.t+' rad/fs'));
    kit.label(gone?'הבזק של '+a+' פמטו־שניות יצא מהזכוכית '+q.o.t+'. מתחתיו הספקטרום שלו.':'הבזק של '+a+' פמטו־שניות לפני לוח זכוכית. מתחתיו הספקטרום שלו.');
    return {fly:Math.round(f.x),D:f.D,out:gone?q.o.t:null,p:gone?q.p:null,dw:q.d.t,px:f.s};};

  // ── the map: tones and clicks added up apart, each brought to the same greatest brightness, then together ──
  var MS_=250,HZ=200,F0=522.5,NX=110,NY=64,CL=[165,215],TN=[500,545],re=[],im=[],i0;
  for(i0=0;i0<130;i0++){var e0=Math.min(1,i0/8,(130-i0)/8),a0=TN.map(function(q){return T2*(q-F0)*i0/1000;});re.push(e0*(Math.cos(a0[0])+Math.cos(a0[1])));im.push(e0*(Math.sin(a0[0])+Math.sin(a0[1])));}
  var table=function(s){
    var n=NX*NY,tr=new Float32Array(n),ti=new Float32Array(n),cr=new Float32Array(n),ci=new Float32Array(n),R=Math.ceil(4.5*s),mt=0,mc=0,x,y,k,j,z;
    for(x=0;x<NX;x++){
      var t=MS_*(x+0.5)/NX,lo=Math.max(0,Math.ceil(t-R)),hi=Math.min(129,Math.floor(t+R)),wr=[],wi=[],g=CL.map(function(q){return Math.exp(-(q-t)*(q-t)/4/s/s);});
      for(k=lo;k<=hi;k++){z=Math.exp(-(k-t)*(k-t)/4/s/s);wr.push(re[k]*z);wi.push(im[k]*z);}
      for(y=0;y<NY;y++){
        var d=-T2*((y+0.5)/NY-0.5)*HZ/1000,cs=Math.cos(d),sn=Math.sin(d),a=Math.cos(d*lo),b=Math.sin(d*lo),A=0,B=0;      // (a, b) turns by d a sample: no cosine inside
        for(k=0;k<wr.length;k++){A+=wr[k]*a-wi[k]*b;B+=wr[k]*b+wi[k]*a;z=a*cs-b*sn;b=a*sn+b*cs;a=z;}
        j=x+NX*y;tr[j]=A;ti[j]=B;mt=Math.max(mt,A*A+B*B);A=B=0;
        for(k=0;k<2;k++){A+=g[k]*Math.cos(d*CL[k]);B+=g[k]*Math.sin(d*CL[k]);}
        cr[j]=A;ci[j]=B;mc=Math.max(mc,A*A+B*B);}}
    mt=1/Math.sqrt(mt);mc=1/Math.sqrt(mc);
    for(j=0;j<n;j++){z=tr[j]*mt+cr[j]*mc;y=ti[j]*mt+ci[j]*mc;tr[j]=z*z+y*y;}
    return tr;};
  var drawMap=function(){
    var s=acadV(IW,3),g=gaps(s),box={x:6,y:24,w:lay?W-12:W-12-SD.w-6,h:(lay?H-64:H-42)-24},U=MS_*box.h/box.w,Y=function(f){return ((f-F0)/HZ+0.5)*U;};   // U: the height in units of the time axis, so that the map fills its box
    var a=acadOnce(K,'table '+s,function(){return table(s);});
    var f=function(t,y){var p=t/MS_*NX-0.5,q=y/U*NY-0.5,i=Math.max(0,Math.min(NX-2,Math.floor(p))),j=Math.max(0,Math.min(NY-2,Math.floor(q))),k=i+NX*j;p=Math.max(0,Math.min(1,p-i));q=Math.max(0,Math.min(1,q-j));
      return (a[k]*(1-p)+a[k+1]*p)*(1-q)+(a[k+NX]*(1-p)+a[k+NX+1]*p)*q;};
    var name='tf '+s,P=acadMap(K,box,f,{x:[0,MS_],y:[0,U],z:[0,1.05],xname:'ms',xticks:[{v:100,t:'100'}].concat(CL.map(function(v){return {v:v,t:String(v)};})),yticks:TN.map(function(v){return {v:Y(v),t:v+' Hz'};}),id:name});
    acadText(K,'שני צלילים',P.X(65),17,{sz:K.sz.label,col:C.INK,align:'center',maxW:P.X(130)-P.X(0),alt:'צלילים',keep:true});
    acadText(K,'שתי נקישות',P.X(190),17,{sz:K.sz.label,col:C.INK,align:'center',maxW:P.X(250)-P.X(132),alt:'נקישות',keep:true});
    // one σ to every side: what the window makes of a point
    P.clip(function(){ctx.setLineDash([]);ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(P.X(147),P.Y(U*0.79),P.s*s,P.s*U/HZ*1000/(2*T2*s),0,0,T2);ctx.stroke();});
    var vt=g.t.t+'σ',vc=g.c.t+'σ';
    if(lay){var hw=(W-12)/2-4;acadRow(K,{x:K.rtl?W/2+4:6,w:hw},H-44,{key:'בין הצלילים',alt:'צלילים',val:vt});acadRow(K,{x:K.rtl?6:W/2+4,w:hw},H-44,{key:'בין הנקישות',alt:'נקישות',val:vc});}
    else{SD.y=24;SD.h=box.h;acadCard(K,SD.x,SD.y,SD.w,SD.h);acadRow(K,SD,58,{key:'המרחק בין הצלילים',alt:'בין הצלילים',val:vt});acadRow(K,SD,88,{key:'המרחק בין הנקישות',alt:'בין הנקישות',val:vc});
      acadText(K,'האליפסה: סטיית תקן אחת לכל צד',SD.x+SD.w/2,SD.y+SD.h-16,{col:C.INK2,sz:K.sz.label,align:'center',maxW:SD.w-16,keep:true});}
    acadStatus(K,BAR,{chip:chipB,text:lay?'הבהירות מותאמת לחלון. האליפסה: σ אחת לכל צד':'הבהירות מותאמת לחלון',alt:'הבהירות מותאמת לחלון'});
    acadModel(kit,kit.m('Δt = '+acadFx(s,1)+' ms')+' · '+kit.m('Δω = '+acadFx(500/s,0)+' rad/s'));
    kit.label('מפה של הקלטה: זמן לרוחב ותדירות לגובה. משמאל שני צלילים, ומימין שתי נקישות.');
    return {s:s,c:g.c.t,to:g.t.t,box:[P.x0,P.y0,P.x1,P.y1]};};
  canvas._probe=function(){return JSON.parse(JSON.stringify(last));};
  acadLoop(K,function(){
    go.update();acadFrame(K);var o=tab==='a'?drawFlash():drawMap(),r=now();
    o.tab=tab;o.stage=stage;o.shut=G.shut;o.t0=r.t0;o.n=r.n;o.run=!run?'wait':run.on?'run':'done';o.prev=prev;o.chip=tab==='a'?(stage==='free'?chip:null):chipB;o.mir=mir;o.u=u;o.W=W;o.H=H;last=o;
  },function(dt){
    var on=false;
    if(stage==='rev'){u+=dt;if(u>=FLY)shown();on=true;}
    if(run&&run.on){run.t+=dt;if(run.t>=FLY)finish();on=true;}
    if(mir<1&&stage==='free'&&kit.solved(0)){mir=K.rm?1:Math.min(1,mir+dt/0.7);on=true;}
    return on;});
};
ACAD_CTRL['mm-bandwidth-theorem']=function(){
  return rng('mm-bw-t',3,20,20,0.5,'משך ההבזק בכניסה',' fs')+rng('mm-bw-b',0,12,0,1,'החזרות במראות','')+rng('mm-bw-w',2,20,3,0.5,'חלון',' ms')+
    btn('mm-bw-t-dn','הבזק \u2212','btn-secondary')+btn('mm-bw-t-up','הבזק +','btn-secondary')+btn('mm-bw-go','שלחו')+
    btn('mm-bw-b-dn','מראות \u2212','btn-secondary')+btn('mm-bw-b-up','מראות +','btn-secondary')+
    btn('mm-bw-w-dn','חלון \u2212','btn-secondary')+btn('mm-bw-w-up','חלון +','btn-secondary');
};
