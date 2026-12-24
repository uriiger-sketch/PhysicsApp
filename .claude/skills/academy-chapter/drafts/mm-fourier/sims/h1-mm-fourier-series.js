// ── mm-fourier.mm-fourier-series: six tones, a jump, a plucked string (blueprint §1, chapter H) ──
// ״צלילים״: six bars, b₁ to b₆, 100 px for 1.0, and their sum over two periods. The period is that of every bar that is not 0.
// ״קפיצה״: the first N odd tones of a wave that goes from −1 to 1 along a straight line in the share τ of T: tone n of the square wave
// times sin x/x, x = nπτ/T. The overshoot is (top − 1)/2, in percent of the jump, judged as it is printed. The close-up is ×4 in both directions.
// ״מיתר״: 60 cm, plucked at p: Aₙ = sin(nπp/60)/n², n = 1 … 12. A finger at q weakens tone n by e^(−25 sin²(nπq/60)); the lowest tone left has
// at least a fifth of the strongest; under 0.004 the string is silent. A pluck is judged when the finger has done its work, 1.4 s after it.
// The prediction's experiment is tab ״קפיצה״; until it is answered that tab has no slider and no number.
SIM_PACE['mm-fourier-series']=1;                                // tones that are added one by one, a string that swings
ACAD_SIMS['mm-fourier-series']=function(canvas){
  var w0=canvas.offsetWidth||(canvas.parentElement&&canvas.parentElement.offsetWidth)||720,lay=w0<680,low=w0<354&&window.innerHeight<700;   // the phone's layout below 680 px; low: a shorter picture, so that the dock shrinks it less
  var K=acadCanvas(canvas,lay?446:430,low?400:446),c=K.ctx,C=ACAD_C,W=K.W,H=K.H,tk=K.sz.tick,kept=K.kept||{},PI=Math.PI,TP=2*PI;
  var SN='mm-fs-n',ST='mm-fs-tau',BARS=['mm-fs-b-dn','mm-fs-b-up','mm-fs-play','mm-fs-0'],HAND=['mm-fs-h-dn','mm-fs-h-up','mm-fs-touch','mm-fs-pluck'],LEN=6,SOFT=1.4;
  // stage: 0 the learner's own, 1 the tones are being added, 2 their end, until the first touch
  var tab=kept.tab||'j',stage=kept.stage?2:0,b=(kept.b||[1,0,0,0,0,0]).slice(),cur=kept.cur||0,p=kept.p||30,q=kept.q||40,on=!!kept.on,sel=kept.sel||0,ran=!!kept.ran;
  var tried=kept.tried||{b:false,j:false},okHold=kept.okHold==null?null:kept.okHold,revN=4,rt=0,run=null,judged=ran,hold=-1,gx=0,gy=0,visit=false,last={},dbg=null,PX={};
  var fresh=function(v){return Math.round(v*10)/10||0;};

  // ── the six bars ──
  var gcd=function(a,d){return d?gcd(d,a%d):a;};
  var bars=function(){var o={n:0,g:0,weak:0};b.forEach(function(v,i){if(!v)return;o.n++;o.g=gcd(i+1,o.g);if(Math.abs(v)<0.2-1e-9&&!o.weak)o.weak=i+1;});return o;};
  var sum=function(x){var y=0;for(var i=0;i<6;i++)if(b[i])y+=b[i]*Math.sin(TP*(i+1)*x);return y;};
  // ── the wave with a jump, or with a passage: computed once for each N and τ ──
  var WM={},wave=function(N,tau){
    var key=N+'/'+tau;if(WM[key])return WM[key];
    var a=[],k,t=tau/100;for(k=0;k<N;k++){var n=2*k+1,x=n*PI*t;a.push(4/(PI*n)*(x?Math.sin(x)/x:1));}
    var f=function(x){for(var y=0,k=0;k<N;k++)y+=a[k]*Math.sin(TP*(2*k+1)*x);return y;},M=40*N,m=-9,at=0,h=0.25/M,v,i;
    for(i=0;i<=M;i++){v=f(h*i);if(v>m){m=v;at=h*i;}}
    while(h>1e-6){[at-h,at+h].forEach(function(z){if(z>=0&&z<=0.25&&(v=f(z))>m){m=v;at=z;}});h/=2;}
    return WM[key]={f:f,top:m,at:at,over:acadFx(100*(m-1)/2,1)};};
  var fewest=function(tau){for(var N=1;N<=20;N++)if(parseFloat(wave(N,tau).over)<=2)return N;return 99;};
  var tones=function(){return G.shut?4:stage===1?revN:Math.round(acadV(SN,4));},pass=function(){return G.shut||stage===1?0:acadV(ST,0);};
  // ── the string: what a pluck at p wakes and what a finger at q leaves; env: the farthest that each point goes; the pluck is 1 high ──
  var SM=null,SI=[],CO=[];(function(){for(var n=0;n<=12;n++){SI[n]=[];CO[n]=[];for(var i=0;i<=120;i++)SI[n].push(Math.sin(n*PI*i/120));for(i=0;i<=60;i++)CO[n].push(Math.cos(n*PI*i/60));}})();
  var string=function(){
    var key=p+'/'+(on?q:0);if(SM&&SM.key===key)return SM;
    var s={key:key,raw:[0],a:[0],r1:0,m:0,low:0,left:0,env:[],top:0,c:2/(PI*PI*(p/60)*(1-p/60))},n,i,j,y,best=0;
    for(n=1;n<=12;n++){var u=Math.sin(n*PI*q/60),e=on?Math.exp(-25*u*u):1,A=Math.sin(n*PI*p/60)/n/n;s.raw.push(A);s.a.push(A*e);s.r1=Math.max(s.r1,Math.abs(A));s.m=Math.max(s.m,Math.abs(A*e));if(e/n/n>best){best=e/n/n;s.left=n;}}
    s.mute=s.m<0.004;if(!s.mute)for(n=12;n;n--)if(Math.abs(s.a[n])>=0.2*s.m)s.low=n;
    for(i=0;i<=120;i++){var far=0;for(j=0;j<=60;j++){y=0;for(n=1;n<=12;n++)y+=s.a[n]*SI[n][i]*CO[n][j];far=Math.max(far,Math.abs(y));}s.env.push(far);s.top=Math.max(s.top,far);}
    s.times=1/(s.c*s.top);s.stands=Math.abs(Math.sin(s.left*PI*p/60))<0.1;return SM=s;};

  var now=function(){
    var N=tones(),tau=pass(),w=tab==='j'?wave(N,tau):null,o=bars(),s=tab==='m'&&ran?string():null;
    return {tab:tab,shut:G.shut,stage:stage,b:b,n:o.n,g:o.g,weak:o.weak,N:N,tau:tau,w:w,over:w?w.over:null,need:w&&tau===2.5?fewest(2.5):0,on:on,p:p,q:q,ran:!!s,s:s,low:s?s.low:0};};
  var done=[
    function(z){return z.tab==='b'&&!z.b[0]&&z.n>1&&z.g===1&&!z.weak;},
    function(z){return z.tab==='j'&&!z.shut&&z.stage!==1&&z.tau===2.5&&z.N===z.need;},
    function(z){return z.tab==='m'&&z.ran&&z.on&&z.q>=15&&z.q<=45&&z.low===5;}];
  var kit=simKit(canvas,{missions:[
    {id:'hidden',
     text:'בלשונית ״צלילים״: בנו גל שחוזר על עצמו רק אחרי <span class="ltr-run nb">T</span> שלם, בלי להשתמש בצליל 1.',
     hint:'צליל 2 חוזר אחרי <span class="ltr-run nb">T/2</span>, וצליל 3 אחרי <span class="ltr-run nb">T/3</span>. מתי שניהם חוזרים יחד?',
     why:'לבדו כל אחד מהצלילים חוזר מהר יותר, אבל יחד הם נפגשים רק אחרי <span class="ltr-run nb">T</span> שלם. לכן <span class="ltr-run nb">ω</span> שייכת למחזור, ולא דווקא לצליל שקיים בו. טלפון ישן אינו מעביר את הצליל הראשון של קול נמוך, ובכל זאת שומעים את הגובה הנכון.',
     done:done[0]},
    {id:'edge',
     text:'בלשונית ״קפיצה״: גל שעובר מ־<span class="ltr-run nb">\u22121</span> ל־1 בתוך 10% מהמחזור מסתפק ב־4 צלילים: החריגה כבר 2.0% או פחות. כמה צלילים לפחות דרושים לגל שעובר פי 4 מהר יותר, בתוך 2.5%?',
     hint:'בדקו קודם מעבר של 5%. פי כמה הוא מהיר יותר, ופי כמה צלילים הוא צריך?',
     why:'מעבר מהיר פי 4 דורש פי 4 צלילים. צליל גבוה חלש פי <span class="ltr-run nb">n</span>, אבל משתנה מהר פי <span class="ltr-run nb">n</span>, ולכן כל צליל מוסיף למעבר בערך אותו שיפוע. ובקפיצה ממש, שעוברת בזמן 0, שום מספר אינו מספיק. קצר בזמן דורש תדירויות גבוהות: בשיעור הרביעי זה יהיה משפט.',
     done:done[1]},
    {id:'fifth',
     text:'בלשונית ״מיתר״: געו במיתר קלות, במקום כלשהו בין 15 ל־45 cm, ופרטו כך שהצליל הנמוך ביותר שנשאר יהיה צליל 5.',
     hint:'מגע עוצר כל צליל שהמיתר נע בו באותה נקודה. איפה עומד צליל 5?',
     why:'הנגיעה משאירה רק את מי שעומד, או כמעט עומד, במקום שבו נגעתם. הפריטה מעוררת רק את מי שנע במקום שבו פרטתם. צליל 5 עומד כל 12 cm. ליד 24 cm הוא כמעט אינו נע, וצלילים 1 עד 4 נעים. גיטריסטים וכנרים מפיקים כך צלילים גבוהים וחלקים, בלי ללחוץ על המיתר.',
     done:done[2]}],
    onSolve:function(i){okHold=i;K.dirty=true;}});

  // ── the verdict: a bar when it is let go, the sliders when they rest, a string when the finger has done its work ──
  var judge=function(){
    var z=now();okHold=null;if(!visit&&tab!=='m')tried[tab]=true;kit.check(z);
    [0,1,2].forEach(function(i){if(okHold==null&&kit.solved(i)&&done[i](z))okHold=i;});
    if(visit)return;var h=chipOf(z);if(h&&!T.on)acadSay(kit,(tab==='b'?sayBar()+'. ':'')+h.text);};
  var verdict=function(){S.touch();S.up();};
  var revEnd=function(){stage=2;revN=20;acadSetSlider(SN,20,0);acadSetSlider(ST,0,1);deck();acadSay(kit,'20 צלילים: החריגה 9.0% מהקפיצה, וצרה פי 5');K.dirty=true;};
  var free=function(){if(stage===2){stage=0;K.dirty=true;}};

  // ── what stands under the picture ──
  var deck=function(){
    var j=tab==='j',f=j&&!G.shut&&stage!==1;
    acadShow([SN,ST],f);acadShow([SN+'-dn',SN+'-up'],f||(j&&G.shut));
    acadShow(BARS,tab==='b');acadShow(HAND,tab==='m');acadDragHint(K,!j);};
  var G=acadGate(K,kit,{ids:[SN],open:function(){
    S.clear();T.stop();okHold=null;K.note=null;if(tab!=='j'){tab='j';tabs.set('mm-fs-tj',true);}
    stage=1;revN=4;rt=0;deck();if(K.rm)revEnd();}});
  var tabs=kit.tabs({label:'צלילים, קפיצה או מיתר',value:'mm-fs-t'+tab,items:[{id:'mm-fs-tb',label:'צלילים'},{id:'mm-fs-tj',label:'קפיצה'},{id:'mm-fs-tm',label:'מיתר'}],
    onChange:function(v){if(K.host&&K.host._simReplay){tabs.set('mm-fs-t'+tab,true);return;}
      S.clear();T.stop();if(stage===1)revEnd();free();if(run!=null)settle();tab=v.slice(-1);okHold=null;K.note=null;hold=-1;deck();visit=true;judge();visit=false;K.dirty=true;}});
  if(kept.N!=null&&!G.shut){acadSetSlider(SN,stage===2?20:kept.N,0);acadSetSlider(ST,kept.tau,1);}
  var S=acadSettle(K,[SN,ST],judge,{off:function(){return tab==='m'||(tab==='j'&&(G.shut||stage===1));}});
  [SN,ST].forEach(function(id){var e=document.getElementById('inp-'+id);if(e)e.addEventListener('input',function(){if(!(K.host&&K.host._simReplay)&&!G.shut&&stage!==1){free();okHold=null;}});});
  acadNudge(K,SN,{dn:'צליל אחד פחות',up:'עוד צליל אחד'});acadNudge(K,ST,{dn:'מעבר קצר יותר, ב־2.5%',up:'מעבר ארוך יותר, ב־2.5%'});

  // ── ״צלילים״: a bar by its head; a tap in its column chooses it for the keys and for − and + ──
  var sayBar=function(){return 'צליל '+(cur+1)+', '+acadFx(b[cur],1);};
  var put=function(v){v=fresh(Math.max(-1,Math.min(1,v)));if(v===b[cur])return false;b[cur]=v;T.stop();okHold=null;K.dirty=true;S.touch();return true;};
  var step=function(k){put(b[cur]+0.1*k);if(tab==='b')acadSay(kit,sayBar());};
  acadPress(K,'mm-fs-b-dn',function(){step(-1);},'העמוד הנבחר למטה ב־0.1');acadPress(K,'mm-fs-b-up',function(){step(1);},'העמוד הנבחר למעלה ב־0.1');
  acadBtn(K,'mm-fs-0',function(){T.stop();S.clear();b=[0,0,0,0,0,0];tried.b=false;okHold=null;K.dirty=true;acadSay(kit,'כל העמודים ב־0');});
  var T=acadTone(K,'mm-fs-play',{run:'השמיעו',on:'מתנגן',tones:function(){return b;},none:function(){acadNote(K,kit,'כל העמודים ב־0, ואין גל להשמיע');}});

  // ── ״מיתר״: two hands. A hand that moves lifts the string back to the pluck; ״פרטו״ lets it go ──
  var sayHand=function(){return sel?(on?'מגע '+q+' cm':'האצבע לא נוגעת במיתר'):'פריטה '+p+' cm';};
  var moved=function(){ran=judged=false;run=null;okHold=null;K.dirty=true;};
  var place=function(v){v=Math.max(1,Math.min(59,Math.round(v)));if(v===(sel?q:p))return;if(sel)q=v;else p=v;if(!sel||on)moved();K.dirty=true;};
  var lift=function(v){if(v===on)return;on=v;moved();togUp();};
  var togUp=acadToggle(K,'mm-fs-touch',{get:function(){return on;},set:function(v){sel=1;on=v;moved();acadSay(kit,sayHand());}});
  acadPress(K,'mm-fs-h-dn',function(){place((sel?q:p)-1);acadSay(kit,sayHand());},'היד הנבחרת שמאלה, ב־1 cm');acadPress(K,'mm-fs-h-up',function(){place((sel?q:p)+1);acadSay(kit,sayHand());},'היד הנבחרת ימינה, ב־1 cm');
  var ruling=function(){if(judged)return;judged=true;judge();};
  var settle=function(){run=null;ruling();K.dirty=true;};      // the end of a run: the string stands, its reach and its tones stay
  var R={get state(){return run!=null?'run':'';},skip:settle};
  var B=acadRunBtn(K,'mm-fs-pluck',R,{run:'פרטו',skip:'⏭ לסוף',go:function(){ran=true;judged=false;okHold=null;K.note=null;run=0;if(K.rm)settle();}});

  // ── the hand on the picture, and the keys ──
  var barAt=function(z,any){var i=Math.floor((z.x-BX)/cw);return i>=0&&i<6&&(any?z.y>YZ-BU-16&&z.y<YZ+BU+32:Math.abs(z.y-BY(b[i]))<=K.hitR)?i:-1;};
  var handAt=function(z){var d=[Math.hypot(z.x-SX(p),z.y-yP),Math.hypot(z.x-SX(q),z.y-(on?yF:yR))],i=d[0]<=d[1]?0:1;return d[i]<=K.hitR?i:-1;};
  var at=function(z){return tab==='b'?barAt(z):tab==='m'?handAt(z):-1;};
  simDrag(canvas,K.dpr,{hit:function(z){return at(z)>=0;},
    down:function(z){hold=at(z);if(hold<0)return;if(tab==='b'){cur=hold;gy=z.y-BY(b[cur]);}else{sel=hold;gx=z.x-SX(sel?q:p);}K.dirty=true;},
    move:function(z){if(hold<0)return;
      if(tab==='b')put((YZ-(z.y-gy))/BU);
      else{if(sel){if(on&&z.y>yF+44)lift(false);else if(!on&&z.y<yR-22)lift(true);}place((z.x-gx-SX(0))/(SX(60)-SX(0))*60);}},
    up:function(){var h=hold;hold=-1;K.dirty=true;if(h<0)return;if(tab==='b')S.up();else acadSay(kit,sayHand());}});
  canvas.addEventListener('click',function(e){if(tab!=='b')return;var i=barAt(simPointerXY(canvas,K.dpr,e),true);if(i>=0&&i!==cur){cur=i;K.dirty=true;acadSay(kit,sayBar());}});
  canvas.addEventListener('mousemove',function(e){canvas.style.cursor=hold>=0?'grabbing':at(simPointerXY(canvas,K.dpr,e))>=0?'grab':'default';});
  acadKeys(K,kit,function(e){
    var h={ArrowRight:1,ArrowLeft:-1}[e.key]||0,u={ArrowUp:1,ArrowDown:-1}[e.key]||0;
    if(tab==='b'){if(h){cur=Math.max(0,Math.min(5,cur+h));acadSay(kit,sayBar());K.dirty=true;return true;}if(u){step(u);return true;}return false;}
    if(tab!=='m')return false;
    if(e.key==='Tab'){var n=sel+(e.shiftKey?-1:1);if(n<0||n>1)return false;sel=n;}
    else if(h)place((sel?q:p)+h*(e.shiftKey?10:1));
    else if(u&&sel)lift(u>0);
    else if(e.key==='Enter'){B.press();return true;}
    else return false;
    K.dirty=true;acadSay(kit,sayHand());return true;});
  K.keep({get tab(){return tab;},get stage(){return stage;},get b(){return b;},get cur(){return cur;},get N(){return tones();},get tau(){return pass();},get p(){return p;},get q(){return q;},get on(){return on;},get sel(){return sel;},
    get ran(){return ran;},get tried(){return tried;},get okHold(){return okHold;},get wait(){return ran&&!judged;}});

  G.ask({q:'בתמונה גל ריבועי, ועליו הסכום של 4 הצלילים הראשונים שלו. ליד הקפיצה הסכום חורג מעבר לגל. מוסיפים עוד ועוד צלילים. מה יקרה לחריגה הזאת?',
    opts:['היא תקטן בהדרגה, עד שתיעלם','היא תגדל, כי נוספים עוד ועוד גלים','הגובה שלה יישאר, והיא תהיה צרה יותר','היא תתפשט לאורך הגל, ותהיה נמוכה יותר'],correct:2,
    why:'החריגה נשארת בערך 9% מגובה הקפיצה, בין שלוקחים 4 צלילים ובין שלוקחים 20. אבל היא נדחקת אל הקפיצה ונעשית צרה יותר ויותר. לכן הטור מתקרב לגל בכל נקודה, ובכל זאת אף סכום סופי אינו צמוד אליו בכל הנקודות יחד. לתופעה קוראים על שם גיבס.'});

  // ── the places on the canvas ──
  var dir=K.rtl?1:0,E=H-(lay?36:34),STAT={x:6,y:E,w:W-12,h:30};
  // the bars, and the wave under them; wide: the bars where one begins to read
  var BU=low?84:100,cw=lay?Math.min(60,(W-28)/6):56,YZ=lay?BU+18:BU+66,BX=lay?(W-6*cw)/2:dir?W-6*cw-22:34;
  var BY=function(v){return YZ-v*BU;},BC=function(i){return BX+cw*(i+0.5);};
  var WB=lay?{x0:32,x1:W-10,y0:YZ+BU+56,y1:E-8}:{x0:dir?36:BX+6*cw+52,x1:dir?BX-46:W-14,y0:52,y1:E-26};
  // the jump: the whole wave, and its close-up, four times larger both ways
  var hw=(W-36)/2,JA=lay?{x0:32,x1:W-8,y0:60,y1:low?170:196}:{x0:dir?W-8-hw+26:34,x1:dir?W-8:8+hw,y0:70,y1:E-34};
  JA.u=(JA.y1-JA.y0)/2.8;JA.s=JA.x1-JA.x0;
  var JB=lay?{x0:6,x1:W-6,y0:JA.y1+30,y1:E-8}:{x0:dir?8:W-8-hw,x1:dir?8+hw:W-8,y0:70,y1:E-14};
  // the string: the hand that plucks above, the finger under it, the tones below
  var SX=function(v){return 20+(W-40)*v/60;},HP=34,yS=low?72:78,yP=yS-HP-18,yF=yS+80,yR=yS+110,MB={x0:32,x1:W-10,y0:yR+(low?42:48),y1:E-24};

  // ── drawing ──
  var line=function(pts,col,lw,o){o=o||{};c.save();c.setLineDash(o.dash||[]);if(o.alpha!=null)c.globalAlpha=o.alpha;c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='round';c.beginPath();pts.forEach(function(z,i){if(i)c.lineTo(z[0],z[1]);else c.moveTo(z[0],z[1]);});c.stroke();c.restore();};
  var side=function(t,x,y,col,bold,left){                      // a name beside a handle: at its right, or at its left where there is no room, or where it is asked for
    var w=acadMeasure(K,t,K.sz.label,bold),l=left?x-19-w>6:x+19+w>W-6;acadText(K,t,l?x-19:x+19,y+4,{align:l?'right':'left',col:col,bold:bold});};

  var drawBars=function(){
    [1,0.5,-0.5,-1].forEach(function(v){line([[BX,BY(v)],[BX+6*cw,BY(v)]],C.GRID,1);});
    [1,-1].forEach(function(v){acadText(K,acadFx(v,0),BX-7,BY(v)+4,{align:'right',sz:tk,col:C.INK2});});
    if(K.kbdFocus()||hold>=0){c.save();c.fillStyle=C.PROBE;c.globalAlpha=0.07;c.fillRect(BC(cur)-cw/2,YZ-BU-4,cw,2*BU+8);c.restore();}
    line([[BX-4,YZ],[BX+6*cw+4,YZ]],C.AXIS,1.4);
    b.forEach(function(v,i){
      var x=BC(i),y=BY(v),me=i===cur,col=me?C.PROBE:C.EXACT;
      if(v){c.save();c.globalAlpha=0.7;c.fillStyle=col;c.fillRect(x-cw*0.27,Math.min(YZ,y),cw*0.54,Math.abs(y-YZ));c.restore();
        acadText(K,acadFx(v,1),x,v>0?YZ+15:YZ-7,{sz:tk,bold:true});}
      acadHandle(K,x,y,col,{active:i===hold,focus:K.kbdFocus()&&me});
      acadText(K,'צליל '+(i+1),x,YZ+BU+(lay?26:30),{sz:tk,col:me?C.INK:C.INK2,bold:me,maxW:cw-4,alt:String(i+1)});});
    var pk=0;for(var i=0;i<720;i++)pk=Math.max(pk,Math.abs(sum(i/720)));
    var ys=pk<=1.5?1.5:pk<=3?3:6,P=acadFrameRect(K,WB.x0,WB.y0,WB.x1,WB.y1,0,2,-ys,ys),yb=WB.y0-12;
    [0,1,2].forEach(function(v){line([[P.X(v),P.y0],[P.X(v),P.y1]],C.GRID,1);});
    [ys,-ys].forEach(function(v){line([[P.x0,P.Y(v)],[P.x1,P.Y(v)]],C.GRID,1);acadText(K,acadFx(v,ys<2?1:0),P.x0-5,P.Y(v)+4,{align:'right',sz:tk,col:C.INK2});});
    line([[P.x0,P.Y(0)],[P.x1,P.Y(0)]],C.AXIS,1.2);acadText(K,'0',P.x0-5,P.Y(0)+4,{align:'right',sz:tk,col:C.INK2});
    acadCurve(K,P,sum,{col:C.APPROX,step:1});
    acadSpan(K,P.X(0),yb,P.X(1),yb,{col:C.INK});c.save();c.fillStyle=C.BG;c.fillRect(P.X(0.5)-9,yb-8,18,16);c.restore();acadText(K,'T',P.X(0.5),yb+4,{sz:K.sz.label,bold:true});
    if(T.at!=null){var x=P.x0+(P.x1-P.x0)*T.at;line([[x,P.y0],[x,P.y1]],C.PROBE,2);}};

  // the wave itself, x in periods: −1, a straight line of τ round 0, 1, a straight line round ½, −1
  var trap=function(P,x0,x1,tau){var h=tau/200;return [[x0,-1],[-h,-1],[h,1],[0.5-h,1],[0.5+h,-1],[x1,-1]].map(function(z){return [P.X(z[0]),P.Y(z[1])];});};
  var drawJump=function(z){
    var w=z.w,P=acadFrameRect(K,JA.x0,JA.y0,JA.x1,JA.y1,-0.25,0.75,-1.4,1.4),xa=-0.012,sc=4*JA.s,yt=1.4,Q=acadFrameRect(K,JB.x0,JB.y0,JB.x1,JB.y1,xa,xa+(JB.x1-JB.x0)/sc,yt-(JB.y1-JB.y0)/(4*JA.u),yt);
    var old=stage?wave(4,0):null;
    // the reading, and under it the names of the lines
    var cd=lay?{x:6,y:5,w:W-12,h:28}:{x:JB.x0,y:8,w:JB.x1-JB.x0,h:30};acadCard(K,cd.x,cd.y,cd.w,cd.h);
    acadRow(K,cd,cd.y+cd.h/2+5,{key:'החריגה, מגובה הקפיצה',alt:'החריגה',val:G.shut?'?':z.over+'%',valSz:K.sz.num});
    var its=[{mark:'line',col:C.INK2,t:z.tau?'גל עם מעבר':'גל ריבועי'},{mark:'line',col:C.APPROX,t:z.N===1?'צליל אחד':'סכום של '+z.N+' צלילים'}];
    acadLegend(K,K.rtl?JA.x1:JA.x0+acadLegend(K,0,0,its,{measure:true}),JA.y0-(lay?9:14),its);
    // the whole wave
    line([[P.x0,P.Y(0)],[P.x1,P.Y(0)]],C.AXIS,1.2);
    [[0,'0'],[0.5,'T/2']].forEach(function(t){line([[P.X(t[0]),P.y1],[P.X(t[0]),P.y1+4]],C.AXIS,1.2);acadText(K,t[1],P.X(t[0]),P.y1+15,{sz:tk,col:C.INK2});});
    [1,-1].forEach(function(v){line([[P.x0,P.Y(v)],[P.x1,P.Y(v)]],C.GRID,1);acadText(K,acadFx(v,0),P.x0-5,P.Y(v)+4,{align:'right',sz:tk,col:C.INK2});});
    line(trap(P,-0.25,0.75,z.tau),C.INK2,1.6);acadCurve(K,P,w.f,{col:C.APPROX,step:1,lw:2.2});
    c.save();c.setLineDash([]);c.strokeStyle=C.PROBE;c.lineWidth=1.4;c.strokeRect(P.X(Q.o.xmin),P.Y(Q.o.ymax),P.X(Q.o.xmax)-P.X(Q.o.xmin),P.Y(Q.o.ymin)-P.Y(Q.o.ymax));
    acadRR(c,Q.x0,Q.y0,Q.x1-Q.x0,Q.y1-Q.y0,6);c.stroke();c.restore();
    // the close-up: the bump, and a bracket from the wave's height to its top
    Q.clip(function(){line(trap(Q,-0.25,0.75,z.tau),C.INK2,1.8);});
    if(old&&z.N>4)acadCurve(K,Q,old.f,{col:C.APPROX,step:2,lw:1.4,alpha:0.5,chevrons:false});
    acadCurve(K,Q,w.f,{col:C.APPROX,step:1,lw:2.6,chevrons:false});
    var x=Q.X(w.at),ya=Q.Y(1),yb=Q.Y(w.top);
    if(x<Q.x1-6&&ya-yb>3){acadSpan(K,x,ya,x,yb,{col:C.PROBE,lw:2,tick:5});acadText(K,'החריגה',Math.max(Q.x0+30,Math.min(Q.x1-30,x+(x<Q.x0+90?34:0))),yb-9,{sz:tk,col:C.PROBE,bold:true});}
    acadText(K,'מקרוב, פי 4',Q.x1-8,Q.y1-9,{sz:tk,col:C.INK2,align:'right'});   // in both editions: the jump is at the left
    PX.inset=[Q.x0,Q.y0,Q.x1,Q.y1];};

  var drawString=function(){
    var i,n,pts=[],u=0,t=run==null?LEN:run,s=ran?string():null,X=function(i){return SX(i/2);};
    var die=function(n){return Math.exp(-0.15*n*t)*(1-acadEase(Math.max(0,(t-LEN+1.5)/1.5)));};   // each tone dies out by itself; the last second and a half stills the rest
    [0,60].forEach(function(v){line([[SX(v),yS-14],[SX(v),yS+14]],C.INK2,2);});
    // the ruler
    for(i=0;i<=60;i+=5)line([[SX(i),yS+HP+8],[SX(i),yS+HP+(i%15?12:15)]],C.AXIS,1.2);
    [0,15,30,45,60].forEach(function(v){if(on&&Math.abs(SX(v)-SX(q))<14)return;acadText(K,v===60?'60 cm':String(v),v===60?W-6:SX(v),yS+HP+28,{sz:tk,col:C.INK2,align:v===60?'right':'center'});});
    // the string: held at the pluck; let go; at rest again, with the farthest that each of its points went
    if(!ran)pts=[[SX(0),yS],[SX(p),yS-HP],[SX(60),yS]];
    else{
      u=run==null?1:acadEase(Math.max(0,Math.min(1,(run-0.4)/0.8)));
      if(!s.mute&&u>0){c.save();c.globalAlpha=0.16*u;c.fillStyle=C.APPROX;c.beginPath();for(i=0;i<=120;i++)c.lineTo(X(i),yS-HP*s.env[i]/s.top);for(i=120;i>=0;i--)c.lineTo(X(i),yS+HP*s.env[i]/s.top);c.closePath();c.fill();c.restore();
        [1,-1].forEach(function(g){line(s.env.map(function(v,i){return [X(i),yS-g*HP*v/s.top];}),C.APPROX,1.2,{alpha:0.55*u});});}
      for(i=0;i<=120;i++){var y=0;if(run!=null)for(n=1;n<=12;n++)y+=SI[n][i]*Math.cos(n*PI*t)*die(n)*((1-u)*s.c*s.raw[n]+(s.mute?0:u*s.a[n]/s.top));pts.push([X(i),yS-HP*y]);}}
    line(pts,C.APPROX,2.4);
    if(ran&&!s.mute&&u===1)for(i=1;i<120;i++)if(s.env[i]<=s.env[i-1]&&s.env[i]<s.env[i+1]&&s.env[i]<0.1*s.top)acadMarker(K,X(i),yS,'disc',C.INK);   // the points that stand
    // the two hands
    var hp=hold===0,hq=hold===1,kb=K.kbdFocus(),yq=on?yF:yR,yh=yP;
    if(!ran)line([[SX(p),yh+4],[SX(p),yS-HP]],C.EXACT,2);
    acadHandle(K,SX(p),yh,C.EXACT,{active:hp,focus:kb&&!sel});side('פריטה '+p+' cm',SX(p),yh,sel?C.INK2:C.INK,!sel,p<=30);
    if(on){line([[SX(q),yS+12],[SX(q),yq-13]],C.PROBE,2);acadTri(K,SX(q),yS+3,-1,11,C.PROBE);}
    acadHandle(K,SX(q),yq,C.PROBE,{active:hq,focus:kb&&!!sel});side(on?'מגע '+q+' cm':'האצבע לא נוגעת',SX(q),yq,sel?C.INK:C.INK2,!!sel);
    if(ran&&!s.mute&&u===1&&s.times>=1.05){var f='המיתר מוגדל פי '+(s.times<9.95?acadFx(s.times,1):acadFx(s.times,0));acadText(K,f,p<=30?W-8:8,yP+4,{sz:tk,col:C.INK,align:p<=30?'right':'left',maxW:W/2-34,alt:'מוגדל פי '+(s.times<9.95?acadFx(s.times,1):acadFx(s.times,0))});}
    // the tones that are left, against the strongest one; a fifth of it is where ״left״ begins
    var P=acadFrameRect(K,MB.x0,MB.y0,MB.x1,MB.y1,0.4,12.6,0,1),bw=Math.min(26,(P.X(2)-P.X(1))*0.56),r=run==null?1:acadEase(Math.min(1,run/0.3));
    acadText(K,'כמה יש מכל צליל. מי שמעל הקו, נשאר',K.rtl?W-8:P.x0,MB.y0-10,{sz:tk,col:C.INK2,align:K.rtl?'right':'left',maxW:W-20,alt:'מי שמעל הקו, נשאר'});
    line([[P.x0,P.Y(0.2)],[P.x1,P.Y(0.2)]],C.INK2,1.2,{dash:[5,4]});acadText(K,'1/5',P.x0-5,P.Y(0.2)+4,{sz:tk,col:C.INK2,align:'right'});acadText(K,'1',P.x0-5,P.y0+4,{sz:tk,col:C.INK2,align:'right'});
    line([[P.x0,P.y1],[P.x1,P.y1]],C.AXIS,1.2);
    for(n=1;n<=12;n++){
      var h=ran?r*((1-u)*Math.abs(s.raw[n])/s.r1+(s.mute?0:u*Math.abs(s.a[n])/s.m)):0,me=ran&&u===1&&s.low===n;
      if(h>0.004){c.save();c.globalAlpha=h>=0.2-1e-9?0.8:0.4;c.fillStyle=C.EXACT;c.fillRect(P.X(n)-bw/2,P.Y(h),bw,P.y1-P.Y(h));c.restore();}
      acadText(K,String(n),P.X(n),P.y1+15,{sz:tk,col:me?C.INK:C.INK2,bold:me});}
    if(!ran)acadText(K,'יופיע אחרי הפריטה',(P.x0+P.x1)/2,(P.y0+P.Y(0.2))/2+4,{col:C.INK3,maxW:P.x1-P.x0});};

  // ── the chip: after a try, what is missing for the tab's mission ──
  var chipOf=function(z){
    if(tab==='b'){
      if(okHold===0)return {text:'חוזר רק אחרי T שלם, בלי צליל 1',state:'ok'};
      if(!z.n)return tried.b?{text:'כל העמודים ב־0',state:'info'}:null;
      if(!tried.b)return null;
      if(kit.solved(0))return z.g>1?{text:'הגל הזה חוזר כבר אחרי T/'+z.g,state:'info'}:null;
      if(b[0])return {text:'צליל 1 פועל. החזירו את העמוד הראשון ל־0',alt:'צליל 1 פועל. החזירו אותו ל־0',state:z.n>2?'todo':'info'};
      if(z.g>1)return {text:'הגל הזה חוזר כבר אחרי T/'+z.g,state:z.n>1?'todo':'info'};
      return {text:'צליל '+z.weak+' חלש מדי. הגדילו אותו ל־0.2 לפחות',alt:'צליל '+z.weak+' חלש: צריך 0.2 לפחות',state:'todo'};}
    if(tab==='j'){
      if(z.shut||stage===1)return null;
      if(stage===2)return {text:'20 צלילים: אותו גובה, וצרה פי 5',state:'info'};
      if(okHold===1)return {text:z.N+' צלילים, והחריגה '+z.over+'%',state:'ok'};
      if(kit.solved(1)||!tried.j)return null;
      if(!z.tau)return {text:'זו קפיצה ממש. בחרו מעבר של 2.5%',state:'info'};
      if(z.tau!==2.5)return {text:'המעבר צריך להימשך 2.5%',state:'info'};
      return z.N>z.need?{text:'מספיק. אפשר גם בפחות',state:'info'}:{text:'החריגה '+z.over+'%: הסכום עוד לא עולה מהר כל כך',alt:'החריגה '+z.over+'%: עוד לא מספיק',state:'todo'};}
    if(!z.ran||!judged)return null;
    if(okHold===2)return {text:'הצליל הנמוך ביותר שנשאר: 5',state:'ok'};
    if(z.s.mute)return z.s.stands?{text:'המיתר דומם: פרטתם במקום שבו צליל '+z.s.left+' עומד',alt:'דומם: פרטתם במקום שבו צליל '+z.s.left+' עומד',state:'todo'}:{text:'המיתר דומם: כמעט שום צליל לא נשאר',alt:'המיתר דומם',state:'todo'};
    if(z.low===5&&!kit.solved(2))return {text:'געו בין 15 ל־45 cm',state:'todo'};
    return {text:'הצליל הנמוך שנשאר: '+z.low,state:on&&!kit.solved(2)?'todo':'info'};};

  function draw(){
    var z=now();
    if(okHold!=null&&!done[okHold](z))okHold=null;
    acadFrame(K);
    if(tab==='b')drawBars();else if(tab==='j')drawJump(z);else drawString();
    var h=chipOf(z),next=[0,1,2].filter(function(i){return !kit.solved(i);})[0],to=['״צלילים״','״קפיצה״','״מיתר״'],mine={b:0,j:1,m:2}[tab];
    if(!h&&!z.shut&&stage!==1&&kit.solved(mine)&&next!=null)h={text:'למשימה '+(next+1)+': הלשונית '+to[next],state:'info'};
    acadStatus(K,STAT,{hint:h||tab==='j'?null:tab==='b'?'\u2066←→\u2069 בוחרים עמוד · \u2066↑↓\u2069 מזיזים אותו':'Tab עובר ליד השנייה · \u2066←→\u2069 מזיזים · Enter פורט',chip:h,
      text:tab==='b'?'גררו את ראשי העמודים':tab==='m'?(ran?'הפריטה מעוררת, והאצבע מחלישה':'גררו את שתי הידיים, ופרטו'):z.shut?'מה יקרה לחריגה? ענו למטה':stage===1?'מוסיפים צליל, ועוד צליל':'כמה צלילים, וכמה זמן נמשך המעבר?'});
    acadModel(kit,tab==='b'?kit.m('f = Σ bₙ sin nωt'):tab==='m'?'הפריטה מעוררת '+kit.m('Aₙ ∝ sin(nπp/L)/n²')+' · '+kit.m('p = '+p+' cm')+' · '+kit.m('L = 60 cm')
      :kit.m('f ≈ Σ bₙ sin nωt')+' · '+kit.m('n = 1, 3, 5 …')+' · '+(z.shut||stage===1?kit.m('bₙ = 4/(nπ)'):kit.m('bₙ = 4/(nπ) · (sin x)/x')+' · '+kit.m('x = nπτ/T')));
    kit.label(tab==='b'?'שישה עמודים, אחד לכל צליל, ומתחתיהם הגל שהם יוצרים יחד לאורך שני מחזורים. '+b.map(function(v,i){return 'צליל '+(i+1)+', '+acadFx(v,1);}).join('; ')+'. מקשי החצים לצדדים בוחרים עמוד, למעלה ולמטה מזיזים אותו.'
      :tab==='m'?'מיתר של 60 cm. '+'פריטה '+p+' cm. '+(on?'מגע '+q+' cm. ':'האצבע לא נוגעת במיתר. ')+'המקש Tab עובר בין הידיים, מקשי החצים לצדדים מזיזים, למעלה ולמטה מניחים את האצבע ומרימים אותה, ו־Enter פורט.'
      :z.shut?'גל ריבועי ועליו הסכום של 4 הצלילים הראשונים שלו, שחורג מעבר לגל ליד הקפיצה. מתחתיו אותו מקום מקרוב.'
      :'גל שעובר מ־\u22121 ל־1, ועליו סכום של '+z.N+' צלילים. משך המעבר '+acadFx(z.tau,1)+'% מהמחזור. החריגה '+z.over+'% מגובה הקפיצה.');
    last={tab:tab,shut:G.shut,stage:stage,b:b.slice(),cur:cur,g:z.g,N:z.N,tau:z.tau,over:G.shut?null:z.over,p:p,q:q,on:on,sel:sel,ran:ran,judged:ran&&judged,run:run,low:judged?z.low:0,mute:!!(z.s&&z.s.mute),times:z.s?z.s.times:0,
      okHold:okHold,chip:h,tried:tried,solved:[0,1,2].map(function(i){return kit.solved(i);}),tone:T.on,note:K.note&&performance.now()<K.note.until?K.note.text:null,
      bars:b.map(function(v,i){return [BC(i),BY(v)];}),bu:BU,hands:[[SX(p),yP],[SX(q),on?yF:yR]],cm:SX(1)-SX(0),lane:yF,rest:yR};
    dbg={W:W,H:H,lay:lay,low:low,cw:cw,JA:JA,JB:JB,WB:WB,MB:MB,PX:PX};
  }
  canvas._probe=function(){return JSON.parse(JSON.stringify(last));};
  canvas._dbg=function(){return dbg;};                          // canvas px: differ after a turn of the screen
  deck();
  if(kept.wait){kit.arm();judged=false;ruling();}               // the screen turned while the string swung: it is judged now
  acadLoop(K,draw,function(dt){
    if(stage===1){rt+=dt;revN=Math.min(20,4+Math.floor(rt/0.25));if(rt>=4.25)revEnd();return true;}
    if(run==null)return false;
    run+=dt;if(run>=SOFT)ruling();if(run>=LEN)settle();return true;});
};
// the two buttons of the tones stand first: before the prediction is answered they are all that this tab has
ACAD_CTRL['mm-fourier-series']=function(){
  return btn('mm-fs-n-dn','צלילים \u2212','btn-secondary')+btn('mm-fs-n-up','צלילים +','btn-secondary')+
    rng('mm-fs-n',1,20,4,1,'צלילים שבסכום','')+rng('mm-fs-tau',0,20,0,2.5,'משך המעבר','% מ־T')+
    btn('mm-fs-tau-dn','מעבר \u2212','btn-secondary')+btn('mm-fs-tau-up','מעבר +','btn-secondary')+
    btn('mm-fs-b-dn','העמוד \u2212','btn-secondary')+btn('mm-fs-b-up','העמוד +','btn-secondary')+btn('mm-fs-play','השמיעו','btn-secondary')+btn('mm-fs-0','↺ איפוס','btn-secondary')+
    btn('mm-fs-pluck','פרטו','btn-primary')+btn('mm-fs-h-dn','היד \u2212','btn-secondary')+btn('mm-fs-h-up','היד +','btn-secondary')+btn('mm-fs-touch','אצבע על המיתר','btn-secondary');
};
