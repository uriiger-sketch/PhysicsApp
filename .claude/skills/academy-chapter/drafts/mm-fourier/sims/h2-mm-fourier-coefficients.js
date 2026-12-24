// ── mm-fourier.mm-fourier-coefficients: an arrow and its shadow, tone after tone (blueprint §2, chapter H) ──
// A tone is A cos(nωt + φ), and its arrow is A long at the angle φ. A recording that starts later by τ has the arrow of tone n turned by +n·360°·τ/T.
// ״איחור״: the reveal of the prediction (tones 1, 2, 3, a quarter of a period), then another wave (2, 4, 5) whose second recording started 85 % late.
// ״קופסה״: a closed wave of 720 numbers. What is read in a direction is 2⟨f cos(nωt + φ)⟩, by the sum over those numbers and never from the arrow; what is
// taken out is that much of that tone. What is left is ⟨f²⟩ against its first value. ״צורה״: arrows of fixed length turned; the peak is judged by a button only.
// Colours: cyan the arrows and what they leave (the dots), amber the wave, violet the learner's direction and what is read in it.
SIM_PACE['mm-fourier-coefficients']=1;
ACAD_SIMS['mm-fourier-coefficients']=function(canvas){
  var K=acadCanvas(canvas,440,400),ctx=K.ctx,C=ACAD_C,W=K.W,H=K.H,tk=K.sz.tick,kept=K.kept||{},DL='mm-fc-d',PI2=2*Math.PI,RAD=Math.PI/180,N=720;
  var ONE=[[1,1,0],[2,0.5,0],[3,0.5,0]],TWO=[[2,0.9,-65],[4,0.5,20],[5,0.3,80]],BOX=[[1,1,-50],[3,0.6,-90],[5,0.4,150]],LATE=85,LIM=1.4;      // [tone, length, angle in degrees]

  // ── the waves ──
  var at=function(a,x){return a.reduce(function(s,q){return s+q[1]*Math.cos(PI2*q[0]*x+q[2]*RAD);},0);};
  var points=function(a){var w=new Float64Array(N);for(var i=0;i<N;i++)w[i]=at(a,i/N);return w;};
  var read=function(w,n,d){for(var s=0,i=0;i<N;i++)s+=w[i]*Math.cos(PI2*n*i/N+d*RAD);return 2*s/N;};
  var power=function(w){for(var s=0,i=0;i<N;i++)s+=w[i]*w[i];return s/N;};
  var round=function(d){return ((d%360)+360)%360;};
  var apart=function(d){return Math.round(Math.abs(round(d+180)-180));};                      // the angle between two arrows, 0 … 180

  // ── what the learner made ──
  var tab=kept.tab||'l',stage=kept.stage||'ask',u=0,wv=kept.wv||'A',chips=kept.chips||{},said=null,drag=null,last={};
  var tone=kept.tone||1,dir=kept.dir||0,out=kept.out||[],tried=kept.tried||[],dots=kept.dots||{};           // out: what was taken, as arrows; tried: [tone, direction mod 180]
  var sh=kept.sh||[0,0],sel=kept.sel||1,pk=kept.pk||null;                                       // the angles of tones 2 and 3; the peak, once it was asked for
  var w0=points(BOX),P0=power(w0),box=w0,left,m,got;
  var refill=function(){box=points(out);for(var i=0;i<N;i++)box[i]=w0[i]-box[i];left=acadShown(100*power(box)/P0,1);look();};
  // a reading, and the dot that it leaves in the plane of its tone
  var look=function(){m=read(box,tone,dir);got=found(tone);var l=dots[tone]||(dots[tone]=[]);if(!l.some(function(q){return (q[0]-dir)%180===0;}))l.push([dir,m]);};
  var rest=function(n){return Math.hypot(read(box,n,0),read(box,n,90));};
  // the arrow of a tone that was emptied: the sum of what was taken from it
  var found=function(n){
    var x=0,y=0,k=0;out.forEach(function(q){if(q[0]===n){k++;x+=q[1]*Math.cos(q[2]*RAD);y+=q[1]*Math.sin(q[2]*RAD);}});
    return k&&rest(n)<0.005?{A:Math.hypot(x,y),d:Math.round(round(Math.atan2(y,x)/RAD))%360}:null;};
  var shaped=function(){return [ONE[0],[2,0.5,sh[0]],[3,0.5,sh[1]]];};
  var peak=function(){var w=points(shaped()),i,b=0;for(i=1;i<N;i++)if(Math.abs(w[i])>Math.abs(w[b])+1e-9)b=i;return {v:acadShown(Math.abs(w[b]),2),x:b/N,y:w[b],up:w[b]>0};};

  // ── the missions ──
  var MS=[
    {id:'empty',
     text:'הוציאו מהקופסה את כל הצלילים שבה, עד שיישאר בה פחות מ־1.0% מהאנרגיה.',
     hint:'סובבו את הכיוון. מתי הצל ארוך ביותר? ומתי הוא נעלם?',
     why:'צל על כיוון אחד אינו מספר מה יש בניצב לו, ולכן לכל צליל דרושים שני צלים, או כיוון אחד שפונה בדיוק לאורך החץ. קל יותר למצוא את הכיוון שבו הצל נעלם, ולפנות ממנו ב־90°. ופיתגורס הוא רואה החשבון: הוא יודע כמה עוד חסר.',
     done:function(s){return s.tab==='b'&&s.left<1;}},
    {id:'late',
     text:'עכשיו גל אחר, עם צלילים 2, 4 ו־5. ההקלטה השנייה שלו התחילה מאוחר יותר. בכמה אחוזים מהמחזור?',
     hint:'צליל 2 מתאים פעמיים בכל מחזור. מי יבחר בין שתי האפשרויות?',
     why:'צליל אחד חוזר על עצמו, ולכן הוא מודד איחור רק עד כדי מחזור שלם שלו. צליל 2 התאים גם ב־35% וגם ב־85%. רק צליל 5 הכריע. כך עובד גם מד מרחק בלייזר: הוא שולח אור שמהבהב בכמה תדירויות, ומשווה זוויות.',
     done:function(s){return s.tab==='l'&&s.off.every(function(a){return a<=20;});}},
    {id:'low',
     text:'שלושת הצלילים מגיעים לשיא יחד, והגל עולה עד 2.00. סובבו את החצים, בלי לשנות אורכים, כך שהגל לא יעבור את 1.40 לשום צד. כשמצאתם, לחצו ״זו הצורה״.',
     hint:'מי מהצלילים יכול להתנגד לצליל 1 גם בשיא וגם בשפל?',
     why:'',
     done:function(s){return s.tab==='s'&&s.peak<=LIM;}}];
  if(kept.why)MS[2].why=kept.why;
  var kit=simKit(canvas,{missions:MS,onSolve:function(){K.dirty=true;}});
  var setWhy=function(p){
    MS[2].why='השיא ירד מ־2.00 ל־'+p+', ו־'+kit.m('⟨f²⟩')+' נשאר 0.75: האורכים לא השתנו. צליל 3 מתהפך יחד עם צליל 1, ולכן הוא יכול לקצץ גם את השיא וגם את השפל. צליל 2 זהה בשניהם, ועוזר רק באחד. אותם צלילים, אותה אנרגיה, צורה אחרת: הצורה כתובה גם בזוויות.';
    var li=kit.el&&kit.el.querySelectorAll('.sk-m')[2],e=li&&li.querySelector('.sk-why');if(e)e.innerHTML=MS[2].why;};
  if(!MS[2].why)setWhy('1.25');

  // ── the controls of each tab; ״איחור״ has none before the answer ──
  var NB=[1,2,3,4,5,6].map(function(n){return document.getElementById('btn-mm-fc-n'+n);}),NR=document.getElementById('mm-fc-tones');
  var rows=function(){
    acadShow(DL,tab==='l'&&stage!=='ask');
    acadShow(['mm-fc-a-dn','mm-fc-a-up','mm-fc-take','mm-fc-new'],tab==='b');if(NR)NR.style.display=tab==='b'?'flex':'none';
    acadShow(['mm-fc-q-dn','mm-fc-q-up','mm-fc-ok'],tab==='s');
    NB.forEach(function(b,i){if(!b)return;var on=i+1===tone;b.setAttribute('aria-pressed',String(on));b.classList.toggle('btn-primary',on);b.classList.toggle('btn-secondary',!on);});
    acadDragHint(K,tab!=='l');K.dirty=true;};
  var free=function(){stage='free';u=0;K.dirty=true;};
  // the second wave comes with the learner's first move of the slider, or when the tab is opened again
  var second=function(){if(wv==='B')return;wv='B';chips.l=null;acadSay(kit,'גל אחר, עם צלילים 2, 4 ו־5.');};
  var go=function(v){
    if(S.due())S.up();                                                          // a key pressed just now is still judged
    var was=tab;if(stage==='rev')free();else if(was==='l'&&v!=='l'&&stage==='free'&&wv==='A'){second();acadSetSlider(DL,0,0);}
    tab=v;drag=null;K.note=null;S.clear();said=null;rows();};
  var T=kit.tabs({label:'תצוגה',value:'mm-fc-'+tab,items:[{id:'mm-fc-l',label:'איחור'},{id:'mm-fc-b',label:'קופסה'},{id:'mm-fc-s',label:'צורה'}],
    onChange:function(v){if(K.host&&K.host._simReplay){T.set('mm-fc-'+tab,true);return;}go(v.slice(-1));}});
  var G=acadGate(K,kit,{ids:[],open:function(){
    if(tab!=='l'){T.set('mm-fc-l',true);go('l');}
    acadSetSlider(DL,25,0);stage='rev';u=0;rows();if(K.rm)free();acadSay(kit,'החצים הסתובבו ב־90°, ב־180° וב־270°. האורכים לא השתנו.');}});

  // ── ״איחור״ ──
  var late=function(){return stage==='ask'?0:stage==='rev'?25*acadEase(u/2.5):wv==='A'?25:acadV(DL,0);};
  var off=function(){return TWO.map(function(q){return apart(3.6*q[0]*(late()-LATE));});};
  var judge=function(){
    if(stage!=='free'||tab!=='l'||wv!=='B')return;
    var v=acadV(DL,0),a=off(),fit=a.map(function(x){return x<=20;}),t;if(v===said)return;said=v;
    kit.check({tab:'l',off:a});
    t=fit[0]&&fit[2]?null:fit[0]?'צלילים 2 ו־4 מתאימים. מה עם צליל 5?':fit[1]?'באיחור '+v+'% רק צליל 4 מתאים':fit[2]?'באיחור '+v+'% רק צליל 5 מתאים':'באיחור '+v+'% אף צליל אינו מתאים';
    chips.l=t?{text:t,state:kit.solved(1)?'info':'todo'}:{text:'באיחור '+v+'% שלושת הצלילים מתאימים',state:'ok'};
    acadSay(kit,chips.l.text);K.dirty=true;};
  var S=acadSettle(K,[DL],judge,{off:function(){return stage==='ask'||tab!=='l';}});
  var moved=function(){if(K.host&&K.host._simReplay)return;if(stage==='rev')free();if(stage==='free'){second();chips.l=null;said=null;}K.dirty=true;};
  (function(e){if(e)e.addEventListener('input',moved);})(document.getElementById('inp-'+DL));
  acadNudge(K,DL,{dn:'הקטינו את האיחור בצעד',up:'הגדילו את האיחור בצעד'});

  // ── ״קופסה״ ──
  var tell=function(){acadSay(kit,'כיוון '+dir+'°, הצל '+acadFx(m,2));};
  var face=function(d,mute){d=round(d);if(d===dir)return;dir=d;chips.b=null;look();K.dirty=true;if(!mute)tell();};
  var pick=function(n){tone=n;chips.b=null;look();rows();acadSay(kit,'צליל '+n+', כיוון '+dir+'°, הצל '+acadFx(m,2));};
  var take=function(){
    var none=Math.abs(m)<0.005,hits=[1,2,3,4,5,6].map(function(n){return tried.filter(function(q){return q[0]===n;}).length;}),k,one,dry,L;
    if(!tried.some(function(q){return q[0]===tone&&q[1]===dir%180;})){tried.push([tone,dir%180]);hits[tone-1]++;}
    if(!none){out.push([tone,m,dir]);dots[tone]=[];refill();}
    L=left.t;k=hits.filter(Boolean).length;one=hits.every(function(h){return h<2;});dry=hits.every(function(h,i){return !h||rest(i+1)<0.1;});
    if(!none)kit.check({tab:'b',left:left.v});
    var st=kit.solved(0)?'info':'todo';
    chips.b=left.v<1?(none?{text:'בכיוון הזה אין מה להוציא',state:'info'}:{text:'נשארו '+L+'%: פחות מ־1.0%',state:'ok'}):
      one&&!dry&&(none?k===6:k>=3)?{text:'הוצאתם מכל צליל רק את הצל שעל כיוון אחד. מה נשאר בניצב לו?',alt:'מכל צליל יצא צל על כיוון אחד. ומה בניצב לו?',state:st}:
      none?{text:'בכיוון הזה אין מה להוציא',state:'info'}:dry?{text:'נשארו '+L+'%: יש שם עוד צליל',state:st}:{text:'נשארו '+L+'%; צריך פחות מ־1.0%',state:st};
    acadSay(kit,chips.b.text);K.dirty=true;};
  NB.forEach(function(b,i){if(!b)return;b.setAttribute('aria-label',['צליל 1','צליל 2','צליל 3','צליל 4','צליל 5','צליל 6'][i]);acadBtn(K,'mm-fc-n'+(i+1),function(){pick(i+1);});});
  acadPress(K,'mm-fc-a-dn',function(){face(dir-5);},'סובבו את הכיוון 5° עם כיוון השעון');
  acadPress(K,'mm-fc-a-up',function(){face(dir+5);},'סובבו את הכיוון 5° נגד כיוון השעון');
  acadBtn(K,'mm-fc-take',take);
  acadBtn(K,'mm-fc-new',function(){out=[];tried=[];dots={};chips.b=null;refill();acadSay(kit,'הקופסה שוב מלאה.');K.dirty=true;});

  // ── ״צורה״ ──
  var turn=function(i,d,mute){d=round(d);if(sh[i-1]===d)return;sh[i-1]=d;pk=null;chips.s=null;K.dirty=true;if(!mute)told(i);};
  var told=function(i){acadSay(kit,i===1?'צליל 2, זווית '+sh[0]+'°':'צליל 3, זווית '+sh[1]+'°');};
  var asked=function(){
    pk=peak();if(!kit.solved(2))setWhy(pk.v.t);kit.check({tab:'s',peak:pk.v.v});
    chips.s=pk.v.v<=LIM?{text:'השיא '+pk.v.t+': הגל נשאר בין הקווים',state:'ok'}:pk.up?{text:'השיא '+pk.v.t+'; צריך 1.40 לכל היותר',state:kit.solved(2)?'info':'todo'}:{text:'השיא עבר למטה: '+pk.v.t,state:kit.solved(2)?'info':'todo'};
    acadSay(kit,chips.s.text);K.dirty=true;};
  acadPress(K,'mm-fc-q-dn',function(){turn(sel,sh[sel-1]-15);},'סובבו את החץ הנבחר 15° עם כיוון השעון');
  acadPress(K,'mm-fc-q-up',function(){turn(sel,sh[sel-1]+15);},'סובבו את החץ הנבחר 15° נגד כיוון השעון');
  acadBtn(K,'mm-fc-ok',asked);

  G.ask({q:'הגל הזה עשוי מצלילים 1, 2 ו־3. החצים שלהם מצוירים. מקליטים אותו שוב, אבל לוחצים על הכפתור רבע מחזור מאוחר יותר. איך ייראו החצים הפעם?',
    opts:['אותם חצים בדיוק, כי זה אותו גל','האורכים ישתנו, כי הגל מתחיל עכשיו מגובה אחר','כל החצים יסתובבו יחד, ברבע סיבוב','כל חץ יסתובב בזווית אחרת, באותו אורך'],correct:3,
    why:'ברבע מחזור של הגל צליל 1 מספיק להסתובב ברבע סיבוב, צליל 2 בחצי סיבוב וצליל 3 בשלושה רבעים. האורכים אומרים ממה עשוי הגל, והם אינם תלויים ברגע שבו התחלתם. הזוויות אומרות מתי.'});
  if(!K.kept)acadSetSlider(DL,G.shut?0:25,0);
  if(!G.shut&&stage!=='free')free();                                            // a turn of the screen in the middle of the reveal
  refill();rows();
  K.keep({get tab(){return tab;},get stage(){return stage;},get wv(){return wv;},get chips(){return chips;},get tone(){return tone;},get dir(){return dir;},get out(){return out;},get tried(){return tried;},get dots(){return dots;},
    get sh(){return sh;},get sel(){return sel;},get pk(){return pk;},get why(){return MS[2].why;},get due(){return S.due();}});
  if(kept.due)setTimeout(function(){if(acadAlive(K)){S.touch();S.up();}},0);

  // ── the places ──
  var ph=K.ph,rtl=K.rtl,R3=ph?Math.min(57,(W-24)/6):78,CY=24+R3,cx=function(i){return W/2+(rtl?1-i:i-1)*(ph?W/2-4-R3:2*R3+60);},yC=CY+R3+tk+5,yS=H-37;
  var RB=ph?Math.min(76,W*0.21):100,BX=ph?{cx:rtl?W-RB-21:RB+21,cy:RB+20,x:6,y:8,w:W-2*RB-52,h:2*RB+24,px0:10,px1:W-10,pn:2*RB+48}:{cx:rtl?W-160:160,cy:RB+24,x:rtl?W-300:20,y:2*RB+52,w:280,h:124,px0:rtl?14:340,px1:rtl?W-340:W-14,pn:24};
  if(ph&&!rtl)BX.x=2*RB+46;
  var line=function(p,col,lw,al,dash){ctx.save();if(al!=null)ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.setLineDash(dash||[]);ctx.beginPath();p.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.restore();};
  var to=function(x,y,r,d){return [x+r*Math.cos(d*RAD),y-r*Math.sin(d*RAD)];};
  var plane=function(x,y,r,on){
    ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,PI2);ctx.fillStyle=C.PROBE;ctx.globalAlpha=on?0.08:0;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=on?C.PROBE:C.EDGE;ctx.lineWidth=1.3;ctx.stroke();ctx.restore();
    line([[x-r,y],[x+r,y]],C.GRID,1);line([[x,y-r],[x,y+r]],C.GRID,1);};
  // an arrow in outline: the same arrow, full, fits into it
  var hollow=function(x,y,L,d){
    var h=Math.min(12,L*0.7);ctx.save();ctx.translate(x,y);ctx.rotate(-d*RAD);ctx.beginPath();[[0,-3.4],[L-h,-3.4],[L-h,-7.4],[L+2,0],[L-h,7.4],[L-h,3.4],[0,3.4]].forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});
    ctx.closePath();ctx.strokeStyle=C.INK2;ctx.lineWidth=1.3;ctx.stroke();ctx.restore();};
  var name=function(t,x,y,o){acadText(K,t,x,y,Object.assign({sz:K.sz.label,align:'center',col:C.INK,bold:true,keep:true},o));};
  var frame=function(P,xt){
    line([[P.x0,P.Y(0)],[P.x1,P.Y(0)]],C.AXIS,1.2);
    xt.forEach(function(q){line([[P.X(q[0]),P.y0],[P.X(q[0]),P.y1+3]],C.GRID,1.2);acadText(K,q[1],P.X(q[0]),P.y1+tk+3,{sz:tk,col:C.INK2,align:q[0]<=0?'left':q[0]>=P.o.xmax?'right':'center'});});};

  var drawLate=function(){
    var ask=stage==='ask',a=wv==='A'?ONE:TWO,t=late(),s=R3-7,o=off();
    a.forEach(function(q,i){
      var x=cx(i),d=q[2]+3.6*q[0]*t,b=wv==='A'?q[2]:q[2]+3.6*q[0]*LATE,g;
      plane(x,CY,R3);name('צליל '+q[0],x,14,{maxW:2*R3});
      if(!ask){line([to(x,CY,q[1]*s,b),to(x,CY,R3,b)],C.INK2,1.2,0.6,[2,3]);hollow(x,CY,q[1]*s,b);}
      g=to(x,CY,q[1]*s,d);line([g,to(x,CY,R3,d)],C.EXACT,1.4,0.7,[2,3]);acadArrow(K,x,CY,g[0],g[1],C.EXACT,{lw:2.4,head:q[1]*s<14?q[1]*s*0.6:null});
      acadText(K,wv==='A'?'זווית '+Math.round(d)+'°':'הפרש '+o[i]+'°',x,yC,{sz:K.sz.label,col:wv==='A'?C.INK2:o[i]<=20?C.INK:C.INK2,align:'center',maxW:2*R3+4,keep:true});});
    var top=yC+(ph?22:28),P=acadFrameRect(K,10,top+tk+22,W-10,yS-2*tk-12,0,2,-1.75,2.1),f=function(x){return at(a,x);},x0=P.X(t/100),x1=P.X(1+t/100);
    acadText(K,wv==='A'?'הגל':'גל אחר: צלילים 2, 4 ו־5',rtl?W-10:10,top,{sz:tk,col:C.INK2,align:rtl?'right':'left',maxW:W-20,keep:true});
    frame(P,ask||wv==='A'?[[0,'0'],[0.25,'T/4'],[1,'T'],[2,'2T']]:[[0,'0'],[1,'T'],[2,'2T']]);
    acadCurve(K,P,f,{col:C.INK3,lw:1.4,step:1,chevrons:false});acadCurve(K,P,f,{col:C.APPROX,step:1,from:t/100,to:1+t/100,chevrons:false});
    if(ask){line([[P.X(0.25),P.y0],[P.X(0.25),P.y1+3]],C.PROBE,1.8,1,[5,4]);acadText(K,'ההקלטה השנייה תתחיל כאן',P.X(0.25)-4,P.y1+2*tk+6,{sz:tk,col:C.PROBE,align:'left',maxW:W-P.X(0.25)-12});}
    [x0,x1].forEach(function(x){line([[x,P.y0-4],[x,P.y1]],C.PROBE,1.4,0.9);});
    var lb=ask?'ההקלטה הראשונה':wv==='A'?'ההקלטה השנייה':'ההקלטה הראשונה, באיחור '+t+'%',ls=wv==='B'?'באיחור '+t+'%':null;
    if(ls&&acadMeasure(K,lb,tk,false)>x1-x0-20)lb=ls;
    acadSpan(K,x0,P.y0-4,x1,P.y0-4,{col:C.PROBE,side:-1,label:lb,lcol:C.INK,plate:true});};

  var drawBox=function(){
    var s=RB-14,x=BX.cx,y=BX.cy,h=to(x,y,RB,dir),g=got,e=[x,y],q,pw=BX.px1-BX.px0;
    plane(x,y,RB,false);
    [[0,'0°'],[90,'90°']].forEach(function(a){var d=(dir-a[0]+360)%180;if(Math.min(d,180-d)<20)return;q=to(x,y,RB-11,a[0]);acadText(K,a[1],q[0]-(a[0]?-12:4),q[1]+(a[0]?4:-5),{sz:tk,col:C.INK3,align:'center'});});
    line([to(x,y,-RB,dir),h],C.PROBE,1.4,0.85,[5,4]);
    // what was taken out of this tone, piece after piece; when nothing is left of it, its arrow
    if(g){q=to(x,y,g.A*s,g.d);acadArrow(K,x,y,q[0],q[1],C.EXACT,{lw:3});}
    else out.forEach(function(p){if(p[0]!==tone)return;q=to(e[0],e[1],p[1]*s,p[2]);acadArrow(K,e[0],e[1],q[0],q[1],C.INK2,{lw:1.8});e=q;});
    line([[x,y],to(x,y,m*s,dir)],C.PROBE,5.5);
    (dots[tone]||[]).forEach(function(d){q=to(x,y,d[1]*s,d[0]);ctx.fillStyle=C.EXACT;ctx.beginPath();ctx.arc(q[0],q[1],2.8,0,PI2);ctx.fill();});
    acadHandle(K,h[0],h[1],C.PROBE,{active:!!drag,focus:K.kbdFocus()});
    // the readings
    var c=BX,p=ph?Math.min(26,(c.h-24)/5):21,yr=c.y+(ph?20:18),by=c.y+c.h-17;acadCard(K,c.x,c.y,c.w,c.h);
    name('צליל '+tone,rtl?c.x+c.w-8:c.x+8,yr,{align:rtl?'right':'left',maxW:c.w-16});
    acadRow(K,c,yr+p,{key:'כיוון',val:dir+'°'});acadRow(K,c,yr+2*p,{key:'הצל',val:acadFx(m,2),valCol:C.PROBE});
    if(g)acadRow(K,c,yr+3*p,{key:'החץ',val:acadFx(g.A,2)+', '+g.d+'°',valCol:C.EXACT});
    acadRow(K,c,by-9,{key:'נשאר',val:left.t+'%'});
    var bw=c.w-16,fw=Math.min(1,left.v/100)*bw;ctx.save();ctx.fillStyle=C.GRID;acadRR(ctx,c.x+8,by,bw,8,4);ctx.fill();
    if(fw>0){ctx.beginPath();acadRR(ctx,c.x+8,by,bw,8,4);ctx.clip();ctx.fillStyle=C.APPROX;ctx.fillRect(rtl?c.x+8+bw-fw:c.x+8,by,fw,8);}ctx.restore();
    // the product over one period: its mean is half of what is read
    acadText(K,'הגל כפול צליל '+tone+', על מחזור אחד',rtl?c.px1:c.px0,c.pn,{sz:K.sz.label,col:C.INK2,align:rtl?'right':'left',maxW:pw,keep:true});
    var P=acadFrameRect(K,c.px0,c.pn+10,c.px1,yS-tk-10,0,1,-2,2),f=function(v){var i=Math.round(v*N)%N;return box[i]*Math.cos(PI2*tone*i/N+dir*RAD);};
    acadArea(K,P,function(v){return Math.max(0,f(v));},0,{col:C.EXACT,alpha:0.38,step:1});acadArea(K,P,function(v){return Math.min(0,f(v));},0,{col:C.PROBE,hatch:true,step:1});
    frame(P,[[0,'0'],[1,'T']]);acadCurve(K,P,f,{col:C.INK,lw:1.6,step:1,chevrons:false});};

  var drawShape=function(){
    var s=R3-7,RH=0.8*R3,a=shaped(),foc=K.kbdFocus();
    a.forEach(function(q,i){
      var x=cx(i),g=to(x,CY,q[1]*s,q[2]),h=to(x,CY,RH,q[2]);plane(x,CY,R3,i===sel);
      name('צליל '+q[0],x,14,{maxW:2*R3,col:i===sel?C.INK:C.INK2});
      if(i){line([g,h],C.EXACT,1.3,0.7,[2,3]);acadHandle(K,h[0],h[1],C.EXACT,{active:!!drag&&drag.k===i,focus:foc&&i===sel});}
      acadArrow(K,x,CY,g[0],g[1],i?C.EXACT:C.INK,{lw:2.4});
      acadText(K,'זווית '+q[2]+'°',x,yC,{sz:K.sz.label,col:C.INK2,align:'center',maxW:2*R3+4,keep:true});});
    var y=yC+(ph?26:30),hw=(W-24)/2,P=acadFrameRect(K,ph?40:52,y+12,W-12,yS-tk-10,0,1,-2.15,2.15);
    acadRow(K,{x:rtl?W/2+2:4,w:hw+6},y,{key:'⟨f²⟩',val:'0.75'});acadRow(K,{x:rtl?4:W/2+2,w:hw+6},y,{key:'שיא',val:pk?pk.v.t:'—'});
    frame(P,[[0,'0'],[1,'T']]);
    [LIM,-LIM].forEach(function(v){line([[P.x0,P.Y(v)],[P.x1,P.Y(v)]],C.INK2,1.3,0.9,[6,4]);acadText(K,acadFx(v,2),P.x0-5,P.Y(v)+4,{sz:tk,col:C.INK2,align:'right'});});
    acadCurve(K,P,function(v){return at(a,v);},{col:C.APPROX,step:1,chevrons:false});
    if(pk){line([[P.X(pk.x),P.Y(0)],[P.X(pk.x),P.Y(pk.y)]],C.INK,1.2,0.8);acadMarker(K,P.X(pk.x),P.Y(pk.y),'disc',C.INK);}};

  var TX={l:function(){return stage==='ask'?'אותו גל, הקלטה שמתחילה רבע מחזור מאוחר יותר':stage==='rev'?null:wv==='A'?'קווי המתאר: ההקלטה הראשונה':'קווי המתאר: ההקלטה השנייה';},
    b:function(){return 'סובבו את הכיוון, וקראו את הצל';},s:function(){return 'סובבו את החצים של צלילים 2 ו־3';}};
  var HINT={l:'\u2066← →\u2069 משנים את האיחור',b:'\u2066← →\u2069 מסובבים, 1 עד 6 צליל, \u2066Enter\u2069 מוציא',s:'\u2066Tab\u2069 בוחר חץ, \u2066← →\u2069 מסובבים, \u2066Enter\u2069 בודק'};
  // the reading as a formula, for each tone
  var F=['2⟨f cos(ωt + φ)⟩','2⟨f cos(2ωt + φ)⟩','2⟨f cos(3ωt + φ)⟩','2⟨f cos(4ωt + φ)⟩','2⟨f cos(5ωt + φ)⟩','2⟨f cos(6ωt + φ)⟩'];
  var draw=function(){
    acadFrame(K);
    if(tab==='l')drawLate();else if(tab==='b')drawBox();else drawShape();
    acadStatus(K,{x:4,y:yS+2,w:W-8,h:32},{hint:HINT[tab],chip:chips[tab]||null,text:TX[tab]()});
    acadModel(kit,tab==='l'?(stage==='ask'?'':kit.m('φₙ → φₙ + n·360°·τ/T')):tab==='b'?'הצל: '+kit.m(F[tone-1])+'<br>'+kit.m('= '+acadFx(m,2)):kit.m('⟨f²⟩ = ½(1² + 0.5² + 0.5²)')+'<br>'+kit.m('= 0.75'));
    kit.label(tab==='l'?(stage==='ask'?'שלושה מישורים, לצלילים 1, 2 ו־3, ובכל אחד חץ בזווית 0°. מתחתם הגל לאורך שני מחזורים, וסימן ברבע מחזור.'
        :wv==='A'?'שלושה מישורים, לצלילים 1, 2 ו־3. החצים הסתובבו, והמקום הראשון שלהם מצויר בקו מתאר.':'שלושה מישורים, לצלילים 2, 4 ו־5. בכל אחד שני חצים: מלא להקלטה הראשונה, ובקו מתאר לשנייה.')
      :tab==='b'?'המישור של צליל '+tone+', כיוון '+dir+'°, הצל '+acadFx(m,2)+'. נשארו בקופסה '+left.t+'%.'
      :'שלושה מישורים, לצלילים 1, 2 ו־3. החצים בזוויות 0°, '+sh[0]+'° ו־'+sh[1]+'°. מתחתם הגל ושני קווים, ב־1.40 וב־−1.40.');
    last=stage==='rev'?{rev:u,shut:G.shut,W:W,H:H}:{tab:tab,stage:stage,shut:G.shut,wv:wv,d:late(),off:wv==='B'?off():null,tone:tone,dir:dir,m:m,left:left.t,leftv:left.v,out:out,tried:tried.length,dots:dots,found:got,sh:sh,sel:sel,pk:pk&&pk.v.t,pkv:pk?pk.y:null,
      chip:chips[tab]||null,W:W,H:H,box:[BX.cx,BX.cy,RB],pl:[0,1,2].map(function(i){return [cx(i),CY,0.8*R3];}),grip:drag?drag.k:null};};
  canvas._probe=function(){return JSON.parse(JSON.stringify(last));};
  canvas._fc={box:function(){return Array.from(box);},read:read,peak:peak};

  // ── the hand: a handle is taken at once; elsewhere in its plane a sideways finger takes the direction, and a steep one scrolls the page ──
  var spots=function(){return tab==='b'?[[BX.cx,BX.cy,RB,dir,0,RB+8]]:tab==='s'?[1,2].map(function(i){return [cx(i),CY,0.8*R3,sh[i-1],i,R3+4];}):[];};
  var grab=function(p,far){
    var b=null,bd=1e9;
    spots().forEach(function(s){var h=to(s[0],s[1],s[2],s[3]),d=Math.hypot(p.x-h[0],p.y-h[1]),c=Math.hypot(p.x-s[0],p.y-s[1]);
      if(d<=K.hitR&&d<bd){bd=d;b={s:s,at:true};}else if(far&&c<=s[5]&&1000+c<bd){bd=1000+c;b={s:s};}});
    return b;};
  var ang=function(s,p){return Math.atan2(s[1]-p.y,p.x-s[0])/RAD;};
  var aim=function(p){
    var s=drag.s;if(Math.hypot(p.x-s[0],p.y-s[1])<10)return;
    var d=ang(s,p)+drag.o;if(drag.k)turn(drag.k,15*Math.round(d/15),true);else face(5*Math.round(d/5),true);};
  simDrag(canvas,K.dpr,{hit:function(p){return !!grab(p);},pad:function(p){return !!grab(p,true);},
    down:function(p){var g=grab(p,true);drag=null;if(!g)return;drag={k:g.s[4],s:g.s,o:g.at?g.s[3]-ang(g.s,p):0};if(drag.k)sel=drag.k;if(!g.at)aim(p);K.dirty=true;},
    move:function(p){if(drag)aim(p);},
    up:function(){if(!drag)return;var k=drag.k;drag=null;if(k)told(k);else tell();K.dirty=true;}});
  acadKeys(K,kit,function(e){
    var h={ArrowRight:1,ArrowLeft:-1}[e.key]||0;
    if(tab==='l'){if(!h)return false;if(G.shut){G.tell();return true;}simSyncSlider(DL,Math.max(0,Math.min(95,acadV(DL,0)+5*h)),0);return true;}
    if(tab==='b'){if(h)face(dir+5*h);else if(/^[1-6]$/.test(e.key))pick(+e.key);else if(e.key==='Enter')take();else return false;return true;}
    if(e.key==='Tab'){var n=sel+(e.shiftKey?-1:1);if(n<1||n>2)return false;sel=n;told(n);K.dirty=true;return true;}
    if(h)turn(sel,sh[sel-1]+15*h);else if(e.key==='Enter')asked();else return false;
    return true;});
  acadLoop(K,draw,function(dt){if(stage!=='rev')return false;u+=dt;if(u>=2.5)free();return true;});
};
ACAD_CTRL['mm-fourier-coefficients']=function(){
  var b2=function(id,t){return btn(id,t,'btn-secondary');};
  return rng('mm-fc-d',0,95,0,5,'איחור','% מ־T')+b2('mm-fc-d-dn','איחור \u2212')+b2('mm-fc-d-up','איחור +')+
    '<div id="mm-fc-tones" role="group" aria-label="צליל" style="display:none;gap:4px;flex:1 1 100%">'+
    [1,2,3,4,5,6].map(function(n){return b2('mm-fc-n'+n,String(n)).replace('<button ','<button style="flex:1 1 0;min-width:0;min-height:44px;padding:6px 0;justify-content:center" ');}).join('')+'</div>'+
    b2('mm-fc-a-dn','כיוון \u2212')+b2('mm-fc-a-up','כיוון +')+btn('mm-fc-take','הוציאו מהקופסה','btn-primary')+b2('mm-fc-new','הקופסה מחדש')+
    b2('mm-fc-q-dn','החץ \u2212')+b2('mm-fc-q-up','החץ +')+btn('mm-fc-ok','זו הצורה','btn-primary');
};
