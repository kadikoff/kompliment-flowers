(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const mob=()=>innerWidth<=900;

/* ---------- данные каталога (как на kompliment56.ru) ---------- */
// [номер, название, цена, старая цена, описание, хит]
const RAW=[
[1,'Букет в кашпо «Солнечное настроение»',30750,0,'Шикарный букет из кустовых роз, гербер, хризантем и эвкалипта'],
[2,'Букет из роз в корзине',9260,0,'Букет из роз премиальных сортов'],
[3,'Мини букетик в корзинке',2100,3400,'Букетик из розовых хризантем и букетик сборный: из хризантем, розочек и эвкалипта'],
[4,'Букет «Роскошная нежность»',7140,0,'Букет из роз Премиум, кустовых роз, гортензии, гвоздики и эвкалипта'],
[5,'Букет из тюльпанов в корзине',5650,0,''],
[6,'Букет из 7 тюльпанов',1300,0,''],
[7,'Букет из 13 тюльпанов',2350,0,'Букет из жёлтых и красных тюльпанов'],
[8,'Букет из 13 тюльпанов',2350,0,'Букет из жёлтых и нежно-розовых тюльпанов'],
[9,'Букет сборный «Превосходный микс»',6500,0,''],
[10,'Букет из белых и розовых хризантем',3750,0,''],
[11,'Букет из белых роз «Признание в любви»',10290,0,''],
[12,'Букет из тюльпанов «Весенний дуэт»',4300,0,''],
[13,'Букет в корзине «Цветочное настроение»',11600,0,''],
[14,'Обнимашное счастье делюкс',2100,4200,''],
[15,'Набор из 5 шаров «Красное сердце»',2500,3200,''],
[16,'Французский рассвет',3730,5900,''],
[17,'Одиннадцать нежных слов',4190,0,''],
[18,'Букет 51 премиум роза + 9 шаров',20600,25400,''],
[19,'Букет 25 белых роз + 9 шаров',11100,15200,''],
[20,'Букет 101 роза + 9 шаров',15299,0,''],
[21,'Сборный букет Valentine’s Day',5400,6400,''],
[22,'Букет Valentine’s Day 2',6000,6700,''],
[23,'Бордовый шарм Премиум',15300,0,''],
[24,'Сердце из роз в корзине',12799,0,''],
[25,'Розовая корона Люкс',12299,0,''],
[26,'Букет из 25 роз',3450,0,'Великолепный букет из роз, для ценителей красоты и элегантности',1],
[27,'Букет из 51 розы',6570,0,'Большой букет из роз, который подарит массу эмоций получателю',1],
[28,'Букет из 101 розы',12720,0,'Королевский выбор для тех, кто привык удивлять и дарить лучшее',1],
[29,'Букет №1',5400,0,'Композиция из нежных кустовых роз и гортензий с эвкалиптом',1],
[30,'Букет №2',7350,0,'Великолепный букет из роскошных кустовых роз и нежной гортензии'],
[31,'Букет №3',2650,0,'Букет из свежих роз и гортензий, как символ утончённого вкуса и глубины',1],
[32,'Букет №4',8900,0,'Розы, кустовые розы, гортензии, фаленопсис, амарант, эвкалипт, ВАУ!'],
[33,'Букет №5',4200,0,'Букет из 15 роскошных пионовидных роз в элегантном оформлении'],
[34,'Букет №6',5600,0,'Монобукет из роз, созданный для ценителей цветочного искусства'],
[35,'Букет №7',3260,0,'Авторская композиция из 9 роз для ценителей гармонии и свежести',1],
[36,'Букет №8',2200,0,'Букет из кустовых хризантем для ценителей долговечной красоты',1],
[37,'Букет №9',8500,0,''],
[38,'Букет №10',6600,0,''],
[39,'Букет №11',6450,0,''],
[40,'Букет №12',4270,0,''],
[41,'Букет №13',5580,0,''],
[42,'Букет в кашпо «Нежность»',12000,0,''],
[43,'Букет из хризантем в корзине',7120,0,''],
[44,'Букет из роз в кашпо',11810,0,''],
[45,'Букет из белых хризантем + 7 шаров',10700,0,''],
[46,'Комбо — Белый медведь + 7 шаров',8000,0,''],
[47,'Букет из белых роз',6450,0,'']
];
const PIC={},GAL={};$('#pics').content.querySelectorAll('img').forEach(i=>{const n=i.dataset.n,s=i.getAttribute('src');if(!i.dataset.k)PIC[n]=s;(GAL[n]=GAL[n]||[])[i.dataset.k?+i.dataset.k-1:0]=s});
const P=RAW.map(([id,name,price,old,ds,hit])=>{
  const n=name.toLowerCase(),t=new Set();
  if(/роз|роза|сердце из|корона|шарм|признание/.test(n)||[2,4,26,27,28,29,30,31,32,33,34,35,37,39,41,47,16,17].includes(id))t.add('rose');
  if(/тюльпан/.test(n))t.add('tulip');
  if(/хризант/.test(n)||[36,38].includes(id))t.add('chrys');
  if(/шар|медвед/.test(n))t.add('balloon');
  if(/корзин|кашпо/.test(n))t.add('basket');
  if(/№/.test(n))t.add('author');
  if(/сборн|микс|нежность|настроение|valentine|№1$|№2$|№4$|№11|№12|№13|рассвет|обнимаш/.test(n))t.add('mix');
  if(old)t.add('sale');
  if(price<=3000)t.add('budget');
  if(price>=10000)t.add('premium');
  if(hit)t.add('hit');
  return {id,name,price,old,ds,hit:!!hit,img:PIC[id],t};
});
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const catName=p=>p.t.has('balloon')?'Букет с шарами':p.t.has('basket')?'Корзина / кашпо':p.t.has('tulip')?'Тюльпаны':p.t.has('chrys')?'Хризантемы':p.t.has('author')?'Авторский букет':p.t.has('rose')?'Розы':'Букет';
const descr=p=>p.ds||({'Букет с шарами':'Букет и воздушные шары — эффектный подарок, который видно издалека','Корзина / кашпо':'Композиция в корзине или кашпо — стоит без вазы и радует дольше','Тюльпаны':'Свежие тюльпаны — весеннее настроение в любой день','Хризантемы':'Хризантемы — стойкие цветы, долго радуют красотой','Авторский букет':'Авторская композиция наших флористов','Розы':'Свежие розы в фирменном оформлении Комплимента'})[catName(p)]||'Букет в фирменном оформлении Комплимента';
// популярность: хиты первыми, затем как на сайте
const ORDER=[26,28,29,31,35,36,27,33,4,18,20,24,11,3,16,21];
const rank=id=>{const i=ORDER.indexOf(id);return i<0?100+id:i};

/* ---------- корзина ---------- */
const GIFT=2500;
let cart=[];try{cart=JSON.parse(localStorage.getItem('kmpl_cart')||'[]').filter(c=>byId[c.id])}catch(e){}
const save=()=>{try{localStorage.setItem('kmpl_cart',JSON.stringify(cart))}catch(e){}};
const total=()=>cart.reduce((s,c)=>s+byId[c.id].price*c.q,0);
const count=()=>cart.reduce((s,c)=>s+c.q,0);
function add(id,q=1,fromEl){
  const c=cart.find(c=>c.id==id);c?c.q+=q:cart.push({id:+id,q});save();
  if(fromEl)fly(fromEl);else bump();
  renderCart();markCards();
  const left=GIFT-total();
  toast(left>0?`«${byId[id].name}» в корзине · до подарка ${fmt(left)}`:`«${byId[id].name}» в корзине · 🎁 подарок ваш!`);
}
function fly(el){
  const img=el.tagName=='IMG'?el:el.querySelector('img');if(!img){bump();return}
  const r=img.getBoundingClientRect(),tgt=$('#cartBtn').getBoundingClientRect();
  const f=img.cloneNode();f.className='fly';Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
  if(img.classList.contains('im')||img.closest('.hbq'))f.style.objectFit='contain',f.style.boxShadow='none';
  document.body.appendChild(f);
  const dx=tgt.left+tgt.width/2-(r.left+r.width/2),dy=tgt.top+tgt.height/2-(r.top+r.height/2);
  f.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-120}px) scale(.5) rotate(-8deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.06)`,opacity:.4}],{duration:900,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>{f.remove();bump()};
}
function bump(){const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
// уведомление «в корзине» не показываем поверх открытой корзины и карточки — там своя кнопка перехода
let tt;function toast(t){if($('#modal').classList.contains('on')||$('#drawer').classList.contains('on'))return;$('#toastT').textContent=t;$('#toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#toast').classList.remove('on'),3800)}
$('#toastB').onclick=()=>{$('#toast').classList.remove('on');openCart()};

function renderCart(){
  const n=count(),s=total();
  $('#cartN').textContent=n;$('#cartN').classList.toggle('on',n>0);
  $('#cartS').textContent=s<1000?s+'₽':(s<10000?String(Math.floor(s/100)/10).replace('.',','):Math.round(s/1000))+'т.₽';$('#cartS').classList.toggle('on',n>0);$('#cartBtn').title=n?`Корзина: ${n} шт · ${fmt(s)}`:'Корзина';
  $('#dN').textContent=n||'';$('#tot').textContent=fmt(s);
  // под суммой: цена без скидок (если есть) или число товаров, и значок подарка
  {const w=n%10==1&&n%100!=11?'товар':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'товара':'товаров',old=cart.reduce((a,c)=>a+(byId[c.id].old||byId[c.id].price)*c.q,0);
   $('#totS').innerHTML=n?`${old>s?`<s>${fmt(old)}</s>`:`${n} ${w}`}${s>=GIFT?' <i title="Подарок к заказу">🎁</i>':''}`:'Итого'}
  const left=GIFT-s,gp=$('#gp');
  gp.classList.toggle('got',left<=0);
  $('#gpT').innerHTML=s===0?`Подарок к каждой покупке от <b>${fmt(GIFT)}</b>`:left>0?`Добавьте ещё <b>${fmt(left)}</b> — и получите подарок`:'Подарок к заказу ваш! Положим его вместе с букетом';
  $('#gpI').style.width=Math.min(100,s/GIFT*100)+'%';
  const rows=cart.map(c=>{const p=byId[c.id];return `<div class="ci"><img src="${p.img}" alt="" data-go="${p.id}"><div><h4 data-go="${p.id}">${p.name}</h4><div class="p">${fmt(p.price*c.q)}</div><div class="qs"><button data-dq="${p.id}" data-d="-1">−</button><span>${c.q}</span><button data-dq="${p.id}" data-d="1">+</button></div></div><button class="rm" data-rm="${p.id}" aria-label="Удалить"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg></button></div>`});
  undo.slice().sort((a,b)=>a.idx-b.idx).forEach(u=>rows.splice(Math.min(u.idx,rows.length),0,undoRow(u)));
  $('#cItems').innerHTML=rows.length?rows.join(''):`<div class="cempty"><b>Пока пусто</b>Выберите букет — а мы добавим к нему подарок</div>`;
  // апселл: шары и недорогие дополнения, которых ещё нет в корзине
  const ups=[15,6,3,14,36,31].filter(id=>!cart.find(c=>c.id==id)).slice(0,4);
  $('#upsell').style.display=n&&!coOpen?'':'none';
  $('#upRow').innerHTML=ups.map(id=>{const p=byId[id];return `<div class="up" data-up="${id}"><img src="${p.img}" alt=""><b>${p.name}</b><span>+ ${fmt(p.price)}</span></div>`}).join('');
  $('#goCo').disabled=!n;$('#goCo').style.opacity=n?1:.4;
  if(coOpen){if(n)$('#goCo').textContent='Оплатить онлайн';else if(!undo.length)setCo(false)}
}
/* отмена удаления: строка «Вы удалили … · Вернуть» с отсчётом */
const UNDO=5;let undo=[];
function undoRow(u){const el=(Date.now()-u.t)/1000,left=Math.max(1,Math.ceil(UNDO-el));return `<div class="cundo" data-k="${u.k}"><span class="uring"><svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="12"/><circle class="fg" cx="14" cy="14" r="12" style="animation-delay:-${el}s"/></svg><b>${left}</b></span><span class="ut">Вы удалили <i>«${byId[u.id].name}»</i></span><button data-undo="${u.k}">Вернуть</button></div>`}
function removeItem(c){
  const u={k:Date.now()+'_'+c.id,id:c.id,q:c.q,idx:cart.indexOf(c),t:Date.now()};
  cart=cart.filter(x=>x!==c);undo.push(u);
  u.tm=setInterval(()=>{const left=Math.ceil(UNDO-(Date.now()-u.t)/1000);if(left<=0){clearInterval(u.tm);undo=undo.filter(x=>x!==u);renderCart();return}const b=document.querySelector(`.cundo[data-k="${u.k}"] b`);if(b)b.textContent=left},200);
}
function restoreItem(k){
  const u=undo.find(x=>x.k==k);if(!u)return;clearInterval(u.tm);undo=undo.filter(x=>x!==u);
  const ex=cart.find(c=>c.id==u.id);if(ex)ex.q+=u.q;else cart.splice(Math.min(u.idx,cart.length),0,{id:u.id,q:u.q});
  save();renderCart();markCards();bump();
}
$('#cList').onclick=e=>{
  const g=e.target.closest('[data-go]');if(g){cFrom=null;dr.classList.remove('on');openModal(g.dataset.go,cart.map(c=>String(c.id)));mFrom='drawer';return}
  const ub=e.target.closest('[data-undo]');if(ub){restoreItem(ub.dataset.undo);return}
  const d=e.target.closest('[data-dq]'),r=e.target.closest('[data-rm]');
  if(d){const c=cart.find(c=>c.id==d.dataset.dq);if(c.q+ +d.dataset.d<1)removeItem(c);else c.q+=+d.dataset.d}
  if(r){const c=cart.find(c=>c.id==r.dataset.rm);if(c)removeItem(c)}
  if(d||r){save();renderCart();markCards()}
};
$('#upRow').onclick=e=>{if(upDrag){upDrag=false;return}const u=e.target.closest('[data-up]');if(u)add(u.dataset.up,1)};
// лента «Добавьте к букету» на ПК: стрелки, колесо мыши и перетаскивание
let upDrag=false;
{const r=$('#upRow');
 const upd=()=>{const m=r.scrollWidth-r.clientWidth;$('#upsell .uarr').classList.toggle('none',m<=2);$('#upsell [data-us="-1"]').disabled=r.scrollLeft<=2;$('#upsell [data-us="1"]').disabled=r.scrollLeft>=m-2};
 r.addEventListener('scroll',upd,{passive:true});new ResizeObserver(upd).observe(r);new MutationObserver(upd).observe(r,{childList:true});
 $('#upsell .uarr').onclick=e=>{const b=e.target.closest('[data-us]');if(b)r.scrollBy({left:+b.dataset.us*r.clientWidth*.8,behavior:'smooth'})};
 r.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&r.scrollWidth>r.clientWidth){const m=r.scrollWidth-r.clientWidth;if((e.deltaY<0&&r.scrollLeft>0)||(e.deltaY>0&&r.scrollLeft<m)){e.preventDefault();r.scrollLeft+=e.deltaY}}},{passive:false});
 let sx=0,sl=0,down=false;
 r.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse')return;down=true;upDrag=false;sx=e.clientX;sl=r.scrollLeft});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){upDrag=true;r.classList.add('drag')}if(upDrag)r.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{down=false;r.classList.remove('drag')});
 r.addEventListener('dragstart',e=>e.preventDefault());}

/* ---------- оверлеи ---------- */
let coOpen=false;
const ov=$('#ov'),dr=$('#drawer'),md=$('#modal');
function lock(on){document.body.classList.toggle('lock',on);document.documentElement.classList.toggle('lock',on);ov.classList.toggle('on',on)}
function openCart(){cFrom=md.classList.contains('on')&&mId!=null?{id:mId,list:mList,ph:mPh,y:md.scrollTop,y2:$('#modal .bd').scrollTop}:null;$('#toast').classList.remove('on');closeModal(true);setCo(false);$('#done').classList.remove('on');$('#cList').style.display='';$('#dft').style.display='';$('#gp').style.display='';dr.classList.add('on');lock(true);renderCart()}
// mFrom: откуда открыли карточку товара — если из корзины/оформления, при закрытии возвращаемся туда
let mFrom=null;
// cFrom: корзину открыли из карточки товара — при закрытии корзины возвращаемся в ту же карточку (то же фото и прокрутка)
let cFrom=null;
function closeAll(){if(cFrom&&dr.classList.contains('on')&&!md.classList.contains('on')&&!$('#done').classList.contains('on')){const f=cFrom;cFrom=null;dr.classList.remove('on');openModal(f.id,f.list);setPhoto(f.ph);requestAnimationFrame(()=>{md.scrollTop=f.y;$('#modal .bd').scrollTop=f.y2});return}cFrom=null;if(mFrom&&md.classList.contains('on')){mFrom=null;md.classList.remove('on');dr.classList.add('on');renderCart();return}mFrom=null;dr.classList.remove('on');md.classList.remove('on');lock(false)}
function closeModal(keep){mFrom=null;md.classList.remove('on');if(!keep)lock(false)}
ov.onclick=closeAll;$$('[data-close]').forEach(b=>b.onclick=closeAll);
addEventListener('keydown',e=>{if(e.key=='Escape')coOpen&&dr.classList.contains('on')?setCo(false):closeAll()});
$('#dX').onclick=$('#dBack').onclick=()=>coOpen?setCo(false):closeAll();
$('#cartBtn').onclick=openCart;
function setCo(on){coOpen=on;$('#co').classList.toggle('on',on);$('#cList').style.display='';$('#upsell').style.display=on||!count()?'none':'';$('#dTitle').firstChild.textContent=on?'Оформление':'Корзина';$('#coH').hidden=true;$('#dBack').hidden=!on;dr.classList.toggle('full',on);$('#goCo').textContent=on?'Оплатить онлайн':'К оформлению'}
$('#coBack').onclick=()=>setCo(false);
// оформление: доставка или самовывоз — разные поля
function setMode(m){const pk=m=='pickup';$('#co').classList.toggle('pickup',pk);$$('#coMode [data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode==m));$('#whenH').textContent=pk?'Когда заберёте':'Когда доставить'}
$('#coMode').onclick=e=>{const b=e.target.closest('[data-mode]');if(b)setMode(b.dataset.mode)};
$('#stores').onchange=()=>$('#stores').classList.remove('err');
const dt=$('#o-date');const today=new Date();dt.min=new Date(today-today.getTimezoneOffset()*6e4).toISOString().slice(0,10);dt.value=dt.min;
$('#goCo').onclick=()=>{
  if(!count())return;
  if(!coOpen){setCo(true);$('#drawer .body').scrollTop=0;return}
  let ok=true;
  const pk=$('#co').classList.contains('pickup'),store=$('#stores input:checked');
  if(pk){$('#stores').classList.toggle('err',!store);if(!store)ok=false}
  $('#o-addr').parentNode.classList.remove('err');
  [['#o-name',v=>v.trim().length>1],['#o-phone',v=>v.replace(/\D/g,'').length==11],...(pk?[]:[['#o-addr',v=>v.trim().length>4]])].forEach(([s,f])=>{const el=$(s),g=f(el.value);el.parentNode.classList.toggle('err',!g);if(!g)ok=false});
  const c1=$('#o-c1');c1.closest('.chk').classList.toggle('err',!c1.checked);if(!c1.checked)ok=false;
  if(!ok){const e=$('#co .err');e&&e.scrollIntoView({block:'center',behavior:'smooth'});return}
  const num=Math.floor(1000+Math.random()*9000);
  $('#doneT').innerHTML=`Номер заказа <b>№${num}</b> на ${fmt(total())}${total()>=GIFT?' + подарок 🎁':''}.<br>${pk?`Самовывоз: ${store.value}.<br>`:''}Оператор свяжется с вами в течение 1 минуты, чтобы подтвердить детали.`;
  undo.forEach(u=>clearInterval(u.tm));undo=[];cart=[];save();setCo(false);renderCart();markCards();
  $('#cList').style.display='none';$('#upsell').style.display='none';$('#dft').style.display='none';$('#gp').style.display='none';$('#done').classList.add('on');
};

/* модалка товара */
let mId=null,mList=null,mPh=0;
function setPhoto(i){const gl=GAL[mId]||[];if(gl.length<2)return false;if(i<0||i>=gl.length)return false;mPh=i;const st=$('#mstrip');if(st.clientWidth)st.scrollTo({left:i*st.clientWidth,behavior:'instant'});$$('#mdots i').forEach((d,j)=>d.classList.toggle('on',j==i));const im=$('#m-img');im.classList.add('pf');setTimeout(()=>{im.src=gl[i];im.classList.remove('pf')},150);$$('#mthumbs button').forEach((b,j)=>b.classList.toggle('on',j==i));return true}
function openModal(id,lst){
  mFrom=null;
  mList=lst&&lst.length>1?lst:null;fillModal(id);
  md.classList.add('on');lock(true);
}
function stepModal(d){
  if(!mList||!md.classList.contains('on'))return;
  if(mob()&&window.mSlide){mSlide(d);return}
  const i=(mList.indexOf(mId)+d+mList.length)%mList.length,nid=mList[i];
  md.classList.add('sw');
  const im=new Image();im.src=byId[nid].img;
  setTimeout(()=>{fillModal(nid);$('#modal .bd').scrollTop=0;md.scrollTop=0;(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>md.classList.remove('sw'))},260);
}
function fillModal(id){
  const p=byId[id];mId=id;syncModal();
  fillInto(md,id);buildPeeks(id);
}
function fillInto(r,id){const q=x=>r.querySelector(x);const p=byId[id];
  const nv=q('#mnav');nv.hidden=!mList;mPh=0;
  const gl=GAL[id]||[byId[id].img];q('.ph').classList.toggle('one',gl.length<2);q('#mthumbs').innerHTML=gl.length>1?gl.map((s,i)=>`<button data-ph="${i}"${i?'':' class="on"'} aria-label="Фото ${i+1}"><img src="${s}" alt=""></button>`).join(''):'';
  if(mList){const i=mList.indexOf(id);q('#m-pos').textContent=`${i+1} / ${mList.length}`;[mList[(i+1)%mList.length],mList[(i-1+mList.length)%mList.length]].forEach(n=>{new Image().src=byId[n].img})}
  q('#mstrip')._ext=false;q('#mstrip').innerHTML=gl.map((s,i)=>`<img src="${s}" alt="${i?'':p.name}" draggable="false">`).join('');q('#mstrip').scrollLeft=0;
  q('#mdots').innerHTML=gl.length>1?gl.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join(''):'';
  q('#m-img').src=p.img;q('#m-img').alt=p.name;q('#m-name').textContent=p.name;q('#m-cat').textContent=catName(p);
  q('#m-ds').textContent=descr(p);
  q('#m-pr').innerHTML=fmt(p.price)+(p.old?`<s>${fmt(p.old)}</s><span class="off">−${Math.round((1-p.price/p.old)*100)}%</span>`:'');
  q('#m-gift').textContent=p.price>=GIFT?'Подарок к этому букету — уже включён':`Подарок — при заказе от ${fmt(GIFT)}`;
}
// соседние букеты по краям — настоящие копии карточки (фото + текст), чтобы при листании ничего не подменялось
function buildPeeks(id){$$('.mpeek').forEach(e=>e.remove());if(!mList||!mob())return;
  [[-2,'l2'],[-1,'l'],[1,'r'],[2,'r2']].forEach(([d,c])=>{const n=mList[(mList.indexOf(String(id))+d+mList.length)%mList.length];
    const k=md.cloneNode(true);fillInto(k,n);{const c=cart.find(c=>c.id==n),b=k.querySelector('#m-buy');b.classList.toggle('in',!!c);if(c)k.querySelector('#m-cnt').textContent=`${c.q} шт`}k.querySelectorAll('[id]').forEach(e=>{e.classList.add(e.id);e.removeAttribute('id')});
    if(c=='l'||c=='r')k.id=c=='l'?'mpl':'mpr';k.className='modal on mpeek '+c;k.inert=true;k.setAttribute('aria-hidden','true');k.removeAttribute('role');
    k.style.setProperty('--sx','0px');k.onclick=()=>stepModal(d);md.after(k);if(c=='r')k.scrollTop=0})}
// телефон: фото листаются пальцем (лента со «щелчком»), точки показывают текущее
$('#mstrip').addEventListener('scroll',()=>{const st=$('#mstrip');if(st.dataset.loop)return;const i=realIdx(st);if(i!==mPh){mPh=i;$$('#mdots i').forEach((d,j)=>d.classList.toggle('on',j==i))}},{passive:true});
$('#mthumbs').onclick=e=>{const b=e.target.closest('[data-ph]');if(b)setPhoto(+b.dataset.ph)};
$('#m-prev').onclick=()=>stepModal(-1);
$$('.modal .pca').forEach(b=>b.onclick=e=>{e.stopPropagation();const n=(GAL[mId]||[]).length;if(n>1)setPhoto((mPh+ +b.dataset.mp+n)%n)});
$('#m-next').onclick=()=>stepModal(1);
addEventListener('keydown',e=>{if(e.key=='ArrowRight')stepModal(1);if(e.key=='ArrowLeft')stepModal(-1)});
{let sx=0,sy=0;const ph=$('#modal .ph');
ph.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
ph.addEventListener('touchend',e=>{if(mob())return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){const d=dx<0?1:-1,n=(GAL[mId]||[]).length;if(n>1)setPhoto((mPh+d+n)%n)}},{passive:true});}
// телефон: свайп ниже фото вправо/влево — соседний букет; карточка едет за пальцем
{let sx=0,sy=0,dx=0,ax=0,busy=false;const bd=$('#modal .bd');
 const setX=(x,anim)=>{[md,...$$('.mpeek')].forEach(e=>{e.classList.toggle('drag',!anim);e.style.setProperty('--sx',x+'px')})};
 // шаг = ширина карточки + зазор до соседа: уходящая карточка уезжает, соседняя приезжает на её место
 const slide=d=>{busy=true;const S=($('#mpr').getBoundingClientRect().left-md.getBoundingClientRect().left)||innerWidth-37;setX(-d*S,true);
   setTimeout(()=>{const i=(mList.indexOf(mId)+d+mList.length)%mList.length;fillModal(mList[i]);md.scrollTop=0;setX(0,false);
     requestAnimationFrame(()=>requestAnimationFrame(()=>{[md,...$$('.mpeek')].forEach(e=>e.classList.remove('drag'));busy=false}))},340)};
 window.mSlide=d=>{if(!busy&&mList)slide(d)};
 bd.addEventListener('touchstart',e=>{if(!mob()||!mList||busy)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;ax=0},{passive:true});
 bd.addEventListener('touchmove',e=>{if(!mob()||!mList||busy)return;const x=e.touches[0].clientX-sx,y=e.touches[0].clientY-sy;
   // направление определяется по первым 8px и до конца жеста не меняется: либо вбок, либо прокрутка
   if(!ax){if(Math.abs(x)<8&&Math.abs(y)<8)return;ax=Math.abs(x)>Math.abs(y)?1:-1}
   if(ax===1){if(e.cancelable)e.preventDefault();dx=x;setX(dx,false)}},{passive:false});
 const end=()=>{if(ax!==1){ax=0;return}ax=0;
   if(Math.abs(dx)<innerWidth*.22){setX(0,true);return}
   slide(dx<0?1:-1)};
 bd.addEventListener('touchend',end);bd.addEventListener('touchcancel',()=>{ax=0;setX(0,true)});}
function syncModal(){if(mId==null)return;const c=cart.find(c=>c.id==mId);$('#m-buy').classList.toggle('in',!!c);if(c)$('#m-cnt').textContent=`${c.q} шт`}
$('#m-add').onclick=()=>add(mId,1,$('#m-img'));
$('#m-inc').onclick=()=>add(mId,1);
$('#m-dec').onclick=()=>{const c=cart.find(c=>c.id==mId);if(c){c.q--;if(c.q<1)cart=cart.filter(x=>x!==c);save();renderCart();markCards();bump()}};
$('#m-go').onclick=()=>openCart();

/* ---------- каталог ---------- */
const FIL=[['all','Все'],['hit','Хиты'],['sale','Скидки'],['rose','Розы'],['tulip','Тюльпаны'],['chrys','Хризантемы'],['author','Авторские'],['basket','Корзины и кашпо'],['balloon','С шарами'],['budget','До 3&nbsp;000&nbsp;₽'],['premium','Премиум']];
let fil='all',sort='def',shown=12;const STEP=12;
$('#filters').innerHTML=FIL.map(([k,l])=>`<button class="chip${k=='all'?' on':''}" data-f="${k}">${l}<sup>${k=='all'?P.length:P.filter(p=>p.t.has(k)).length}</sup></button>`).join('');
function card(p){
  const off=p.old?Math.round((1-p.price/p.old)*100):0;
  return `<article class="card" data-id="${p.id}"><div class="ph" data-open="${p.id}">${(()=>{const g=GAL[p.id]||[p.img];return `<div class="sl">${g.map((s,i)=>`<img src="${s}" alt="${p.name}${i?` — фото ${i+1}`:''}" loading="lazy" draggable="false">`).join('')}</div>`+(g.length>1?`<div class="dots">${g.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div><button class="ca p" aria-label="Предыдущее фото"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M10 3L5 8l5 5"/></svg></button><button class="ca n" aria-label="Следующее фото"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 3l5 5-5 5"/></svg></button>`:'')})()}<div class="bdg">${p.hit?'<span class="h">Хит</span>':''}${off?`<span class="s">−${off}%</span>`:''}${p.price>=GIFT&&!p.hit&&!off?'<span>🎁 + подарок</span>':''}</div></div><div class="meta"><h3 data-open="${p.id}">${p.name}</h3><p class="ds">${descr(p)}</p><div class="row"><div class="pr">${fmt(p.price)}${p.old?`<s>${fmt(p.old)}</s>`:''}</div><div class="buy"><button class="add" data-add="${p.id}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg><span>В корзину</span></button><div class="cq"><button data-cq="${p.id}" data-d="-1" aria-label="Убрать одну">−</button><b>1 шт</b><button data-cq="${p.id}" data-d="1" aria-label="Добавить ещё">+</button></div></div></div></div></article>`;
}
function list(){
  let L=P.filter(p=>fil=='all'||p.t.has(fil));
  if(sort=='def')L.sort((a,b)=>rank(a.id)-rank(b.id));
  if(sort=='asc')L.sort((a,b)=>a.price-b.price);
  if(sort=='desc')L.sort((a,b)=>b.price-a.price);
  if(sort=='sale')L.sort((a,b)=>(b.old?1-b.price/b.old:0)-(a.old?1-a.price/a.old:0));
  return L;
}
function renderGrid(anim){
  const L=list(),g=$('#grid');
  g.innerHTML=L.slice(0,shown).map(card).join('');
  markCards();
  const n=Math.min(shown,L.length);
  $('#moreTxt').textContent=`Показано ${n} из ${L.length}`;$('#morePb').style.transform=`scaleX(${n/L.length})`;
  $('#moreBtn').style.display=n<L.length?'':'none';
  [...g.children].forEach((c,i)=>{c.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:800,delay:anim?(i%STEP)*50:0,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})});
}
function markCards(){syncModal();$$('[data-padd]').forEach(b=>{const c=cart.find(c=>c.id==b.dataset.padd);b.classList.toggle('in',!!c);b.innerHTML=c?c.q:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>'});$$('.card .row').forEach(r=>{const b=r.querySelector('[data-add]');if(!b)return;const c=cart.find(c=>c.id==b.dataset.add);r.classList.toggle('in',!!c);const q=r.querySelector('.cq b');if(q&&c)q.textContent=`${c.q} шт`});$$('[data-add]').forEach(b=>{if(b.closest('.buy'))return;const c=cart.find(c=>c.id==b.dataset.add);b.classList.toggle('in',!!c);b.querySelector('span').textContent=c?`В корзине · ${c.q}`:'В корзину'})}
$('#filters').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;$$('#filters .chip').forEach(c=>c.classList.toggle('on',c==b));fil=b.dataset.f;shown=STEP;renderGrid(true);catTop();const ch=b.parentElement;if(ch.scrollWidth>ch.clientWidth)ch.scrollTo({left:b.offsetLeft-ch.offsetLeft-(ch.clientWidth-b.offsetWidth)/2,behavior:'smooth'})};
// при смене фильтра/сортировки — вернуться к началу каталога: шапка и фильтры прилипли, первый ряд виден целиком
function catTop(){const b2=$('#katalog .bar2'),g=$('#grid');const t=Math.round(g.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(b2).top)||0)-b2.offsetHeight-30);if(scrollY>t+2)scrollTo({top:t,behavior:'smooth'})}
$('#sort').onchange=e=>{sort=e.target.value;renderGrid(true);catTop()};
$('#moreBtn').onclick=()=>{const before=shown;shown+=STEP;const L=list(),g=$('#grid');g.insertAdjacentHTML('beforeend',L.slice(before,shown).map(card).join(''));[...g.children].slice(before).forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:800,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));markCards();const n=Math.min(shown,L.length);$('#moreTxt').textContent=`Показано ${n} из ${L.length}`;$('#morePb').style.transform=`scaleX(${n/L.length})`;$('#moreBtn').style.display=n<L.length?'':'none'};
document.addEventListener('click',e=>{
  const cq=e.target.closest('[data-cq]');if(cq){e.preventDefault();const id=cq.dataset.cq;if(+cq.dataset.d>0){add(id,1)}else{const c=cart.find(c=>c.id==id);if(c){c.q--;if(c.q<1)cart=cart.filter(x=>x!==c);save();renderCart();markCards();bump()}}return}
  const a=e.target.closest('[data-add]');if(a){e.preventDefault();add(a.dataset.add,1,a.closest('.card').querySelector('.ph img'));return}
  const o=e.target.closest('[data-open]');if(o){openModal(o.dataset.open,o.closest('#grid')?list().map(p=>String(p.id)):(()=>{const box=o.closest('.res,.hits');return box?[...new Set([...box.querySelectorAll('[data-open]')].map(x=>x.dataset.open))]:null})());const sl=o.querySelector('.sl'),ci=sl?realIdx(sl):0;if(ci>0)setPhoto(ci);return}
});
renderGrid(false);
// фото в карточках каталога: наведение по зонам (ПК) и свайп (телефон)
// перелистывание по кругу без «перемотки назад»: на время перехода ставим копию первого (или последнего) фото рядом
// и едем к ней как к обычному соседнему фото, потом незаметно встаём на настоящее
function loopTo(s,dir){if(s.dataset.loop)return;const w=s.clientWidth,n=s.children.length;if(n<2||!w)return;
  s.dataset.loop=1;s.style.scrollSnapType='none';s.style.scrollBehavior='auto';
  const c=(dir>0?s.firstElementChild:s.lastElementChild).cloneNode(true);
  if(dir>0){s.append(c)}else{s.prepend(c);s.scrollLeft+=w}
  let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(tm);s.removeEventListener('scrollend',fin);
    c.remove();s.scrollLeft=dir>0?0:(n-1)*w;s.style.scrollSnapType='';s.style.scrollBehavior='';delete s.dataset.loop;s.dispatchEvent(new Event('scroll'))};
  let tm=0;requestAnimationFrame(()=>{s.scrollTo({left:dir>0?n*w:0,behavior:'smooth'});tm=setTimeout(fin,650);requestAnimationFrame(()=>s.addEventListener('scrollend',fin))})}
{const dotsUp=sl=>{if(sl.dataset.loop)return;const i=realIdx(sl);sl.parentNode.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j==i))};
document.addEventListener('scroll',e=>{const sl=e.target;if(sl.classList&&sl.classList.contains('sl'))dotsUp(sl)},true);
document.addEventListener('click',e=>{const b=e.target.closest('.card .ca');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const sl=b.parentNode.querySelector('.sl'),n=sl.children.length,w=sl.clientWidth,i=Math.round(sl.scrollLeft/w),d=b.classList.contains('n')?1:-1,j=(i+d+n)%n;if(d>0&&i==n-1)loopTo(sl,1);else if(d<0&&i==0)loopTo(sl,-1);else sl.scrollTo({left:j*w,behavior:'smooth'})},true);}

// листание фото пальцем по кругу: с последней — на первую, с первой — на последнюю (карточки и модалка)
{let s0=null,sx=0,sy=0,i0=0;const idx=s=>Math.round(s.scrollLeft/Math.max(1,s.clientWidth));
document.addEventListener('touchstart',e=>{s0=e.target.closest('.sl,#mstrip');if(!s0)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;lx=sx;ly=sy;i0=idx(s0)},{passive:true});
// последняя точка пальца: если браузер прервёт жест (touchcancel), всё равно поймём, куда листали
let lx=0,ly=0;document.addEventListener('touchmove',e=>{if(s0){lx=e.touches[0].clientX;ly=e.touches[0].clientY}},{passive:true});
const fin=(e,cx,cy)=>{const s=s0;s0=null;if(!s)return;const n=s.children.length;if(n<2)return;
  const dx=cx-sx,dy=cy-sy;
  // в лентах (хиты, подбор) фото листаем сами: лента не перехватывает жест, одно касание — одно фото
  if(s.closest('.card')||s.id=='mstrip')return; // фото листает общий код ниже
  if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.3)return;
  const j=dx<0&&i0==n-1?0:dx>0&&i0==0?n-1:null;if(j==null)return;
  setTimeout(()=>{if(idx(s)==i0)loopTo(s,j==0?1:-1)},80)};
document.addEventListener('touchend',e=>fin(e,e.changedTouches[0].clientX,e.changedTouches[0].clientY),{passive:true});
document.addEventListener('touchcancel',e=>fin(e,lx,ly),{passive:true});}

// ВСЕ фото (каталог, хиты, подбор и открытая карточка) — один код: фото едет за пальцем; отпустил — доезжает до соседнего.
// По кругу без «краёв»: на время листания по бокам ленты стоят копии последнего и первого фото (s._ext),
// поэтому переход «последнее → первое» тянется пальцем и едет точно так же, как между любыми соседними фото.
function realIdx(s){const w=Math.max(1,s.clientWidth),i=Math.round(s.scrollLeft/w);if(!s._ext)return i;const n=s.children.length-2;return ((i-1)%n+n)%n}
{let s=null,sx=0,sy=0,x0=0,ax=0,dx=0,hist=[];
 const addExt=q=>{if(q._ext)return;const w=q.clientWidth,n=q.children.length;const a=q.lastElementChild.cloneNode(true),b=q.firstElementChild.cloneNode(true);
   a.dataset.cl=b.dataset.cl=1;q.prepend(a);q.append(b);q._ext=true;q.scrollLeft+=w};
 const stopFin=q=>{if(q._tm){clearTimeout(q._tm);q._tm=0}if(q._se){q.removeEventListener('scrollend',q._se);q._se=null}};
 const finish=q=>{stopFin(q);if(!q._ext)return;const r=realIdx(q),w=q.clientWidth;q.querySelectorAll('[data-cl]').forEach(c=>c.remove());q._ext=false;
   q.scrollLeft=r*w;q.style.scrollSnapType='';q.style.scrollBehavior='';q.style.transition='';q.style.transform='';q.dispatchEvent(new Event('scroll'))};
 document.addEventListener('touchstart',e=>{const q=e.target.closest('.card .sl,#mstrip');s=q&&q.children.length>1&&!q.dataset.loop?q:null;if(!s)return;
   if(s._ext){stopFin(s);const w=s.clientWidth,n=s.children.length-2;let p=s.scrollLeft;   // палец поймал фото на ходу — продолжаем с того же места
     if(p>(n+.5)*w)p-=n*w;else if(p<.5*w)p+=n*w;s.scrollTo({left:p,behavior:'instant'})}
   sx=e.touches[0].clientX;sy=e.touches[0].clientY;x0=s.scrollLeft;ax=0;dx=0;hist=[]},{passive:true});
 document.addEventListener('touchmove',e=>{if(!s)return;const x=e.touches[0].clientX-sx,y=e.touches[0].clientY-sy;
   if(!ax){if(Math.abs(x)<6&&Math.abs(y)<6)return;ax=Math.abs(x)>Math.abs(y)?1:-1;
     if(ax===-1){finish(s);s=null;return}
     s.style.scrollSnapType='none';s.style.scrollBehavior='auto';s.style.transition='none';if(!s._ext){addExt(s);x0=s.scrollLeft}}
   if(ax!==1)return;if(e.cancelable)e.preventDefault();dx=x;const now=performance.now();hist.push([now,x]);while(hist.length>2&&now-hist[0][0]>100)hist.shift();
   const max=s.scrollWidth-s.clientWidth;s.scrollLeft=Math.max(0,Math.min(max,x0-x))},{passive:false});
 const end=()=>{const q=s;s=null;if(!q||ax!==1)return;const w=q.clientWidth,last=q.children.length-1,e0=Math.round(x0/w);
   // скорость — по последним ~100 мс; пороги в пикселях, одинаковые для любого размера фото: протянул ~2 см (70 px) или смахнул быстро от 30 px
   const h0=hist[0],h1=hist[hist.length-1],vel=h0&&h1&&h1[0]>h0[0]?(h1[1]-h0[1])/(h1[0]-h0[0]):0;
   const go=Math.abs(dx)>Math.min(70,w*.5)||(Math.abs(vel)>.35&&Math.abs(dx)>30&&Math.sign(vel)==Math.sign(dx));
   const k=Math.max(0,Math.min(last,go?e0+(dx<0?1:-1):e0));
   q.scrollTo({left:k*w,behavior:'smooth'});
   q._se=()=>finish(q);q._tm=setTimeout(()=>finish(q),700);requestAnimationFrame(()=>{if(q._se)q.addEventListener('scrollend',q._se)})};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});}

/* ---------- хиты ---------- */
$$('.hc.hcat[data-cat]').forEach(w=>{const p=P.find(p=>p.id==w.dataset.cat);if(p)w.innerHTML=card(p)});
$$('.hc[data-id] .add').forEach(b=>b.onclick=()=>add(b.closest('.hc').dataset.id,1,b.closest('.hc').querySelector('.im')));
$$('.hc[data-id] .im').forEach(i=>{i.style.cursor='pointer';i.style.pointerEvents='auto';i.onclick=()=>openModal(i.closest('.hc').dataset.id,$$('.hc[data-id]').map(h=>h.dataset.id))});
const hits=$('#hits'),track=$('#track');
function sizeHits(){if(mob()){hits.style.height='';return}hits.style.height=(innerHeight+Math.max(0,track.scrollWidth-innerWidth+innerWidth*.08))+'px'}

/* ---------- hero слайдер ---------- */
const HS=[{id:35,k:'9 роз'},{id:36,k:'Лучшая цена'}];
let hi=0,ht;
function heroGo(i){
  hi=(i+HS.length)%HS.length;const s=HS[hi],p=byId[s.id];
  $$('#hbq img').forEach((im,j)=>im.classList.toggle('on',j==hi));
  $$('#hdots button').forEach((b,j)=>{b.classList.remove('on');if(j==hi){void b.offsetWidth;b.classList.add('on')}});
  const pi=$('#ptagIn');pi.classList.add('o');
  setTimeout(()=>{$('#pt-k').textContent=s.k;$('#pt-n').textContent=p.name;$('#pt-p').innerHTML=fmt(p.price);pi.classList.remove('o')},350);
  clearTimeout(ht);ht=setTimeout(()=>heroGo(hi+1),5000);
}
$$('#hdots button').forEach((b,j)=>b.onclick=()=>heroGo(j));
$('#pt-add').onclick=()=>add(HS[hi].id,1,$('#hbq img.on'));
// фоновый градиент плавно едет за мышью
(()=>{const h=$('#top');if(!h||matchMedia('(hover:none),(prefers-reduced-motion:reduce)').matches)return;
const bl=[[$('.blob.b1'),-70,-50],[$('.blob.b2'),60,45],[$('.blob.b3'),140,90]];
let tx=0,ty=0,cx=0,cy=0,raf=0;
const tick=()=>{cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;bl.forEach(([e,kx,ky])=>e.style.translate=`${cx*kx}px ${cy*ky}px`);raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.001?requestAnimationFrame(tick):0};
const go=()=>{raf||(raf=requestAnimationFrame(tick))};
h.addEventListener('mousemove',e=>{const r=h.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;go()});
h.addEventListener('mouseleave',()=>{tx=ty=0;go()});})();
// фон каталога тоже чуть едет за мышью
(()=>{const h=$('#katalog');if(!h||matchMedia('(hover:none),(prefers-reduced-motion:reduce)').matches)return;
const bl=[...h.querySelectorAll('.cat-bg .blob')].map((e,i)=>[e,[-60,70,-50,60][i],[-40,50,-40,40][i]]);
let tx=0,ty=0,cx=0,cy=0,raf=0;
const tick=()=>{cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;bl.forEach(([e,kx,ky])=>e.style.translate=`${cx*kx}px ${cy*ky}px`);raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.001?requestAnimationFrame(tick):0};
const go=()=>{raf||(raf=requestAnimationFrame(tick))};
h.addEventListener('mousemove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;go()});
h.addEventListener('mouseleave',()=>{tx=ty=0;go()});})();
// параллакс букета за мышью
const stage=$('#stage');
stage.addEventListener('mousemove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$('#hbq').style.transform=`translate(${x*-18}px,${y*-10}px)`;$('#ptag').style.translate=`${x*14}px ${y*12}px`});
stage.addEventListener('mouseleave',()=>{$('#hbq').style.transform='';$('#ptag').style.translate=''});
$('#hbq').style.transition='transform .8s cubic-bezier(.22,1,.36,1)';$('#ptag').style.transition+=',translate .8s cubic-bezier(.22,1,.36,1)';

/* ---------- подбор ---------- */
const ans={};
// Блок «Подбор»: колесо над ним целиком ведём сами, с первого щелчка.
// Курсор над панелью с букетами — листается она; упёрлась в край или курсор не над ней — листается страница.
// Сами — потому что Chrome закрепляет жест за тем, что начал листать, и не даёт переключиться ~1 с.
{const pick=$('#pick'),r=$('#res'),de=document.documentElement;let A=null;
 const pos=el=>el==de?scrollY:el.scrollTop,max=el=>el==de?de.scrollHeight-innerHeight:el.scrollHeight-el.clientHeight;
 const set=(el,y)=>el==de?scrollTo(0,y):el.scrollTop=y;
 const end=()=>{if(!A)return;cancelAnimationFrame(A.raf);set(A.el,A.tgt);if(A.el==de)de.style.scrollBehavior='';A=null};
 const step=()=>{const c=pos(A.el),d=A.tgt-c;if(Math.abs(d)<1||c===A.last){end();return}
   A.last=c;set(A.el,c+d*.25);A.raf=requestAnimationFrame(step)};
 const room=(el,dy)=>{const y=A&&A.el==el?A.tgt:pos(el);return dy<0?y>0:y<max(el)-1};
 const move=(el,dy)=>{
   if(A&&A.el!=el)end();
   if(Math.abs(dy)<40){end();set(el,Math.max(0,Math.min(max(el),pos(el)+dy)));return} // тачпад — сразу
   if(!A){A={el,tgt:pos(el),last:null,raf:0};if(el==de)de.style.scrollBehavior='auto';A.raf=requestAnimationFrame(step)}
   A.tgt=Math.max(0,Math.min(max(el),A.tgt+dy))};
 addEventListener('wheel',e=>{
   if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.cancelable)return;
   const u=document.elementFromPoint(e.clientX,e.clientY);if(!u||!pick.contains(u))return;
   const dy=e.deltaY*(e.deltaMode==1?16:e.deltaMode==2?innerHeight:1);if(!dy)return;
   e.preventDefault();
   move(r.contains(u)&&r.scrollHeight>r.clientHeight+1&&room(r,dy)?r:de,dy);
 },{passive:false});}
$('#res').addEventListener('click',e=>{const b=e.target.closest('[data-padd]');if(!b)return;e.stopPropagation();e.preventDefault();add(b.dataset.padd,1,b.closest('.prow').querySelector('img'))});
$$('.pick .chips').forEach(g=>g.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;g.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c==b));g.style.setProperty('--i',[...g.children].indexOf(b));g.classList.add('sel');g.closest('.qi').classList.add('qok');ans[g.dataset.q]=b.dataset.v;pick()});
function pick(){
  const filled=['who','bud','fl'].filter(k=>ans[k]).length;
  $$('#pbar i').forEach((x,i)=>x.classList.toggle('on',i<filled));$('#pprog').textContent=filled<3?`Готово ${filled} из 3`:'Подборка готова ✦';
  if(filled<3){$('#res').innerHTML=pickEmpty(filled);$('#rescap').hidden=true;return}
  const [lo,hiB]=ans.bud.split('-').map(Number);
  const score=p=>{let s=0;
    if(ans.fl=='rose'&&p.t.has('rose'))s+=5;if(ans.fl=='tulip'&&p.t.has('tulip'))s+=5;if(ans.fl=='mix'&&(p.t.has('mix')||p.t.has('chrys')))s+=5;
    if(ans.who=='love'&&(p.t.has('rose')||/сердц|любв|valentine/i.test(p.name)||p.t.has('balloon')))s+=3;
    if(ans.who=='mom'&&(p.t.has('basket')||p.t.has('mix')||p.t.has('chrys')))s+=3;
    if(ans.who=='friend'&&(p.t.has('tulip')||p.t.has('author')||p.t.has('mix')))s+=3;
    if(ans.who=='work'&&(p.t.has('chrys')||p.t.has('tulip')||p.t.has('author')))s+=3;
    if(p.hit)s+=1.5;if(p.old)s+=1;return s};
  let L=P.filter(p=>p.price>=lo&&p.price<hiB);
  const all=L.length;
  if(L.length<3)L=P.slice().sort((a,b)=>Math.abs(a.price-(lo+Math.min(hiB,20000))/2)-Math.abs(b.price-(lo+Math.min(hiB,20000))/2)).slice(0,8);
  L=L.sort((a,b)=>score(b)-score(a)||rank(a.id)-rank(b.id));
  const top=L.slice(0,3),rest=L.slice(3);
  $('#res').innerHTML=`<div class="rhead"><b>Топ-3 для вас</b><span>лучшие совпадения</span></div><div class="top3">${top.map((p,i)=>card(p).replace('<div class="ph"',`<div class="ph" data-rk="${i+1}"`)).join('')}</div>`+
    (rest.length?`<div class="rmore"><div class="rmh">Ещё ${rest.length} ${pl(rest.length,'подходящий','подходящих','подходящих')}</div><div class="rlist">${rest.map(p=>`<div class="prow" data-open="${p.id}"><img src="${p.img}" alt="" loading="lazy"><div><b>${p.name}</b><span>${fmt(p.price)}</span></div><button class="padd" data-padd="${p.id}" aria-label="В корзину"></button></div>`).join('')}</div></div>`:'');
  $('#res').scrollTop=0;markCards();
  $('#rescnt').textContent=all>=3?`Нашли ${all} ${pl(all,'букет','букета','букетов')} в вашем бюджете`:'В этом бюджете мало вариантов — показываем ближайшие';
  $('#rescap').hidden=false;
  $('#resall').onclick=e=>{const f=ans.fl=='rose'?'rose':ans.fl=='tulip'?'tulip':lo<3000?'budget':hiB>13000?'premium':'all';const b=$(`#filters [data-f="${f}"]`);b&&b.click()};
}
const GHF='<svg viewBox="0 0 40 40" fill="none"><g transform="translate(20 20)" fill="currentColor">'+[0,72,144,216,288].map(r=>`<path transform="rotate(${r})" d="M0 -2.5C6.5 -7 6.5 -15 0 -18C-6.5 -15 -6.5 -7 0 -2.5Z" opacity=".9"/>`).join('')+'<circle r="3.2" fill="#F7D9A8"/></g></svg>';
function pickEmpty(f){return `<div class="empty"><div class="ghosts">${[0,1,2].map(i=>`<div class="gh${i<f?' lit':''}"><div class="gi">${GHF}</div><i></i><i class="s"></i></div>`).join('')}</div><div class="et"><b>${f?`Ещё ${3-f} ${3-f==1?'вопрос':'вопроса'} — и всё готово`:'Здесь появится ваша подборка'}</b><span>${f?'Букеты уже распускаются':'Ответьте на 3 вопроса — это займёт 10 секунд'}</span></div></div>`}
pick();
const pl=(n,a,b,c)=>{n%=100;if(n>10&&n<20)return c;n%=10;return n==1?a:n>1&&n<5?b:c};

/* ---------- формы ---------- */
$$('.phone').forEach(i=>{
  i.addEventListener('focus',()=>{if(!i.value)i.value='+7 '});
  i.addEventListener('blur',()=>{if(i.value.trim()=='+7')i.value=''});
  i.addEventListener('input',()=>{let d=i.value.replace(/\D/g,'');if(d[0]=='8')d='7'+d.slice(1);if(d[0]!='7')d='7'+d;d=d.slice(0,11);let r='+7';if(d.length>1)r+=' ('+d.slice(1,4);if(d.length>=4)r+=') '+d.slice(4,7);if(d.length>=7)r+='-'+d.slice(7,9);if(d.length>=9)r+='-'+d.slice(9,11);i.value=r});
});
$('#leadForm').onsubmit=e=>{
  e.preventDefault();let ok=true;
  const n=$('#l-name'),p=$('#l-phone'),c=$('#l-c1');
  [[n,n.value.trim().length>1],[p,p.value.replace(/\D/g,'').length==11]].forEach(([el,g])=>{el.parentNode.classList.toggle('err',!g);if(!g)ok=false});
  c.closest('.chk').classList.toggle('err',!c.checked);if(!c.checked)ok=false;
  if(!ok)return;
  e.target.style.display='none';$('#leadOk').classList.add('on');
};
$$('#faq .qa button').forEach(b=>b.onclick=()=>{const q=b.parentNode,on=q.classList.contains('on');$$('#faq .qa').forEach(x=>x.classList.remove('on'));if(!on)q.classList.add('on')});

/* ---------- меню / шапка ---------- */
$('#burger').onclick=()=>{navY=scrollY;$('#nav').classList.toggle('open')};
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
// меню на телефоне: закрывается тапом мимо него (тап не проваливается на страницу) и при прокрутке
document.addEventListener('click',e=>{const nv=$('#nav');if(nv.classList.contains('open')&&!nv.contains(e.target)&&!e.target.closest('#burger')){nv.classList.remove('open');e.preventDefault();e.stopPropagation()}},true);
let navY=0;addEventListener('scroll',()=>{const nv=$('#nav');if(!nv.classList.contains('open')){navY=scrollY;return}if(Math.abs(scrollY-navY)>40)nv.classList.remove('open')},{passive:true});

/* ---------- искры, лепестки, сплит ---------- */
const gft=$('#gft');gft.onclick=e=>{
  if(gft.classList.contains('open')){if(e.target.closest('.gcard')){$('#l-name').focus({preventScroll:true});$('#leadForm').scrollIntoView({behavior:'smooth',block:'center'});return}gft.classList.remove('open');return}
  gft.classList.add('open');
  const v=$('#spk'),r=v.getBoundingClientRect(),g=gft.getBoundingClientRect(),cx=g.left-r.left+g.width/2,cy=g.top-r.top+g.height*.45;
  const C=['#F7C6C1','#E7A9A6','#F3D3A3','#FBF7F2','#C42E48'];
  for(let i=0;i<26;i++){const p=document.createElement('i'),a=-Math.PI/2+(Math.random()-.5)*2.6,d=110+Math.random()*170;p.className='gpt';
    p.style.cssText=`--x:${cx}px;--y:${cy}px;--s:${6+Math.random()*9}px;--c:${C[i%C.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d+60}px;--r:${(Math.random()-.5)*540}deg;animation-delay:${Math.random()*.15}s`;
    v.appendChild(p);setTimeout(()=>p.remove(),1900)}
};
const spk=$('#spk');for(let i=0;i<18;i++){const s=document.createElement('i');s.className='sp';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=Math.random()*3+'s';spk.appendChild(s)}
const fb=$('#finbox');for(let i=0;i<10;i++){const s=document.createElement('i');s.className='petal';s.style.left=Math.random()*100+'%';s.style.top='-40px';s.style.animationDuration=8+Math.random()*8+'s';s.style.animationDelay=-Math.random()*12+'s';s.style.transform=`scale(${.5+Math.random()*.7})`;fb.prepend(s)}
$$('.split').forEach(h=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType==1&&c.tagName!='BR')walk(c)})};walk(h);h.querySelectorAll('.w>span').forEach((s,i)=>s.style.transitionDelay=i*.06+'s')});
$$('.mq .tr').forEach(t=>t.innerHTML+=t.innerHTML);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -60px 0px'});
const replay=[$('#steps'),$('#dostavka .split')].filter(Boolean);
$$('.rv,.split').forEach(el=>{if(!replay.includes(el))io.observe(el)});
// «Как сделать заказ»: анимация проигрывается заново при каждом появлении блока
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');else if(e.intersectionRatio===0)e.target.classList.remove('in')}),{threshold:[0,.2],rootMargin:'0px 0px -60px 0px'});
replay.forEach(el=>io2.observe(el));

/* ---------- скролл ---------- */
let lastY=scrollY,tick=false;
function frame(){
  tick=false;const y=scrollY,h=$('#hdr');
  h.classList.toggle('sc',y>20);
  lastY=y;
  const b2=$('#katalog .bar2');if(b2)b2.classList.toggle('stuck',b2.getBoundingClientRect().top<=parseFloat(getComputedStyle(b2).top)+1&&$('#katalog').getBoundingClientRect().bottom>200);
  if(!mob()){
    const r=hits.getBoundingClientRect(),len=hits.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/len));
    const dist=Math.max(0,track.scrollWidth-innerWidth+innerWidth*.08);
    track.style.transform=`translate3d(${-p*dist}px,0,0)`;$('#hbar').style.transform=`scaleX(${p})`;
  }

}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',()=>{sizeHits();frame()});

/* ---------- старт ---------- */
renderCart();sizeHits();frame();
addEventListener('load',sizeHits);
const start=()=>{$('#pre').classList.add('out');document.body.classList.add('ready');heroGo(0)};
// заставку снимаем, когда готовы шрифты (но не дольше 1,5 с сверху), чтобы текст не перескакивал
setTimeout(()=>Promise.race([document.fonts?document.fonts.ready:0,new Promise(r=>setTimeout(r,1500))]).then(start),1100);
})();
