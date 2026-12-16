const $=id=>document.getElementById(id)
const days=['수','목','금','토'],colors=['#fce3e8','#e1edfc','#dff1e4','#ffead8']
const routes=[
[[5,550,57,'제주공항'],[6,420,97,'렌터카'],[7,135,151,'한담'],[8,262,78,'잔다'],[9,220,190,'고이정']],
[[1,355,148,'9.81파크'],[2,192,231,'금오름'],[3,76,184,'협재'],[4,244,82,'잔다']],
[[1,244,82,'잔다'],[2,96,242,'뚱보아저씨'],[3,300,260,'카멜리아힐'],[4,443,318,'윈스토리'],[5,535,231,'올레시장'],[6,624,294,'모루쿠다']],
[[1,487,317,'윈스토리'],[2,422,85,'렌터카'],[3,559,57,'제주공항']]]
const extra=[['해피리움','광교박물관','김포 도착','김포 출발','제주'],[],[],['제주','김포 도착','김포 출발','광교박물관']]
const todo=[['신분증·운전면허증 챙기기','차량 외관 촬영 및 충전량 확인','입실 안내 문자 확인 후 답장'],['카트장 이름과 운영 여부 확인','오름 갈 때 운동화와 방풍 외투 챙기기','자쿠지 이용 방법 확인'],['뚱보아저씨 성탄절 영업 확인','고등어회 입고 여부 확인','반납 기준에 맞춰 전기차 충전'],['숙소에 두고 온 짐 확인','차량 반납 후 공항 셔틀 탑승','김포공항 버스 승차장 확인']]
const stay=['스테이 잔다 · 첫날','스테이 잔다 · 둘째 날','호텔 윈스토리 · 1박','호텔 윈스토리 · 퇴실']
const desc=['16시 이후, 22시 전 입실 · 독채 안채/바깥채 랜덤 배정. 항공 결항 증빙 시 전액 환불.','독채 · 자쿠지 이용 가능<br>내일 11시까지 체크아웃','잔다 11시 퇴실 → 윈스토리 15시부터 입실<br>스탠다드 더블 · 내일 11시까지 퇴실','11시 퇴실 마감 · 09시 출발 권장<br>10:30 조기 반납 가능 여부 확인']
const car=['07:30 광교 → 08:40 김포 예상<br>ZE281 김포 10:55 → 제주 12:10<br>13:00 차량 인수','애월 → 한림 → 애월<br>26일 12시까지 대여','애월 → 한경 → 안덕 → 서귀포<br>내일 계약상 반납은 12시','계약 12:00 반납 · 10:30 반납 권장<br>ZE210 제주 12:45 → 김포 14:00<br>16:10 김포 → 광교박물관']
const status=[['출발지','예매 완료','도착 예상','예매 완료','예매 완료','예약 완료','산책 예정','예약 완료','식당 후보'],['장소 확인','방문 예정','선택 코스','숙박 예약'],['퇴실 예정','영업 확인','개화 확인','예약 완료','선택 코스','입고 확인'],['출발 권장','조기 반납 문의','예매 완료','도착 예정','예매 완료','하차']]
let day,items
function map(){
const pins=routes[day],strip=extra[day].map((v,i)=>'<button data-i="'+(i+(day?3:1))+'"><b>'+(i+(day?3:1))+'</b>'+v+'</button>').join(' → ')
const block=strip?'<div class="strip">'+strip+'</div>':''
$('route').innerHTML=(day?'':block)+`<svg class="map" viewBox="0 0 720 370" aria-label="제주 서부와 남부 방문 순서 약도">
<defs><pattern id="sea" width="75" height="49" patternUnits="userSpaceOnUse"><path d="M10 24q5 5 10 0t10 0" fill="none" stroke="#bfdae9" stroke-width="2"/></pattern></defs>
<rect width="720" height="370" fill="url(#sea)"/>
<path fill="#f8f6e8" stroke="#c6dfc9" stroke-width="4" d="M730 17L610 24 574 37 555 29 497 46 459 39 417 64 374 57 324 78 275 70 253 84 232 72 211 98 180 104 153 126 110 128 99 157 70 173 57 206 32 225 41 247 20 263 53 290 57 323 82 349 123 338 149 353 170 331 192 339 236 309 276 320 313 303 339 322 406 320 446 340 477 333 506 347 546 323 596 330 643 313 681 322 730 295Z"/>
<g fill="#e0ebd4"><path d="M335 207Q441 106 584 114T735 88V193Q496 171 335 207"/><ellipse cx="154" cy="293" rx="44" ry="14"/><ellipse cx="41" cy="154" rx="14" ry="8"/></g>
<g fill="#91a88b"><path d="M490 157l42-44h17l44 44Z"/><path fill="white" d="M512 134l20-21h17l18 21-24-7-8 6-6-7Z"/></g>
<text x="541" y="177" text-anchor="middle" font-size="15" fill="#718777">한라산</text>
<text x="28" y="38" fill="#458398" font-family="Georgia" font-style="italic" font-size="22">Jeju Island</text><text x="676" y="62" fill="#235c49" font-size="18">↑ N</text>
<polyline points="${pins.map(p=>p[1]+','+p[2]).join(' ')}" fill="none" stroke="#cc4452" stroke-width="4" stroke-dasharray="8 5" stroke-linecap="round"/>
${pins.map(([i,x,y,v])=>`<g class="pin" role="button" tabindex="0" aria-label="${i} ${v}" data-i="${i}" transform="translate(${x} ${y})"><path fill="#22533f" d="M-9 10L0 24L9 10Z"/><circle r="18" fill="#22533f" stroke="white" stroke-width="2"/><text text-anchor="middle" y="6" fill="white">${i}</text><text class="name" text-anchor="middle" y="-25">${v}</text></g>`).join('')}</svg>`+(day?block:'')
}
function choose(i,scroll){
const [t,v,d]=items[i-1]
document.querySelectorAll('[data-i]').forEach(el=>el.classList.toggle(el.matches('.pin')?'active':el.matches('.item')?'selected':'sel',+el.dataset.i===i))
$('focus').innerHTML='<div><strong>'+i+'. '+v+' · '+t+'</strong><p>'+addresses[v]+'</p></div><button id="jump">일정 보기 ↓</button>'
$('jump').onclick=()=>$('stop'+i).scrollIntoView({block:'center'})
if(scroll)$('route').scrollIntoView({block:'center'})
}
function render(n){
day=n;items=trip[n].slice(1)
$('days').innerHTML=days.map((v,i)=>'<button style="--c:'+colors[i]+'" aria-pressed="'+(i===n)+'" onclick="render('+i+')"><b>DAY 0'+(i+1)+'</b>12.'+(23+i)+' '+v+'</button>').join('')
$('heading').textContent=trip[n][0]
map()
$('list').innerHTML=items.map(([t,v,d],k)=>{
const i=k+1,s=status[n][k],q=encodeURIComponent(v==='수원광교박물관'?'수원광교박물관(공항버스)':addresses[v])
return `<div id="stop${i}" class="item" data-i="${i}"><button class="place" onclick="choose(${i},true)"><span class="num">${i}</span><time>${t}</time><strong>${v}</strong><span class="tag ${/완료|숙박/.test(s)?'yes':''}">${s}</span></button><p>${d}</p><details><summary>주소 · 지도 열기</summary><p>${v==='수원광교박물관'?'박물관 기준 · ':''}${addresses[v]}</p><div class="links"><a target="_blank" rel="noreferrer" href="https://map.naver.com/p/search/${q}">네이버 지도 ↗</a><a target="_blank" rel="noreferrer" href="https://map.kakao.com/link/search/${q}">카카오맵 ↗</a></div></details></div>`
}).join('')
$('notes').innerHTML=`<div class="memo"><small>STAY　·　예약 완료</small><b>${stay[n]}</b><p>${desc[n]}</p></div><div class="memo"><small>TRANSIT　·　${n===0||n===3?'버스·항공 예매 및 좌석 신청 완료':'차량 예약 완료'}</small><b>아이오닉 6 · 전기차</b><p>${car[n]}</p><a href="tel:0647119393">제주한라렌트카 064-711-9393</a></div><div class="memo"><small>CHECK LIST　/　12.${23+n}</small>${todo[n].map((v,i)=>'<label><input type="checkbox" id="jeju26-'+n+'-'+i+'">'+v+'</label>').join('')}</div>`
document.querySelectorAll('input').forEach(el=>{try{el.checked=localStorage.getItem(el.id)==='1'}catch{}el.onchange=()=>{try{localStorage.setItem(el.id,el.checked?'1':'0')}catch{}}})
document.querySelectorAll('#route [data-i]').forEach(el=>{el.onclick=()=>choose(+el.dataset.i);if(el.matches('.pin'))el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}})
choose(routes[n][0][0])
}
render(0)
