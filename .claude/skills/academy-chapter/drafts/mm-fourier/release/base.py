# v28.68, what is not the chapter itself: version, changelog, the end of a course (H-16), one audio context (H-21), their checks.
# base.py <repository or copy at v28.67>    (date: the day of the release)
import sys,subprocess,os
R=sys.argv[1].rstrip('/')+'/'; H=os.path.dirname(os.path.abspath(__file__))
def read(f): return open(R+f,encoding='utf8').read()
def edit(f,pairs):
    s=read(f)
    for a,b in pairs:
        if b in s: continue
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
if 'function pageAudio(' not in read('physics_game_v28.html'):
    subprocess.run(['python3',H+'/../ch8/kit/scripts/patch.py',R+'physics_game_v28.html'],check=True)
edit('physics_game_v28.html',[
 ("var APP_VERSION='28.67';","var APP_VERSION='28.68';"),
 ("var APP_CHANGELOG=[\n","""var APP_CHANGELOG=[
  {v:'28.68',d:'2026-12-26',notes:[
    'חדש באקדמיה: הפרק השמיני והאחרון של כלים מתמטיים פתוח — ״טור פורייה והתמרת פורייה״: צליל כסכום של צלילים טהורים, מקדמים, התמרת פורייה, משפט רוחב הפס והדלתא של דיראק. בכל שיעור תיאוריה, סימולציה עם משימות, חידון ובעיה מודרכת.',
    'הקורס כלים מתמטיים שלם: שמונה פרקים, 38 שיעורים, ודף נוסחאות לכולם.',
  ]},
"""),
 ("""// after the last open lesson of a course: its outline, where what is to come is listed
function _acadCourseEnd(sj){
  var tDone='🎓 סיימתם את כל השיעורים הפתוחים בקורס.',tPlan='▶ תכנית הקורס: '+sj.name;
""","""// after the last open lesson of a course: its outline, where what is to come is
// listed; and when nothing is to come, the course itself is finished
function _acadCourseEnd(sj){
  var n=0,shut=false;sj.chapters.forEach(function(c){c.sections.forEach(function(s){n++;if(!_isOpen(c.id,s.id))shut=true;});});
  var tOpen='🎓 סיימתם את כל השיעורים הפתוחים בקורס.',tAll='🎓 סיימתם את הקורס: '+sj.name+', '+n+' שיעורים.';
  var tDone=shut?tOpen:tAll,tPlan='▶ תכנית הקורס: '+sj.name;
"""),
])
edit('tests/check_academy.js',[
 ("  const needy = await p.evaluate(() => { const c = ACADEMY.find(x => (x.needs || []).length);","""  // a course with every lesson open is finished, by its name and its number of lessons; with one closed, only what is open is
  v = await p.evaluate(() => {
    const sj = _subj(ACADEMY[0].id), keys = [].concat(...sj.chapters.map(c => c.sections.map(s => c.id + '.' + s.id))), put = keys.filter(k => !_own(CONTENT, k));
    const said = () => { const d = document.createElement('div'); d.innerHTML = _acadCourseEnd(sj); return d.querySelector('.done-note').textContent; };
    put.forEach(k => { CONTENT[k] = {}; }); const all = said(), k = keys[3], was = CONTENT[k];
    delete CONTENT[k]; const some = said(); CONTENT[k] = was; put.forEach(x => { delete CONTENT[x]; });
    return { all, some, n: String(keys.length), name: sj.name };
  });
  t('a course is finished by its name and its number of lessons only when none is closed', v.all.includes(v.name) && v.all.includes(v.n) && !v.some.includes(v.n) && v.some !== v.all, JSON.stringify(v));
  const needy = await p.evaluate(() => { const c = ACADEMY.find(x => (x.needs || []).length);"""),
])
print('base done')
