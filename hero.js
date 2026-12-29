// Startsidans rubrik: ordet efter "Make it" är skrivet med en egen texturs pixlar och målas om till nästa ord. Det sista är i sidans egen färg, och där stannar det.
// Bokstäverna är ritade för sidan, med klackar som i en tryckt bok. Rad 0-2 är uppstapel, 3-9 x-höjd, 10-12 nedstapel.
const Hero=(()=>{
  const TYPE={
  '.':'////////##/##',
  'd':'...###./....##./....##./.##.##./##.###./##..##./##..##./##..##./##.###./.###.##',
  'e':'///.####./##..##/##..##/######/##..../##..##/.####.',
  'f':'..###/.##.#/.##../####./.##../.##../.##../.##../.##../####.',
  'g':'///.###.##/##.###./##..##./##..##./##..##./##.###./.##.##./....##./##..##./.####..',
  'l':'###./.##./.##./.##./.##./.##./.##./.##./.##./####',
  'm':'///######.###./.###.###.##/.##..##..##/.##..##..##/.##..##..##/.##..##..##/###.###.###',
  'n':'///######./.###.##/.##..##/.##..##/.##..##/.##..##/###.###',
  'o':'///.####./##..##/##..##/##..##/##..##/##..##/.####.',
  'r':'///###.##/.#####/.##..#/.##.../.##.../.##.../####..',
  's':'///.#####/##...#/###.../.####./...###/#...##/#####.',
  'u':'///###.##./.##.##./.##.##./.##.##./.##.##./.##.##./..##.##',
  't':'/.#.../.##../#####/.##../.##../.##../.##../.##.#/..##.',
  'y':'///###.###/.##..#./.##..#./..##.#./..####./...##../...##../...#.../##.#.../.##....',
  'z':'///######/#..##./...##./..##../.##.../.##..#/######'};
  // ord, färger och 16x16 rutor ur base-packens egna is, mossa, guld och lava
  const WORDS=[
  ['frozen','80b2ff 80c6ff 9edaff 80d0ff 8ad0ff 80bcff 8ac6ff 9ee4ff 76b2ff a8e4ff 6c9eff 8abcff 76a8ff 94d0ff 76bcff','01123441056011515514744550000810504459465000001040044496650005555016456965aaa05b006644469ccc0005000b454551c5c0006044b45555455050666bb0055552501065650005555520666656080555555206641008800000059d66000088000064b92101015545555550021885e0555550810128311115554400'],
  ['mossy','939e59 c1cd7c 93aa59 9eb659 93aa64 93b659 9ec159 c1d87c 9eaa59 c1cd70 7c9364 aac159 708759 93b664 93c164 87aa59 87aa64 b6d887 708764 87b664 c1d887 c1e487 c1e493 b6cd7c 939e64 cdd87c','0123344225366255226634722555555522565855975225525023a566555223b35035a666652923b322c3adadde5225552fgeehij5edkd557gggdeljjjeddaadddggdeejjdmaddddd5dgggggeeee5gggdedggggjgejdg2ggeggggd55gcjhngddeg2gg75425ddggeee257ggdd5g255f552255o5447555355522o2o444255p6p222'],
  ['golden','fbd356 ffdb56 cc9c37 ebb437 f3bc37 ffcc4e f3bc3e d39c37 fbc437 ebb43e ffd34e ebac37 e3ac37 dba437 f3b437 fbc44e db9c37 fbbc37 cc9537 fbcc4e ebbc3e cc953e d39c3e e3ac3e d3a43e ffe356','000111111111111213344556434444471338894a343438471bc3996a5c3c344d1eff555a00f0588g0ff33888h5545557039446934455454i1j444344884554ji1k444ff5aaa8ajkl155433338888800m144n433nn448h45opf0f5555ffff5aadp03f4444433e338d1ff343e43nc333nd0f0145h884485ffiiiii227m7mmddiii'],
  ['molten','ffb857 fe9445 d27134 db602b ffd268 af6834','0123231100444440013133110044400001311311104443101121331111044111335233111011411311231333311041130031133323144311111113333111401101111111111104441111131111111000331113111331113331113311133113321113333113111133311131111110132211133111044412310133231100444100'],
  // sist: sidans egen färg, med mossans mönster
  ['yours','7eae80 87b788 8fbf8f a3cea2','0312222112233122113322311222222211232222332112212012023322211232202203333213123211020202222112221012230222232223111223222222002221122222230222222211111222221112221111212221111211112221023312221111322122211222123112221122022112202223222222211010222122333111']];
  const H=13,PAINT=1100,REST=2200,LAST=WORDS.length-1;
  const letters=s=>{const px=[];let x=0;for(const c of s){const g=TYPE[c].split('/');g.forEach((r,j)=>[...r].forEach((q,i)=>q=='#'&&px.push([x+i,j])));x+=Math.max(...g.map(r=>r.length))+1}return{px,w:x-1}};
  const L=WORDS.map(([w,pal,t])=>{const T=letters(w+'.'),p=pal.split(' '),m=new Map;for(const[x,y]of T.px)m.set(y*99+x,'#'+p[parseInt(t[(y+3)%16*16+x%16],36)]);return{m,w:T.w}}),W=Math.max(...L.map(l=>l.w));
  let c,g,n=0,t0=0,timer=0;
  // f är hur långt penseln har kommit: från vänster till höger med lite slump i kanten, och det nyaste är vitt
  const draw=f=>{const a=L[n%L.length].m,b=L[(n+1)%L.length].m;g.clearRect(0,0,W,H);for(let x=0;x<W;x++)for(let y=0;y<H;y++){const o=x+(x*7+y*13)*31%11,on=o<f,v=(on?b:a).get(y*99+x);if(v){g.fillStyle=on&&f-o<1.6?'#ffffff':v;g.fillRect(x,y,1,1)}}};
  // rubriken glider så att varje ord står mitt på sidan. end är var ordet slutar, för Quill
  let end=W;const mid=i=>{const w=L[i%L.length].w;end=w;c.parentNode.style.setProperty('--s',Math.round((W-w)/2))};
  const seen=()=>{if(document.hidden||!c.offsetParent)return false;const r=c.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const wait=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!seen())return wait();t0=performance.now();const w=end;mid(n+1);end=Math.max(w,end);requestAnimationFrame(step)},REST)};
  function step(t){const f=Math.max(0,(t-t0)/PAINT*(W+H));if(f<W+H){draw(f);return requestAnimationFrame(step)}n++;mid(n);draw(-1);if(n<LAST)wait()}
  return{WORDS:WORDS.map(w=>w[0]),W,start(el){c=el;c.width=W;c.height=H;g=c.getContext('2d');const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(calm)n=LAST;mid(n);draw(-1);if(!calm)wait()},
    // för proven: visa ett ord, eller en bit av bytet till nästa
    show(i,f=-1){clearTimeout(timer);n=i;mid(i);draw(f)},get end(){return end}}
})();
Hero.start(document.getElementById('hword'));
