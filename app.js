const $=id=>document.getElementById(id)
const days=['수','목','금','토'],colors=['#fce3e8','#e1edfc','#dff1e4','#ffead8']
let day,items
const pins=()=>items.flatMap((s,k)=>s.p?[[k+1,...s.p]]:[])
function map(){
const ps=pins()
$('route').innerHTML=`<svg class="map" viewBox="0 0 720 370" aria-label="제주 서부와 남부 방문 순서 약도">
<defs><pattern id="sea" width="75" height="49" patternUnits="userSpaceOnUse"><path d="M10 24q5 5 10 0t10 0" fill="none" stroke="#bfdae9" stroke-width="2"/></pattern></defs>
<rect width="720" height="370" fill="url(#sea)"/>
<path fill="#f8f6e8" stroke="#c6dfc9" stroke-width="4" d="M730 17L610 24 574 37 555 29 497 46 459 39 417 64 374 57 324 78 275 70 253 84 232 72 211 98 180 104 153 126 110 128 99 157 70 173 57 206 32 225 41 247 20 263 53 290 57 323 82 349 123 338 149 353 170 331 192 339 236 309 276 320 313 303 339 322 406 320 446 340 477 333 506 347 546 323 596 330 643 313 681 322 730 295Z"/>
<g fill="#e0ebd4"><path d="M335 207Q441 106 584 114T735 88V193Q496 171 335 207"/><ellipse cx="154" cy="293" rx="44" ry="14"/><ellipse cx="41" cy="154" rx="14" ry="8"/></g>
<g fill="#91a88b"><path d="M490 157l42-44h17l44 44Z"/><path fill="white" d="M512 134l20-21h17l18 21-24-7-8 6-6-7Z"/></g>
<text x="541" y="177" text-anchor="middle" font-size="15" fill="#718777">한라산</text>
<text x="28" y="38" fill="#458398" font-family="Georgia" font-style="italic" font-size="22">Jeju Island</text><text x="676" y="62" fill="#235c49" font-size="18">↑ N</text>
<polyline points="${ps.map(p=>p[1]+','+p[2]).join(' ')}" fill="none" stroke="#cc4452" stroke-width="4" stroke-dasharray="8 5" stroke-linecap="round"/>
${ps.map(([i,x,y,v])=>{
const same=ps.filter(p=>p[1]===x&&p[2]===y),dx=(same.findIndex(p=>p[0]===i)-(same.length-1)/2)*40
return `<g class="pin" role="button" tabindex="0" aria-label="${i} ${v}" data-i="${i}" transform="translate(${x+dx} ${y})"><path fill="#22533f" d="M-9 10L0 24L9 10Z"/><circle r="18" fill="#22533f" stroke="white" stroke-width="2"/><text text-anchor="middle" y="6" fill="white">${i}</text><text class="name" text-anchor="middle" y="-25">${v}</text></g>`}).join('')}</svg>`
}
function choose(i,scroll){
const s=items[i-1]
if(scroll && !s.p){
 const details=$('stop'+i).querySelector('details')
 details.open=!details.open
 return
}
if(scroll && activeMap?.points[i]) activeMap.map.panTo(activeMap.points[i])
document.querySelectorAll('[data-i]').forEach(el=>el.classList.toggle(el.matches('.pin')?'active':el.matches('.item')?'selected':'sel',+el.dataset.i===i))
$('focus').innerHTML='<div><strong>'+i+'. '+s.n+' · '+s.t+'</strong><p>'+s.a+'</p></div><button id="jump">일정 보기 ↓</button>'
$('jump').onclick=()=>$('stop'+i).scrollIntoView({block:'center'})
if(scroll)$('route').scrollIntoView({block:'center'})
}
// 구간 길찾기: 직전 위치 확정 장소 → 다음 장소. 좌표를 받으면 roadMap이 정확한 링크로 바꿔요.
function way(k){
 const to=items[k+1],j=items.slice(0,k+1).findLastIndex(s=>s.p),from=items[j]
 if(!to.p||!from||from.a===to.a)return ''
 const e=s=>encodeURIComponent(s.a.replace(/ \d층$/,''))
 return ` <a target="_blank" rel="noopener noreferrer" data-from="${j+1}" data-to="${k+2}" href="https://map.kakao.com/?sName=${e(from)}&eName=${e(to)}">${j<k?from.p[2]+' → '+to.p[2]+' ':''}길찾기 ↗</a>`
}
function copy(btn,text){
 navigator.clipboard?.writeText(text).then(()=>{btn.textContent='복사됨 ✓';setTimeout(()=>btn.textContent='주소 복사',1500)})
}
function render(n){
day=n;items=trip[n].stops
const T=trip[n]
$('days').innerHTML=days.map((v,i)=>'<button style="--c:'+colors[i]+'" aria-pressed="'+(i===n)+'" onclick="render('+i+')"><b>DAY 0'+(i+1)+'</b>12.'+(23+i)+' '+v+'<i class="wx" data-wx="'+i+'"></i></button>').join('')
$('heading').textContent=T.title
map()
roadMap(n)
$('list').innerHTML=items.map((s,k)=>{
const i=k+1,q=encodeURIComponent(s.q||s.a)
const acts=(s.tel?`<a href="tel:${s.tel.replace(/-/g,'')}">📞 ${s.tel}</a>`:'')+(s.links||[]).map(([l,u])=>`<a target="_blank" rel="noreferrer" href="${u}">${l} ↗</a>`).join('')
return `<div id="stop${i}" class="item" data-i="${i}"><button class="place" onclick="choose(${i},true)"><span class="num">${i}</span><time>${s.t}</time><strong><span aria-hidden="true">${icons[s.n]||'📍'}</span> ${s.n}</strong><span class="tag ${/완료|숙박/.test(s.s)?'yes':''}">${s.s}</span></button><p>${s.d}</p>${acts?'<div class="links acts">'+acts+'</div>':''}<details><summary>주소 · 지도 열기</summary><p>${s.n==='수원광교박물관'?'박물관 기준 · ':''}${s.a}</p><div class="links"><a target="_blank" rel="noreferrer" href="https://map.naver.com/p/search/${q}">네이버 지도 ↗</a><a target="_blank" rel="noreferrer" href="https://map.kakao.com/link/search/${q}">카카오맵 ↗</a><button onclick="copy(this,'${s.a}')">주소 복사</button></div></details></div>${s.leg?'<div class="leg">'+s.leg+way(k)+'</div>':''}`
}).join('')
$('notes').innerHTML=`<div class="memo"><small><span aria-hidden="true" style="font-size:10px">🏠</span> STAY　·　예약 완료</small><b>${T.stay}</b><p>${T.desc}</p></div><div class="memo"><small><span aria-hidden="true" style="font-size:10px">🚗</span> TRANSIT　·　${n===0||n===3?'버스·항공 예매 및 좌석 신청 완료':'차량 예약 완료'}</small><b>아이오닉 6 · 전기차</b><p>${T.car}</p><a href="tel:0647119393">제주한라렌트카 064-711-9393</a></div>`
$('dayChecklist')?.remove()
let open=true
try{open=localStorage.getItem('jeju26:checklist')!=='0'}catch{}
$('plan').insertAdjacentHTML('afterend','<details class="memo" id="dayChecklist"'+(open?' open':'')+'><summary>12월 '+(23+n)+'일 '+days[n]+'요일 체크리스트 <span id="done"></span></summary><div>'+T.todo.map(v=>'<label><input type="checkbox" data-k="jeju26:'+n+':'+v+'">'+v+'</label>').join('')+'</div></details>')
$('dayChecklist').ontoggle=e=>{try{localStorage.setItem('jeju26:checklist',e.target.open?'1':'0')}catch{}}
const boxes=[...document.querySelectorAll('#dayChecklist input')]
const count=()=>$('done').textContent=boxes.filter(b=>b.checked).length+'/'+boxes.length
boxes.forEach(el=>{try{el.checked=localStorage.getItem(el.dataset.k)==='1'}catch{}el.onchange=()=>{count();try{localStorage.setItem(el.dataset.k,el.checked?'1':'0')}catch{}}})
count()
document.querySelectorAll('#route [data-i]').forEach(el=>{el.onclick=()=>choose(+el.dataset.i);if(el.matches('.pin'))el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}})
choose(pins()[0][0])
tick();paintWx()
}

// 지금·다음 일정: 한국 시각 기준. 주소 뒤에 ?now=2026-12-24T12:00 을 붙이면 그 시각으로 미리 볼 수 있어요.
function clock(){
 const o=new URLSearchParams(location.search).get('now')
 const k=new Date((o?Date.parse(o+'Z'):Date.now()+9*36e5))
 return {di:Math.floor((k-Date.UTC(2026,11,23))/864e5),m:k.getUTCHours()*60+k.getUTCMinutes()}
}
const mins=t=>/^\d\d:\d\d$/.test(t)?t.slice(0,2)*60+ +t.slice(3):null
const span=m=>m<60?m+'분':Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'')
function tick(){
 const {di,m}=clock(),el=$('now')
 document.querySelectorAll('.item.now').forEach(e=>e.classList.remove('now'))
 if(di>3){el.innerHTML='여행 끝 · 수고했어요 🍊';return}
 if(di<0){el.innerHTML='<b>D-'+(-di)+'</b> 여행까지 '+(-di)+'일 · '+(di===-1?'내일 07:30 광교박물관 공항버스':'12.23 수 07:30 출발');return}
 const timed=trip[di].stops.map((s,k)=>({s,k,m:mins(s.t)})).filter(x=>x.m!==null)
 const cur=timed.filter(x=>x.m<=m).pop(),next=timed.find(x=>x.m>m),to=cur||next
 el.innerHTML='<span>'+(cur?'지금 <b>'+cur.s.n+'</b>':'<b>DAY 0'+(di+1)+'</b> 시작 전')+(next?' · 다음 '+next.s.t+' '+next.s.n+' <em>'+span(next.m-m)+' 후</em>':' · 오늘 일정 끝')+'</span><button>보기</button>'
 el.lastChild.onclick=()=>{if(day!==di)render(di);$('stop'+(to.k+1)).scrollIntoView({block:'center'})}
 if(day===di&&cur)$('stop'+(cur.k+1)).classList.add('now')
}
setInterval(tick,60000)

// 날씨: Open-Meteo 예보 (1·2일 차 애월, 3·4일 차 서귀포)
let wx
const sky=c=>c<1?'☀️':c<4?'⛅':c<50?'🌫️':c<70?'🌧️':c<80?'❄️':c<83?'🌦️':c<90?'❄️':'⛈️'
function paintWx(){
 if(!wx)return
 document.querySelectorAll('[data-wx]').forEach(el=>{const w=wx[el.dataset.wx];if(w)el.textContent=sky(w.c)+' '+w.lo+'°/'+w.hi+'°'})
 const w=wx[day]
 $('wx').textContent=w?sky(w.c)+' '+(day<2?'애월':'서귀포')+' '+w.lo+'°~'+w.hi+'° · 강수 '+w.rain+'% · 바람 '+w.wind+'m/s · 일몰 '+w.set:''
}
fetch('https://api.open-meteo.com/v1/forecast?latitude=33.46,33.25&longitude=126.31,126.56&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunset&wind_speed_unit=ms&timezone=Asia%2FSeoul&start_date=2026-12-23&end_date=2026-12-26')
.then(r=>r.json()).then(r=>{
 wx=[0,1,2,3].map(i=>{const d=r[i<2?0:1].daily;return {c:d.weather_code[i],hi:Math.round(d.temperature_2m_max[i]),lo:Math.round(d.temperature_2m_min[i]),rain:d.precipitation_probability_max[i],wind:Math.round(d.wind_speed_10m_max[i]),set:d.sunset[i].slice(11)}})
 paintWx()
}).catch(()=>{})

let activeMap
const sdk=new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src='https://dapi.kakao.com/v2/maps/sdk.js?appkey=be5888c64a80c838e238ccf09822e6f1&libraries=services&autoload=false'
 script.onerror=reject
 script.onload=()=>{try{window.kakao.maps.load(()=>resolve(window.kakao.maps))}catch(e){reject(e)}}
 document.head.append(script)
})
const coords=new Map()
function locate(K,address){
 if(!coords.has(address))coords.set(address,new Promise(resolve=>{
 new K.services.Geocoder().addressSearch(address.replace(/ \d층$/,''),(rows,state)=>{
 const p=rows?.[0]
 resolve(state==='OK'&&p?new K.LatLng(+p.y,+p.x):null)
 })
 }))
 return coords.get(address)
}
async function roadMap(n){
 activeMap=null
 const svg=$('route').querySelector('svg')
 const note=document.createElement('div')
 note.style.cssText='padding:10px;font-size:13px;color:#375c50'
 svg.after(note)
 note.textContent='카카오맵 불러오는 중…'
 const box=document.createElement('div')
 box.style.cssText='width:100%;height:clamp(300px,43vw,440px);border-radius:12px'
 const stops=pins().map(([i,,,label])=>({i,label,name:items[i-1].n,a:items[i-1].a}))
 const timeout=new Promise((_,fail)=>setTimeout(()=>fail(Error()),10000))
 try{
 const K=await Promise.race([sdk,timeout])
 const path=await Promise.race([Promise.all(stops.map(s=>locate(K,s.a))),timeout])
 if(!svg.isConnected)return
 if(path.some(p=>!p))throw Error()
 svg.before(box)
 const map=new K.Map(box,{center:path[0],level:8})
 const bounds=new K.LatLngBounds(),points={}
 const groups=new Map()
 path.forEach((p,j)=>{
 bounds.extend(p)
 const {i,name}=stops[j]
 points[i]=p
 const b=document.createElement('button')
 b.style.cssText='background:#205d49;border:2px solid white;color:white;border-radius:50%;width:32px;height:32px;font-weight:bold;box-shadow:0 2px 6px #0004'
 b.textContent=i;b.title=name;b.setAttribute('aria-label',i+' '+name)
 b.onclick=()=>choose(i)
 const key=p.getLat()+','+p.getLng()
 if(!groups.has(key)){
 const group=document.createElement('div')
 group.style.display='flex'
 groups.set(key,group)
 new K.CustomOverlay({map,position:p,content:group,clickable:true})
 }
 groups.get(key).append(b)
 })
 new K.Polyline({map,path,strokeColor:'#c84350',strokeWeight:4,strokeStyle:'shortdash'})
 map.addControl(new K.ZoomControl(),K.ControlPosition.RIGHT)
 const fit=()=>{map.relayout();map.setBounds(bounds,36,44,36,36)}
 fit()
 svg.style.display='none'
 activeMap={map,points}
 note.textContent='점선은 위치가 확정된 방문지의 순서예요. 구간별 길찾기는 일정의 이동 줄에 있어요.'
 const reset=document.createElement('button')
 reset.textContent='전체 보기';reset.onclick=fit;reset.style.fontWeight='bold';note.append(reset)
 const place=i=>encodeURIComponent(items[i-1].n)+','+points[i].getLat()+','+points[i].getLng()
 document.querySelectorAll('.leg a').forEach(l=>{
 const f=+l.dataset.from,t=+l.dataset.to
 if(points[f]&&points[t])l.href='https://map.kakao.com/link/from/'+place(f)+'/to/'+place(t)
 })
 }catch{
 box.remove();svg.style.display=''
 note.textContent='카카오맵을 불러오지 못해 방문 순서 약도를 표시해요. 일정에서 주소와 지도를 열 수 있어요.'
 }
}
const start=clock().di
render(start>=0&&start<=3?start:0)
