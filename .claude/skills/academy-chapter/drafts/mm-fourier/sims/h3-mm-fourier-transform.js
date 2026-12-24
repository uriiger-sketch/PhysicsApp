// ── mm-fourier.mm-fourier-transform: a spectrum painted by a finger (blueprint §3, chapter H) ──
// ״הקלטה״: three recordings that begin with a tap. At every frequency the walk in the plane is ∫ f e^{−iωt} dt, moment after moment; its end is F, and the
// curve |F|² under it is painted where the line has been. F is the closed form; the walk is 600 partial sums, and ends within 0.002 of it.
// ״נקישות״: a tap every T on a mass that is almost not damped. Its motion is the steady one, so its lines stand on the curve of one tap at every T,
// and the swing after a tap is 1/|1 − e^{(iω₁−γ)T}| of the swing after a single tap.
// Colours: cyan F and its curve; amber the recording, its walk and the marks; violet the line of the hand; white the recording played backwards.
SIM_PACE['mm-fourier-transform']=1;
ACAD_SIMS['mm-fourier-transform']=function(canvas){
  var K=acadCanvas(canvas,500,470),ctx=K.ctx,C=ACAD_C,W=K.W,H=K.H,tk=K.sz.tick,kept=K.kept||{},PI2=2*Math.PI,RAD=Math.PI/180,E=1e-9,DT='mm-ft-t';
  var RI=['mm-ft-w-dn','mm-ft-w-up','mm-ft-mark'],KI=[DT,'mm-ft-go'],RG=document.getElementById('mm-ft-recs');

  // ── the recordings. A tap: v₀/(ω₀² − ω² + 2iγω); a swing A e^{−gt} sin w₁t: A w₁/(w₁² + g² − ω² + 2igω) ──
  var over=function(a,re,im){var q=re*re+im*im;return [a*re/q,-a*im/q];};
  var tap=function(w0,g){var w1=Math.sqrt(w0*w0-g*g);return {f:function(t){return 2/w1*Math.exp(-g*t)*Math.sin(w1*t);},F:function(w){return over(2,w0*w0-w*w,2*g*w);}};};
  var MA=tap(10,1),OI=tap(12,4);
  var REC={
    m:{f:MA.f,F:MA.F,L:5,lo:0,hi:25,at:9,top:0.0107,d:3,t:[0,5,10,15,20,25],re:0.11,im:[-0.11,0.03],k:[-0.1,-0.05,0.05,0.1],kl:[-0.1,0.1],say:'הקלטה: מסה.'},
    b:{f:function(t){return 5*Math.exp(-1.5*t)*Math.sin(8*t)+Math.exp(-0.5*t)*Math.sin(16*t);},
       F:function(w){var a=over(40,66.25-w*w,3*w),b=over(16,256.25-w*w,w);return [a[0]+b[0],a[1]+b[1]];},
       L:14,lo:4,hi:20,at:6,top:3.05,d:2,t:[4,8,12,16,20],re:1.8,im:[-1.8,0.5],k:[-1.5,-1,-0.5,0.5,1,1.5],kl:[-1,1],say:'הקלטה: גשר.'},
    o:{f:OI.f,F:OI.F,L:3,lo:0,hi:25,at:5,top:0.00053,d:4,t:[0,5,10,15,20,25],re:0.023,im:[-0.023,0.006],k:[-0.02,-0.01,0.01,0.02],kl:[-0.02,0.02],say:'הקלטה: שמן.'}};
  var pw=function(r,w){var z=r.F(w);return z[0]*z[0]+z[1]*z[1];};
  var len=function(z){return Math.hypot(z[0],z[1]);},ang=function(z){return Math.atan2(z[1],z[0])/RAD;};
  Object.keys(REC).forEach(function(id){var r=REC[id],i,p=0;r.id=id;for(i=0;i<=2000;i++)p=Math.max(p,Math.abs(r.f(r.L*i/2000)));r.big=p;});
  // the walk at one frequency; backwards, the recording ends at t = 0
  var STEPS=600,memo={},walk=function(r,w,back){
    var k=r.id+(back?'<':'>'),m=memo[k];if(m&&m.w===w)return m.p;
    var h=r.L/STEPS,x=0,y=0,p=[[0,0]],i,t,v;
    for(i=0;i<STEPS;i++){t=(i+0.5)*h;if(back)t-=r.L;v=r.f(Math.abs(t))*h;x+=v*Math.cos(w*t);y-=v*Math.sin(w*t);p.push([x,y]);}
    memo[k]={w:w,p:p};return p;};

  // ── the taps, in units of the swing after a single tap ──
  var G0=0.25,W1=Math.sqrt(100-G0*G0),X2=function(w){var a=100-w*w,b=2*G0*w;return 4/(a*a+b*b);};
  var rest=function(T){var e=Math.exp(-G0*T),a=1-e*Math.cos(W1*T),b=-e*Math.sin(W1*T),q=a*a+b*b;return [a/q,-b/q];};              // 1/(1 − z): all the taps before, and this one
  var swing=function(T){return acadShown(len(rest(T)),2);},near=function(T){return Math.round(10*T/PI2);};                    // near: the line that stands closest to the top

  // ── what the learner made ──
  var tab=kept.tab||'r',stage=kept.stage?'free':'ask',rec=kept.rec||'m',pair=!!kept.pair,rev=0,zoom=pair?0:1,chip=kept.chip||null,ran=kept.ran==null?null:kept.ran,run=null,hold=0,moved=false,last={};
  var st=kept.st||{m:{w:9,a:0,b:25,mk:[]},b:{w:6,a:6,b:6,mk:[]},o:{w:5,a:5,b:5,mk:[]}};                              // of each recording: the line, what was painted, the marks
  var R=function(){return REC[rec];},S=function(){return st[rec];};

  // what stands between two marks, as it is printed
  var between=function(){
    var r=R(),m=S().mk.slice().sort(function(a,b){return a-b;});if(m.length<2)return null;
    var a=pw(r,m[0]),b=pw(r,m[1]),top=0,at=0,low=1e9,n=Math.round((m[1]-m[0])*20),i,p;
    for(i=0;i<=n;i++){p=pw(r,m[0]+i/20);if(p>top){top=p;at=m[0]+i/20;}low=Math.min(low,p);}
    return {a:m[0],b:m[1],wide:acadShown(m[1]-m[0],2),sec:acadShown(2/(m[1]-m[0]),1),p:[Math.round(100*a/top),Math.round(100*b/top)],at:at,two:low<0.95*Math.min(a,b),
      side:(at-m[0]<E&&pw(r,at-0.05)>top)||(m[1]-at<E&&pw(r,at+0.05)>top)};};
  var half=function(q){return !!q&&!q.two&&!q.side&&q.p.every(function(v){return v>=35&&v<=65;});};

  // ── the missions ──
  var MS=[
    {id:'long',
     text:'בלשונית ״הקלטה״, בהקלטה ״גשר״: משאית עברה, וגשר מתנדנד בשתי תנודות יחד. איזו מהן עוד תורגש אחרי 4 שניות? סמנו את הרוחב המלא שלה בחצי הגובה.',
     hint:'הגובה אומר כמה חזק התחילו. מה אומר כמה זמן זה נמשך?',
     why:'הפסגה הגבוהה התחילה חזק פי 5, אבל היא רחבה, ולכן דועכת תוך 0.6 שניות. הצרה מחזיקה כ־2 שניות. אחרי 4 שניות החלשה כבר גדולה מהחזקה פי 11. כך מודדים מהנדסים ריסון של גשרים ושל מגדלים: לפי הרוחב.',
     done:function(q){return q.rec==='b'&&half(q.m)&&q.m.at>14;}},
    {id:'own',
     text:'בהקלטה ״שמן״: גם המסה הזאת קיבלה נקישה, אבל בתוך שמן. מה הייתה התדירות שלה בלי השמן? סמנו את ω₀ על הציר, עד 0.1.',
     hint:'בפרק ג׳, איזה מופע היה למסה כשדחפו אותה בדיוק בתדירות העצמית שלה?',
     why:'ב־ω₀ החלק הממשי של המכנה מתאפס, ו־X פונה ישר למטה, בזווית \u2066\u221290°\u2069. זה נכון בכל ריסון. השיא זז ל־10.6, והתנודה בזמן נראית כמו 11.3, אבל הזווית אינה מושפעת. מי שמסתכל רק על הגובה מפסיד חצי מהמידע.',
     done:function(q){return q.rec==='o'&&Math.abs(q.w-12)<=0.1+E;}},
    {id:'taps',
     text:'בלשונית ״נקישות״: הקישו לעתים רחוקות, פעם ב־4 עד 5 שניות, כך שאחרי כל נקישה המסה תתנודד פי 1.2 לפחות מאשר אחרי נקישה אחת.',
     hint:'איפה צריך לעמוד אחד הקווים?',
     why:'',
     done:function(q){return q.T>=4-E&&q.v>=1.2-E;}}];
  var kit=simKit(canvas,{missions:MS,onSolve:function(){K.dirty=true;}});
  var whyT=function(T){                                                          // the seventh line up to 4.48 s, the eighth from 4.96 s
    var s=acadFx(T,2)+' s';
    return near(T)===8?'ב־'+s+' הקו השמיני עומד סמוך לראש העקומה. ובזמן: בין נקישה לנקישה עוברות כמעט בדיוק 8 תנודות שלמות, והנקישה פוגשת מסה שנעה בכיוון שלה. שני תיאורים של אותו דבר. הזזתם קווים בלבד: העקומה שייכת למסה, ולא לקצב.'
      :'ב־'+s+' הקו השביעי עומד סמוך לראש העקומה. ובזמן: בין נקישה לנקישה עוברות כמעט בדיוק 7 תנודות שלמות, והנקישה פוגשת מסה שנעה בכיוון שלה. שני תיאורים של אותו דבר. הזזתם קווים בלבד: העקומה שייכת למסה, ולא לקצב.';};
  var setWhy=function(s){MS[2].why=s;var li=kit.el&&kit.el.querySelectorAll('.sk-m')[2],w=li&&li.querySelector('.sk-why');if(w)w.innerHTML=s;};
  setWhy(kept.why||whyT(4.4));

  // ── the controls of each tab ──
  var ups=[],rows=function(){
    var r=tab==='r';if(RG)RG.style.display=r&&stage!=='ask'?'flex':'none';acadShow(RI,r&&stage!=='ask');acadShow(KI,!r);acadDragHint(K,r&&stage==='free');ups.forEach(function(f){f();});K.dirty=true;};
  var go=function(v){if(stage==='rev')shown();stop();tab=v;hold=0;chip=null;K.note=null;rows();};
  var tabs=kit.tabs({label:'תצוגה',value:'mm-ft-'+tab,items:[{id:'mm-ft-r',label:'הקלטה'},{id:'mm-ft-k',label:'נקישות'}],
    onChange:function(v){if(K.host&&K.host._simReplay){tabs.set('mm-ft-'+tab,true);return;}go(v.slice(-1));}});

  // ── the prediction, and its reveal: the line runs down the axis and paints the second curve on the first; at 9.0 the two walks grow ──
  var RUN=3,BACK=3.7,END=6.9,ALLR=[-0.11,0.11],TWO=[-0.068,0.068];                // the heights of the plane: the whole way of F, and the two walks at 9.0
  var shown=function(){stage='free';rev=0;pair=true;zoom=0;st.m.w=9;rows();
    acadSay(kit,'העקומה לא השתנתה. בהקלטה ההפוכה המסלול מתחיל בצעדים קטנים שגדלים, ומסתיים בתמונת הראי.');};
  var G=acadGate(K,kit,{ids:[],open:function(){
    stop();chip=null;rec='m';if(tab!=='r'){tab='r';tabs.set('mm-ft-r',true);}
    st.m={w:9,a:0,b:25,mk:[]};stage='rev';rev=0;pair=true;zoom=0;rows();if(K.rm)shown();}});
  // the line slows down where the arrow turns fast: its way is counted by the axis and by the arrow together
  var WAY=(function(){var t=[[0,25]],s=0,i,a=REC.m.F(25),b;for(i=1;i<=500;i++){b=REC.m.F(25-i/20);s+=0.05/25+0.9*Math.hypot(a[0]-b[0],a[1]-b[1]);a=b;t.push([s,25-i/20]);}return t.map(function(q){return [q[0]/s,q[1]];});})();
  var along=function(u){for(var i=1;i<WAY.length;i++)if(WAY[i][0]>=u){var a=WAY[i-1],b=WAY[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]);}return 0;};
  var lineAt=function(){return stage!=='rev'?S().w:rev<RUN?along(rev/RUN):rev<BACK?9*acadEase((rev-RUN)/(BACK-RUN)):9;};

  // ── the hand on the line ──
  var told=function(){var z=R().F(S().w);acadSay(kit,'ω '+acadFx(S().w,2)+', זווית '+acadFx(ang(z),1)+'°');};
  var set=function(v){
    var r=R(),s=S();v=Math.max(r.lo,Math.min(r.hi,Math.round(v*20)/20));
    if(stage==='rev')shown();if(v===s.w)return;
    if(pair){pair=false;zoom=K.rm?1:0;}                                          // the second recording has said its word: the plane is the learner's
    s.w=v;s.a=Math.min(s.a,v);s.b=Math.max(s.b,v);K.note=null;if(chip&&chip.state==='ok')chip=null;K.dirty=true;};
  var pick=function(id){
    if(stage==='rev')shown();K.note=null;if(id!==rec){rec=id;pair=false;zoom=1;chip=null;acadSay(kit,R().say+' ω '+acadFx(S().w,2));}
    ups.forEach(function(f){f();});K.dirty=true;};
  ['m','b','o'].forEach(function(id){ups.push(acadToggle(K,'mm-ft-'+id,{get:function(){return rec===id;},set:function(){pick(id);}}));});
  acadPress(K,'mm-ft-w-dn',function(){set(S().w-0.05);told();},'תדירות נמוכה יותר');
  acadPress(K,'mm-ft-w-up',function(){set(S().w+0.05);told();},'תדירות גבוהה יותר');
  var mark=function(){
    if(stage==='rev')shown();
    var s=S(),w=s.w,q,t=null,z=acadFx(ang(R().F(w)),1)+'°',ws=acadFx(w,2),b0=kit.solved(0),b1=kit.solved(1);K.note=null;
    var had=s.mk.indexOf(w)>=0;s.mk=s.mk.filter(function(v){return v!==w;}).concat(w).slice(-2);                  // a mark made again is the newer one
    if(had){acadNote(K,kit,'כאן כבר יש סימן');return;}
    q=between();
    kit.check({rec:rec,w:w,m:q});
    if(rec==='o')t=Math.abs(w-12)<=0.1+E?{text:'סימנתם '+ws+': הזווית '+z,state:'ok'}
      :b1?{text:'סימנתם '+ws+': הזווית '+z,state:'info'}
      :Math.abs(w-10.6)<=0.15+E?{text:'זה השיא. בריסון חזק הוא אינו ב־ω₀',state:'todo'}
      :Math.abs(w-11.3)<=0.1+E?{text:'כך היא מתנדנדת בשמן. בלי שמן היא מהירה יותר',alt:'כך היא מתנדנדת בתוך השמן, לא בלעדיו',state:'todo'}
      :{text:ws+' אינו ω₀. הזווית שם '+z,state:'todo'};
    else{
      var no=rec==='b'&&!b0?'todo':'info';
      t=!q?{text:'סימן אחד, ב־'+ws+'. חסר השני',state:'info'}
        :q.two?{text:'הסימנים על שתי פסגות. צריך שניהם על אותה פסגה',alt:'הסימנים על שתי פסגות שונות',state:no}
        :q.side?{text:'שני הסימנים בצד אחד של הפסגה',state:no}
        :!half(q)?{text:'גובה הסימנים: '+q.p[0]+'% ו־'+q.p[1]+'%. חצי הגובה הוא 50%',alt:q.p[0]+'% ו־'+q.p[1]+'%. חצי הגובה הוא 50%',state:no}
        :rec==='b'&&q.at>14?{text:'הרוחב '+q.wide.t+': התנודה הזאת דועכת לפי e בתוך '+q.sec.t+' שניות',alt:'הרוחב '+q.wide.t+': דועכת לפי e בתוך '+q.sec.t+' שניות',state:'ok'}
        :{text:'הרוחב '+q.wide.t+': התנודה הזאת דועכת לפי e בתוך '+q.sec.t+' שניות',alt:'הרוחב '+q.wide.t+': דועכת לפי e בתוך '+q.sec.t+' שניות',state:no};}
    chip=t;if(t.state!=='ok'||(rec==='o'?b1:b0))acadSay(kit,t.text);K.dirty=true;};
  acadBtn(K,'mm-ft-mark',mark);

  // ── the taps: four of them in 4 s, and then the verdict ──
  var TT=function(){return acadV(DT,2);};
  var stop=function(){run=null;};
  var judge=function(){
    var T=ran,v=swing(T),was=kit.solved(2);if(!was&&T>=4-E&&v.v>=1.2-E)setWhy(whyT(T));
    kit.check({T:T,v:v.v});
    var no=kit.solved(2)?'info':'todo';
    chip=v.v>=1.2-E?T>=4-E?{text:'פי '+v.t+' מאשר אחרי נקישה אחת',state:'ok'}
        :{text:'פי '+v.t+', אבל בין נקישה לנקישה צריכות לעבור 4 שניות לפחות',alt:'פי '+v.t+', אבל צריך 4 שניות לפחות',state:no}
      :v.v<1?{text:'פי '+v.t+': הנקישות מפריעות זו לזו',state:no}:{text:'פי '+v.t+'. אפשר יותר',state:no};
    if(chip.state!=='ok'||was)acadSay(kit,chip.text);K.dirty=true;};
  var arrive=function(){stop();ran=TT();judge();};
  var tapT=function(){if(ran==null&&!run&&!chip)return;stop();ran=null;chip=null;K.note=null;K.dirty=true;};
  (function(e){if(e)e.addEventListener('input',function(){if(K.host&&K.host._simReplay)return;tapT();});})(document.getElementById('inp-'+DT));
  acadNudge(K,DT,{dn:'פחות זמן בין נקישה לנקישה',up:'יותר זמן בין נקישה לנקישה'});
  var goB=acadRunBtn(K,'mm-ft-go',function(){return {state:run?'run':'',skip:arrive};},{run:'הקישו',skip:'⏭ לסוף',go:function(){ran=null;chip=null;K.note=null;if(K.rm)arrive();else run={t:0};}});

  acadKeys(K,kit,function(e){
    var h={ArrowRight:1,ArrowLeft:-1}[e.key]||0;
    if(tab==='k'){
      if(e.key==='Enter'){if(!e.repeat)goB.press();return true;}
      if(!h)return false;
      acadSetSlider(DT,Math.max(2,Math.min(5,TT()+h*(e.shiftKey?0.2:0.02))),2);tapT();acadSay(kit,'T '+acadFx(TT(),2)+' s');return true;}
    if(G.shut){if(!h&&e.key!=='Enter')return false;if(!e.repeat)G.tell();return true;}
    if(stage==='rev'){if(!h&&e.key!=='Enter')return false;shown();return true;}
    if(e.key==='Enter'){if(!e.repeat)mark();return true;}
    if(!h)return false;
    set(S().w+h*(e.shiftKey?0.5:0.05));told();return true;});

  if(!K.kept)acadSetSlider(DT,2,2);
  G.ask({q:'הקלטתם מסה שקיבלה נקישה: היא מתחילה חזק ודועכת. עכשיו משמיעים את ההקלטה מהסוף להתחלה: התנודה גדלה לאט, ונפסקת בבת אחת. מה יקרה לעקומה |F|²?',
    opts:['היא תתרחב, כי הפסקה פתאומית עשויה מהרבה צלילים','היא לא תשתנה כלל','היא תתהפך: שקע במקום פסגה','היא תזוז אל תדירויות נמוכות יותר'],correct:1,
    why:'כל F הופכת לצמודה שלה: אותו אורך, זווית הפוכה. גם ההקלטה המקורית מתחילה בבת אחת, ולכן שתיהן רחבות באותה מידה. |F|² אומר ממה עשוי האות. מה קדם למה כתוב רק בזוויות.'});
  if(!G.shut&&stage==='ask'){stage='free';pair=true;zoom=0;}                    // the screen was turned in the middle of the reveal: its end
  rows();
  K.keep({get tab(){return tab;},get stage(){return stage==='free';},get rec(){return rec;},get pair(){return pair;},get st(){return st;},get chip(){return chip;},get ran(){return ran;},get why(){return MS[2].why;},get mid(){return !!run;}});
  if(kept.mid)setTimeout(function(){if(acadAlive(K)&&tab==='k')arrive();},0);

  // ── the places ──
  var x0=16,x1=W-16,E0=H-36,yD=E0-21,HALF=2,yA=yD-96,ST={x:6,y:E0,w:W-12,h:30},BOX={x:6,y:52,w:W-12,h:yA-60-34-52},HY=yA-74;
  var axis=function(){var r=R();return acadFrameRect(K,x0,yA-60,x1,yA,r.lo,r.hi,0,r.top);};
  var dial=function(w){return acadFrameRect(K,x0,yD-66,x1,yD,w-HALF,w+HALF,0,R().top);};
  var free=function(){return tab==='r'&&stage==='free';};
  var onDial=function(p){return free()&&p.y>=yD-70&&p.y<=yD+6;},onAxis=function(p){return free()&&p.y>=HY-22&&p.y<yA+22;},onLine=function(p){return onAxis(p)&&Math.abs(p.x-axis().X(S().w))<=K.hitR;};
  var w0=0,p0=0;
  simDrag(canvas,K.dpr,{hit:function(p){return onLine(p)&&p.y<HY+K.hitR;},pad:function(p){return onDial(p)||onAxis(p);},
    down:function(p){moved=false;w0=S().w;p0=p.x;hold=onDial(p)?2:onLine(p)?1:onAxis(p)?3:0;if(hold)canvas.style.cursor='grabbing';},
    move:function(p){if(!hold||!free())return;moved=true;var k=(x1-x0);
      set(hold===2?w0-(p.x-p0)*2*HALF/k:hold===1?w0+(p.x-p0)*(R().hi-R().lo)/k:axis().Xinv(p.x));},
    up:function(){if(hold&&moved)told();hold=0;K.dirty=true;}});
  canvas.addEventListener('mousemove',function(e){if(!hold){var p=simPointerXY(canvas,K.dpr,e);canvas.style.cursor=onAxis(p)||onDial(p)?'grab':'default';}});
  // a tap: on the axis the line comes there; before the answer it asks for the answer; during the reveal it goes to its end
  canvas.addEventListener('click',function(e){
    if(K.host&&K.host._simReplay||tab!=='r')return;
    if(G.shut){G.tell();return;}if(stage==='rev'){shown();return;}
    var p=simPointerXY(canvas,K.dpr,e);if(moved){moved=false;return;}
    if(onAxis(p)&&!onLine(p)){set(axis().Xinv(p.x));told();}});

  // ── drawing: small parts ──
  var ln=function(p,col,lw,o){o=o||{};ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineJoin=ctx.lineCap='round';if(o.al!=null)ctx.globalAlpha=o.al;if(o.dash){ctx.setLineDash(o.dash);ctx.lineCap='butt';}
    ctx.beginPath();p.forEach(function(q,i){if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.restore();};
  var tx=function(t,x,y,al,col,o){return acadText(K,t,x,y,Object.assign({sz:tk,align:al,col:col||C.INK2},o||{}));};
  var frame=function(P){ctx.save();acadRR(ctx,P.x0,P.y0,P.x1-P.x0,P.y1-P.y0,4);ctx.fillStyle='rgba(148,163,184,.05)';ctx.fill();ctx.strokeStyle=C.EDGE;ctx.lineWidth=1;ctx.stroke();ctx.restore();};
  var plate=function(t,x,y,al,col,bold){var w=acadMeasure(K,t,tk,bold)+6,a=al==='right'?x-w:al==='center'?x-w/2:x;ctx.save();acadRR(ctx,a,y-tk,w,tk+4,3);ctx.fillStyle=C.PLATE;ctx.fill();ctx.restore();tx(t,a+w/2,y-1,'center',col,{bold:bold});};
  // a recording over [a, b] of x; backwards, it ends at the right end
  var wave=function(r,xa,xb,ym,hh,back,col){
    var n=Math.max(60,Math.round((xb-xa)*2)),p=[],i;for(i=0;i<=n;i++)p.push([xa+(xb-xa)*i/n,ym-hh*r.f(r.L*(back?1-i/n:i/n))/r.big]);
    ln([[xa,ym],[xb,ym]],C.GRID,1);ln(p,col,1.4);};
  var ticks=function(P,L,yb){ln([[P.x0,P.y1],[P.x1,P.y1]],C.AXIS,1.2);L.forEach(function(v){ln([[P.X(v),P.y1],[P.X(v),P.y1+4]],C.AXIS,1.2);tx(String(v),P.X(v),yb||P.y1+16,'center');});};
  var paths=function(P,p,n,col){var o=[];for(var i=0;i<=n;i++)o.push([P.X(p[i][0]),P.Y(p[i][1])]);ln(o,col,1.7);return o[n];};

  // ── the prediction: the recording, the same one backwards, and the curve of the first ──
  var drawAsk=function(){
    var r=REC.m,h=Math.min(46,(E0-210)/4.6),y1=26+h,y2=y1+2*h+30,P=acadFrameRect(K,x0,y2+h+34,x1,E0-26,0,25,0,r.top);
    tx('ההקלטה',W/2,16,'center',C.APPROX,{maxW:W-24});wave(r,x0,x1,y1,h,false,C.APPROX);
    tx('אותה הקלטה, מהסוף להתחלה',W/2,y2-h-6,'center',C.INK,{maxW:W-24});wave(r,x0,x1,y2,h,true,C.INK);
    tx('העקומה |F|² של ההקלטה, לפי התדירות (rad/s)',W/2,P.y0-9,'center',C.EXACT,{maxW:W-24,alt:'העקומה |F|² של ההקלטה'});
    ticks(P,r.t);acadCurve(K,P,function(w){return pw(r,w);},{col:C.EXACT,step:0.5,lw:2});
    acadStatus(K,ST,{text:'ומה תהיה העקומה של ההקלטה ההפוכה?'});
    acadModel(kit,kit.m('F(ω) = ∫ f e^{−iωt} dt'));
    kit.label('שתי רצועות. בראשונה תנודה שמתחילה חזק ודועכת. בשנייה אותה תנודה מהסוף להתחלה: היא גדלה, ונפסקת בבת אחת. מתחתיהן העקומה של הראשונה, עם פסגה אחת.');};

  // ── the recording, the walk, the axis that the line paints, and the close-up ──
  var strip=function(r,two,u){
    var ym=19,m=W/2;
    if(!two){wave(r,x0,x1,ym,13,false,C.APPROX);for(var i=0;i<=r.L;i++)ln([[x0+(x1-x0)*i/r.L,33],[x0+(x1-x0)*i/r.L,36]],C.AXIS,1);
      tx('0',x0,47,'left');tx(r.L+' s',x1,47,'right');tx('ההקלטה',W/2,47,'center',C.APPROX);return;}
    wave(r,x0,m,ym,13,true,C.INK);wave(r,m,x1,ym,13,false,C.APPROX);ln([[m,5],[m,36]],C.AXIS,1.2);
    tx('\u2212'+r.L+' s',x0,47,'left');tx('0',m,47,'center');tx(r.L+' s',x1,47,'right');
    tx('מהסוף להתחלה',(x0+m)/2+8,47,'center',C.INK,{maxW:(m-x0)-50,keep:true});tx('ההקלטה',(m+x1)/2-4,47,'center',C.APPROX);
    if(u!=null)[x0,m].forEach(function(a){var x=a+(m-x0)*u;ln([[x,5],[x,34]],C.PROBE,1.6);});};
  var plane=function(r,w,two,u){
    var mix=function(a,b,x){x=acadEase(x);return [a[0]+(b[0]-a[0])*x,a[1]+(b[1]-a[1])*x];};
    var im=stage==='rev'?mix(ALLR,TWO,(rev-RUN)/(BACK-RUN)):two?TWO:zoom<1?mix(TWO,r.im,zoom):r.im,F=r.F(w),n=u==null?STEPS:Math.round(STEPS*u);
    var P=acadPlane(K,BOX,{re:[-r.re,r.re],im:im,ticksRe:r.k,ticksIm:r.k,labelsRe:r.kl,labelsIm:im[0]<=r.kl[0]?[r.kl[0]]:[],grid:true}),o=[P.X(0),P.Y(0)],d=ang(F);
    var draw=function(back){
      var p=walk(r,w,back),q=u==null?[F[0],back?-F[1]:F[1]]:p[n],t=r.L*(n/STEPS-(back?1:0)),e;
      acadArrow(K,o[0],o[1],P.X(q[0]),P.Y(q[1]),back?C.INK:C.EXACT,{lw:2.6,dash:back?[5,4]:null});e=paths(P,p,n,back?C.INK:C.APPROX);
      if(u!=null&&u<1){var a=-w*t;ln([e,[e[0]+13*Math.cos(a),e[1]-13*Math.sin(a)]],C.PROBE,2);ctx.fillStyle=C.PROBE;ctx.beginPath();ctx.arc(e[0],e[1],2.6,0,PI2);ctx.fill();}};
    if(stage==='rev'&&rev<BACK){[1,0].forEach(function(b){acadArrow(K,o[0],o[1],P.X(F[0]),P.Y(b?-F[1]:F[1]),b?C.INK:C.EXACT,{lw:2.6,dash:b?[5,4]:null});});}
    else{if(two)draw(true);draw(false);}
    // the angle, from the real axis, and its number
    if(u==null){
      var arc=function(s,col){if(Math.abs(d)<3)return;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(o[0],o[1],17,0,-s*d*RAD,s*d>0);ctx.stroke();ctx.restore();};
      var wide=BOX.x+BOX.w-P.x1>100,X=wide?P.x1+14:BOX.x+BOX.w-10,al=wide?'left':'right';arc(1,C.EXACT);
      if(two){arc(-1,C.INK);tx('+'+acadFx(-d,1)+'°',X,BOX.y+18,al,C.INK,{bold:true});tx(acadFx(d,1)+'°',X,BOX.y+BOX.h-9,al,C.EXACT,{bold:true});}
      else tx('זווית '+acadFx(d,1)+'°',X,BOX.y+18,al,C.EXACT,{bold:true});}
    return P;};
  var marks=function(P,q,pct){
    S().mk.forEach(function(m){if(m<P.o.xmin-E||m>P.o.xmax+E)return;ln([[P.X(m),P.y0+(pct?2:0)],[P.X(m),P.y1]],C.APPROX,1.8);
      if(pct&&q){var i=m===q.a?0:1,s=i?1:-1,x=P.X(m),w=acadMeasure(K,q.p[i]+'%',tk,true)+12;if(x+s*w<4||x+s*w>W-4)s=-s;
        var high=Math.max(pw(R(),P.Xinv(x)),pw(R(),P.Xinv(x+s*w))),yb=P.Y(high)<P.y0+tk+8?P.y1-5:P.y0+tk+1;plate(q.p[i]+'%',x+s*4,yb,s>0?'left':'right',C.APPROX,true);}});};
  var drawR=function(){
    var r=R(),s=S(),w=lineAt(),two=pair,rv=stage==='rev',u=rv&&rev>=BACK?(rev-BACK)/(END-BACK):null,F=r.F(w),q=rv?null:between(),f=function(v){return pw(r,v);};
    strip(r,two,u);var P=plane(r,w,two,u),A=axis(),D=dial(w);
    // the axis: the 4 rad/s of the close-up, what was painted, the second curve on it
    ctx.save();ctx.fillStyle='rgba(6,182,212,.12)';var a=A.X(Math.max(r.lo,w-HALF)),b=A.X(Math.min(r.hi,w+HALF));ctx.fillRect(a,A.y0,b-a,A.y1-A.y0);ctx.restore();
    ticks(A,r.t);
    var from2=rv?rev<RUN?w:0:0,paint=function(Q,step){
      var lo=Math.max(s.a,Q.o.xmin),hi=Math.min(s.b,Q.o.xmax);if(hi-lo>E)acadCurve(K,Q,f,{col:C.EXACT,step:step,lw:2.2,from:lo,to:hi,chevrons:false});
      if(two){lo=Math.max(from2,Q.o.xmin);hi=Math.min(25,Q.o.xmax);if(hi-lo>E)acadCurve(K,Q,f,{col:C.INK,step:step,lw:2.2,dash:[6,6],from:lo,to:hi,chevrons:false});}};
    paint(A,0.5);marks(A,q,true);
    ln([[A.X(w),HY],[A.X(w),A.y1]],C.PROBE,2);acadHandle(K,A.X(w),HY,C.PROBE,{active:hold===1||hold===3,focus:K.kbdFocus()&&!rv});
    var dot=function(Q){ctx.save();ctx.fillStyle=C.BG;ctx.beginPath();ctx.arc(Q.X(w),Q.Y(f(w)),4.6,0,PI2);ctx.fill();ctx.fillStyle=C.EXACT;ctx.beginPath();ctx.arc(Q.X(w),Q.Y(f(w)),3.4,0,PI2);ctx.fill();ctx.restore();};dot(A);
    // the number of the line, at the end that the handle leaves free; the name of the curve at the other
    var right=A.X(w)<W-150,ws='ω = '+acadFx(w,2)+' rad/s';
    tx(ws,right?x1:x0,HY+5,right?'right':'left',C.PROBE,{bold:true,sz:K.sz.label});
    if(A.X(w)>x0+52&&right)tx('|F|²',x0,HY+5,'left',C.EXACT,{bold:true});
    // the close-up: the line stands, the curve is pulled under it
    frame(D);D.clip(function(){
      paint(D,1);marks(D,null,false);
      [r.lo,r.hi].forEach(function(v){if(Math.abs(v-w)<HALF)ln([[D.X(v),D.y0],[D.X(v),D.y1]],C.AXIS,1.2,{dash:[3,3]});});});
    var m=(D.x0+D.x1)/2;ln([[m,D.y0],[m,D.y1]],C.PROBE,2);[-1,1].forEach(function(e){var c=[[m+e*7,D.y0+8],[m+e*12,D.y0+13],[m+e*7,D.y0+18]];ln(c,C.BG,5);ln(c,hold===2?C.INK:C.PROBE,2);});dot(D);
    tx('מקרוב',K.rtl?x1:x0,yD+15,K.rtl?'right':'left');
    if(q){var w1=Math.min(150,(W-92)/2),c1={x:K.rtl?x1-60-w1:x0+52,w:w1+8},c2={x:K.rtl?c1.x-w1:c1.x+w1,w:w1+8};
      acadRow(K,c1,yD+15,{key:'הרוחב',val:q.wide.t+(w1<115?'':' rad/s'),keySz:tk,valSz:tk,valCol:C.APPROX});acadRow(K,c2,yD+15,{key:'2/רוחב',val:q.sec.t+' s',keySz:tk,valSz:tk,valCol:C.APPROX});}
    acadStatus(K,ST,{chip:rv?null:chip||(two?{text:'שתי ההקלטות: אותה עקומה, זוויות הפוכות',alt:'אותה עקומה, זוויות הפוכות',state:'info'}:null),hint:'\u2066←→\u2069 מזיזים את הקו · \u2066Enter\u2069 מסמן',
      text:!rv?'גררו את הקו: העקומה מצטיירת במקום שעברתם':rev<BACK?'הקו מצייר את העקומה של ההקלטה ההפוכה':'המסלול של כל הקלטה נבנה, רגע אחר רגע',alt:rv?null:'גררו את הקו על הציר'});
    var L=acadFx(len(F),r.d),d=acadFx(ang(F),1)+'°';
    if(!rv){
      acadModel(kit,kit.m(W<350?'F = ∫f e^{−iωt}dt':'F(ω) = ∫ f e^{−iωt} dt')+' · '+kit.m('|F| = '+L)+' · '+kit.m(d));
      var say=two?'שתי הקלטות של אותה מסה, האחת מהסוף להתחלה. ב־ω 9.00 המסלולים מסתיימים בתמונת ראי: אורך '+L+', זוויות '+d+' ו־+'+acadFx(-ang(F),1)+'°. לשתיהן אותה עקומה.'
        :'ω '+acadFx(w,2)+' rad/s. אורך החץ F הוא '+L+', והזווית שלו '+d+'.';
      kit.label(say+(s.mk.length?' סימנים ב־'+s.mk.slice().sort(function(a,b){return a-b;}).map(function(v){return acadFx(v,2);}).join(', ')+'.':'')+(q?' הרוחב '+q.wide.t+'.':''));}
    last={tab:'r',stage:stage,shut:G.shut,rec:rec,pair:two,w:w,F:F,len:L,ang:acadFx(ang(F),1),painted:[s.a,s.b],mk:s.mk,q:q&&{wide:q.wide.t,sec:q.sec.t,p:q.p,two:q.two,side:q.side,at:q.at},half:half(q),
      line:[A.X(w),HY],frame:[A.x0,A.y0,A.x1,A.y1],range:[r.lo,r.hi],perRad:(D.x1-D.x0)/(2*HALF),dial:[m,(D.y0+D.y1)/2],box:[P.x0,P.y0,P.x1,P.y1],s:P.s,rev:rv?rev:null,ends:rv?null:[walk(r,w,false)[STEPS]].concat(two?[walk(r,w,true)[STEPS]]:[])};};

  // ── the taps ──
  var drawK=function(){
    var T=TT(),u=run?run.t/4:ran!=null?1:0,Q=acadFrameRect(K,x0,26,x1,Math.round(H*0.29),0,20,-2.35,2.35),P=acadFrameRect(K,x0,Q.y1+56,x1,E0-24,5,15,0,0.172),z=rest(T),i,n,N0=near(T),v=ran!=null&&!run?swing(ran):null,yes=v&&ran>=4-E&&v.v>=1.2-E;
    tx('התנועה אחרי הרבה נקישות, פעם בכל T',W/2,15,'center',C.INK2,{maxW:W-24,alt:'אחרי הרבה נקישות, פעם בכל T'});
    frame(Q);if(u>0)ln([[x0,Q.Y(0)],[x1,Q.Y(0)]],C.GRID,1);
    [1,-1].forEach(function(s){ln([[x0,Q.Y(s)],[x1,Q.Y(s)]],C.INK2,1.2,{dash:[4,4]});});
    if(u>0){var end=4*T*u,p=[],m=Math.ceil(end/20*(x1-x0)*2),t,k,s,e;
      for(i=0;i<=m;i++){t=end*i/m;k=Math.min(3,Math.floor(t/T+E));s=t-k*T;e=Math.exp(-G0*s);p.push([Q.X(t),Q.Y(e*(z[0]*Math.sin(W1*s)+z[1]*Math.cos(W1*s)))]);}
      ln(p,C.EXACT,1.5);}
    else tx('לחצו ״הקישו״, והתנועה תצויר כאן',W/2,Q.Y(0)+tk*0.36,'center',C.INK3,{maxW:x1-x0-20});
    for(i=0;i<4;i++){var on=!u||4*u>=i;acadArrow(K,Q.X(i*T),Q.y1-1,Q.X(i*T),Q.y1-23,C.APPROX,{lw:2.8,alpha:on&&u?1:0.6});}
    [0,5,10,15,20].forEach(function(t){tx(t?t+(t===20?' s':''):'0',Q.X(t),Q.y1+15,t===0?'left':t===20?'right':'center');});
    // the reading waits for the taps
    acadRow(K,{x:x0-8,w:x1-x0+16},Q.y1+38,{mark:'dash',markCol:C.INK2,key:v?'אחרי כל נקישה, לעומת נקישה אחת':'התנודה אחרי נקישה אחת',alt:v?'לעומת נקישה אחת':'אחרי נקישה אחת',keySz:tk,val:v?'פי '+v.t:null,valCol:yes?C.OK:C.INK});
    // the curve of one tap, and the lines that stand on it
    ticks(P,[5,7,9,11,13,15]);tx('|X|²',x0+2,P.y0+tk,'left',C.EXACT,{bold:true});tx('rad/s',x1-2,P.y0+tk,'right');
    acadCurve(K,P,X2,{col:C.EXACT,step:0.5,lw:2});
    var L=[];for(n=Math.ceil(5*T/PI2-E);n*PI2/T<=15+E;n++){var w=n*PI2/T,x=P.X(w),y=P.Y(X2(w)),hot=yes&&n===N0;L.push([n,w]);
      ln([[x,P.y1],[x,y]],hot?C.OK:C.APPROX,hot?3:2.2);ctx.fillStyle=hot?C.OK:C.APPROX;ctx.beginPath();ctx.arc(x,y,3.6,0,PI2);ctx.fill();if(hot)plate('n = '+n,x+(x>P.X(10)?9:-9),y+tk+6,x>P.X(10)?'left':'right',C.OK,true);}
    acadStatus(K,ST,{chip:run?null:chip,hint:'\u2066←→\u2069 משנים את T · \u2066Enter\u2069 מקיש',text:run?'':'הקווים של הטור, על העקומה של נקישה אחת',alt:'הקווים, על העקומה של נקישה אחת'});
    acadModel(kit,kit.m('ωₙ = 2πn/T = '+acadFx(PI2/T,2)+'n rad/s'));
    kit.label('ציר תדירות מ־5 עד 15 rad/s, ועליו העקומה של נקישה אחת, עם פסגה ב־10. נקישה בכל '+acadFx(T,2)+' s. הקווים עומדים ב־'+L.map(function(q){return acadFx(q[1],2);}).join(', ')+'.'+(v?' אחרי כל נקישה המסה מתנודדת פי '+v.t+' מאשר אחרי נקישה אחת.':''));
    last={tab:'k',stage:stage,shut:G.shut,T:T,going:!!run,ran:ran,v:v&&v.t,lines:L,near:N0,frame:[P.x0,P.y0,P.x1,P.y1],strip:[Q.x0,Q.y0,Q.x1,Q.y1]};};
  var draw=function(){
    acadFrame(K);
    if(tab==='k')drawK();else if(stage==='ask'){drawAsk();last={tab:'r',stage:'ask',shut:true};}else drawR();
    last.chip=run||stage==='rev'?null:chip;last.note=K.note&&performance.now()<K.note.until?K.note.text:null;last.W=W;last.H=H;};
  canvas._probe=function(){return JSON.parse(JSON.stringify(last));};
  acadLoop(K,draw,function(dt){
    var on=false;
    if(stage==='rev'){on=true;rev+=dt;if(rev>=END)shown();}
    if(run){on=true;run.t+=dt;if(run.t>=4)arrive();}
    if(!pair&&zoom<1){on=true;zoom=Math.min(1,zoom+dt/0.5);}
    return on;});
};
ACAD_CTRL['mm-fourier-transform']=function(){
  return rng('mm-ft-t',2,5,2,0.02,'T, הזמן בין נקישה לנקישה',' s')+btn('mm-ft-t-dn','\u2066T \u2212\u2069','btn-secondary')+btn('mm-ft-t-up','\u2066T +\u2069','btn-secondary')+btn('mm-ft-go','הקישו','btn-primary')+
    '<div id="mm-ft-recs" role="group" aria-label="הקלטה" style="display:none;gap:8px;flex:1 1 290px;max-width:360px">'+                  // a row of its own on a phone
    [btn('mm-ft-m','מסה','btn-secondary'),btn('mm-ft-b','גשר','btn-secondary'),btn('mm-ft-o','שמן','btn-secondary')].map(function(b){return b.replace('<button ','<button style="flex:1 1 0;min-width:0;justify-content:center" ');}).join('')+'</div>'+
    btn('mm-ft-w-dn','\u2066ω \u2212\u2069','btn-secondary')+btn('mm-ft-w-up','\u2066ω +\u2069','btn-secondary')+btn('mm-ft-mark','סמנו כאן','btn-primary');
};
