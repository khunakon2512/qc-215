/* ระบบเลือกชื่อและส่งคะแนนเข้า Google Sheet · ใช้ร่วมกันทุกเกม
   เกมเรียก QCLOG.report({score, grade, detail}) ตอนจบเกม */
(function(){
"use strict";
var C=window.QC_CONFIG||{},API=(C.api||"").trim(),DEMO=API==="demo",ON=DEMO||/^https:\/\/script\.google(usercontent)?\.com\//.test(API);
var GAMES=window.QC_GAMES||[];
var page=(decodeURIComponent(location.pathname).split("/").pop()||"").replace(/\.html?$/,"")||"index";
var GAME=GAMES.find(function(g){return g.id===page})||null;
var LS={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var mem={};
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function me(){var s=LS.get("qc_me")||mem.me;if(!s||s.day!==today())return null;return s}
function setMe(s){s.day=today();mem.me=s;LS.set("qc_me",s)}
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function hash(str){var h=5381;for(var i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))|0}return(h>>>0).toString(36)}
function gradeOf(s){return s>=80?"A":s>=65?"B":s>=50?"C":s>=35?"D":"F"}
/* แปลงค่าเป็นคะแนนด้วยเส้นตรงเป็นช่วง pts=[[ค่า,คะแนน],...] */
function lin(x,pts){pts=pts.slice().sort(function(a,b){return a[0]-b[0]});if(x<=pts[0][0])return pts[0][1];for(var i=1;i<pts.length;i++){if(x<=pts[i][0]){var a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*(x-a[0])/((b[0]-a[0])||1)}}return pts[pts.length-1][1]}
function fit(s,g){var B={A:[80,100],B:[65,79],C:[50,64],D:[35,49],F:[0,34]}[g];return B?Math.min(B[1],Math.max(B[0],s)):s}

/* ---------- โหมดทดลอง (api: "demo") เก็บในเครื่อง ไม่ส่งไปไหน ---------- */
var DEMO_ROSTER=["นักศึกษาทดลอง หนึ่ง","นักศึกษาทดลอง สอง","อาจารย์ ทดสอบระบบ"];
function demoCall(params,body){return new Promise(function(r){setTimeout(function(){
 if(body){var l=LS.get("qc_demo_log")||[];l.push(body);LS.set("qc_demo_log",l);r({ok:true});return}
 r({ok:true,open:null,students:DEMO_ROSTER.map(function(n){return{n:n,g:"1"}})})},300)})}

/* ---------- เรียก API ---------- */
function timeout(p,ms){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(new Error("timeout"))},ms)})])}
function apiGet(params){if(DEMO)return demoCall(params);var q=Object.keys(params).map(function(k){return k+"="+encodeURIComponent(params[k])}).join("&");
 return timeout(fetch(API+(API.indexOf("?")<0?"?":"&")+q,{redirect:"follow"}).then(function(r){return r.json()}),15000)}
function apiPost(body){if(DEMO)return demoCall(null,body);return timeout(fetch(API,{method:"POST",redirect:"follow",body:JSON.stringify(body)}).then(function(r){return r.json()}),20000)}

/* ---------- หน้าตา ---------- */
var css="#qcl-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(10,18,30,.62);display:flex;align-items:center;justify-content:center;padding:12px;font-family:Sarabun,Tahoma,sans-serif}"
+"#qcl-ov[hidden],#qcl-pill[hidden]{display:none}"
+".qcl-d{background:light-dark(#F6F4EE,#0F1A2B);color:light-dark(#14263F,#EEF1F5);border-radius:18px;max-width:440px;width:100%;max-height:calc(100dvh - 24px);overflow:auto;padding:16px 14px;box-shadow:0 10px 40px rgba(0,0,0,.35);color-scheme:light dark}"
+".qcl-d h2{font:500 clamp(18px,5.4vw,21px)/1.25 Kanit,Tahoma,sans-serif;margin:0 0 4px}"
+".qcl-d p{margin:6px 0;font-size:14.5px;line-height:1.4}.qcl-n{font-size:12.5px!important;color:light-dark(#4A5A70,#AFC0D4)}"
+".qcl-d label{display:block;font:500 13px Kanit,sans-serif;margin:10px 0 4px;color:light-dark(#4A5A70,#AFC0D4)}"
+".qcl-d select{width:100%;height:46px;border-radius:12px;border:1px solid light-dark(#DCD6C6,#2C3D57);background:light-dark(#fff,#18263C);color:inherit;font:16px Sarabun,sans-serif;padding:0 10px}"
+".qcl-b{display:block;width:100%;height:50px;border:0;border-radius:14px;margin-top:12px;background:light-dark(#B85A14,#F0A472);color:light-dark(#fff,#14263F);font:500 17px Kanit,sans-serif;cursor:pointer}"
+".qcl-b:disabled{opacity:.4;cursor:default}.qcl-l{background:none;border:0;color:light-dark(#2F5D8A,#8DB3D6);font:14px Sarabun,sans-serif;text-decoration:underline;cursor:pointer;padding:8px 0;display:block;margin:4px auto 0}"
+"#qcl-pill{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:2147482999;display:flex;align-items:center;gap:6px;max-width:calc(100vw - 16px);background:#14263F;color:#F6F4EE;border-radius:999px;padding:6px 8px 6px 14px;font:500 13.5px Kanit,Tahoma,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3)}"
+"#qcl-pill span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#qcl-pill button{border:0;border-radius:999px;font:500 13px Kanit,sans-serif;cursor:pointer;padding:6px 11px;white-space:nowrap}"
+"#qcl-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(34px + env(safe-area-inset-bottom));z-index:2147482998;width:min(460px,calc(100vw - 12px));background:#14263F;color:#F6F4EE;border-radius:14px;padding:7px 30px 7px 10px;display:flex;align-items:center;gap:8px;font:14px Sarabun,Tahoma,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)}#qcl-bar[hidden]{display:none}"
+"#qcl-bar .i{flex:1;min-width:0}#qcl-bar .t{font:500 14.5px Kanit,Tahoma,sans-serif;line-height:1.3}#qcl-bar .m{font-size:12px;color:#C9D2DF;line-height:1.3}#qcl-bar .b{display:flex;gap:6px;flex:none}#qcl-bar button{border:0;border-radius:10px;padding:9px 11px;white-space:nowrap;font:500 14px Kanit,Tahoma,sans-serif;cursor:pointer}#qcl-bar .send{background:#F0A472;color:#14263F}#qcl-bar .again{background:#2A3F5E;color:#F6F4EE}#qcl-bar button:disabled{opacity:.55}#qcl-bar .min{position:absolute;top:2px;right:4px;background:none;border:0;color:#C9D2DF;font-size:16px;flex:none;padding:4px}"
+"#qcl-pill .go{background:#F0A472;color:#14263F}#qcl-pill .x{background:transparent;color:#F6F4EE;padding:6px 8px;font-size:15px}";
function ensureUI(){if(document.getElementById("qcl-ov"))return;var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 var ov=document.createElement("div");ov.id="qcl-ov";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.innerHTML='<div class="qcl-d" id="qcl-d"></div>';document.body.appendChild(ov);
 var p=document.createElement("div");p.id="qcl-pill";p.hidden=true;p.setAttribute("role","status");document.body.appendChild(p)}
function dlg(html){ensureUI();document.getElementById("qcl-d").innerHTML=html;document.getElementById("qcl-ov").hidden=false;document.getElementById("qcl-d").scrollTop=0}
function close(){var ov=document.getElementById("qcl-ov");if(ov)ov.hidden=true}
var pillT=null;
function pill(html,ms){ensureUI();var p=document.getElementById("qcl-pill");p.innerHTML=html+'<button class="x" aria-label="ปิด">✕</button>';p.hidden=false;p.querySelector(".x").onclick=function(){p.hidden=true};clearTimeout(pillT);if(ms)pillT=setTimeout(function(){p.hidden=true},ms);return p}

/* ---------- เลือกชื่อ ---------- */
var roster=null;
/* ---------- เปิด-ปิดบท (ตั้งในชีต "เปิดบท") ---------- */
var PREVIEW=false;try{if(/[?&]preview=1/.test(location.search))sessionStorage.setItem("qc_preview","1");PREVIEW=sessionStorage.getItem("qc_preview")==="1"}catch(e){}
var openP=null;
function openList(){if(!ON||PREVIEW)return Promise.resolve(null);if(openP)return openP;
 openP=apiGet({a:"roster"}).then(function(d){if(!d||!d.ok)throw 0;roster=d.students;LS.set("qc_roster",{t:Date.now(),s:roster});LS.set("qc_open",d.open||null);return d.open||null})
 .catch(function(){return LS.get("qc_open")});return openP}
function isOpen(ch){return openList().then(function(l){return!l||l.indexOf(ch)>=0})}
function lockPage(){dlg('<h2>บทนี้ยังไม่เปิด</h2><p>อาจารย์จะเปิดให้เล่นเมื่อถึงสัปดาห์ของบทนี้</p><p class="qcl-n">'+esc(C.course||"")+'</p>')}

function loadRoster(){if(roster)return Promise.resolve(roster);var cached=LS.get("qc_roster");
 return apiGet({a:"roster"}).then(function(d){if(!d||!d.ok)throw new Error(d&&d.error||"roster");roster=d.students;LS.set("qc_roster",{t:Date.now(),s:roster});return roster})
 .catch(function(e){if(cached&&cached.s){roster=cached.s;return roster}throw e})}
function pick(force){return new Promise(function(res){
 if(!ON){res(null);return}
 var cur=me();if(cur&&!force){res(cur);return}
 dlg('<h2>เลือกชื่อของคุณ</h2><p class="qcl-n">'+esc(C.course||"")+'</p><p>กำลังโหลดรายชื่อ…</p>');
 loadRoster().then(function(list){
  var groups=[];list.forEach(function(s){if(groups.indexOf(s.g)<0)groups.push(s.g)});groups.sort();
  var html='<h2>เลือกชื่อของคุณ</h2><p class="qcl-n">'+esc(C.course||"")+' · คะแนนจะส่งให้อาจารย์เมื่อกดปุ่ม "ส่งคะแนน" หลังเล่นจบ</p>';
  if(groups.length>1)html+='<label for="qcl-g">กลุ่มเรียน</label><select id="qcl-g"><option value="">เลือกกลุ่มเรียน</option>'+groups.map(function(g){return'<option'+(cur&&cur.g===g?' selected':'')+'>'+esc(g)+'</option>'}).join("")+'</select>';
  html+='<label for="qcl-s">ชื่อ-นามสกุล</label><select id="qcl-s"></select><p class="qcl-n">เลือกชื่อตัวเองเท่านั้น ระบบบันทึกเวลาที่ส่งทุกครั้ง</p><button class="qcl-b" id="qcl-ok" disabled>ยืนยัน ฉันคือคนนี้</button>'
   +(C.allowGuest?'<button class="qcl-l" id="qcl-guest">ทดลองเล่น ไม่บันทึกคะแนน</button>':'')+(cur?'<button class="qcl-l" id="qcl-cancel">ยกเลิก</button>':'');
  dlg(html);
  var gs=document.getElementById("qcl-g"),ss=document.getElementById("qcl-s"),ok=document.getElementById("qcl-ok");
  function fill(){var g=gs?gs.value:groups[0];var arr=list.filter(function(s){return!gs||s.g===g});
   ss.innerHTML='<option value="">'+(gs&&!g?'เลือกกลุ่มเรียนก่อน':'เลือกชื่อ')+'</option>'+arr.map(function(s){var i=list.indexOf(s);return'<option value="'+i+'"'+(cur&&cur.n===s.n&&cur.g===s.g?' selected':'')+'>'+esc(s.n)+'</option>'}).join("");ss.disabled=!arr.length;ok.disabled=!ss.value}
  if(gs)gs.onchange=fill;ss.onchange=function(){ok.disabled=!ss.value};fill();
  ok.onclick=function(){var s=list[+ss.value];if(!s)return;setMe({n:s.n,g:s.g});close();flush();res(me());if(page!=="index")pill('<span>เล่นในชื่อ '+esc(s.n)+'</span>',3500)};
  var gb=document.getElementById("qcl-guest");if(gb)gb.onclick=function(){mem.guest=true;close();res(null)};
  var cb=document.getElementById("qcl-cancel");if(cb)cb.onclick=function(){close();res(cur)};
 }).catch(function(){
  dlg('<h2>โหลดรายชื่อไม่ได้</h2><p>ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง</p><button class="qcl-b" id="qcl-re">ลองอีกครั้ง</button><button class="qcl-l" id="qcl-skip">เล่นต่อโดยไม่บันทึกคะแนน</button>');
  document.getElementById("qcl-re").onclick=function(){pick(force).then(res)};
  document.getElementById("qcl-skip").onclick=function(){mem.guest=true;close();res(null)};
 })})}

/* ---------- ส่งคะแนน ---------- */
function queue(){return LS.get("qc_queue")||[]}
function flush(){if(!ON)return;var q=queue();if(!q.length)return;LS.set("qc_queue",[]);
 q.reduce(function(p,item){return p.then(function(){return apiPost(item).then(function(d){if(!d||!d.ok)throw 0}).catch(function(){var k=queue();k.push(item);LS.set("qc_queue",k)})})},Promise.resolve())}
/* จำคะแนนดีที่สุดที่ส่งแล้วในเครื่อง ไว้แสดงบนการ์ดในหน้าบท */
function saveBest(who,game,score){var all=LS.get("qc_best")||{},k=who.g+"|"+who.n;all[k]=all[k]||{};if(!(all[k][game]>=score))all[k][game]=score;LS.set("qc_best",all)}
function myBest(){var w=me();if(!w)return{};return(LS.get("qc_best")||{})[w.g+"|"+w.n]||{}}
/* จบเกม: ยังไม่ส่ง แสดงแถบให้เลือก "ส่งคะแนน" หรือ "เล่นใหม่" */
var pending=null,sent={};
function bar(){ensureUI();var el=document.getElementById("qcl-bar");if(!el){el=document.createElement("div");el.id="qcl-bar";el.hidden=true;el.setAttribute("role","region");el.setAttribute("aria-label","ส่งคะแนน");document.body.appendChild(el)}return el}
function showBar(state,msg){var el=bar(),p=pending;if(!p)return;var who=me(),best=myBest()[GAME.id];
 var t='รอบนี้ <b>'+p.score+'</b> คะแนน · '+esc(p.grade);
 var m=state==="sent"?'✓ ส่งแล้ว'+(who?' · '+esc(who.n):'')+' · ส่งใหม่ได้ ใช้คะแนนสูงสุด'
  :state==="busy"?'กำลังส่งคะแนน…'
  :state==="err"?esc(msg||'ส่งไม่สำเร็จ')
  :state==="queued"?'เน็ตขัดข้อง จะส่งให้เองเมื่อเปิดเกมครั้งหน้า'
  :'ยังไม่ได้ส่ง'+(best!=null?' · เคยส่งดีที่สุด '+best:' · ไม่พอใจ เล่นใหม่ได้');
 el.innerHTML='<button class="min" aria-label="ย่อ">✕</button><div class="i"><div class="t">'+t+'</div><div class="m">'+m+'</div></div><div class="b">'
  +(state==="sent"||state==="queued"?'':'<button class="send"'+(state==="busy"?' disabled':'')+'>📤 ส่ง</button>')
  +'<button class="again">🔄 เล่นใหม่</button></div>';
 el.hidden=false;var pl=document.getElementById("qcl-pill");if(pl)pl.hidden=true;
 el.querySelector(".min").onclick=function(){el.hidden=true;pill('<span>คะแนนรอบนี้ '+p.score+(state==="sent"?' (ส่งแล้ว)':' ยังไม่ได้ส่ง')+'</span><button class="go">เปิด</button>').querySelector(".go").onclick=function(){document.getElementById("qcl-pill").hidden=true;el.hidden=false}};
 el.querySelector(".again").onclick=function(){location.reload()};
 var sb=el.querySelector(".send");if(sb)sb.onclick=send}
function report(r){
 if(!GAME||!GAME.scored||!ON)return;
 if(PREVIEW){pill('<span>โหมดดูตัวอย่าง ไม่บันทึกคะแนน</span>',5000);return}
 var score=Math.max(0,Math.min(100,Math.round(+r.score||0))),grade=r.grade||gradeOf(score);
 var key=score+"|"+grade+"|"+(r.detail||"");
 if(pending&&pending.key===key){showBar(sent[key]||"ready");return}
 pending={key:key,score:score,grade:String(grade),detail:String(r.detail||"").slice(0,300)};
 showBar("ready")}
function send(){var p=pending;if(!p)return;
 var who=me();
 if(!who){if(mem.guest){showBar("err","โหมดทดลองเล่น ไม่บันทึกคะแนน");return}
  pick(true).then(function(w){if(w)send()});return}
 showBar("busy");
 var t=Date.now(),body={game:GAME.id,gameName:GAME.name,ch:GAME.ch,n:who.n,g:who.g,score:p.score,grade:p.grade,detail:p.detail,t:t};
 body.sig=hash([body.n,body.g,body.game,body.score,body.grade,body.t,C.salt||""].join("|"));
 apiPost(body).then(function(d){
  if(!d||!d.ok)throw new Error(d&&d.error||"fail");
  saveBest(who,GAME.id,p.score);sent[p.key]="sent";showBar("sent");
 }).catch(function(e){
  if(e&&/ไม่พบชื่อ|ลายเซ็น/.test(e.message)){showBar("err","ส่งไม่สำเร็จ: "+e.message);return}
  var k=queue();k.push(body);LS.set("qc_queue",k);saveBest(who,GAME.id,p.score);sent[p.key]="queued";showBar("queued")})}

window.QCLOG={on:ON,demo:DEMO,preview:function(){return PREVIEW},isOpen:isOpen,openList:openList,lockPage:lockPage,game:GAME,me:me,pick:pick,report:report,send:send,myBest:myBest,lin:lin,fit:fit,gradeOf:gradeOf,esc:esc,games:GAMES};

function start(){ensureUI();flush();
 if(page==="index"||!GAME)return;
 isOpen(GAME.ch).then(function(ok){
  if(!ok){lockPage();return}
  if(PREVIEW){pill('<span>โหมดอาจารย์ดูตัวอย่าง ไม่บันทึกคะแนน</span>',4000);return}
  if(GAME.scored&&ON&&!me()&&!mem.guest)pick(false);
  else if(GAME.scored&&ON&&me())pill('<span>เล่นในชื่อ '+esc(me().n)+'</span><button class="go" id="qcl-ch">เปลี่ยน</button>',4000).querySelector("#qcl-ch").onclick=function(){pick(true)}})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
