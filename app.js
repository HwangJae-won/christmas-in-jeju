const $=id=>document.getElementById(id)
const days=['수','목','금','토'],colors=['#fce3e8','#e1edfc','#dff1e4','#ffead8']
const routes=[
[[5,550,57,'제주공항'],[6,420,97,'렌터카'],[8,570,130,'젊음사진관'],[9,135,151,'한담'],[11,327,107,'작산'],[12,262,78,'잔다']],
[[1,355,148,'9.81파크'],[2,91,205,'제갈양'],[3,76,184,'협재'],[4,154,211,'히피웅'],[5,192,231,'금오름'],[6,244,82,'잔다']],
[[1,244,82,'잔다'],[2,96,242,'뚱보아저씨'],[3,655,210,'제주동백수목원'],[4,443,318,'윈스토리'],[5,535,231,'올레시장'],[6,624,294,'모루쿠다']],
[[1,487,317,'윈스토리'],[2,422,85,'렌터카'],[3,559,57,'제주공항']]]
const todo=[['신분증·운전면허증 챙기기','차량 외관 촬영 및 충전량 확인','입실 안내 문자 확인 후 답장','저녁 식당 선택 후 예약 여부 확인','밤 산책 시 방풍 외투 챙기기'],['9.81파크 개장 시간 확인','오름 갈 때 운동화와 방풍 외투 챙기기','자쿠지 이용 방법 확인'],['뚱보아저씨 성탄절 영업 확인','고등어회 입고 여부 확인','반납 기준에 맞춰 전기차 충전'],['숙소에 두고 온 짐 확인','차량 반납 후 공항 셔틀 탑승','김포공항 버스 승차장 확인']]
const stay=['스테이 잔다 · 첫날','스테이 잔다 · 둘째 날','호텔 윈스토리 · 1박','호텔 윈스토리 · 퇴실']
const desc=['16시 이후, 22시 전 입실 · 독채 안채/바깥채 랜덤 배정. 항공 결항 증빙 시 전액 환불.','독채 · 자쿠지 이용 가능<br>내일 11시까지 체크아웃','잔다 09:30 출발 → 윈스토리 15:30 체크인<br>스탠다드 더블 · 내일 11시까지 퇴실','11시 퇴실 마감 · 09시 출발 권장<br>10:30 조기 반납 가능 여부 확인']
const car=['07:30 광교 → 08:40 김포 예상<br>ZE281 김포 10:55 → 제주 12:10<br>13:00 차량 인수','애월 → 한림 → 애월<br>26일 12시까지 대여','애월 → 남원 → 서귀포<br>내일 계약상 반납은 12시','계약 12:00 반납 · 10:30 반납 권장<br>ZE210 제주 12:45 → 김포 14:00<br>16:10 김포 → 광교박물관']
const status=[['출발지','예매 완료','도착 예상','예매 완료','예매 완료','예약 완료','식당 미정','예약 완료','방문 예정','드라이브','식당 후보','예약 완료'],['이용 예정','점심 예정','산책 예정','체험 예정','방문 예정','숙박 예약'],['퇴실 예정','영업 확인','방문 예정','예약 완료','선택 코스','입고 확인'],['출발 권장','조기 반납 문의','예매 완료','도착 예정','예매 완료','하차']]
// Continue each day from the previous night's lodging.
trip[1].splice(1,0,['오전','스테이 잔다','전날 묵은 숙소에서 카트장으로 출발'])
trip[2].push(['식사 후','호텔 윈스토리','저녁 식사 후 호텔로 복귀 · 내일 출발 전 짐 챙기기'])
trip[3].push(['귀가','광교 경동 해피리움','광교박물관에서 내려 집으로 이동'])
status[1].unshift('숙소 출발')
status[1][6]='숙소 복귀'
status[2].push('숙소 복귀')
status[3].push('도착지')
routes[1].forEach(p=>p[0]++)
routes[1].unshift([1,244,82,'잔다 출발'])
routes[1][6][3]='잔다 복귀'
routes[2].push([7,443,318,'호텔 복귀'])
let day,items
function map(){
const pins=routes[day]
$('route').innerHTML=`<svg class="map" viewBox="0 0 720 370" aria-label="제주 서부와 남부 방문 순서 약도">
<defs><pattern id="sea" width="75" height="49" patternUnits="userSpaceOnUse"><path d="M10 24q5 5 10 0t10 0" fill="none" stroke="#bfdae9" stroke-width="2"/></pattern></defs>
<rect width="720" height="370" fill="url(#sea)"/>
<path fill="#f8f6e8" stroke="#c6dfc9" stroke-width="4" d="M730 17L610 24 574 37 555 29 497 46 459 39 417 64 374 57 324 78 275 70 253 84 232 72 211 98 180 104 153 126 110 128 99 157 70 173 57 206 32 225 41 247 20 263 53 290 57 323 82 349 123 338 149 353 170 331 192 339 236 309 276 320 313 303 339 322 406 320 446 340 477 333 506 347 546 323 596 330 643 313 681 322 730 295Z"/>
<g fill="#e0ebd4"><path d="M335 207Q441 106 584 114T735 88V193Q496 171 335 207"/><ellipse cx="154" cy="293" rx="44" ry="14"/><ellipse cx="41" cy="154" rx="14" ry="8"/></g>
<g fill="#91a88b"><path d="M490 157l42-44h17l44 44Z"/><path fill="white" d="M512 134l20-21h17l18 21-24-7-8 6-6-7Z"/></g>
<text x="541" y="177" text-anchor="middle" font-size="15" fill="#718777">한라산</text>
<text x="28" y="38" fill="#458398" font-family="Georgia" font-style="italic" font-size="22">Jeju Island</text><text x="676" y="62" fill="#235c49" font-size="18">↑ N</text>
<polyline points="${pins.map(p=>p[1]+','+p[2]).join(' ')}" fill="none" stroke="#cc4452" stroke-width="4" stroke-dasharray="8 5" stroke-linecap="round"/>
${pins.map(([i,x,y,v])=>`<g class="pin" role="button" tabindex="0" aria-label="${i} ${v}" data-i="${i}" transform="translate(${x+(pins.filter(p=>p[1]===x&&p[2]===y).length>1?(i===pins.at(-1)[0]?36:-36):0)} ${y})"><path fill="#22533f" d="M-9 10L0 24L9 10Z"/><circle r="18" fill="#22533f" stroke="white" stroke-width="2"/><text text-anchor="middle" y="6" fill="white">${i}</text><text class="name" text-anchor="middle" y="-25">${v}</text></g>`).join('')}</svg>`
}
function choose(i,scroll){
if(scroll && !routes[day].some(p=>p[0]===i)){
 const details=$('stop'+i).querySelector('details')
 details.open=!details.open
 return
}
if(scroll && activeMap?.points[i]) activeMap.map.panTo(activeMap.points[i])
const [t,v,d]=items[i-1]
document.querySelectorAll('[data-i]').forEach(el=>el.classList.toggle(el.matches('.pin')?'active':el.matches('.item')?'selected':'sel',+el.dataset.i===i))
$('focus').innerHTML='<div><strong>'+i+'. '+v+' · '+t+'</strong><p>'+addresses[v]+'</p></div><button id="jump">일정 보기 ↓</button>'
$('jump').onclick=()=>$('stop'+i).scrollIntoView({block:'center'})
if(scroll)$('route').scrollIntoView({block:'center'})
}
Object.assign(addresses,{'제주에인 감귤밭 카페':'제주특별자치도 서귀포시 호근서호로 20-14','화고 흑돼지 신시가지점':'제주특별자치도 서귀포시 신서로32번길 20'})
addresses['남원큰엉해안경승지']='제주특별자치도 서귀포시 남원읍 태위로 522-17'
Object.assign(addresses,{
 '해변횟집':'제주시 애월읍 애월해안로 90',
 '위미·남원 점심':'위미·남원 일대 (식당 미정)',
 '봉꾸라주':'서귀포시 신서로48번길 5',
 '우언트':'서귀포시 솔동산로22번길 11 2층'
})
addresses['작산 애월흑돼지']='제주시 애월읍 가문동길 4'
trip[0][11]=['18:30','작산 애월흑돼지','예약 없이 방문 예정 · 영업 11:00-22:00. 작산 프리미엄 세트 62,000원.']
status[0][10]='현장 방문'
todo[0][3]='작산 현장 대기 시 숙소 입실 시간 확인'
addresses['제갈양 제주협재점']='제주시 한림읍 한림로 155'
trip[1][3]=['11:30','제갈양 제주협재점','순살 갈치조림 2인 68,000원 · 영업 10:00-21:00. 예약 없이 방문.']
status[1][2]='현장 방문'
trip[1][5]=['14:30','히피웅 감귤체험농장','유기농 귤청 500ml 만들기, 감귤 12알 따기와 무한 시식.']
status[1][4]='예약 완료'
trip[1][7][2]='숙소 복귀 후 자쿠지.'
trip[1].push(['저녁','해변횟집','고등어회와 모둠회 · 전화 예약 여부 확인.'],['식사 후','스테이 잔다','숙소 복귀'])
routes[1].push([8,201,137,'해변횟집'],[9,244,82,'잔다'])
status[1].push('저녁 예정','숙소 복귀')
trip[2]=['동백꽃과 큰엉, 서귀포의 크리스마스',
 ['09:30','스테이 잔다','체크아웃 후 남원으로 출발.'],
 ['11:00','제주동백수목원','동백꽃 산책 · 지도는 주차장 기준.'],
 ['12:15','위미·남원 점심','당일 식당 선택.'],
 ['13:30','남원큰엉해안경승지','한반도 포토존 산책 후 14:30 서귀포로 출발.'],
 ['15:30','호텔 윈스토리','체크인 후 올레시장으로 이동.'],
 ['체크인 후','서귀포매일올레시장','시장 구경 후 케이크 픽업.'],
 ['17:00','봉꾸라주','예약한 케이크 픽업.'],
 ['18:30','우언트','한식 저녁 · 2층.'],
 ['저녁 후','호텔 윈스토리','호텔에서 와인과 케이크.']]
routes[2]=[[1,244,82,'잔다'],[2,622,199,'동백수목원'],[4,667,257,'큰엉'],[5,444,311,'윈스토리'],[6,524,228,'올레시장'],[7,363,260,'봉꾸라주'],[8,553,309,'우언트'],[9,444,311,'호텔 복귀']]
status[2]=['숙소 출발','방문 예정','식당 미정','산책 예정','숙박 예약','방문 예정','예약 완료','예약 완료','숙소 복귀']
todo[2]=['위미·남원 점심 식당 정하기','17시 케이크 픽업','반납 기준에 맞춰 전기차 충전']

function travelLeg(k){
 const labels=[
 ['정류장으로 이동','공항버스 약 70분','공항 내 이동 · 대기','항공 75분','셔틀 · 차량 6분, 대기 별도','식당 결정 후 이동시간 확인','사진관 이동 · 시간 확인 필요','촬영 후 이동 · 시간 확인 필요','카페에서 해안도로 이동','경유지 결정 후 이동시간 확인','숙소 이동시간 확인 필요'],
 ['20분 · 12.9km','점심 식당으로 이동','해변으로 이동','감귤농장으로 이동','금오름 주차장으로 이동','숙소로 복귀','저녁 식당으로 이동','숙소로 복귀'],

 ['남원으로 이동','점심 식당으로 이동','큰엉으로 이동','14:30 서귀포로 출발','시장으로 이동','케이크 픽업 이동','저녁 식당으로 이동','호텔 복귀'],
 ['61분 · 50.9km','셔틀 · 차량 11분, 대기 별도','항공 75분','공항 내 이동 · 대기','공항버스 탑승','정류장에서 귀가']]
 const label=labels[day][k]
 return /^\d+분/.test(label)?'차량 약 '+label:label
}
function render(n){
day=n;items=trip[n].slice(1)
$('days').innerHTML=days.map((v,i)=>'<button style="--c:'+colors[i]+'" aria-pressed="'+(i===n)+'" onclick="render('+i+')"><b>DAY 0'+(i+1)+'</b>12.'+(23+i)+' '+v+'</button>').join('')
$('heading').textContent=trip[n][0]
map()
roadMap(n)
$('list').innerHTML=items.map(([t,v,d],k)=>{
const i=k+1,s=status[n][k],q=encodeURIComponent(v==='수원광교박물관'?'수원광교박물관(공항버스)':v==='제주공항 근처 점심'?'제주공항 맛집':v==='애월해안도로 드라이브'?'애월해안도로':addresses[v])
return `<div id="stop${i}" class="item" data-i="${i}"><button class="place" onclick="choose(${i},true)"><span class="num">${i}</span><time>${t}</time><strong>${v}</strong><span class="tag ${/완료|숙박/.test(s)?'yes':''}">${s}</span></button><p>${d}</p><details><summary>주소 · 지도 열기</summary><p>${v==='수원광교박물관'?'박물관 기준 · ':''}${addresses[v]}</p><div class="links"><a target="_blank" rel="noreferrer" href="https://map.naver.com/p/search/${q}">네이버 지도 ↗</a><a target="_blank" rel="noreferrer" href="https://map.kakao.com/link/search/${q}">카카오맵 ↗</a></div></details></div>${k<items.length-1?'<div class="leg">'+travelLeg(k)+'</div>':''}`
}).join('')
$('notes').innerHTML=`<div class="memo"><small><span aria-hidden="true" style="font-size:10px">🏠</span> STAY　·　예약 완료</small><b>${stay[n]}</b><p>${desc[n]}</p></div><div class="memo"><small><span aria-hidden="true" style="font-size:10px">🚗</span> TRANSIT　·　${n===0||n===3?'버스·항공 예매 및 좌석 신청 완료':'차량 예약 완료'}</small><b>아이오닉 6 · 전기차</b><p>${car[n]}</p><a href="tel:0647119393">제주한라렌트카 064-711-9393</a></div><div class="memo"><small>CHECK LIST　/　12.${23+n}</small>${todo[n].map((v,i)=>'<label><input type="checkbox" id="jeju26-'+n+'-'+i+'">'+v+'</label>').join('')}</div>`
$('dayChecklist')?.remove()
const checklist=$('notes').lastElementChild
$('days').after(checklist)
checklist.id='dayChecklist'
checklist.querySelector('small').textContent='12월 '+(23+n)+'일 '+days[n]+'요일 체크리스트'
const additions=[['07:30 광교박물관 공항버스 승차 위치 확인','스테이 잔다 22시 전 입실','15:30 젊음사진관 예약 및 도착 시간 확인'],['카트 예약 여부와 이용 시간 확인','히피웅 감귤 따기 예약 확인'],['스테이 잔다 11시까지 퇴실','호텔 윈스토리 체크인 시간 확인'],['제주한라렌트카 10:30 조기 반납 가능 여부 확인','12:45 제주 출발편 탑승 준비','16:10 김포공항 버스 승차']][n]
additions.forEach((label,i)=>{
 const row=document.createElement('label'),box=document.createElement('input')
 box.type='checkbox';box.id='jeju26-extra-'+n+'-'+i
 row.append(box,label);checklist.append(row)
})
document.querySelectorAll('input').forEach(el=>{try{el.checked=localStorage.getItem(el.id)==='1'}catch{}el.onchange=()=>{try{localStorage.setItem(el.id,el.checked?'1':'0')}catch{}}})
document.querySelectorAll('#route [data-i]').forEach(el=>{el.onclick=()=>choose(+el.dataset.i);if(el.matches('.pin'))el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}})
choose(routes[n][0][0])
}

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
 new K.services.Geocoder().addressSearch(address.replace(/ 1층$/,''),(rows,state)=>{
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
 const stops=routes[n].map(([i,,,label])=>({i,label,name:items[i-1][1]}))
 const timeout=new Promise((_,fail)=>setTimeout(()=>fail(Error()),10000))
 try{
 const K=await Promise.race([sdk,timeout])
 const path=await Promise.race([Promise.all(stops.map(s=>locate(K,addresses[s.name]))),timeout])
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
 note.textContent='점선은 위치가 확정된 방문지의 순서예요. 식당 미정 및 드라이브 구간은 일정에서 확인하세요.'
 const reset=document.createElement('button')
 reset.textContent='전체 보기';reset.onclick=fit;reset.style.fontWeight='bold';note.append(reset)
 const links=document.createElement('div')
 links.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin-top:8px'
 note.append(links)
 const place=j=>encodeURIComponent(stops[j].name)+','+path[j].getLat()+','+path[j].getLng()
 stops.slice(1).forEach((s,j)=>{
 const a=document.createElement('a')
 a.href='https://map.kakao.com/link/from/'+place(j)+'/to/'+place(j+1)
 a.target='_blank';a.rel='noopener noreferrer'
 a.style.cssText='background:#e5f2eb;border-radius:8px;padding:6px 9px;text-decoration:none'
 a.textContent=stops[j].i+' '+stops[j].label+' → '+s.i+' '+s.label+' ↗'
 links.append(a)
 })
 }catch{
 box.remove();svg.style.display=''
 note.textContent='카카오맵을 불러오지 못해 방문 순서 약도를 표시해요. 일정에서 주소와 지도를 열 수 있어요.'
 }
}
$('route').previousElementSibling.lastChild.replaceWith(' 제주 동선 · 번호를 눌러 보세요')
document.querySelector('footer').textContent='연결선은 방문 순서입니다. 실제 도로와 소요 시간은 길찾기에서 확인하세요. 체크 기록은 이 브라우저에 저장됩니다.'
render(0)
