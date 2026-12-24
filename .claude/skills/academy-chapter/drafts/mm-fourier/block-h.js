
// ═══ A wave that is heard (chapter H) ══════════════════════════════════════
//   var T=acadTone(K,'mm-fs-play',{run:'השמיעו',on:'מתנגן',tones:function(){return b;}});
// The button btn-<id> plays Σ bₙ sin nωt once: 1.2 s, quiet, soft at both ends. o: tones() → [b₁, b₂ …]
// as they are at the press; run, on: the button's two captions (whole literals); hz (330), s (1.2),
// gate (acadGate's G), none(): every tone is 0 and there is nothing to play. T.on: it sounds. T.at: how
// far along (0 … 1), for the figure's line; null at rest, and with reduced motion, where the word is all.
// T.play() (from the start, also while it sounds), T.stop().
// One voice in the page. It ends when the figure is left (its own frames ask; the figure's loop no longer
// calls by then). The clock is the page's, not the sound's: with no audio context, one that may not start
// or a silent phone, the button, the line and T are the same. It says nothing aloud itself: the button's name is its caption.
var _acadVoice=null;
function acadTone(K,id,o){
  var T={on:false,at:null},from=0,snd=null,late=false,raf=0,ms=1000*(o.s||1.2),B;
  T.stop=function(){
    cancelAnimationFrame(raf);if(_acadVoice===T)_acadVoice=null;
    if(snd)snd.end();snd=null;
    if(!T.on)return;
    T.on=false;T.at=null;K.dirty=true;B.update();};
  var tick=function(){
    var n=performance.now();
    if(late&&(!snd||snd.c.state==='running'||n>=from)){late=false;if(n<from)from=n;}   // a context that wakes: the line sets off with the sound
    if(n-from>=ms||!acadAlive(K)){T.stop();return;}
    if(!K.rm){T.at=Math.max(0,(n-from)/ms);K.dirty=true;}
    raf=requestAnimationFrame(tick);};
  T.play=function(){
    var b=o.tones(),pk=0,i;
    for(i=0;i<720;i++)pk=Math.max(pk,Math.abs(b.reduce(function(s,v,k){return s+v*Math.sin((k+1)*i*Math.PI/360);},0)));
    if(_acadVoice)_acadVoice.stop();
    if(!(pk>1e-6)){if(o.none)o.none();return;}
    try{var c=typeof pageAudio==='function'?pageAudio():null;if(c)snd=acadWave(c,b,0.12/pk,o.hz||330,ms/1000);}catch(e){snd=null;}
    late=!!snd&&snd.c.state!=='running';from=performance.now()+(late?300:0);
    _acadVoice=T;T.on=true;T.at=K.rm?null:0;K.dirty=true;B.update();
    raf=requestAnimationFrame(tick);};
  B=acadRunBtn(K,id,function(){return {state:T.on?'run':'',skip:T.play};},{run:o.run,skip:o.on,go:T.play,gate:o.gate});
  return T;
}
// the sound itself, on a context c: the browser's own Fourier series (no buffer, the pitch is exact), a gain that
// rises and falls in 60 ms, and one that ends it early without a click
function acadWave(c,b,g,hz,s){
  var n=b.length+1,re=new Float32Array(n),im=new Float32Array(n),q=c.createOscillator(),env=c.createGain(),cut=c.createGain(),t=c.currentTime+0.005,a=env.gain;
  b.forEach(function(v,i){im[i+1]=v;});
  q.setPeriodicWave(c.createPeriodicWave(re,im,{disableNormalization:true}));q.frequency.value=hz;
  a.value=0;a.setValueAtTime(0,t);a.linearRampToValueAtTime(g,t+0.06);a.setValueAtTime(g,t+s-0.06);a.linearRampToValueAtTime(0,t+s);
  q.connect(env);env.connect(cut);cut.connect(c.destination);q.start(t);q.stop(t+s);
  return {c:c,end:function(){try{
    if(c.state==='running'){cut.gain.setTargetAtTime(0,c.currentTime,0.01);q.stop(c.currentTime+0.06);}
    else{cut.disconnect();q.stop();}}catch(e){}}};          // a context that never woke must not play it later
}
