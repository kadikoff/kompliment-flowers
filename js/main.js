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
  const rows=cart.map(c=>{const p=byId[c.id];return `<div class="ci"><img src="${p.img}" alt="" data-go="${p.id}"><div><h4 data-go="${p.id}">${p.name}</h4><div class="p${p.old?' psale':''}">${fmt(p.price*c.q)}</div><div class="qs"><button data-dq="${p.id}" data-d="-1">−</button><span>${c.q}</span><button data-dq="${p.id}" data-d="1">+</button></div></div><button class="rm" data-rm="${p.id}" aria-label="Удалить"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg></button></div>`});
  undo.slice().sort((a,b)=>a.idx-b.idx).forEach(u=>rows.splice(Math.min(u.idx,rows.length),0,undoRow(u)));
  $('#cItems').innerHTML=rows.length?rows.join(''):`<div class="cempty"><b>Пока пусто</b>Выберите букет — а мы добавим к нему подарок</div>`;
  // апселл: шары и недорогие дополнения, которых ещё нет в корзине
  const ups=[15,6,3,14,36,31].filter(id=>!cart.find(c=>c.id==id)).slice(0,4);
  $('#upsell').style.display=n&&!coOpen?'':'none';
  // ПК: те же допы в панели слева от корзины (до 5 штук); пусто — панель прячется
  {const ds=[15,6,3,14,36,31].filter(id=>!cart.find(c=>c.id==id)).slice(0,5);
   $('#dside').classList.toggle('has',!!(n&&ds.length));
   $('#dsL').innerHTML=ds.map(id=>{const p=byId[id];return `<div class="dsi"><img src="${p.img}" alt="" data-dgo="${id}"><div><h4 data-dgo="${id}">${p.name}</h4><div class="p${p.old?' psale':''}">${fmt(p.price)}${p.old?`<s>${fmt(p.old)}</s>`:''}</div><button type="button" data-dadd="${id}"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>В корзину</button></div></div>`}).join('')}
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
$('#dsL').onclick=e=>{
  const a=e.target.closest('[data-dadd]');if(a){add(a.dataset.dadd,1);return}
  const g=e.target.closest('[data-dgo]');if(g){cFrom=null;dr.classList.remove('on');openModal(g.dataset.dgo,[...$$('#dsL [data-dadd]')].map(b=>b.dataset.dadd));mFrom='drawer'}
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
function openCart(){cFrom=md.classList.contains('on')&&mId!=null?{id:mId,list:mList,ph:mPh,y:md.scrollTop,y2:$('#modal .bd').scrollTop}:null;closeModal(true);setCo(false);$('#done').classList.remove('on');$('#cList').style.display='';$('#dft').style.display='';$('#gp').style.display='';dr.classList.add('on');lock(true);renderCart()}
// mFrom: откуда открыли карточку товара — если из корзины/оформления, при закрытии возвращаемся туда
let mFrom=null;
// cFrom: корзину открыли из карточки товара — при закрытии корзины возвращаемся в ту же карточку (то же фото и прокрутка)
let cFrom=null;
function closeAll(){if(fdr.classList.contains('on')){fClose();return}if(cFrom&&dr.classList.contains('on')&&!md.classList.contains('on')&&!$('#done').classList.contains('on')){const f=cFrom;cFrom=null;dr.classList.remove('on');openModal(f.id,f.list);setPhoto(f.ph);requestAnimationFrame(()=>{md.scrollTop=f.y;$('#modal .bd').scrollTop=f.y2});return}cFrom=null;if(mFrom&&md.classList.contains('on')){mFrom=null;md.classList.remove('on');dr.classList.add('on');renderCart();return}mFrom=null;dr.classList.remove('on');md.classList.remove('on');lock(false)}
function closeModal(keep){mFrom=null;md.classList.remove('on');if(!keep)lock(false)}
ov.onclick=closeAll;$$('[data-close]').forEach(b=>b.onclick=closeAll);
addEventListener('keydown',e=>{if(e.key=='Escape')coOpen&&dr.classList.contains('on')?setCo(false):closeAll()});
$('#dX').onclick=$('#dBack').onclick=()=>coOpen?setCo(false):closeAll();
$('#cartBtn').onclick=openCart;
function setCo(on){coOpen=on;$('#co').classList.toggle('on',on);$('#cList').style.display='';$('#upsell').style.display=on||!count()?'none':'';$('#dTitle').firstChild.textContent=on?'Оформление':'Корзина';$('#coH').hidden=true;$('#dBack').hidden=!on;dr.classList.toggle('full',on);$('#goCo').textContent=on?'Оплатить онлайн':'К оформлению'}
// телефон: корзину можно смахнуть вправо — она едет за пальцем и закрывается (как крестик);
// в оформлении тот же свайп возвращает в корзину: оформление уезжает вправо, корзина мягко въезжает слева.
// Не мешаем: полям ввода и лентам внутри, которые сами листаются вбок (например, «Добавьте к букету»).
{let x0=0,y0=0,ax=0,dx=0,h=[],on=false;const K=()=>[...dr.children];
 const hScroll=t=>{for(let e=t;e&&e!==dr;e=e.parentElement){if(e.scrollWidth>e.clientWidth+1&&/auto|scroll/.test(getComputedStyle(e).overflowX)&&e.scrollLeft>1)return true}return false};
 const look=(x,anim)=>{if(coOpen){K().forEach(e=>{e.style.transition=anim?'transform .35s var(--ease),opacity .35s':'none';e.style.transform=x?`translateX(${x}px)`:'';e.style.opacity=x?String(1-Math.min(1,x/innerWidth)*.6):''})}
   else{dr.classList.toggle('drag',!anim);dr.style.setProperty('--dx',x+'px');ov.style.transition=anim?'':'none';ov.style.opacity=anim?'':String(1-Math.min(1,x/innerWidth)*.85)}};
 dr.addEventListener('touchstart',e=>{on=false;if(!mob()||!dr.classList.contains('on')||e.touches.length>1)return;const t=e.target;
   if(t.closest('input,textarea,select')||hScroll(t))return;on=true;x0=e.touches[0].clientX;y0=e.touches[0].clientY;ax=0;dx=0;h=[]},{passive:true});
 dr.addEventListener('touchmove',e=>{if(!on)return;const x=e.touches[0].clientX-x0,y=e.touches[0].clientY-y0;
   if(!ax){if(Math.max(Math.abs(x),Math.abs(y))<8)return;ax=x>Math.abs(y)?1:-1;if(ax<0){on=false;return}}
   if(e.cancelable)e.preventDefault();const now=performance.now();h.push([now,x]);while(h.length>2&&now-h[0][0]>100)h.shift();
   dx=Math.max(0,x);look(dx,false)},{passive:false});
 const end=()=>{if(!on||ax!==1){on=false;return}on=false;const h0=h[0],h1=h[h.length-1];
   let v=h0&&h1[0]>h0[0]?(h1[1]-h0[1])/(h1[0]-h0[0]):0;if(!h1||performance.now()-h1[0]>90)v=0;
   const go=dx>Math.min(120,innerWidth*.3)||(v>.45&&dx>20);
   if(!go){look(0,true);return}
   if(coOpen){   // оформление → корзина
     K().forEach(e=>{e.style.transition='transform .2s ease-in,opacity .2s';e.style.transform=`translateX(${innerWidth}px)`;e.style.opacity='0'});
     setTimeout(()=>{setCo(false);$('#drawer .body').scrollTop=0;K().forEach(e=>{e.style.transition='none';e.style.transform='translateX(-25%)';e.style.opacity='0'});dr.offsetWidth;
       K().forEach(e=>{e.style.transition='transform .4s var(--ease),opacity .3s';e.style.transform='';e.style.opacity=''});
       setTimeout(()=>K().forEach(e=>{e.style.transition=''}),450)},200)}
   else{dr.classList.remove('drag');ov.style.transition='';ov.style.opacity='';closeAll();dr.style.setProperty('--dx','0px')}};
 dr.addEventListener('touchend',end);dr.addEventListener('touchcancel',end);}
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
function setPhoto(i){const gl=GAL[mId]||[];if(gl.length<2)return false;if(i<0||i>=gl.length)return false;mPh=i;PG.set($('#mstrip'),i);const im=$('#m-img');im.classList.add('pf');setTimeout(()=>{im.src=gl[i];im.classList.remove('pf')},150);$$('#mthumbs button').forEach((b,j)=>b.classList.toggle('on',j==i));return true}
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
  q('#mstrip').innerHTML=gl.map((s,i)=>`<img src="${s}" alt="${i?'':p.name}" draggable="false">`).join('');PG.reset(q('#mstrip'));
  q('#mdots').innerHTML=gl.length>1?gl.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join(''):'';
  q('#m-img').src=p.img;q('#m-img').alt=p.name;q('#m-name').textContent=p.name;q('#m-cat').textContent=catName(p);
  q('#m-ds').textContent=descr(p);
  q('#m-pr').classList.toggle('psale',!!p.old);q('#m-pr').innerHTML=fmt(p.price)+(p.old?`<s>${fmt(p.old)}</s><span class="off">−${Math.round((1-p.price/p.old)*100)}%</span>`:'');
  q('#m-gift').textContent=p.price>=GIFT?'Подарок к этому букету — уже включён':`Подарок — при заказе от ${fmt(GIFT)}`;
}
// соседние букеты по краям — настоящие копии карточки (фото + текст), чтобы при листании ничего не подменялось
function buildPeeks(id){$$('.mpeek').forEach(e=>e.remove());if(!mList||!mob())return;
  [[-2,'l2'],[-1,'l'],[1,'r'],[2,'r2']].forEach(([d,c])=>{const n=mList[(mList.indexOf(String(id))+d+mList.length)%mList.length];
    const k=md.cloneNode(true);fillInto(k,n);{const c=cart.find(c=>c.id==n),b=k.querySelector('#m-buy');b.classList.toggle('in',!!c);if(c)k.querySelector('#m-cnt').textContent=`${c.q} шт`}k.querySelectorAll('[id]').forEach(e=>{e.classList.add(e.id);e.removeAttribute('id')});
    if(c=='l'||c=='r')k.id=c=='l'?'mpl':'mpr';k.className='modal on mpeek '+c;k.inert=true;k.setAttribute('aria-hidden','true');k.removeAttribute('role');
    k.style.setProperty('--sx','0px');k.onclick=()=>stepModal(d);md.after(k);if(c=='r')k.scrollTop=0})}
// фото в открытой карточке листает общая листалка PG (см. ниже)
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
// телефон: открытую карточку можно смахнуть вниз — она едет за пальцем, фон светлеет; отпустил ниже порога или смахнул — закрылась.
// Тянуть можно, только когда карточка прокручена до самого верха; первые 7 px решают: вниз — закрытие, вбок — листание фото/букетов.
{let y0=0,x0=0,mode=0,dy=0,h=[];const L=()=>[md,...$$('.mpeek')];
 const setY=(y,anim)=>{L().forEach(e=>{e.classList.toggle('drag',!anim);e.style.setProperty('--sy',y+'px')});
   ov.style.transition=anim?'':'none';ov.style.opacity=anim?'':String(1-Math.min(1,y/(innerHeight*.7))*.85)};
 md.addEventListener('touchstart',e=>{mode=0;if(!mob()||!md.classList.contains('on')||e.touches.length>1)return;
   y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;h=[];mode=md.scrollTop<=0?1:-1},{passive:true});
 md.addEventListener('touchmove',e=>{if(mode<1)return;const t=e.touches[0],y=t.clientY-y0,x=t.clientX-x0;
   if(mode==1){if(y<0||md.scrollTop>0){mode=-1;return}
     if(e.cancelable)e.preventDefault();                       // у верхнего края вниз — не даём странице «пружинить»
     if(Math.max(Math.abs(x),Math.abs(y))<7)return;mode=y>Math.abs(x)?2:-1;if(mode<0)return}
   if(e.cancelable)e.preventDefault();
   const now=performance.now();h.push([now,y]);while(h.length>2&&now-h[0][0]>100)h.shift();
   dy=Math.max(0,y);setY(dy,false)},{passive:false});
 const end=()=>{if(mode!==2){mode=0;return}mode=0;const h0=h[0],h1=h[h.length-1];
   let v=h0&&h1[0]>h0[0]?(h1[1]-h0[1])/(h1[0]-h0[0]):0;if(!h1||performance.now()-h1[0]>90)v=0;
   if(dy>Math.min(140,innerHeight*.18)||(v>.45&&dy>20)){
     $$('.mpeek').forEach(e=>{e.classList.remove('drag');e.style.setProperty('--sy',innerHeight+'px')});
     md.classList.remove('drag');ov.style.transition='';ov.style.opacity='';closeAll();md.style.setProperty('--sy','0px')}
   else setY(0,true)};
 md.addEventListener('touchend',end);md.addEventListener('touchcancel',end);}
function syncModal(){if(mId==null)return;const c=cart.find(c=>c.id==mId);$('#m-buy').classList.toggle('in',!!c);if(c)$('#m-cnt').textContent=`${c.q} шт`}
$('#m-add').onclick=()=>add(mId,1,$('#m-img'));
$('#m-inc').onclick=()=>add(mId,1);
$('#m-dec').onclick=()=>{const c=cart.find(c=>c.id==mId);if(c){c.q--;if(c.q<1)cart=cart.filter(x=>x!==c);save();renderCart();markCards();bump()}};
$('#m-go').onclick=()=>openCart();

/* ---------- каталог ---------- */
const FIL=[['all','Все'],['hit','Хиты'],['sale','Скидки'],['rose','Розы'],['tulip','Тюльпаны'],['chrys','Хризантемы'],['author','Авторские'],['basket','Корзины и кашпо'],['balloon','С шарами'],['budget','До 3&nbsp;000&nbsp;₽'],['premium','Премиум']];
let fil='all',sort='def',shown=12;const STEP=12;
$('#filters').innerHTML=FIL.map(([k,l])=>`<button class="chip${k=='all'?' on':''}" data-f="${k}">${l}<sup>${k=='all'?P.length:P.filter(p=>p.t.has(k)).length}</sup></button>`).join('');
/* ---------- фильтры каталога ---------- */
// Разметка букетов для фильтров — по реальным фото и составу (каждый букет просмотрен):
//   c — цвета букета (multi — разноцветный, 3+ заметных цвета), s — размер: c компактный · m средний · l большой · xl очень большой,
//   f — цветы в составе (mix — сборный: несколько видов цветов).
//   Набор шаров (15) и мишка с шарами (46) — не букеты: у них нет цвета, размера и состава.
//   o — повод и w — кому дарите: в данных магазина этого пока нет. Допишите сюда, например o:'bday love', w:'mom girl' —
//   и группы «Повод» и «Кому дарите» сами появятся в панели. Варианты, у которых нет ни одного букета, в панели не показываются.
const META={
 1:{c:'pink white yellow multi',s:'xl',f:'rose chrys mix'},2:{c:'pink peach',s:'l',f:'rose'},3:{c:'pink white',s:'c',f:'chrys rose mix'},
 4:{c:'white peach',s:'l',f:'rose hydr mix'},5:{c:'red yellow',s:'l',f:'tulip'},6:{c:'yellow',s:'c',f:'tulip'},7:{c:'yellow red',s:'m',f:'tulip'},
 8:{c:'yellow pink',s:'m',f:'tulip'},9:{c:'pink lilac white multi',s:'m',f:'rose mix'},10:{c:'white pink',s:'m',f:'chrys'},11:{c:'white',s:'l',f:'rose'},
 12:{c:'yellow white',s:'m',f:'tulip'},13:{c:'peach yellow white pink multi',s:'l',f:'rose mix'},14:{c:'multi',s:'c',f:''},
 16:{c:'red',s:'m',f:'rose'},17:{c:'pink',s:'m',f:'rose'},18:{c:'red',s:'xl',f:'rose'},19:{c:'white',s:'m',f:'rose'},20:{c:'red burg',s:'xl',f:'rose'},
 21:{c:'purple white pink multi',s:'l',f:'hydr rose chrys mix'},22:{c:'pink lilac white',s:'l',f:'hydr rose mix'},23:{c:'red burg',s:'xl',f:'rose'},
 24:{c:'red white',s:'xl',f:'rose'},25:{c:'pink white',s:'xl',f:'rose'},26:{c:'red',s:'m',f:'rose'},27:{c:'red',s:'l',f:'rose'},28:{c:'red burg',s:'xl',f:'rose'},
 29:{c:'white peach',s:'m',f:'rose hydr mix'},30:{c:'pink',s:'m',f:'rose hydr mix'},31:{c:'white pink',s:'m',f:'rose hydr mix'},32:{c:'white',s:'l',f:'rose hydr mix'},
 33:{c:'peach pink',s:'m',f:'rose'},34:{c:'pink',s:'m',f:'rose'},35:{c:'pink',s:'c',f:'rose'},36:{c:'white',s:'c',f:'chrys'},37:{c:'white',s:'l',f:'rose'},
 38:{c:'white',s:'m',f:'chrys'},39:{c:'pink',s:'m',f:'rose hydr mix'},40:{c:'white yellow',s:'m',f:'rose hydr mix'},41:{c:'pink',s:'m',f:'rose'},
 42:{c:'pink peach',s:'l',f:'rose'},43:{c:'pink',s:'l',f:'chrys'},44:{c:'red',s:'l',f:'rose'},45:{c:'white',s:'m',f:'chrys'},47:{c:'white',s:'m',f:'rose'}
};
{const sp=v=>(v||'').split(' ').filter(Boolean);P.forEach(p=>{const m=META[p.id]||{};p.c=sp(m.c);p.s=sp(m.s);p.f=sp(m.f);p.o=sp(m.o);p.w=sp(m.w)})}
// группы панели; sw — цветные кружки, seg — сегменты, sw2 — переключатели, остальное — чипсы
const FG=[
 {k:'c',t:'Цвет букета',n:'Цвет',type:'sw',opts:[['pink','Розовый','#EDA9BA'],['white','Белый','#FFFFFF'],['red','Красный','#C8172F'],['burg','Бордовый','#6E1222'],['yellow','Жёлтый','#F3D25C'],['orange','Оранжевый','#EF8A3B'],['peach','Персиковый','#F5BC9C'],['lilac','Сиреневый','#C9A7DD'],['purple','Фиолетовый','#7A4CA0'],['multi','Разноцветный','conic-gradient(#EDA9BA,#F3D25C,#C9A7DD,#C8172F,#F5BC9C,#EDA9BA)']]},
 {k:'s',t:'Размер букета',n:'Размер',type:'seg',opts:[['c','Компактный'],['m','Средний'],['l','Большой'],['xl','Очень большой']]},
 {k:'f',t:'Состав букета',n:'Состав',opts:[['rose','Розы'],['peony','Пионы'],['tulip','Тюльпаны'],['hydr','Гортензии'],['chrys','Хризантемы'],['eust','Эустомы'],['cham','Ромашки'],['alst','Альстромерии'],['mix','Смешанные цветы']]},
 {k:'o',t:'Повод',n:'Повод',opts:[['bday','День рождения'],['date','Свидание'],['anniv','Годовщина'],['wed','Свадьба'],['thanks','Благодарность'],['birth','Выписка'],['just','Просто так'],['none','Без особого повода']]},
 {k:'w',t:'Кому дарите',n:'Кому',opts:[['girl','Девушке'],['wife','Жене'],['mom','Маме'],['friend','Подруге'],['coll','Коллеге'],['man','Мужчине']]},
 {k:'x',t:'Дополнительно',n:'Ещё',type:'sw2',opts:[['author','Авторские композиции'],['sale','Со скидкой'],['gift','С подарком к заказу']]}
];
const GK=FG.map(g=>g.k);
const has=(p,k,v)=>k=='x'?(v=='author'?p.t.has('author'):v=='sale'?!!p.old:v=='gift'&&p.price>=GIFT):p[k].includes(v);
// показываем только то, что реально есть в каталоге
FG.forEach(g=>{g.opts=g.opts.filter(([v])=>P.some(p=>has(p,g.k,v)))});
const FGV=FG.filter(g=>g.opts.length);
const F0=()=>{const o={lo:null,hi:null};GK.forEach(k=>o[k]=[]);return o};
const fclone=S=>{const o={lo:S.lo,hi:S.hi,cat:S.cat};GK.forEach(k=>o[k]=S[k].slice());return o};
let F=F0(),D=null;
const inCat=(p,k)=>k=='all'||p.t.has(k);
// внутри группы — ИЛИ, между группами и с ценой — И; skip — группа, которую не учитываем (для счётчиков вариантов)
function match(p,S,skip){
  if(S.lo!=null&&p.price<S.lo)return false;if(S.hi!=null&&p.price>S.hi)return false;
  return GK.every(k=>k==skip||!S[k].length||S[k].some(v=>has(p,k,v)));
}
const nAct=S=>(S.lo!=null||S.hi!=null?1:0)+GK.reduce((a,k)=>a+S[k].length,0);
const bqW=n=>{const a=n%100,b=n%10;return a>10&&a<20?'букетов':b==1?'букет':b>1&&b<5?'букета':'букетов'};
const PMIN=Math.min(...P.map(p=>p.price)),PMAX=Math.max(...P.map(p=>p.price));
// ползунок цены в логарифмической шкале: дешёвых букетов много, дорогих мало — так удобнее
const toP=v=>v<=0?PMIN:v>=1000?PMAX:Math.round(PMIN*Math.pow(PMAX/PMIN,v/1000)/100)*100,toV=x=>Math.max(0,Math.min(1000,Math.round(Math.log(x/PMIN)/Math.log(PMAX/PMIN)*1000)));
const num=v=>{const d=String(v).replace(/\D/g,'').slice(0,7);return d?+d:null};
const nfmt=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0');
// цена: в пределах каталога, «от» не больше «до», края диапазона = без ограничения
function normP(S){let{lo,hi}=S;if(lo!=null)lo=Math.min(Math.max(lo,PMIN),PMAX);if(hi!=null)hi=Math.min(Math.max(hi,PMIN),PMAX);if(lo!=null&&hi!=null&&lo>hi)[lo,hi]=[hi,lo];if(lo!=null&&lo<=PMIN)lo=null;if(hi!=null&&hi>=PMAX)hi=null;S.lo=lo;S.hi=hi}
const priceLbl=S=>S.lo!=null&&S.hi!=null?`${nfmt(S.lo)}–${nfmt(S.hi)}\u00a0₽`:S.lo!=null?`от ${nfmt(S.lo)}\u00a0₽`:`до ${nfmt(S.hi)}\u00a0₽`;
const FEMPTY=`<div class="fempty"><span class="fe-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8.5 11h5"/></svg></span><b>По выбранным параметрам ничего не найдено</b><span>Уберите часть фильтров или загляните в другую категорию</span><button type="button" class="btn btn-w" data-freset>Сбросить фильтры</button></div>`;
const fdr=$('#fdr'),fBd=$('#fBd');
// панель собирается один раз; при открытии только заполняем значения
{const ck='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
 const grp=g=>{const o=g.opts.map(([v,l,sw])=>{const a=`type="button" class="fo" data-k="${g.k}" data-v="${v}" aria-pressed="false"`;
   if(g.type=='sw')return `<button ${a}><i class="sw" style="--sw:${sw}">${ck}</i><span>${l}</span><sup></sup></button>`;
   if(g.type=='sw2')return `<button ${a} role="switch"><span>${l}${v=='gift'?` <em>от ${nfmt(GIFT)}\u00a0₽</em>`:''}</span><sup></sup><i class="ftg"></i></button>`;
   return `<button ${a}><span>${l}</span><sup></sup></button>`}).join('');
  return `<section class="fg fg-${g.type||'ch'}" id="fg-${g.k}"><h4>${g.t}</h4><div class="fos">${o}</div></section>`};
 fBd.innerHTML=`<div class="fcat" id="fCat" hidden></div>
  <section class="fg" id="fg-p"><h4>Цена</h4>
   <div class="fpr"><label class="fpi"><span>От</span><input id="fLo" inputmode="numeric" autocomplete="off" placeholder="${nfmt(PMIN)}"><i>₽</i></label><b></b><label class="fpi"><span>До</span><input id="fHi" inputmode="numeric" autocomplete="off" placeholder="${nfmt(PMAX)}"><i>₽</i></label></div>
   <div class="frg"><div class="ftr"><i id="fRi"></i></div><input type="range" id="fRlo" min="0" max="1000" step="1" value="0" aria-label="Цена от"><input type="range" id="fRhi" min="0" max="1000" step="1" value="1000" aria-label="Цена до"></div>
   <p class="fperr" id="fPerr" hidden>«От» больше, чем «До» — поменяем местами</p></section>`+FGV.map(grp).join('');
 $('#fNav').innerHTML=[['p','Цена'],...FGV.map(g=>[g.k,g.n])].map(([k,l])=>`<button type="button" data-go-g="${k}">${l}</button>`).join('');}
const fLo=$('#fLo'),fHi=$('#fHi'),fRlo=$('#fRlo'),fRhi=$('#fRhi');
function fRange(){const a=D.lo!=null?toV(D.lo):0,b=D.hi!=null?toV(D.hi):1000,l=Math.min(a,b),r=Math.max(a,b);if(document.activeElement!==fRlo)fRlo.value=l;if(document.activeElement!==fRhi)fRhi.value=r;$('#fRi').style.left=l/10+'%';$('#fRi').style.right=(100-r/10)+'%'}
function fUpd(){
  const N=P.filter(p=>inCat(p,D.cat)&&match(p,D)).length;
  $$('#fBd .fo').forEach(b=>{const k=b.dataset.k,v=b.dataset.v,on=D[k].includes(v);
    const n=P.filter(p=>inCat(p,D.cat)&&match(p,D,k)&&has(p,k,v)).length;
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('sup').textContent=n;b.disabled=!on&&!n});
  const ap=$('#fApply');ap.disabled=!N;ap.textContent=N?`Показать ${N} ${bqW(N)}`:'Ничего не найдено';
  $('#fReset').disabled=!nAct(D);
  const bad=D.lo!=null&&D.hi!=null&&D.lo>D.hi;$('#fPerr').hidden=!bad;$('#fg-p .fpr').classList.toggle('err',bad);
  const fc=$('#fCat'),cb=$(`#filters [data-f="${D.cat}"]`);fc.hidden=D.cat=='all';
  if(D.cat!='all')fc.innerHTML=`<span>Ищем в категории <b>«${cb?cb.firstChild.textContent:''}»</b></span><button type="button" data-cat-all>Искать во всех</button>`;
  fRange();
}
function fOpen(){D=fclone(F);D.cat=fil;fLo.value=D.lo!=null?nfmt(D.lo):'';fHi.value=D.hi!=null?nfmt(D.hi):'';fUpd();fBd.scrollTop=0;fdr.classList.add('on');lock(true);$$('#fNav button').forEach((b,i)=>b.classList.toggle('on',!i))}
function fClose(){fdr.classList.remove('on');lock(false);D=null}
// телефон: панель фильтров можно смахнуть вправо — едет за пальцем и закрывается (как крестик, без применения).
// Не мешаем полям цены, ползунку и ленте разделов, если её уже прокрутили.
{let x0=0,y0=0,ax=0,dx=0,h=[],on=false;
 const look=(x,anim)=>{fdr.classList.toggle('drag',!anim);fdr.style.setProperty('--dx',x+'px');ov.style.transition=anim?'':'none';ov.style.opacity=anim?'':String(1-Math.min(1,x/innerWidth)*.85)};
 fdr.addEventListener('touchstart',e=>{on=false;if(!mob()||!fdr.classList.contains('on')||e.touches.length>1)return;const t=e.target;
   if(t.closest('input,textarea,select'))return;const n=t.closest('.fnav');if(n&&n.scrollLeft>1)return;
   on=true;x0=e.touches[0].clientX;y0=e.touches[0].clientY;ax=0;dx=0;h=[]},{passive:true});
 fdr.addEventListener('touchmove',e=>{if(!on)return;const x=e.touches[0].clientX-x0,y=e.touches[0].clientY-y0;
   if(!ax){if(Math.max(Math.abs(x),Math.abs(y))<8)return;ax=x>Math.abs(y)?1:-1;if(ax<0){on=false;return}}
   if(e.cancelable)e.preventDefault();const now=performance.now();h.push([now,x]);while(h.length>2&&now-h[0][0]>100)h.shift();
   dx=Math.max(0,x);look(dx,false)},{passive:false});
 const end=()=>{if(!on||ax!==1){on=false;return}on=false;const h0=h[0],h1=h[h.length-1];
   let v=h0&&h1[0]>h0[0]?(h1[1]-h0[1])/(h1[0]-h0[0]):0;if(!h1||performance.now()-h1[0]>90)v=0;
   if(dx>Math.min(120,innerWidth*.3)||(v>.45&&dx>20)){fdr.classList.remove('drag');ov.style.transition='';ov.style.opacity='';fClose();fdr.style.setProperty('--dx','0px')}
   else look(0,true)};
 fdr.addEventListener('touchend',end);fdr.addEventListener('touchcancel',end);}
function setCat(k){fil=k;$$('#filters .chip').forEach(c=>c.classList.toggle('on',c.dataset.f==k))}
function fApply(){normP(D);F=fclone(D);delete F.cat;setCat(D.cat);fClose();shown=STEP;renderGrid(true);catTop()}
$('#fOpen').onclick=fOpen;$('#fX').onclick=fClose;$('#fApply').onclick=()=>{if(D)fApply()};
$('#fReset').onclick=()=>{const c=D.cat;D=F0();D.cat=c;fLo.value=fHi.value='';fUpd()};
fBd.addEventListener('click',e=>{
  const b=e.target.closest('.fo');if(b&&!b.disabled){const a=D[b.dataset.k],v=b.dataset.v,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);fUpd();return}
  if(e.target.closest('[data-cat-all]')){D.cat='all';fUpd()}
});
// поля цены: только цифры, проверка — когда ушли из поля или нажали Enter
[[fLo,'lo'],[fHi,'hi']].forEach(([el,k])=>{
  el.addEventListener('input',()=>{if(/[^\d\s\u00a0]/.test(el.value))el.value=el.value.replace(/[^\d\s\u00a0]/g,'');D[k]=num(el.value);fUpd()});
  el.addEventListener('change',()=>{normP(D);fLo.value=D.lo!=null?nfmt(D.lo):'';fHi.value=D.hi!=null?nfmt(D.hi):'';fUpd()});
  el.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();el.blur()}});
});
[[fRlo,'lo'],[fRhi,'hi']].forEach(([el,k])=>el.addEventListener('input',()=>{
  let a=+fRlo.value,b=+fRhi.value;if(a>b){if(k=='lo')fRlo.value=a=b;else fRhi.value=b=a}
  D.lo=a<=0?null:toP(a);D.hi=b>=1000?null:toP(b);fLo.value=D.lo!=null?nfmt(D.lo):'';fHi.value=D.hi!=null?nfmt(D.hi):'';fUpd()}));
// быстрые переходы по разделам панели
$('#fNav').onclick=e=>{const b=e.target.closest('[data-go-g]');if(!b)return;const sec=$('#fg-'+b.dataset.goG);fBd.scrollTo({top:sec.offsetTop-fBd.offsetTop-4,behavior:'smooth'})};
fBd.addEventListener('scroll',()=>{const y=fBd.scrollTop+fBd.offsetTop+40;let cur=null;$$('#fBd .fg').forEach(s=>{if(s.offsetTop<=y)cur=s.id.slice(3)});if(fBd.scrollTop+fBd.clientHeight>=fBd.scrollHeight-2)cur=$$('#fBd .fg').pop().id.slice(3);$$('#fNav button').forEach(b=>b.classList.toggle('on',b.dataset.goG==cur))},{passive:true});
// строка выбранных фильтров под панелью каталога и счётчики на категориях
function syncCat(found){
  $$('#filters .chip').forEach(c=>{const n=P.filter(p=>inCat(p,c.dataset.f)&&match(p,F)).length;c.querySelector('sup').textContent=n;c.classList.toggle('z',!n)});
  const na=nAct(F),fc=$('#fCnt');fc.hidden=!na;fc.textContent=na;$('#fOpen').classList.toggle('act',!!na);
  const af=$('#afil');af.hidden=!na;if(!na){af.innerHTML='';return}
  const x='<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  const it=[];if(F.lo!=null||F.hi!=null)it.push(['p','','Цена: '+priceLbl(F)]);
  FGV.forEach(g=>F[g.k].forEach(v=>{const o=g.opts.find(o=>o[0]==v);if(o)it.push([g.k,v,o[1],g.type=='sw'?o[2]:''])}));
  af.innerHTML=`<span class="afn">Найдено <b>${found}</b> ${bqW(found)}</span>`+it.map(([k,v,l,sw])=>`<button type="button" class="ach" data-rk="${k}" data-rv="${v}">${sw?`<i style="--sw:${sw}"></i>`:''}${l}${x}</button>`).join('')+`<button type="button" class="afr" data-freset>Сбросить</button>`;
}
$('#afil').onclick=e=>{const b=e.target.closest('.ach');if(!b)return;const k=b.dataset.rk;if(k=='p'){F.lo=F.hi=null}else F[k]=F[k].filter(v=>v!=b.dataset.rv);shown=STEP;renderGrid(true)};
// «Сбросить» — в строке фильтров и в пустом результате: снимаем все фильтры и категорию
document.addEventListener('click',e=>{if(!e.target.closest('[data-freset]'))return;F=F0();setCat('all');shown=STEP;renderGrid(true);catTop()});
// ПК: лента категорий прокручивается колесом мыши, края мягко гаснут, если не всё помещается
{const c=$('#filters');const ed=()=>{const m=c.scrollWidth-c.clientWidth;c.classList.toggle('ml',c.scrollLeft>2);c.classList.toggle('mr',c.scrollLeft<m-2)};
 c.addEventListener('scroll',ed,{passive:true});addEventListener('resize',ed);new ResizeObserver(ed).observe(c);
 c.addEventListener('wheel',e=>{if(mob()||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const m=c.scrollWidth-c.clientWidth;if(m<=0)return;if((e.deltaY<0&&c.scrollLeft>0)||(e.deltaY>0&&c.scrollLeft<m)){e.preventDefault();c.scrollLeft+=e.deltaY}},{passive:false});}
function card(p){
  const off=p.old?Math.round((1-p.price/p.old)*100):0;
  return `<article class="card" data-id="${p.id}"><div class="ph" data-open="${p.id}">${(()=>{const g=GAL[p.id]||[p.img];return `<div class="sl">${g.map((s,i)=>`<img src="${s}" alt="${p.name}${i?` — фото ${i+1}`:''}" loading="lazy" draggable="false">`).join('')}</div>`+(g.length>1?`<div class="dots">${g.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div><button class="ca p" aria-label="Предыдущее фото"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M10 3L5 8l5 5"/></svg></button><button class="ca n" aria-label="Следующее фото"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 3l5 5-5 5"/></svg></button>`:'')})()}<div class="bdg">${p.hit?'<span class="h">Хит</span>':''}${off?`<span class="s">−${off}%</span>`:''}${p.price>=GIFT&&!p.hit&&!off?'<span>🎁 + подарок</span>':''}</div></div><div class="meta"><h3 data-open="${p.id}">${p.name}</h3><p class="ds">${descr(p)}</p><div class="row"><div class="pr${p.old?' psale':''}">${fmt(p.price)}${p.old?`<s>${fmt(p.old)}</s>`:''}</div><div class="buy"><button class="add" data-add="${p.id}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg><span>В корзину</span></button><div class="cq"><button data-cq="${p.id}" data-d="-1" aria-label="Убрать одну">−</button><b>1 шт</b><button data-cq="${p.id}" data-d="1" aria-label="Добавить ещё">+</button></div></div></div></div></article>`;
}
function list(){
  let L=P.filter(p=>inCat(p,fil)&&match(p,F));
  if(sort=='def')L.sort((a,b)=>rank(a.id)-rank(b.id));
  if(sort=='asc')L.sort((a,b)=>a.price-b.price);
  if(sort=='desc')L.sort((a,b)=>b.price-a.price);
  if(sort=='sale')L.sort((a,b)=>(b.old?1-b.price/b.old:0)-(a.old?1-a.price/a.old:0));
  return L;
}
function renderGrid(anim){
  const L=list(),g=$('#grid');
  g.innerHTML=L.length?L.slice(0,shown).map(card).join(''):FEMPTY;
  markCards();
  const n=Math.min(shown,L.length);
  $('#moreTxt').textContent=`Показано ${n} из ${L.length}`;$('#morePb').style.transform=`scaleX(${L.length?n/L.length:0})`;
  $('#moreBtn').style.display=n<L.length?'':'none';$('#moreTxt').closest('.more').style.display=L.length?'':'none';
  syncCat(L.length);
  [...g.children].forEach((c,i)=>{c.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:800,delay:anim?(i%STEP)*50:0,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})});
}
function markCards(){syncModal();$$('[data-padd]').forEach(b=>{const c=cart.find(c=>c.id==b.dataset.padd);b.classList.toggle('in',!!c);b.innerHTML=c?c.q:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>'});$$('.card .row').forEach(r=>{const b=r.querySelector('[data-add]');if(!b)return;const c=cart.find(c=>c.id==b.dataset.add);r.classList.toggle('in',!!c);const q=r.querySelector('.cq b');if(q&&c)q.textContent=`${c.q} шт`});$$('[data-add]').forEach(b=>{if(b.closest('.buy'))return;const c=cart.find(c=>c.id==b.dataset.add);b.classList.toggle('in',!!c);b.querySelector('span').textContent=c?`В корзине · ${c.q}`:'В корзину'})}
$('#filters').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;setCat(b.dataset.f);shown=STEP;renderGrid(true);catTop();const ch=b.parentElement;if(ch.scrollWidth>ch.clientWidth)ch.scrollTo({left:b.offsetLeft-ch.offsetLeft-(ch.clientWidth-b.offsetWidth)/2,behavior:'smooth'})};
// при смене фильтра/сортировки — вернуться к началу каталога: шапка и фильтры прилипли, первый ряд виден целиком
function catTop(){const b2=$('#katalog .bar2'),g=$('#grid');const t=Math.round(g.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(b2).top)||0)-b2.offsetHeight-30);if(scrollY>t+2)scrollTo({top:t,behavior:'smooth'})}
$('#sort').onchange=e=>{sort=e.target.value;e.target.classList.toggle('act',sort!='def');renderGrid(true);catTop()};
$('#moreBtn').onclick=()=>{const before=shown;shown+=STEP;const L=list(),g=$('#grid');g.insertAdjacentHTML('beforeend',L.slice(before,shown).map(card).join(''));[...g.children].slice(before).forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:800,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));markCards();const n=Math.min(shown,L.length);$('#moreTxt').textContent=`Показано ${n} из ${L.length}`;$('#morePb').style.transform=`scaleX(${n/L.length})`;$('#moreBtn').style.display=n<L.length?'':'none'};
document.addEventListener('click',e=>{
  const cq=e.target.closest('[data-cq]');if(cq){e.preventDefault();const id=cq.dataset.cq;if(+cq.dataset.d>0){add(id,1)}else{const c=cart.find(c=>c.id==id);if(c){c.q--;if(c.q<1)cart=cart.filter(x=>x!==c);save();renderCart();markCards();bump()}}return}
  const a=e.target.closest('[data-add]');if(a){e.preventDefault();add(a.dataset.add,1,a.closest('.card').querySelector('.ph img'));return}
  const o=e.target.closest('[data-open]');if(o){openModal(o.dataset.open,o.closest('#grid')?list().map(p=>String(p.id)):(()=>{const box=o.closest('.res,.hits');return box?[...new Set([...box.querySelectorAll('[data-open]')].map(x=>x.dataset.open))]:null})());const sl=o.querySelector('.sl'),ci=sl?PG.idx(sl):0;if(ci>0)setPhoto(ci);return}
});
/* ---------- акции ---------- */
// Шаблон рассчитан на администратора без дизайнера: обычный текст и любое фото (или без фото).
//   sign — выгода, коротко; name — до 45 знаков; text — до 110; when — когда действует; cat — раздел каталога;
//   img — своё фото, необязательно: без него берём фото букетов из этого раздела; free:true — три букета, третий бесплатно.
// Цвета, кадрирование и раскладка — автоматически, см. .promos в style.css.
const PROMOS=[
 {sign:'3 по цене 2',name:'Три букета по цене двух',text:'Соберите три авторских букета: платите за два, самый недорогой дарим.',when:'Каждый день',go:'Выбрать букеты',cat:'author',free:true},
 {sign:'0 ₽',name:'Бесплатная доставка днём',text:'Закажите букет на дневные часы, и мы привезём его за наш счёт.',when:'Пн–Чт, 12:00–15:00',go:'Выбрать букет',cat:'all',img:'img/delivery.jpg'},
 {sign:'−15%',name:'Розы на выходных дешевле',text:'Скидка выходного дня на все букеты из роз.',when:'Суббота и воскресенье',go:'Смотреть розы',cat:'rose'},
 {sign:'−10%',name:'Тюльпаны к 8 Марта',text:'Для мам, жён и коллег.',when:'6–8 марта',go:'Смотреть тюльпаны',cat:'tulip'}
];
{const box=$('#promos'),n=PROMOS.length,e=t=>String(t||'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
 box.dataset.r=n%3;$('#akcii').hidden=!n;$$('.nav a[href="#akcii"]').forEach(a=>a.hidden=!n);
 box.innerHTML=PROMOS.map((a,i)=>{const L=P.filter(p=>inCat(p,a.cat)).sort((x,y)=>rank(x.id)-rank(y.id)).map(p=>p.img),im=a.img?[a.img]:L.slice(0,a.free?3:1);
  return `<a class="prm rv${i?' d'+(i%3||3):''}" href="#katalog" data-pcat="${e(a.cat)}"><div class="pim">${im.map(s=>`<span><img src="${e(s)}" alt="" loading="lazy"></span>`).join('')}${a.sign?`<b class="sg">${e(a.sign)}</b>`:''}${a.free&&im.length>2?'<i class="free">бесплатно</i>':''}</div><div class="ptx">${a.when?`<span class="pw">${e(a.when)}</span>`:''}<h3>${e(a.name)}</h3>${a.text?`<p>${e(a.text)}</p>`:''}<span class="pgo">${e(a.go||'Выбрать букет')}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div></a>`}).join('');
 box.onclick=ev=>{const a=ev.target.closest('[data-pcat]');if(a){setCat(a.dataset.pcat);shown=STEP;renderGrid(false)}}}
renderGrid(false);
// ===== Листалка фото — одна на весь сайт: каталог, хиты, подбор, открытая карточка =====
// Устроена как Swiper / Instagram, а не на прокрутке браузера:
//  • пока палец на фото — фото идёт за ним 1:1 с первого касания;
//  • отпустил — фото доезжает CSS-переходом (его ведёт видеокарта, поэтому он не дёргается, даже если телефон занят),
//    а кривая подобрана так, что фото стартует с той же скоростью, с какой его вёл палец, и мягко тормозит;
//  • листает: короткое смахивание (быстрее 0,3 с), бросок, или протянул ~80 px (на маленьком фото — 40% ширины);
//  • круг без копий: каждое фото встаёт ближе к текущему, «последнее → первое» — обычный шаг;
//  • палец ловит фото на ходу — можно листать свайп за свайпом;
//  • все фото карточки грузятся заранее, когда она подъезжает к экрану, — пустых кадров нет.
const PG=(()=>{
 const S=new WeakMap(),st=s=>{let o=S.get(s);if(!o){o={p:0,to:0,mv:0,tm:0,i:0};S.set(s,o)}return o};
 const mod=(a,k)=>(a%k+k)%k,wrap=(d,k)=>d-Math.round(d/k)*k;
 const idx=s=>{const k=s.children.length;return k?mod(Math.round(st(s).to),k):0};
 const dots=(s,i)=>{const o=st(s);if(i===o.i)return;o.i=i;if(s.id=='mstrip'){mPh=i;$$('#mdots i').forEach((d,j)=>d.classList.toggle('on',j==i))}
   else s.parentNode.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j==i))};
 const put=(c,x,tr)=>{c.style.transition=tr;c.style.transform=`translateX(${x*100}%)`};
 const place=(s,p)=>{const k=s.children.length;[...s.children].forEach((c,i)=>put(c,wrap(i-p,k)-i,'none'))};
 // где фото сейчас на самом деле (если едет — берём положение прямо с экрана)
 const now=s=>{const o=st(s);if(!o.mv)return o.p;const c=s.children[0],w=c.offsetWidth||1;
   const k=s.children.length,r=-new DOMMatrix(getComputedStyle(c).transform).m41/w;   // у фото 0 сдвиг = −p (с точностью до круга)
   return r+Math.round((o.to-r)/k)*k};
 const busy=(s,on)=>{const o=st(s);clearTimeout(o.tm);o.tm=0;o.mv=on;s.classList.toggle('mv',!!on)};
 const hold=s=>{const o=st(s);if(o.mv){o.p=now(s);busy(s,0)}place(s,o.p)};   // остановить на месте
 // поехать к фото `to`; v — скорость пальца (фото/мс), D — длительность
 const anim=(s,to,v=0,D)=>{const o=st(s),k=s.children.length;const from=o.mv?now(s):o.p,dist=to-from;
   if(!D)D=v*dist>0?Math.max(220,Math.min(480,3*Math.abs(dist)/Math.abs(v))):Math.max(260,Math.min(420,240+Math.abs(dist)*160));
   const m=Math.abs(dist)<1e-3?0:Math.max(-1,Math.min(3,v*D/dist));
   const c0=from+dist/2;
   // старт: каждое фото там, где оно на экране сейчас; финиш: сдвиг ровно на dist. Невидимые фото ставим по ходу движения
   const pos=[...s.children].map((c,i)=>{const w0=wrap(i-from,k);const ds=Math.abs(w0)<1?w0:wrap(i-c0,k)+dist/2;return [ds,ds-dist]});
   [...s.children].forEach((c,i)=>put(c,pos[i][0]-i,'none'));s.offsetWidth;   // зафиксировали старт
   busy(s,1);o.p=o.to=to;dots(s,mod(to,k));
   const ease=`cubic-bezier(.333,${(m/3).toFixed(3)},.667,1)`;     // кривая Эрмита: стартовая скорость = скорость пальца, в конце — 0
   [...s.children].forEach((c,i)=>put(c,pos[i][1]-i,`transform ${Math.round(D)}ms ${ease}`));
   o.tm=setTimeout(()=>{o.p=o.to=mod(to,k);busy(s,0);place(s,o.p)},D+60)};
 const go=(s,d)=>{const o=st(s);anim(s,Math.round(o.to)+d,0,420)};
 const set=(s,i)=>{const o=st(s);busy(s,0);o.p=o.to=i;place(s,i);dots(s,mod(i,s.children.length||1))};
 const reset=s=>{const o=S.get(s);if(o)clearTimeout(o.tm);S.delete(s);s.classList.remove('mv')};

 // все фото карточки — заранее, пока она подъезжает к экрану (иначе соседнее фото «за краем» не загружается)
 const eager=s=>{if(s._eg)return;s._eg=1;s.querySelectorAll('img[loading="lazy"]').forEach(i=>{i.loading='eager'})};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){eager(e.target);io.unobserve(e.target)}}),{rootMargin:'400px 600px'});
 const watch=r=>r.querySelectorAll&&r.querySelectorAll('.card .sl').forEach(s=>{if(!s._io){s._io=1;io.observe(s)}});
 watch(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType==1){if(n.matches('.card .sl'))io.observe(n);watch(n)}}))).observe(document.body,{childList:true,subtree:true});

 // Хиты и подбор на телефоне — ленты карточек на обычной прокрутке. Пока лента докатывается после свайпа, iPhone отдаёт
 // новое касание ей, и фото не листаются. Поэтому: палец лёг на фото, а лента ещё едет — мягко ставим ленту на эту
 // карточку и отключаем у неё прокрутку до конца касания; жест целиком достаётся фото.
 const lanes='.track,.top3';let grabbed=null;
 document.addEventListener('scroll',e=>{const t=e.target;if(t.matches&&t.matches(lanes))t._st=performance.now()},{capture:true,passive:true});
 const grab=(sc,s)=>{const it=s.closest('.track>.hc,.top3>.card');if(!it)return;clearTimeout(sc._gt);grabbed=sc;
   const x=sc.scrollLeft;sc.style.overflowX='hidden';sc.style.scrollSnapType='none';sc.scrollLeft=x;   // гасим инерцию
   const sr=sc.getBoundingClientRect(),cr=it.getBoundingClientRect(),pad=parseFloat(getComputedStyle(sc).scrollPaddingLeft)||0;
   const dl=getComputedStyle(it).scrollSnapAlign.includes('center')?cr.left+cr.width/2-(sr.left+sr.width/2):cr.left-(sr.left+pad);
   if(Math.abs(dl)>.5)sc.scrollTo({left:x+dl,behavior:'smooth'})};
 const release=()=>{const sc=grabbed;grabbed=null;if(!sc)return;clearTimeout(sc._gt);
   sc._gt=setTimeout(()=>{sc.style.overflowX='';sc.style.scrollSnapType=''},450)};
 document.addEventListener('touchend',release,{passive:true});document.addEventListener('touchcancel',release,{passive:true});

 // палец
 let g=null,noClick=0,raf=0;
 const draw=()=>{raf=0;if(g&&g.ax==1){place(g.s,g.o.p);const k=g.s.children.length;dots(g.s,mod(Math.round(g.o.p),k))}};
 document.addEventListener('touchstart',e=>{g=null;if(e.touches.length>1)return;const s=e.target.closest('.card .sl,#mstrip');if(!s||s.children.length<2)return;
   eager(s);{const sc=mob()&&s.closest(lanes);if(sc&&performance.now()-(sc._st||0)<150)grab(sc,s)}const o=st(s),t=e.touches[0];if(o.mv)noClick=performance.now()+600;   // коснулся фото на ходу — это не «нажатие на карточку»
   g={s,o,x:t.clientX,y:t.clientY,t:performance.now(),b:o.to,ax:0,dx:0,h:[],w:s.clientWidth||1}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!g)return;if(e.touches.length>1){if(g.ax==1)anim(g.s,Math.round(g.o.p));g=null;return}
   const t=e.touches[0],x=t.clientX-g.x,y=t.clientY-g.y;
   if(!g.ax){if(Math.abs(x)<7&&Math.abs(y)<7)return;
     g.ax=Math.abs(x)>Math.abs(y)?1:-1;
     if(g.ax<0){g=null;return}   // вверх-вниз — это прокрутка страницы; если фото ехало — доезжает
     hold(g.s);g.p0=g.o.p;g.s.classList.add('mv');g.t=performance.now()}   // поймали фото там, где оно сейчас
   if(e.cancelable)e.preventDefault();
   const tt=performance.now();g.h.push([tt,t.clientX]);while(g.h.length>2&&tt-g.h[0][0]>100)g.h.shift();
   g.dx=x;g.o.p=g.p0-x/g.w;if(!raf)raf=requestAnimationFrame(draw)},{passive:false});
 const end=()=>{const q=g;g=null;if(!q)return;if(q.ax!==1)return;   // просто касание: фото, если ехало, спокойно доезжает
   if(raf){cancelAnimationFrame(raf);raf=0}
   noClick=performance.now()+400;
   const tt=performance.now(),h0=q.h[0],h1=q.h[q.h.length-1];
   let vel=h0&&h1[0]>h0[0]?(h1[1]-h0[1])/(h1[0]-h0[0]):0;if(!h1||tt-h1[0]>90)vel=0;   // px/мс за последние ~100 мс; замер пальца — броска нет
   const p=q.o.p,dx=q.dx,ad=Math.abs(dx),dir=Math.sign(dx),back=vel*dir<-.1;          // back — в конце палец пошёл обратно
   const short=tt-q.t<300&&ad>10&&!back,flick=Math.abs(vel)>.25&&ad>10&&Math.sign(vel)==dir;
   let to=Math.round(p);
   if((short||flick||ad>Math.min(80,q.w*.4))&&!back){to=dx<0?Math.ceil(p):Math.floor(p);
     if(to===Math.round(q.p0))to-=dir;                                                   // хотя бы на одно фото
     if(q.b!==q.p0&&(short||flick)){if(dx<0&&q.b>q.p0)to=Math.max(to,q.b+1);if(dx>0&&q.b<q.p0)to=Math.min(to,q.b-1)}}   // свайпы подряд — фото за фото
   anim(q.s,to,-vel/q.w)};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});
 document.addEventListener('click',e=>{if(performance.now()<noClick&&e.target.closest('.card .ph,#mstrip')){e.preventDefault();e.stopImmediatePropagation()}},true);
 // ПК: стрелки на карточке
 document.addEventListener('click',e=>{const b=e.target.closest('.card .ca');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
   const s=b.parentNode.querySelector('.sl');if(s&&s.children.length>1){eager(s);go(s,b.classList.contains('n')?1:-1)}},true);
 return {idx,go,set,reset};
})();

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
    (rest.length?`<div class="rmore"><div class="rmh">Ещё ${rest.length} ${pl(rest.length,'подходящий','подходящих','подходящих')}</div><div class="rlist">${rest.map(p=>`<div class="prow" data-open="${p.id}"><img src="${p.img}" alt="" loading="lazy"><div><b>${p.name}</b><span${p.old?' class="psale"':''}>${fmt(p.price)}</span></div><button class="padd" data-padd="${p.id}" aria-label="В корзину"></button></div>`).join('')}</div></div>`:'');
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
