const W=46,H=32,C=23;
const col={g:'#3fa66a',s:'#ffe066',t:'#a8713f',d:'#e8b04f',r:'#ff5a5f',w:'#ffffff',b:'#6fb7ff',p:'#d98cff',n:'#7a8aa6',y:'#ffd23f'};
const bulbs=['r','y','b','p','w'];
const widths=[1,2,3,4,3,4,5,6,7,5,6,7,8,9,10,8,9,10,11,12,13,14];
const dog=String.raw`      _.---._ ()
     /       \/
    {=========}
  __/  o   o  \__
 (  |    @    |  )
  \_|  \___/  |_/
     \___U___/
     /       \
    /  |   |  \
   |   |   |   |
  (___/     \___)`.split('\n');
const flakes=Array.from({length:26},()=>({x:Math.random()*W|0,y:Math.random()*H|0}));
let f=0;
function draw(){
  const g=[...Array(H)].map(()=>[...Array(W)].map(()=>[' ','']));
  const solid=g.map(r=>r.map(()=>false));
  const put=(x,y,ch,c)=>{if(x>=0&&x<W&&y>=0&&y<H){g[y][x]=[ch,c];solid[y][x]=true}};
  flakes.forEach((s,i)=>{g[s.y][s.x]=[i%3?'.':'*','n']});
  put(C,0,f%2?'|':' ','s');
  put(C-1,1,f%2?'-':'\\','s');put(C,1,'*','s');put(C+1,1,f%2?'-':'/','s');
  widths.forEach((w,i)=>{
    const y=i+2;
    for(let x=C-w+1;x<C+w;x++){
      if((x*3+i*7)%11===0) put(x,y,(x+i+f)%3?'o':'@',bulbs[(x+i+f)%5]);
      else put(x,y,(x+i*2)%7===0?'*':' ','g');
    }
    put(C-w,y,'/','g');put(C+w,y,'\\','g');
    const nx=widths[i+1];
    if(nx===undefined||nx<w){
      for(let k=(nx||0)+1;k<w;k++){put(C-k,y,'_','g');put(C+k,y,'_','g')}
      if(nx===undefined)for(let x=C-w+1;x<C+w;x++)put(x,y,'_','g');
    }
  });
  [24,25].forEach(y=>[...'|||||'].forEach((ch,i)=>put(C-2+i,y,ch,'t')));
  const gift=(x,c,rc)=>["  _\\/_  "," |  |  |"," |--+--|"," |__|__|"].forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch!==' '||(j>0&&i>1))put(x+i,23+j,ch,j===0||ch==='+'?rc:c)}));
  gift(2,'r','y');gift(36,'b','w');
  const ox=C-9,oy=16;
  dog.forEach((line,j)=>{
    for(let i=line.search(/\S/);i<line.trimEnd().length;i++){
      let ch=line[i],c='d';
      if(j<2)c='r';
      if(j===2||(j===0&&(ch==='('||ch===')')))c='w';
      if(j===3&&ch==='o'){c='w';if(f%8===7)ch='-'}
      if(ch==='@')c='n';
      if(ch==='U')c='r';
      put(ox+i,oy+j,ch,c);
    }
  });
  const tail=f%2?[[15,9,'_'],[16,9,'/'],[17,8,'/'],[15,10,'_'],[16,10,'/']]:[[15,9,'_'],[16,9,'_'],[17,9,'_'],[18,8,'/'],[15,10,'_'],[16,10,'_']];
  tail.forEach(([x,y,ch])=>put(ox+x,oy+y,ch,'d'));
  for(let x=0;x<W;x++)if(!solid[27][x])g[27][x]=['~','w'];
  [...'*  MERRY CHRISTMAS, CHLOE & DOTS!  *'].forEach((ch,i)=>g[28][C-18+i]=[ch,ch==='*'?'s':(i+f)%2?'r':'w']);
  const note = 'Love, Bryan';
[...note].forEach((ch,i)=>g[30][C-5+i]=[ch,ch==='*'?'s':(i+f)%2?'r':'w']);
  document.getElementById('art').innerHTML=g.map(row=>{
    let out='',cur='',buf='';
    const flush=()=>{if(buf)out+=cur?'<span style="color:'+col[cur]+'">'+buf+'</span>':buf;buf=''};
    row.forEach(([ch,c])=>{if(c!==cur){flush();cur=c}buf+=ch==='<'?'&lt;':ch});
    flush();return out;
  }).join('\n');
}
function tick(){
  f++;
  flakes.forEach(s=>{s.y=(s.y+1)%H;if(Math.random()<.3)s.x=(s.x+(Math.random()<.5?1:W-1))%W});
  draw();
}
let timer=null;
const btn=document.getElementById('btn');
function play(){timer=setInterval(tick,450);btn.textContent='Pause'}
btn.onclick=()=>{if(timer){clearInterval(timer);timer=null;btn.textContent='Play'}else play()};
draw();
if(matchMedia('(prefers-reduced-motion: reduce)').matches)btn.textContent='Play';else play();