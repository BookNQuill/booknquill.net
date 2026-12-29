/* Quill i sitt rum på framsidan. Figuren är samma som QUILL i app/pass.js och rummet samma som Pass.room utan något upplåst.
   Ändras de där ska de ändras här också. prov/framsida.js jämför dem. */
const Quill=(()=>{
  const ROWS=['............www.','..........wwww..','.........wwww...','........lww.....','.ddddddlldddddd.','.dgggggggggggsd.','.dgggggggggggsd.','.dgkkkkkkkkkgsd.','.dgkkkkkkkkkgsd.','.dgkkkkkkkkkgsd.','.dgkkkkkkkkkgsd.','.dgggggggggggsd.','.dgggggggggggsd.','.dwwwwwwwwwwwld.','.ddddddddddddd..'],
    LEGS={stand:[4,10],a:[3,11],b:[5,9],air:[6,8]},PAL={d:'#28402d',g:'#8fbf8f',s:'#6c9c70',w:'#fafafa',k:'#121212',l:'#b4b4b4'};
  const room=document.getElementById('room'),c=document.getElementById('quill'),box=room.parentNode,g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function furnish(q,w){const b=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(x,y,w,h)},L=w-13,books=(l,x,y)=>l.reduce((x,[f,w,h])=>(b(x,y-h,w,h,f),x+w),x);q.clearRect(0,0,w,26);
    for(let i=0;i<14;i++)b(L+1-(i>>1),10+i,8+(i>>1)*2,1,'#1c1c1c'); // ljuset från lampan
    b(0,24,w,2,'#2e2e2e');b(Math.round(w*.46),24,Math.round(w*.32),1,'#28402d'); // golv och matta
    b(4,3,20,21,'#393939');for(const y of[4,11,18])b(5,y,18,y==18?5:6,'#121212'); // bokhylla
    books([['#898989',2,5],['#4d4d4d',2,4],['#8fbf8f',2,5],['#b4b4b4',1,4]],6,10);books([['#4d4d4d',3,5],['#898989',2,3]],14,10);
    books([['#4d4d4d',3,5],['#b4b4b4',2,4],['#898989',1,5],['#4d4d4d',2,4]],9,17);books([['#28402d',2,4],['#898989',2,3],['#4d4d4d',2,4]],6,23);
    b(30,4,13,11,'#393939');for(const x of[31,37])for(const y of[5,10])b(x,y,5,4,'#121212');b(39,6,2,2,'#fafafa');b(33,11,1,1,'#898989');b(32,6,1,1,'#898989'); // fönster
    b(L+4,9,1,15,'#4d4d4d');b(L+2,23,5,1,'#4d4d4d');b(L+2,5,5,2,'#fafafa');b(L+1,7,7,3,'#fafafa')} // lampa
  let old='';
  function paint(legs,ex,ey,open,flip){const k=[legs,ex,ey,open,flip].join();if(k==old)return;old=k;g.clearRect(0,0,16,16);const px=(x,y,f)=>{g.fillStyle=f;g.fillRect(x,y,1,1)};
    ROWS.forEach((r,j)=>[...r].forEach((q,i)=>PAL[q]&&px(i,j,PAL[q])));
    for(const l of LEGS[legs]){px(l,15,PAL.d);px(l+1,15,PAL.d)}
    for(const e of[5,9])for(const i of[0,1]){if(open)px(e+i+ex,8+ey,PAL.w);px(e+i+ex,9+(open?ey:0),PAL.w)}}
  // u är hur stor en av hans pixlar är. Rummet får alltid hela pixlar, och sista spalten kan skäras av kanten
  let u=8,w=0;function fit(){u=room.clientHeight/26;const n=Math.ceil(box.clientWidth/u);if(n!=w){w=n;room.width=w;room.height=26;furnish(room.getContext('2d'),w)}room.style.width=w*u+'px'}
  const SPOTS=[.61,.55,.65];let x=null,flip=false,hop=null,land=-1e9,awake=performance.now(),mouse=null,before=0;
  function step(t){const dt=Math.min(50,t-before);before=t;const goal=box.clientWidth*SPOTS[calm?0:(t/6000|0)%3];
    let legs='stand',up=0,sq=1,walk=false;const nap=!calm&&t-awake>45000;
    if(x==null||calm||Math.abs(goal-x)>25*u)x=goal;
    if(hop!=null){const k=Math.min(1,(t-hop)/380);up=Math.sin(k*Math.PI)*5*u;legs='air';if(k==1){hop=null;land=t;up=0;legs='stand'}}
    else if(!nap&&Math.abs(goal-x)>2){walk=true;flip=goal<x;x+=Math.min(dt*.0045*u,Math.abs(goal-x))*(flip?-1:1);legs=(t/150|0)%2?'a':'b'}
    else flip=false;
    if(!calm&&t-land<110)sq=.84;
    // han tittar åt musen, annars lite omkring sig
    let ex=walk?1:calm?0:[0,0,1,0,0,0,-1,0][(t/1700|0)%8],ey=0;
    if(mouse&&!walk){const r=box.getBoundingClientRect(),look=(a,b)=>Math.abs(a-b)<16*u?0:a<b?-1:1;ex=look(mouse[0],r.left+x)*(flip?-1:1);ey=look(mouse[1],r.bottom-10*u)}
    if(nap)ex=ey=0;
    paint(legs,ex,ey,!nap&&(calm||t%4300>130),flip);c.style.transform=`translate(${Math.round(x-8*u)}px,${-Math.round(up)}px) scale(${(flip?-1:1)*(2-sq)},${sq})`;
    if(!calm)requestAnimationFrame(step)}
  fit();requestAnimationFrame(step);new ResizeObserver(()=>{fit();if(calm)requestAnimationFrame(step)}).observe(box);
  const wake=()=>awake=performance.now();addEventListener('keydown',wake);addEventListener('scroll',wake,{passive:true});
  if(!calm){addEventListener('pointermove',e=>{wake();if(e.pointerType=='mouse')mouse=[e.clientX,e.clientY]},{passive:true});
    // peta på honom, så hoppar han till
    c.addEventListener('pointerdown',()=>{wake();if(hop==null)hop=performance.now()})}
  return{ROWS,LEGS,PAL,furnish}})();
