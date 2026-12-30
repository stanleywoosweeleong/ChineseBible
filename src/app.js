"use strict";
{
const URL_="https://stanleywoosweeleong.github.io/ChineseBible/",LIVE=/github\.io$/.test(location.hostname);
const PENS=__PENS__,NAMES=__NAMES__,CHAPS=__CHAPS__,TEXT="text/cuv-1.txt",LINES=__LINES__;
const T={
zh:{html:"zh-Hans",code:"中文",app:"书法圣经",size:"字体大小",share:"分享",close:"关闭",dir:"排版方向",v:"竖排",h:"横排",find:"查找",findHint:"输入字词，或章节如“约翰福音 3:16”。",ot:"旧约",nt:"新约",book:"选择书卷",chap:"选择章",
penT:"选择书法家",info:p=>`${p.zh}（${p.era}）。圣经用字 3,092 个，其中 ${p.own} 个取自他的原作${p.fol?`，${p.fol} 个取自何绍基临写的颜体`:""}，约占经文 ${p.pct}%。其余用同一来源的笔画和偏旁拼成。`,own:n=>`原字 ${n}`,
markOn:"标出哪些字不是原字",markOff:"不再标出",kb:"红色：拼成的字",kf:"蓝色：何绍基所写",k0:"黑色：原字",all:"下载全部六家，离线可读（约 17 MB）",allGo:(a,b)=>`正在下载 ${a} / ${b}`,allOk:"六家字体已存好，离线可读",srcT:"字的来源",
next:"下一页",prev:"上一页",nextC:"下一章",prevC:"上一章",loadF:n=>`正在载入${n}的字`,loadT:"正在载入经文",fail:"载入失败，请检查网络。",retry:"再试一次",none:"找不到。请试试更短的词。",hits:(n,m)=>n>m?`共 ${n} 节，先列出 ${m} 节`:`共 ${n} 节`,wa:"用 WhatsApp 分享",copyV:"复制经文",copyL:"复制链接",copied:"已复制",
shareT:"分享软件",scan:"用手机相机扫描，即可打开。",more:"更多软件：",ios:"iPhone：在 Safari 点“分享”，再点“添加到主屏幕”，离线也能读。",msg:"书法圣经：用六大书法家的字读圣经，可竖排或横排。免费，可离线。",update:"新版本已备好，点这里更新。",cv:"和合本"},
en:{html:"en",code:"EN",app:"Calligraphy Bible",size:"Text size",share:"Share",close:"Close",dir:"Reading direction",v:"Down",h:"Across",find:"Find",findHint:"Type Chinese words, or a reference such as John 3:16.",ot:"Old Testament",nt:"New Testament",book:"Choose a book",chap:"Choose a chapter",
penT:"Choose a master",info:p=>`${p.en} (${p.zh}, ${p.era}). The Bible uses 3,092 different characters. ${p.own} are his own writing${p.fol?`, and ${p.fol} are by He Shaoji, who wrote in Yan’s style`:""}. That is about ${p.pct}% of the text. The rest are built from strokes and parts of the same works.`,own:n=>`${n} his own`,
markOn:"Show which characters are not his own",markOff:"Stop showing",kb:"Red: built from parts",kf:"Blue: by He Shaoji",k0:"Black: his own",all:"Download all six to read offline (about 17 MB)",allGo:(a,b)=>`Downloading ${a} of ${b}`,allOk:"All six are saved for reading offline",srcT:"Where the characters come from",
next:"Next page",prev:"Previous page",nextC:"Next chapter",prevC:"Previous chapter",loadF:n=>`Loading ${n}’s characters`,loadT:"Loading the Bible text",fail:"Could not load. Please check the internet.",retry:"Try again",none:"Nothing found. Try a shorter word.",hits:(n,m)=>n>m?`${n} verses. The first ${m} are shown`:`${n} verses`,wa:"Share on WhatsApp",copyV:"Copy verse",copyL:"Copy link",copied:"Copied",
shareT:"Share this app",scan:"Scan with a phone camera to open the app.",more:"More apps:",ios:"On iPhone: tap Share in Safari, then Add to Home Screen, to read offline.",msg:"Calligraphy Bible: read the Chinese Bible in the hand of six great masters, top to bottom or left to right. Free, and works offline.",update:"A new version is ready. Tap to load it.",cv:"Chinese Union Version"},
ms:{html:"ms",code:"BM",app:"Alkitab Kaligrafi",size:"Saiz teks",share:"Kongsi",close:"Tutup",dir:"Arah bacaan",v:"Tegak",h:"Datar",find:"Cari",findHint:"Taip perkataan Cina, atau rujukan seperti Yohanes 3:16.",ot:"Perjanjian Lama",nt:"Perjanjian Baru",book:"Pilih kitab",chap:"Pilih bab",
penT:"Pilih ahli kaligrafi",info:p=>`${p.en} (${p.zh}, ${p.era}). Alkitab ini menggunakan 3,092 aksara berbeza. ${p.own} ialah tulisan beliau sendiri${p.fol?`, dan ${p.fol} ditulis oleh He Shaoji dalam gaya Yan`:""}. Itu kira-kira ${p.pct}% daripada teks. Selebihnya dibina daripada garisan dan bahagian karya yang sama.`,own:n=>`${n} tulisan asli`,
markOn:"Tunjukkan aksara yang bukan tulisan asli",markOff:"Berhenti tunjuk",kb:"Merah: dibina daripada bahagian",kf:"Biru: oleh He Shaoji",k0:"Hitam: tulisan asli",all:"Muat turun keenam-enam untuk bacaan luar talian (kira-kira 17 MB)",allGo:(a,b)=>`Memuat turun ${a} daripada ${b}`,allOk:"Keenam-enam sudah disimpan",srcT:"Sumber aksara",
next:"Halaman seterusnya",prev:"Halaman sebelumnya",nextC:"Bab seterusnya",prevC:"Bab sebelumnya",loadF:n=>`Memuatkan aksara ${n}`,loadT:"Memuatkan teks Alkitab",fail:"Gagal dimuatkan. Sila semak internet.",retry:"Cuba lagi",none:"Tiada hasil. Cuba perkataan lebih pendek.",hits:(n,m)=>n>m?`${n} ayat. ${m} yang pertama ditunjukkan`:`${n} ayat`,wa:"Kongsi di WhatsApp",copyV:"Salin ayat",copyL:"Salin pautan",copied:"Disalin",
shareT:"Kongsi aplikasi",scan:"Imbas dengan kamera telefon untuk membuka aplikasi.",more:"Aplikasi lain:",ios:"iPhone: tekan Kongsi di Safari, kemudian Tambah ke Skrin Utama, untuk membaca di luar talian.",msg:"Alkitab Kaligrafi: baca Alkitab Cina dalam tulisan enam mahaguru, tegak atau datar. Percuma, dan boleh dibaca di luar talian.",update:"Versi baharu sudah sedia. Tekan untuk memuatkannya.",cv:"Chinese Union Version"}};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const KEY="calligraphy-bible.";const get=(k,d)=>{try{const v=localStorage.getItem(KEY+k);return v===null?d:JSON.parse(v)}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}};
const SIZES=[24,30,37,46];
const S={lang:get("lang",null),pen:get("pen","yan"),dir:get("dir","v"),size:get("size",1),at:get("at",[43,1,1]),mark:get("mark",false)};
if(!PENS[S.pen])S.pen="yan";if(!T[S.lang])S.lang=null;if(!SIZES[S.size])S.size=1;
let L=T[S.lang||"zh"],B=null,page=0,pages=1,step=1,ready=false,test=0,pb=0;
const okAt=a=>Array.isArray(a)&&CHAPS[a[0]-1]>=a[1]&&a[1]>0&&a[2]>0;if(!okAt(S.at))S.at=[43,1,1];
const fromHash=()=>{const m=/^#(\d+)-(\d+)(?:-(\d+))?$/.exec(location.hash);if(!m)return false;const a=[+m[1],+m[2],+(m[3]||1)];if(!okAt(a))return false;S.at=a;return true};fromHash();
const name=b=>NAMES[S.lang||"zh"][b-1],ref=(b,c,v)=>name(b)+" "+c+(v?":"+v:"");
const penName=k=>S.lang==="zh"||!S.lang?PENS[k].zh:PENS[k].en;
const D="零一二三四五六七八九",num=n=>{let s="";if(n>=100){s="一百";n%=100;if(!n)return s;if(n<10)return s+"零"+D[n];return s+D[n/10|0]+"十"+(n%10?D[n%10]:"")}if(n>=10)return(n>=20?D[n/10|0]:"")+"十"+(n%10?D[n%10]:"");return D[n]};

/* loading, with real progress */
async function bytes(url,total,on){const r=await fetch(url);if(!r.ok)throw Error(url);if(!r.body)return r.arrayBuffer();const rd=r.body.getReader(),a=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;on&&on(Math.min(1,n/total))}return new Blob(a).arrayBuffer()}
const fonts={};
function font(k,on){return fonts[k]=fonts[k]||bytes("fonts/"+k+"-"+PENS[k].ver+".woff2",PENS[k].size,on).then(b=>new FontFace("m-"+k,b).load()).then(f=>document.fonts.add(f)).catch(e=>{delete fonts[k];throw e})}
let textP;
function text(on){return textP=textP||bytes(TEXT,__TSIZE__,on).then(b=>{const a=new TextDecoder().decode(b).trim().split("\n");if(a.length!==LINES)throw Error("text");B=CHAPS.map(n=>Array.from({length:n},()=>[]));for(const l of a){const[b,c,v,e,t]=l.split("|");B[b-1][c-1].push([+v,+e,t])}}).catch(e=>{textP=null;throw e})}
function wait(t,p,bad){$("wait").hidden=false;$("V").hidden=$("H").hidden=$("pager").hidden=true;$("waitT").textContent=t;$("waitP").hidden=!!bad;$("waitP").style.setProperty("--p",(p*100|0)+"%");$("retry").hidden=!bad}
let turn=0;
async function load(){const me=++turn,k=S.pen;ready=false;try{wait(L.loadT,0);await text(p=>me===turn&&wait(L.loadT,p));if(me!==turn)return;wait(L.loadF(penName(k)),0);await font(k,p=>me===turn&&wait(L.loadF(penName(k)),p));if(me!==turn)return;ready=true;draw()}catch(e){if(me===turn)wait(L.fail,0,true)}}

/* the chapter */
function chars(t){if(!S.mark)return esc(t);const own=PENS[S.pen].set,fol=PENS[S.pen].fset;return[...t].map(c=>c<"\u4e00"||c>"\u9fff"||own.has(c)?esc(c):`<span class="${fol&&fol.has(c)?"f":"b"}">${c}</span>`).join("")}
const body=t=>t.split(/(\[[^\]]*\])/).map(x=>x[0]==="["?`<span class="s">${chars(x.slice(1,-1))}</span>`:chars(x)).join("");
function html(b,c){return`<h2>${chars(NAMES.tc[b-1]+(b===19?"第"+num(c)+"篇":"第"+num(c)+"章"))}</h2>`+B[b-1][c-1].map(([v,e,t])=>`<span class="v" data-v="${v}" role="button" tabindex="-1"><i class="n">${e>v?v+"-"+e:v}</i>${t?body(t):'<span class="gone">〔此節本文不載〕</span>'}</span>`).join("")}
function size(){return SIZES[S.size]}
function draw(end){
 if(!ready)return;const[b,c,v]=S.at,fs=size(),lh=Math.round(fs*1.62),vert=S.dir==="v";$("wait").hidden=true;$("V").hidden=!vert;$("H").hidden=vert;$("pager").hidden=false;
 const el=$(vert?"Vt":"H");$(vert?"H":"Vt").textContent="";el.classList.toggle("mark",S.mark);el.style.fontFamily=`"m-${S.pen}","PingFang TC","Noto Serif TC",serif`;el.style.fontSize=fs+"px";el.style.lineHeight=lh+"px";
 if(vert){
  const W=Math.min(innerWidth||360,1280)-20-18,H=innerHeight-$("head").offsetHeight-$("pager").offsetHeight-20-18,n=Math.max(2,Math.floor(W/lh)),h=Math.max(6,Math.floor(H/fs))*fs;step=n*lh;
  const bx=$("Vb");bx.style.width=step+2+"px";bx.style.height=h+2+"px";bx.parentNode.style.width=step+18+"px";el.style.setProperty("--lh",lh+"px");el.style.height=h+"px";el.style.minWidth=step+"px";
  el.innerHTML=html(b,c);const cols=Math.round(el.offsetWidth/lh);pages=Math.max(1,Math.ceil(cols/n));page=end?pages-1:v>1?pageOf(v):0;go(page,true)
 }else{el.innerHTML=html(b,c);scrollTo(0,0);if(v>1){const x=el.querySelector(`[data-v="${v}"]`);x&&scrollTo(0,x.getBoundingClientRect().top+scrollY-$("head").offsetHeight-30)}}
 labels()
}
function pageOf(v){const x=$("Vt").querySelector(`[data-v="${v}"]`);if(!x)return 0;const r=x.getClientRects()[0],R=$("Vt").getBoundingClientRect().right;return Math.max(0,Math.min(pages-1,Math.floor((R-r.right+2)/step)))}
function firstV(){if(S.dir==="v"){let v=1;for(const x of $("Vt").querySelectorAll(".v"))if(pageOf(+x.dataset.v)<=page)v=+x.dataset.v;else break;const f=[...$("Vt").querySelectorAll(".v")].find(x=>pageOf(+x.dataset.v)===page);return f?+f.dataset.v:v}
 const y=$("head").offsetHeight+10;for(const x of $("H").querySelectorAll(".v"))if(x.getBoundingClientRect().bottom>y)return+x.dataset.v;return 1}
function go(p,quiet){page=p;const t=$("Vt");if(quiet)t.classList.add("drag");t.style.transform=`translateX(${p*step}px)`;if(quiet){t.offsetWidth;t.classList.remove("drag")}else{S.at[2]=firstV();put("at",S.at)}labels()}
function labels(){
 const[b,c]=S.at,first=b===1&&c===1,last=b===66&&c===CHAPS[65];
 $("refBtn").textContent=ref(b,c);$("penBtn").textContent=S.lang==="zh"||!S.lang?PENS[S.pen].zh:PENS[S.pen].short;
 if(S.dir==="v"){const e=page>=pages-1,s=page<=0;$("pL").textContent="‹ "+(e?L.nextC:L.next);$("pR").textContent=(s?L.prevC:L.prev)+" ›";$("pL").disabled=e&&last;$("pR").disabled=s&&first;$("pN").textContent=page+1+" / "+pages}
 else{$("pL").textContent="‹ "+L.prevC;$("pR").textContent=L.nextC+" ›";$("pL").disabled=first;$("pR").disabled=last;$("pN").textContent=c+" / "+CHAPS[b-1]}
 $("pL").className=S.dir==="v"?"main":"";$("pR").className=S.dir==="v"?"":"main"}
function chapter(d,end){let[b,c]=S.at;c+=d;if(c<1){if(b===1)return;b--;c=CHAPS[b-1]}else if(c>CHAPS[b-1]){if(b===66)return;b++;c=1}open_([b,c,1],end)}
function open_(a,end){S.at=a;put("at",a);if(!end)try{history.replaceState(null,"","#"+a[0]+"-"+a[1]+(a[2]>1?"-"+a[2]:""))}catch(e){}draw(end)}
const fwd=()=>S.dir==="h"?chapter(1):page<pages-1?go(page+1):chapter(1),back=()=>S.dir==="h"?chapter(-1):page>0?go(page-1):chapter(-1,true);
$("pL").onclick=()=>S.dir==="v"?fwd():back();$("pR").onclick=()=>S.dir==="v"?back():fwd();

/* a finger turns the page the way a Chinese book turns; across, it turns the chapter */
let t0=null,moved=false;
$("main").addEventListener("pointerdown",e=>{if(!ready||e.button)return;t0={x:e.clientX,y:e.clientY,on:0,id:e.pointerId};moved=false});
addEventListener("pointermove",e=>{if(!t0||e.pointerId!==t0.id)return;const dx=e.clientX-t0.x,dy=e.clientY-t0.y;if(!t0.on){if(Math.abs(dx)<12&&Math.abs(dy)<12)return;if(Math.abs(dy)>Math.abs(dx)||(S.dir==="h"&&e.pointerType==="mouse")){t0=null;return}t0.on=1;moved=true;$("Vt").classList.add("drag")}
 t0.dx=dx;if(S.dir==="v")$("Vt").style.transform=`translateX(${page*step+dx}px)`});
const up=e=>{if(!t0)return;const{on,dx}=t0;t0=null;$("Vt").classList.remove("drag");if(!on)return;setTimeout(()=>moved=false,60);if(e.type==="pointercancel"||Math.abs(dx)<55){S.dir==="v"&&go(page);return}const n=S.dir==="v"?dx>0:dx<0;n?fwd():back();if(S.dir==="v")go(page,false)};
addEventListener("pointerup",up);addEventListener("pointercancel",up);
let wheel=0;$("V").addEventListener("wheel",e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?-e.deltaX:e.deltaY,now=Date.now();if(Math.abs(d)<12||now-wheel<420)return;wheel=now;d>0?fwd():back()},{passive:true});
addEventListener("keydown",e=>{if(e.key==="Escape"){shut();return}if(sheet||/INPUT/.test(e.target.tagName)||!ready)return;const v=S.dir==="v";if(e.key==="ArrowLeft")v?fwd():back();else if(e.key==="ArrowRight")v?back():fwd();else if(v&&(e.key==="PageDown"||e.key==="ArrowDown"))fwd();else if(v&&(e.key==="PageUp"||e.key==="ArrowUp"))back();else return;e.preventDefault()});
let sv;addEventListener("scroll",()=>{if(S.dir!=="h"||!ready)return;clearTimeout(sv);sv=setTimeout(()=>{if(S.dir!=="h"||sheet)return;S.at[2]=firstV();put("at",S.at)},200)},{passive:true});
let rs,iw=innerWidth,ih=innerHeight;addEventListener("resize",()=>{clearTimeout(rs);rs=setTimeout(()=>{if(sheet&&document.activeElement===$("q"))return;const w=innerWidth!==iw,h=innerHeight!==ih;iw=innerWidth;ih=innerHeight;if(w||(h&&S.dir==="v"))draw()},160)});

/* windows */
let sheet=null,from=null;
function show(id,by){shut();from=by||document.activeElement;sheet=$(id);sheet.hidden=false;by&&by.setAttribute("aria-expanded","true");sheet.querySelector(".x").focus({preventScroll:true});sheet.querySelector(".card").scrollTop=0}
function shut(){if(!sheet)return;sheet.hidden=true;sheet=null;$("refBtn").setAttribute("aria-expanded","false");$("penBtn").setAttribute("aria-expanded","false");document.querySelectorAll(".v.on").forEach(x=>x.classList.remove("on"));from&&from.focus&&from.focus({preventScroll:true});from=null}
document.addEventListener("click",e=>{const t=e.target;if(t.closest("[data-x]")||t.classList.contains("sheet")){shut();return}const g=t.closest("[data-lang]");if(g){S.lang=g.dataset.lang;put("lang",S.lang);const was=!$("first").hidden;$("first").hidden=true;shut();words();if(!was&&ready)labels();return}
 const v=t.closest(".v");if(v&&!moved&&!sheet&&!String(getSelection())){v.classList.add("on");const n=+v.dataset.v,[b,c]=S.at,x=B[b-1][c-1].find(y=>y[0]===n),r=ref(b,c,x[1]>n?n+"-"+x[1]:n),p=x[2].replace(/[\[\]]/g,"");if(!p){v.classList.remove("on");return}$("verT").textContent=r;$("verP").textContent=p;const m=p+"\n"+r+" · "+L.cv+"\n"+URL_+"#"+b+"-"+c+"-"+n;$("verWa").href="https://wa.me/?text="+encodeURIComponent(m);$("verCp").dataset.c=m;$("verCp").textContent=L.copyV;show("verDlg",v)}});
async function copy(b,s){let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch(e){const a=document.createElement("textarea");a.value=s;b.after(a);a.select();try{ok=document.execCommand("copy")}catch(e){}a.remove()}if(ok)b.textContent=L.copied}
$("verCp").onclick=e=>copy(e.target,e.target.dataset.c);$("shCp").onclick=e=>copy(e.target,URL_);
$("langBtn").onclick=()=>show("langDlg",$("langBtn"));$("shareBtn").onclick=()=>{$("shCp").textContent=L.copyL;show("shareDlg",$("shareBtn"))};
$("sizeBtn").onclick=()=>{const v=ready?firstV():S.at[2];S.size=(S.size+1)%SIZES.length;put("size",S.size);S.at[2]=v;zoom();draw()};
const zoom=()=>document.documentElement.style.setProperty("--k",[1,1,1.12,1.25][S.size]);
document.querySelectorAll("[data-dir]").forEach(x=>x.onclick=()=>{if(S.dir===x.dataset.dir)return;const v=ready?firstV():S.at[2];S.dir=x.dataset.dir;put("dir",S.dir);S.at[2]=v;dirs();draw()});
const dirs=()=>document.querySelectorAll("[data-dir]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.dir===S.dir));

/* book, chapter, search */
function books(){$("chaps").hidden=true;$("hits").hidden=true;$("books").hidden=$("tests").hidden=false;$("refT").textContent=L.book;$("tests").innerHTML=[L.ot,L.nt].map((x,i)=>`<button type="button" class="b1" data-test="${i}" aria-pressed="${i===test}">${x}</button>`).join("");$("books").innerHTML=NAMES[S.lang||"zh"].map((n,i)=>[n,i+1]).filter(x=>test?x[1]>39:x[1]<40).map(([n,i])=>`<button type="button" class="b1" data-b="${i}" aria-pressed="${i===S.at[0]}">${n}</button>`).join("")}
$("refBtn").onclick=()=>{test=S.at[0]>39?1:0;$("q").value="";books();show("refDlg",$("refBtn"))};
$("tests").onclick=e=>{const b=e.target.closest("[data-test]");if(b){test=+b.dataset.test;books()}};
$("books").onclick=e=>{const b=e.target.closest("[data-b]");if(!b)return;pb=+b.dataset.b;if(CHAPS[pb-1]===1){shut();open_([pb,1,1]);return}$("refT").textContent=name(pb)+" · "+L.chap;$("books").hidden=$("tests").hidden=true;$("chaps").hidden=false;$("chaps").innerHTML=Array.from({length:CHAPS[pb-1]},(_,i)=>`<button type="button" class="b1" data-c="${i+1}" aria-pressed="${pb===S.at[0]&&i+1===S.at[1]}">${i+1}</button>`).join("");document.querySelector("#refDlg .card").scrollTop=0};
$("chaps").onclick=e=>{const b=e.target.closest("[data-c]");if(b){shut();open_([pb,+b.dataset.c,1])}};
const S2T=__S2T__,trad=s=>[...s].map(c=>S2T[c]||c).join("");
function parse(q){const m=/^(.*?)[\s第]*(\d+)\s*(?:[章篇:：.\s]\s*(\d+)?)?\s*[节節]?$/.exec(q.trim());if(!m||!m[1].trim())return null;const k=m[1].toLowerCase().replace(/[\s.]/g,"");let b=0;for(const l of["zh","tc","en","ms"]){const a=NAMES[l].map(x=>x.toLowerCase().replace(/\s/g,""));let i=a.indexOf(k);if(i<0&&k.length>1)i=a.findIndex(x=>x.startsWith(k));if(i>=0){b=i+1;break}}return b&&okAt([b,+m[2],1])?[b,+m[2],+(m[3]||1)]:null}
$("find").onsubmit=e=>{e.preventDefault();const q=$("q").value.trim();if(!q||!B)return;const r=parse(q);if(r){const x=B[r[0]-1][r[1]-1].find(y=>y[0]<=r[2]&&y[1]>=r[2]);shut();open_([r[0],r[1],x?x[0]:1]);return}
 const w=[...new Set([q,trad(q)])],o=[];let n=0;B.forEach((b,i)=>b.forEach((c,j)=>c.forEach(([v,,t])=>{const p=t.replace(/[\[\]]/g,""),k=w.find(z=>p.includes(z));if(k){n++;if(o.length<100){const a=p.indexOf(k);o.push(`<button type="button" class="hit" data-r="${i+1}-${j+1}-${v}"><b>${esc(ref(i+1,j+1,v))}</b> ${esc(p.slice(0,a))}<mark>${esc(k)}</mark>${esc(p.slice(a+k.length))}</button>`)}}})));
 $("tests").hidden=$("books").hidden=$("chaps").hidden=true;$("hits").hidden=false;$("hits").innerHTML=n?`<p><b>${L.hits(n,o.length)}</b></p>`+o.join(""):`<p><b>${L.none}</b></p>`;$("q").blur()};
$("hits").onclick=e=>{const b=e.target.closest("[data-r]");if(b){shut();open_(b.dataset.r.split("-").map(Number))}};

/* masters */
function pens(){$("pens").innerHTML=Object.entries(PENS).map(([k,p])=>`<button type="button" class="pen" data-pen="${k}" aria-pressed="${k===S.pen}"><svg viewBox="0 0 1000 1000" aria-hidden="true"><path fill="currentColor" d="${p.d}"/></svg><b>${S.lang==="zh"?p.zh:p.en}</b><span>${L.own(p.own)}</span></button>`).join("");const p=PENS[S.pen];$("penInfo").textContent=L.info(p);$("markBtn").textContent=S.mark?L.markOff:L.markOn;$("markKey").hidden=!S.mark;$("markKey").innerHTML=`<span>${L.k0}</span><br><span class="kb">${L.kb}</span>${p.fol?`<br><span class="kf">${L.kf}</span>`:""}`;$("src").innerHTML=Object.values(PENS).map(p=>`<p><b>${S.lang==="zh"?p.zh:p.en}</b> ${esc(p.src[S.lang||"zh"])}</p>`).join("")+`<p>${esc(CRED[S.lang||"zh"])}</p>`}
const CRED=__CRED__;
$("penBtn").onclick=()=>{pens();saved();show("penDlg",$("penBtn"))};
$("pens").onclick=e=>{const b=e.target.closest("[data-pen]");if(!b)return;const k=b.dataset.pen;if(k!==S.pen){S.at[2]=ready?firstV():S.at[2];S.pen=k;put("pen",k)}shut();load()};
$("markBtn").onclick=()=>{S.at[2]=ready?firstV():S.at[2];S.mark=!S.mark;put("mark",S.mark);shut();draw()};
async function saved(){if(!LIVE||!("caches"in self))return;let n=0;try{const c=await caches.open("calligraphy-bible-files");for(const k in PENS)if(await c.match("fonts/"+k+"-"+PENS[k].ver+".woff2"))n++}catch(e){return}$("allBtn").hidden=false;$("allBtn").disabled=n===6;$("allBtn").textContent=n===6?L.allOk:L.all}
$("allBtn").onclick=async()=>{const b=$("allBtn"),ks=Object.keys(PENS);b.disabled=true;try{for(let i=0;i<ks.length;i++){b.textContent=L.allGo(i+1,ks.length);const r=await fetch("fonts/"+ks[i]+"-"+PENS[ks[i]].ver+".woff2");if(!r.ok)throw 0;await r.arrayBuffer()}setTimeout(saved,600)}catch(e){b.disabled=false;b.textContent=L.fail+" "+L.retry}};

function words(){L=T[S.lang||"zh"];document.documentElement.lang=L.html;document.title=L.app;document.querySelectorAll("[data-t]").forEach(x=>x.textContent=L[x.dataset.t]);document.querySelectorAll("[data-l]").forEach(x=>x.setAttribute("aria-label",L[x.dataset.l]));$("langBtn").textContent=L.code;$("url").textContent=URL_;$("shWa").href="https://wa.me/?text="+encodeURIComponent(L.msg+"\n"+URL_);document.querySelectorAll("#langDlg [data-lang]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.lang===S.lang));labels();if(ready)draw()}
for(const p of Object.values(PENS)){p.set=new Set(p.chars);if(p.fchars)p.fset=new Set(p.fchars)}
$("retry").onclick=load;addEventListener("hashchange",()=>{if(fromHash()&&ready){put("at",S.at);draw()}});
zoom();dirs();words();$("first").hidden=!!S.lang;load();
if(LIVE&&"serviceWorker"in navigator){navigator.serviceWorker.addEventListener("message",e=>{if(e.data==="updated")$("toast").hidden=false});navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(r=>{const ask=()=>r.active&&r.active.postMessage("check");ask();document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&ask())}).catch(()=>{})}
$("toast").onclick=()=>location.reload();
}
