{
const TY={no:['Normal','#a8a77a'],fi:['Fire','#ee8130'],wa:['Water','#6390f0'],gr:['Grass','#7ac74c'],el:['Electric','#f7d02c'],ic:['Ice','#96d9d6'],fg:['Fighting','#c22e28'],po:['Poison','#a33ea1'],gd:['Ground','#e2bf65'],fl:['Flying','#a98ff3'],ps:['Psychic','#f95587'],bu:['Bug','#a6b91a'],ro:['Rock','#b6a136'],gh:['Ghost','#735797'],dr:['Dragon','#6f35fc'],st:['Steel','#b7b7ce'],fa:['Fairy','#d685ad']};
const RAW="Bulbasaur:gr po|Ivysaur:gr po|Venusaur:gr po|Charmander:fi|Charmeleon:fi|Charizard:fi fl|Squirtle:wa|Wartortle:wa|Blastoise:wa|Caterpie:bu|Metapod:bu|Butterfree:bu fl|Weedle:bu po|Kakuna:bu po|Beedrill:bu po|Pidgey:no fl|Pidgeotto:no fl|Pidgeot:no fl|Rattata:no|Raticate:no|Spearow:no fl|Fearow:no fl|Ekans:po|Arbok:po|Pikachu:el|Raichu:el|Sandshrew:gd|Sandslash:gd|Nidoran♀:po|Nidorina:po|Nidoqueen:po gd|Nidoran♂:po|Nidorino:po|Nidoking:po gd|Clefairy:fa|Clefable:fa|Vulpix:fi|Ninetales:fi|Jigglypuff:no fa|Wigglytuff:no fa|Zubat:po fl|Golbat:po fl|Oddish:gr po|Gloom:gr po|Vileplume:gr po|Paras:bu gr|Parasect:bu gr|Venonat:bu po|Venomoth:bu po|Diglett:gd|Dugtrio:gd|Meowth:no|Persian:no|Psyduck:wa|Golduck:wa|Mankey:fg|Primeape:fg|Growlithe:fi|Arcanine:fi|Poliwag:wa|Poliwhirl:wa|Poliwrath:wa fg|Abra:ps|Kadabra:ps|Alakazam:ps|Machop:fg|Machoke:fg|Machamp:fg|Bellsprout:gr po|Weepinbell:gr po|Victreebel:gr po|Tentacool:wa po|Tentacruel:wa po|Geodude:ro gd|Graveler:ro gd|Golem:ro gd|Ponyta:fi|Rapidash:fi|Slowpoke:wa ps|Slowbro:wa ps|Magnemite:el st|Magneton:el st|Farfetch'd:no fl|Doduo:no fl|Dodrio:no fl|Seel:wa|Dewgong:wa ic|Grimer:po|Muk:po|Shellder:wa|Cloyster:wa ic|Gastly:gh po|Haunter:gh po|Gengar:gh po|Onix:ro gd|Drowzee:ps|Hypno:ps|Krabby:wa|Kingler:wa|Voltorb:el|Electrode:el|Exeggcute:gr ps|Exeggutor:gr ps|Cubone:gd|Marowak:gd|Hitmonlee:fg|Hitmonchan:fg|Lickitung:no|Koffing:po|Weezing:po|Rhyhorn:gd ro|Rhydon:gd ro|Chansey:no|Tangela:gr|Kangaskhan:no|Horsea:wa|Seadra:wa|Goldeen:wa|Seaking:wa|Staryu:wa|Starmie:wa ps|Mr. Mime:ps fa|Scyther:bu fl|Jynx:ic ps|Electabuzz:el|Magmar:fi|Pinsir:bu|Tauros:no|Magikarp:wa|Gyarados:wa fl|Lapras:wa ic|Ditto:no|Eevee:no|Vaporeon:wa|Jolteon:el|Flareon:fi|Porygon:no|Omanyte:ro wa|Omastar:ro wa|Kabuto:ro wa|Kabutops:ro wa|Aerodactyl:ro fl|Snorlax:no|Articuno:ic fl|Zapdos:el fl|Moltres:fi fl|Dratini:dr|Dragonair:dr|Dragonite:dr fl|Mewtwo:ps|Mew:ps";
const DEX=RAW.split('|').map((s,i)=>{const[nm,t]=s.split(':');return{n:i+1,name:nm,types:t.split(' ')}});
// type pools: "all" or one type (a dual-type Pokémon is in both)
const TYPES=Object.keys(TY).filter(t=>DEX.some(p=>p.types.includes(t)));
const ofType=t=>t==='all'?DEX:DEX.filter(p=>p.types.includes(t));
const TIERS={new:['Not seen','#33333d'],blank:['Blank spot','var(--t-blank)'],shaky:['Shaky','var(--t-shaky)'],learning:['Learning','var(--t-learning)'],locked:['Locked in','var(--t-locked)']};
const $=id=>document.getElementById(id);
const pad=n=>'#'+String(n).padStart(3,'0');
const norm=s=>s.toLowerCase().replace(/♀/g,'f').replace(/♂/g,'m').replace(/female$/,'f').replace(/male$/,'m').replace(/[^a-z]/g,'');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const chips=p=>p.types.map(t=>`<span class="chip" style="--c:${TY[t][1]}">${TY[t][0]}</span>`).join('');
// ---------- sprites ----------
// index of PokéAPI sprite URLs, built by scripts/build-sprites.mjs into js/sprites.js; falls back to the known URL pattern
const SP=window.KANTO_SPRITES||{base:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/',s:{}};
const spU=x=>/^https?:/.test(x)?x:SP.base+x;
const spr=n=>spU((SP.s[n]||[])[0]||n+'.png');                         // 96px pixel sprite
const art=n=>spU((SP.s[n]||[])[1]||'other/official-artwork/'+n+'.png'); // official artwork
const sprImg=n=>`<img class="spr-s" src="${spr(n)}" alt="" width="52" height="52" loading="lazy" decoding="async">`;
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.classList.add('noimg')},true);
// keep --hdr equal to the sticky header's height (the recall input bar sticks right under it)
{const h=document.querySelector('header'),set=()=>document.documentElement.style.setProperty('--hdr',h.offsetHeight+'px');set();if(window.ResizeObserver)new ResizeObserver(set).observe(h)}
const KEY='kanto-recall-v1';
const blank=()=>({v:1,updated:0,rounds:0,quizzes:0,p:{},days:{},log:[],hist:[]});
const num=x=>Number.isFinite(+x)?+x:0;
function clean(d){const s=blank();if(!d||typeof d!=='object')return s;s.updated=num(d.updated);s.rounds=num(d.rounds);s.quizzes=num(d.quizzes);
 for(const k in d.p||{}){const n=+k;if(n>=1&&n<=151){const r=d.p[k]||{};s.p[n]={pts:num(r.pts),ok:num(r.ok),miss:num(r.miss),last:num(r.last)}}}
 for(const k in d.days||{}){if(/^\d{4}-\d\d-\d\d$/.test(k)){const r=d.days[k]||{};s.days[k]={r:num(r.r),w:num(r.w)}}}
 s.log=(Array.isArray(d.log)?d.log:[]).slice(-300).map(e=>({t:num(e.t),n:Math.min(151,Math.max(1,num(e.n))),k:e.k==='ok'?'ok':'miss',s:['quiz','round','manual'].includes(e.s)?e.s:'quiz',d:num(e.d)}));
 // finished recall rounds, newest last: when, type, named, out of, time, missed dex numbers
 s.hist=(Array.isArray(d.hist)?d.hist:[]).slice(-30).filter(h=>h&&typeof h==='object').map(h=>({t:num(h.t),g:TYPES.includes(h.g)?h.g:'all',n:num(h.n),of:Math.max(1,num(h.of)),ms:num(h.ms),m:(Array.isArray(h.m)?h.m:[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=151)}));return s}
let S=blank();try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const rec=n=>S.p[n]||(S.p[n]={pts:0,ok:0,miss:0,last:0});
function tier(n){const r=S.p[n];if(!r||r.ok+r.miss===0)return'new';if(r.pts<=-10)return'blank';if(r.pts<10)return'shaky';if(r.pts<40)return'learning';return'locked'}
function record(n,ok,delta,src){const r=rec(n);r.pts+=delta;ok?r.ok++:r.miss++;r.last=Date.now();const d=today();const dd=S.days[d]||(S.days[d]={r:0,w:0});ok?dd.r++:dd.w++;S.log.push({t:Date.now(),n,k:ok?'ok':'miss',s:src,d:delta});if(S.log.length>300)S.log.splice(0,S.log.length-300)}
// ---------- saving ----------
// progress lives in localStorage only (static hosting, no backend); Stats > Backup moves it between devices
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let tt=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}
function flash(){const l=$('lens');l.classList.add('flash');setTimeout(()=>l.classList.remove('flash'),350)}
// ---------- ordering ----------
const weakSort=(a,b)=>{const ra=S.p[a.n]||{pts:0,miss:0},rb=S.p[b.n]||{pts:0,miss:0};return ra.pts-rb.pts||rb.miss-ra.miss||a.n-b.n};
// ---------- home: name all 151 ----------
// a menu (Play, recent rounds, accuracy, misses) in front of the recall round, pkmnquiz style, for all 151 or one type (LT); each type keeps its own round, which survives a reload on this device
// settings (quiz order/length/clue, round type, "Show numbers", "Reveal shadows") are remembered on this device
const PK='kanto-recall-prefs';let PR={};try{PR=JSON.parse(localStorage.getItem(PK))||{}}catch(e){}
let LT=TYPES.includes(PR.g)?PR.g:'all';
const pool=()=>ofType(LT),inPool=n=>LT==='all'||DEX[n-1].types.includes(LT),tyName=()=>LT==='all'?'':TY[LT][0];
const RK='kanto-recall-round',rk=()=>LT==='all'?RK:RK+'-'+LT;
// the timer only runs while the page is open: acc = time banked, seg = when the current running stretch began
const freshR=()=>({got:[],start:0,done:false,missed:[],acc:0,seg:0,updated:0});
function cleanR(x){if(!x||!Array.isArray(x.got))return null;const r=freshR(),ok=n=>Number.isInteger(n)&&n>=1&&n<=151&&inPool(n);
 r.got=[...new Set(x.got.filter(ok))];r.missed=Array.isArray(x.missed)?x.missed.filter(ok):[];r.start=num(x.start);r.done=!!x.done;r.updated=num(x.updated);
 r.acc='acc' in x?Math.max(0,num(x.acc)):(r.done&&x.end?Math.max(0,num(x.end)-r.start):0);
 return r}
const loadR=()=>{try{return cleanR(JSON.parse(localStorage.getItem(rk())))||freshR()}catch(e){return freshR()}};
let R=loadR(),playing=false;
const elapsed=()=>R.acc+(R.seg?Date.now()-R.seg:0);
function checkpoint(){if(R.seg){const t=Date.now();R.acc+=t-R.seg;R.seg=t}}
const keepLocal=()=>{try{localStorage.setItem(rk(),JSON.stringify(R))}catch(e){}};
function keepR(){checkpoint();R.updated=Date.now();keepLocal()}
function pauseR(){if(R.seg){checkpoint();R.seg=0;keepR()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseR();else if(playing&&R.start&&!R.done&&!R.seg)R.seg=Date.now()});
window.addEventListener('pagehide',pauseR);
const NAMES={};DEX.forEach(p=>{NAMES[norm(p.name)]=[p.n]});NAMES.nidoran=[29,32];NAMES.nidoranfemale=[29];NAMES.nidoranmale=[32];NAMES.farfetchd=[83];NAMES.mrmime=[122];
// one cell per Pokémon: a small empty grey ball (or its dex number with "Show numbers" on) until named, then its sprite (greyed out if missed)
$('l-grid').innerHTML=DEX.map(p=>`<div id="t${p.n}" role="img"><span class="bub"></span><img class="spr" alt="" width="56" height="56" loading="lazy" decoding="async" hidden></div>`).join('');
// pixel sprites sit in a 96px box with uneven padding, so crop each to its content: every Pokémon then fills its tile the same.
// Falls back to the raw sprite (.raw) if the image can't be read.
const TRIM={};
function trimSpr(n,im){if(TRIM[n]){im.src=TRIM[n];return}const o=new Image(),raw=()=>{im.classList.add('raw');im.src=spr(n)};o.crossOrigin='anonymous';o.onerror=raw;
 o.onload=()=>{try{const w=o.naturalWidth,h=o.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(o,0,0);const d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>8){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return raw();const bw=x1-x0+1,bh=y1-y0+1,s=Math.max(bw,bh)+2,k=document.createElement('canvas');k.width=k.height=s;
  k.getContext('2d').drawImage(c,((s-bw)>>1)-x0,((s-bh)>>1)-y0);im.src=TRIM[n]=k.toDataURL()}catch(e){raw()}};o.src=spr(n)}
// tiles outside the round's type are blacked out; "Reveal shadows" shows each unnamed Pokémon's silhouette instead of its ball
function renderLog(pop){const got=new Set(R.got),miss=new Set(R.missed),nums=$('l-nums').checked,sh=$('l-sil').checked,tot=pool().length,tn=tyName();
 DEX.forEach(p=>{const t=$('t'+p.n),[b,im]=t.children;
  if(!inPool(p.n)){t.className='off';b.className='bub';b.textContent='';b.hidden=false;im.hidden=true;t.title='';t.setAttribute('aria-label',`${pad(p.n)}, not ${tn}-type`);return}
  const g=got.has(p.n),m=miss.has(p.n),show=g||m||sh;t.className=g?'got':m?'miss':sh?'sh':'';
  b.className='bub'+(nums?'':' ball');b.textContent=nums?p.n:'';b.hidden=show;t.title=g||m?`${pad(p.n)} ${p.name}`:nums?pad(p.n):'';t.setAttribute('aria-label',g||m?`${pad(p.n)} ${p.name}${m?' (missed)':''}`:`${pad(p.n)} not named yet`);
  if(show){if(!im.dataset.s){im.dataset.s=1;trimSpr(p.n,im)}im.hidden=false}else im.hidden=true});
 if(pop)$('t'+pop).classList.add('pop');
 $('l-lab').textContent=`Name all ${tn?tn+'-type ':''}Pokémon:`;$('l-tot').textContent=tot;
 $('l-count').textContent=R.got.length;$('l-in').disabled=R.done;$('l-give').disabled=R.done||!R.got.length;
 $('l-res').hidden=!R.done;if(R.done){$('l-rt').textContent=`You named ${R.got.length} of ${tot}`;$('l-rs').textContent=R.missed.length?`${R.missed.length} added to your forgot list.`:'You got every single one.';$('l-missed').textContent=R.missed.length?R.missed.map(n=>DEX[n-1].name).join(', '):'None';$('l-quiz').hidden=!R.missed.length}tick()}
function fmt(ms){const s=Math.floor(ms/1000),z=x=>String(x).padStart(2,'0');return z(Math.floor(s/3600))+':'+z(Math.floor(s/60)%60)+':'+z(s%60)}
function tick(){$('l-time').textContent=R.start?fmt(elapsed()):'00:00:00'}
let ckN=0;setInterval(()=>{if(R.seg&&!R.done){tick();if(++ckN%5===0){checkpoint();keepLocal()}}},1000);
// a correct name is taken at once; if it's already found but starts a longer one still to find (Mew/Mewtwo, Pidgeot/Pidgeotto, Kabuto/Kabutops), keep typing instead of clearing
// in a type round, a real name of another type is turned away (unless it starts a longer name of this type still to find)
function accept(force){if(R.done)return;const inp=$('l-in'),g=norm(inp.value);const all=NAMES[g];if(!all)return;
 const ns=all.filter(inPool),n=ns.find(x=>!R.got.includes(x));
 if(!n){if(!force&&DEX.some(p=>inPool(p.n)&&!R.got.includes(p.n)&&!all.includes(p.n)&&norm(p.name).length>g.length&&norm(p.name).startsWith(g)))return;
  $('l-msg').textContent=ns.length?`Already got ${DEX[ns[0]-1].name}.`:`${DEX[all[0]-1].name} isn't ${tyName()}-type.`;inp.value='';return}
 if(!R.start)R.start=Date.now();if(!R.seg)R.seg=Date.now();R.got.push(n);inp.value='';keepR();flash();
 $('l-msg').textContent=`${pad(n)} ${DEX[n-1].name}`;renderLog(n);if(R.got.length===pool().length)finishRound()}
$('l-in').addEventListener('input',()=>accept(false));
$('l-in').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();accept(true)}});
function finishRound(){const got=new Set(R.got);R.missed=pool().filter(p=>!got.has(p.n)).map(p=>p.n);checkpoint();R.seg=0;R.done=true;
 R.missed.forEach(n=>record(n,false,-10,'round'));R.got.forEach(n=>record(n,true,2,'round'));S.rounds++;
 S.hist.push({t:Date.now(),g:LT,n:R.got.length,of:pool().length,ms:R.acc,m:R.missed.slice()});if(S.hist.length>30)S.hist.splice(0,S.hist.length-30);save();keepR();renderAll();
 $('l-msg').textContent=`Round saved · ${fmt(R.acc)}`;}
let giveArm=0;$('l-give').addEventListener('click',e=>{if(!giveArm){giveArm=setTimeout(()=>{giveArm=0;e.target.textContent='Give Up'},4000);e.target.textContent='Sure?';return}clearTimeout(giveArm);giveArm=0;e.target.textContent='Give Up';finishRound()});
function newRound(){if(!R.done&&R.got.length&&!confirmNew){confirmNew=setTimeout(()=>{confirmNew=0;$('l-new').textContent='Reset'},4000);$('l-new').textContent='Sure?';return}
 clearTimeout(confirmNew);confirmNew=0;$('l-new').textContent='Reset';R=freshR();keepR();renderLog();$('l-msg').textContent='Timer starts with your first correct name.';$('l-in').focus()}
let confirmNew=0;$('l-new').addEventListener('click',newRound);$('l-new2').addEventListener('click',newRound);
// menu <-> game; leaving the game pauses the timer, and Play resumes a round in progress (or starts a fresh one after a finished round)
function showGame(on){playing=on;$('l-menu').hidden=on;$('l-game').hidden=!on;
 if(!on){pauseR();clearTimeout(giveArm);giveArm=0;$('l-give').textContent='Give Up';clearTimeout(confirmNew);confirmNew=0;$('l-new').textContent='Reset';renderMenu();return}
 if(R.done){R=freshR();keepR()}if(R.start&&!R.seg&&!document.hidden)R.seg=Date.now();
 $('l-in').value='';$('l-msg').textContent=R.got.length?'Round resumed.':'Timer starts with your first correct name.';renderLog();window.scrollTo(0,0);setTimeout(()=>$('l-in').focus(),50)}
$('l-play').addEventListener('click',()=>showGame(true));$('l-back').addEventListener('click',()=>showGame(false));$('l-back2').addEventListener('click',()=>showGame(false));
const typeLabel=g=>g==='all'?'All 151':`<span class="chip" style="--c:${TY[g][1]}">${TY[g][0]}</span>`;
const accC=a=>a>=.8?'var(--t-locked)':a>=.5?'var(--t-learning)':a>=.25?'var(--t-shaky)':'var(--t-blank)';
const missChip=(n,x)=>`<span class="mp" title="${pad(n)} ${DEX[n-1].name}">${sprImg(n)}<span>${DEX[n-1].name}${x?` <small class="mute">×${x}</small>`:''}</span></span>`;
function renderMenu(){const tn=tyName(),on=R.start&&!R.done,H=S.hist;
 $('l-play').textContent=on?'Resume':'Play';
 $('l-cur').textContent=on?`${tn?tn+'-type round':'Round'} in progress: ${R.got.length}/${pool().length} named · ${fmt(elapsed())}`:`${pool().length} ${tn?tn+'-type ':''}Pokémon to name. The timer starts with your first one.`;
 const sg=H.reduce((a,x)=>a+x.n,0),so=H.reduce((a,x)=>a+x.of,0),best=H.reduce((b,x)=>Math.max(b,x.n/x.of),0);
 $('l-kpis').innerHTML=[['Rounds played',H.length],['Accuracy',so?Math.round(sg/so*100)+'%':'–'],['Best round',H.length?Math.round(best*100)+'%':'–'],['Missed',so-sg]].map(([a,b])=>`<div class="kpi"><b>${b}</b><span class="small mute">${a}</span></div>`).join('');
 $('l-hist').innerHTML=H.slice(-10).reverse().map(h=>{const a=h.n/h.of;return`<li><div class="rr-top">${typeLabel(h.g)}<span class="small mute">${new Date(h.t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</span></div>
  <div class="rr-row"><b>${h.n}/${h.of}</b><span class="rr-bar"><i style="width:${a*100}%;background:${accC(a)}"></i></span><b>${Math.round(a*100)}%</b><span class="mute small">${fmt(h.ms)}</span></div>
  ${h.m.length?`<details><summary>Missed ${h.m.length}</summary><div class="mlist">${h.m.map(n=>missChip(n)).join('')}</div></details>`:'<p class="small mute" style="margin:4px 0 0">Perfect round, nothing missed.</p>'}</li>`}).join('')||'<li class="mute small">No rounds yet. Press Play to start one.</li>';
 const c={};H.forEach(h=>h.m.forEach(n=>c[n]=(c[n]||0)+1));const top=Object.keys(c).map(Number).sort((a,b)=>c[b]-c[a]||a-b).slice(0,16);
 $('l-most').innerHTML=top.map(n=>missChip(n,c[n])).join('')||'<span class="mute small">Nothing missed yet.</span>'}
$('l-quiz').addEventListener('click',()=>{document.querySelector('input[name=m][value=forgot]').checked=true;const n=R.missed.length;document.querySelector(`input[name=l][value="${n<=10?10:n<=20?20:n<=50?50:151}"]`).checked=true;pendingStart=true;if(location.hash==='#quiz')route();else location.hash='quiz'});let pendingStart=false;
// ---------- quiz ----------
let Q=null;
const val=name=>document.querySelector(`input[name=${name}]:checked`).value;
['m','l','c'].forEach(k=>{const i=PR[k]&&document.querySelector(`input[name=${k}][value="${String(PR[k]).replace(/[^a-z0-9]/g,'')}"]`);if(i)i.checked=true});$('l-nums').checked=PR.n===true;$('l-sil').checked=PR.s===true;
const savePrefs=()=>{try{localStorage.setItem(PK,JSON.stringify({m:val('m'),l:val('l'),c:val('c'),g:LT,n:$('l-nums').checked,s:$('l-sil').checked}))}catch(e){}};
$('l-nums').addEventListener('change',()=>{renderLog();savePrefs()});$('l-sil').addEventListener('change',()=>{renderLog();savePrefs()});
// round type picker: switching pauses this round and resumes (or starts) that type's own round
$('l-type').innerHTML=['all',...TYPES].map(t=>`<label${t==='all'?'':` style="--c:${TY[t][1]}"`}><input type="radio" name="lt" value="${t}"${t===LT?' checked':''}>${t==='all'?'All 151':TY[t][0]}${t==='all'?'':` <small>${ofType(t).length}</small>`}</label>`).join('');
function setLT(t){if(!(t==='all'||TYPES.includes(t)))return;const i=document.querySelector(`input[name=lt][value="${t}"]`);if(i)i.checked=true;if(t===LT)return;
 pauseR();LT=t;R=loadR();clearTimeout(giveArm);giveArm=0;$('l-give').textContent='Give Up';clearTimeout(confirmNew);confirmNew=0;$('l-new').textContent='Reset';
 $('l-in').value='';$('l-msg').textContent=R.done?`Round saved · ${fmt(R.acc)}`:R.got.length?'Round resumed. The timer picks up with your next name.':'Timer starts with your first correct name.';
 savePrefs();renderLog();renderMenu()}
$('l-type').addEventListener('change',e=>setLT(e.target.value));
function buildQueue(){const m=val('m'),len=+val('l');let list=[...DEX];
 if(m==='weak')list.sort(weakSort);else if(m==='forgot')list=list.filter(p=>(S.p[p.n]||{}).miss>0).sort(weakSort);else if(m==='rand'){for(let i=list.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[list[i],list[j]]=[list[j],list[i]]}}
 return list.slice(0,len).map(p=>p.n)}
function preview(){const q=buildQueue();
 $('q-preview').textContent=q.length?`${q.length} Pokémon, starting with ${pad(q[0])}${val('m')==='weak'||val('m')==='forgot'?' (your weakest)':''}.`:`No Pokémon on your forgot list yet. Log a round or pick another order.`;$('q-start').disabled=!q.length}
document.querySelectorAll('#q-mode input,#q-len input,#q-clue input').forEach(i=>i.addEventListener('change',()=>{preview();savePrefs()}));
function startQuiz(){const q=buildQueue();if(!q.length)return;Q={q,i:0,r:0,w:0,again:new Set(),missed:new Set(),total:q.length,clue:val('c')};$('q-setup').hidden=true;$('q-done').hidden=true;$('q-run').hidden=false;S.quizzes++;showCard()}
function showCard(){if(Q.i>=Q.q.length)return endQuiz();const p=DEX[Q.q[Q.i]-1];Q.cur=p;Q.hint=0;Q.ans=false;
 // sprite: blacked-out silhouette (Clue: silhouette) or invisible until answered; no transition here so the next card never flashes
 const im=$('q-spr');im.className='spr '+(Q.clue==='sil'?'sil':'hid');im.src=spr(p.n);im.alt='';
 const nx=Q.q[Q.i+1];if(nx)new Image().src=spr(nx);
 $('q-num').textContent=pad(p.n);$('q-types').innerHTML=chips(p);$('q-hint').textContent='';$('q-verdict').textContent='';$('q-verdict').className='verdict';
 $('q-in').value='';$('q-in').disabled=false;$('q-go').textContent='Check';$('q-hintb').disabled=false;$('q-skip').disabled=false;
 $('q-pos').textContent=`Card ${Q.i+1} of ${Q.q.length}${Q.again.has(Q.i)?' · second try':''}`;$('q-prog').style.width=(Q.i/Q.q.length*100)+'%';$('q-r').textContent=Q.r;$('q-w').textContent=Q.w;$('q-in').focus()}
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function answer(skip){const p=Q.cur,g=norm($('q-in').value),t=norm(p.name);
 const alt=p.n===29||p.n===32?['nidoran']:[];const dist=lev(g,t);const tol=t.length>=9?2:t.length>=5?1:0;
 const ok=!skip&&g&&(g===t||alt.includes(g)||dist<=tol);
 if(!skip&&!g){$('q-in').focus();return}
 Q.ans=true;$('q-spr').className='spr rev'+(Q.clue==='sil'?'':' fade');$('q-spr').alt=p.name;$('q-in').disabled=true;$('q-hintb').disabled=true;$('q-skip').disabled=true;$('q-go').textContent='Next';
 const v=$('q-verdict');
 if(ok){const pts=Q.hint?5:10;record(p.n,true,pts,'quiz');Q.r++;v.className='verdict ok';v.textContent=`${p.name}! +${pts}`+(g!==t&&!alt.includes(g)?' (close spelling)':'');flash()}
 else{record(p.n,false,-8,'quiz');Q.w++;Q.missed.add(p.n);v.className='verdict no';v.textContent=`It's ${p.name}. −8`;
  if(!Q.again.has(Q.i)){const at=Math.min(Q.q.length,Q.i+4);Q.q.splice(at,0,p.n);const sh=new Set();Q.again.forEach(x=>sh.add(x>=at?x+1:x));sh.add(at);Q.again=sh}}
 save();$('q-r').textContent=Q.r;$('q-w').textContent=Q.w;$('q-go').focus()}
$('q-form').addEventListener('submit',e=>{e.preventDefault();if(Q.ans){Q.i++;showCard()}else answer(false)});
$('q-go').addEventListener('click',e=>{if(Q&&Q.ans){e.preventDefault();Q.i++;showCard()}});
$('q-skip').addEventListener('click',()=>answer(true));
$('q-hintb').addEventListener('click',()=>{const p=Q.cur;Q.hint++;
 const shape=p.name[0]+' '+p.name.slice(1).replace(/[A-Za-z]/g,'_ ').trim();const a=DEX[p.n-2],b=DEX[p.n];
 $('q-hint').textContent=Q.hint===1?`${shape} (${norm(p.name).length} letters)`:`Between ${a?a.name:'the start'} and ${b?b.name:'the end'} · ${shape}`;
 if(Q.hint>=2)$('q-hintb').disabled=true;$('q-in').focus()});
function endQuiz(){$('q-run').hidden=true;$('q-done').hidden=false;$('q-prog').style.width='100%';const tot=Q.r+Q.w;
 $('q-dt').textContent=(Q.w?`${Q.r} of ${tot} on the first or second try`:`Perfect run, ${Q.r} for ${Q.r}`);
 $('q-ds').textContent=`Weakest-first order updates as you go, so the next quiz starts where you're shakiest.`;
 const m=[...Q.missed].sort((a,b)=>weakSort(DEX[a-1],DEX[b-1]));
 $('q-dl').innerHTML=m.length?m.map(n=>`<li>${sprImg(n)}<span>${pad(n)} ${DEX[n-1].name}</span></li>`).join(''):'<li>Nothing — every card stuck.</li>';Q=null;renderAll()}
$('q-start').addEventListener('click',startQuiz);$('q-again').addEventListener('click',()=>{$('q-done').hidden=true;$('q-setup').hidden=false;preview()});
$('q-end').addEventListener('click',endQuiz);
// ---------- rankings ----------
function renderRanks(){const q=norm($('r-q').value),s=$('r-sort').value,f=$('r-tier').value;let l=[...DEX].sort(weakSort);
 const rank={};l.forEach((p,i)=>rank[p.n]=151-i);
 if(s==='strong')l.reverse();else if(s==='dex')l.sort((a,b)=>a.n-b.n);else if(s==='miss')l.sort((a,b)=>((S.p[b.n]||{}).miss||0)-((S.p[a.n]||{}).miss||0)||weakSort(a,b));
 l=l.filter(p=>(!f||tier(p.n)===f)&&(!q||norm(p.name).includes(q)||String(p.n)===$('r-q').value.trim()));
 $('r-body').innerHTML=l.map(p=>{const r=S.p[p.n]||{pts:0,ok:0,miss:0},t=tier(p.n),w=Math.max(4,Math.min(100,(r.pts+30)/80*100));
  return`<tr data-n="${p.n}"><td class="n">${rank[p.n]}</td><td><div class="pk">${sprImg(p.n)}<span><b>${p.name}</b> <span class="mute small">${pad(p.n)}</span></span></div></td><td class="hide-s"><span class="chips">${chips(p)}</span></td><td><span class="tier" style="--c:${TIERS[t][1]}">${TIERS[t][0]}</span></td><td class="n"><span class="meter hide-s"><i style="width:${w}%;background:${TIERS[t][1]}"></i></span> ${r.pts}</td><td class="n hide-s">${r.ok} / ${r.miss}</td></tr>`}).join('')||'<tr><td colspan="6" class="mute">No Pokémon match.</td></tr>'}
['r-q','r-sort','r-tier'].forEach(id=>$(id).addEventListener('input',renderRanks));
$('r-body').addEventListener('click',e=>{const tr=e.target.closest('tr[data-n]');if(tr)openSheet(+tr.dataset.n)});
// ---------- sheet ----------
function openSheet(n){const p=DEX[n-1],r=S.p[n]||{pts:0,ok:0,miss:0,last:0},t=tier(n);
 $('sh-body').innerHTML=`<div class="sh-top"><img class="sh-art" src="${art(n)}" alt="${p.name}" width="140" height="140"><div><div class="mute small">${pad(n)}</div><h2>${p.name}</h2><div class="chips" style="margin:10px 0">${chips(p)}</div></div></div>
 <p><span class="tier" style="--c:${TIERS[t][1]}">${TIERS[t][0]}</span> · <b>${r.pts}</b> points</p><p class="small mute">${r.ok} remembered · ${r.miss} forgotten${r.last?' · last seen '+new Date(r.last).toLocaleDateString():''}</p>
 <div class="row"><button class="btn p" data-a="miss">I forgot it (−10)</button><button class="btn" data-a="ok">I knew it (+5)</button><button class="btn" data-a="x">Close</button></div>`;
 $('sheet').dataset.n=n;$('sheet').classList.add('on');$('sh-body').querySelector('[data-a=x]').focus()}
$('sheet').addEventListener('click',e=>{const a=e.target.dataset.a,n=+$('sheet').dataset.n;if(e.target.id==='sheet'||a==='x'){$('sheet').classList.remove('on');return}
 if(a==='miss'||a==='ok'){record(n,a==='ok',a==='ok'?5:-10,'manual');save();renderAll();openSheet(n);toast(a==='ok'?'Logged as remembered':'Added to forgot list')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('sheet').classList.remove('on')});
// ---------- stats ----------
function renderStats(){let ok=0,miss=0;for(const k in S.p){ok+=S.p[k].ok;miss+=S.p[k].miss}const tot=ok+miss,days=Object.keys(S.days).sort();
 let streak=0;{const d=new Date();if(!S.days[today()])d.setDate(d.getDate()-1);for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(S.days[k]&&(S.days[k].r+S.days[k].w)){streak++;d.setDate(d.getDate()-1)}else break}}
 const kp=[['Answers logged',tot],['Accuracy',tot?Math.round(ok/tot*100)+'%':'–'],['Day streak',streak],['Days practiced',days.length],['Quizzes',S.quizzes],['Rounds logged',S.rounds]];
 $('s-kpis').innerHTML=kp.map(([a,b])=>`<div class="kpi"><b>${b}</b><span class="small mute">${a}</span></div>`).join('');
 const c={blank:0,shaky:0,learning:0,locked:0,new:0};DEX.forEach(p=>c[tier(p.n)]++);
 $('s-stack').innerHTML=Object.keys(c).map(k=>c[k]?`<i style="width:${c[k]/151*100}%;background:${TIERS[k][1]}" title="${TIERS[k][0]}: ${c[k]}"></i>`:'').join('');
 $('s-leg').innerHTML=Object.keys(c).map(k=>`<span style="--c:${TIERS[k][1]}">${TIERS[k][0]} ${c[k]}</span>`).join('');
 const rows=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');rows.push([d,S.days[k]||{r:0,w:0}])}
 const mx=Math.max(1,...rows.map(([,v])=>v.r+v.w));
 $('s-days').innerHTML=rows.map(([d,v])=>`<div class="hbar"><span class="mute">${d.toLocaleDateString(undefined,{month:'short',day:'numeric'})}</span><span class="tr" style="background:none"><i style="width:${v.r/mx*100}%;background:var(--t-locked)"></i><i style="width:${v.w/mx*100}%;background:var(--t-blank)"></i></span><span class="n mute" style="text-align:end">${v.r+v.w?Math.round(v.r/(v.r+v.w)*100)+'%':''}</span></div>`).join('');
 const top=DEX.filter(p=>(S.p[p.n]||{}).miss).sort((a,b)=>S.p[b.n].miss-S.p[a.n].miss||weakSort(a,b)).slice(0,10);
 $('s-top').innerHTML=top.length?top.map(p=>`<li>${sprImg(p.n)}<span><b>${p.name}</b> <span class="mute small">${pad(p.n)} · forgotten ${S.p[p.n].miss}×</span></span></li>`).join(''):'<li class="mute">Nothing forgotten yet.</li>';
 $('s-log').innerHTML=S.log.slice(-15).reverse().map(e=>`<li>${e.k==='ok'?'Remembered':'Forgot'} <b>${DEX[e.n-1].name}</b> <span class="mute">${e.s==='round'?'pkmnquiz round':e.s} · ${e.d>0?'+':''}${e.d} · ${new Date(e.t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</span></li>`).join('')||'<li class="mute">No activity yet. Take a quiz or log a round.</li>'}
$('s-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S));toast('Backup copied')}catch(e){$('s-imp').value=JSON.stringify(S);$('s-imp').select();toast('Select and copy the text below')}});
$('s-import').addEventListener('click',()=>{try{const d=clean(JSON.parse($('s-imp').value));if(!Object.keys(d.p).length)throw 0;S=d;$('s-imp').value='';save();renderAll();toast('Backup restored')}catch(e){toast('That backup could not be read')}});
let armed=0;$('s-reset').addEventListener('click',e=>{if(!armed){armed=setTimeout(()=>{armed=0;e.target.textContent='Reset all progress'},4000);e.target.textContent='Tap again to erase everything';return}clearTimeout(armed);armed=0;e.target.textContent='Reset all progress';S=blank();save();renderAll();toast('Progress reset')});
// ---------- routing ----------
function renderAll(){renderLog();renderMenu();renderRanks();renderStats();if(!Q)preview()}
function route(){const v=['home','quiz','ranks','stats'].includes(location.hash.slice(1))?location.hash.slice(1):'home';  // home = Name all 151 (menu, then the game)
 document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
 if(v==='quiz'&&!Q){$('q-run').hidden=true;$('q-done').hidden=true;$('q-setup').hidden=false;preview();if(pendingStart){pendingStart=false;startQuiz()}}
 if(v==='home'||playing)showGame(false);
 if(v==='ranks')renderRanks();if(v==='stats')renderStats();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
renderAll();route();
}
