var CATS=["Уход за лицом","Декоративная косметика","Уход за волосами","Парфюмерия","Средства для тела"];
var P=[
{id:1,n:"Увлажняющий крем «Роза»",c:0,p:1450,s:"jar",k:"#f2b8c6",d:"Лёгкий дневной крем с экстрактом розы и гиалуроновой кислотой. Увлажняет кожу на весь день.",top:1},
{id:2,n:"Мицеллярная вода «Чистота»",c:0,p:690,s:"bottle",k:"#bfe3e6",d:"Мягко снимает макияж и очищает кожу, не стягивая её. Подходит для чувствительной кожи.",top:1},
{id:3,n:"Сыворотка с витамином C",c:0,p:1990,s:"tube",k:"#f6c978",d:"Выравнивает тон кожи и придаёт сияние. Наносить утром под крем.",top:0},
{id:4,n:"Помада «Нежный пион»",c:1,p:890,s:"stick",k:"#d9647c",d:"Кремовая помада с мягким блеском и комфортным оттенком на каждый день.",top:1},
{id:5,n:"Тушь «Объём и длина»",c:1,p:790,s:"tube",k:"#4a3a3e",d:"Удлиняет и разделяет ресницы, не осыпается в течение дня.",top:0},
{id:6,n:"Палетка теней «Золотой час»",c:1,p:1750,s:"jar",k:"#c99a5b",d:"Девять тёплых оттенков от матового бежевого до золотистого шиммера.",top:0},
{id:7,n:"Шампунь «Шёлк»",c:2,p:850,s:"bottle",k:"#d9c2f0",d:"Бережно очищает и делает волосы мягкими и послушными.",top:0},
{id:8,n:"Маска для волос «Восстановление»",c:2,p:1250,s:"jar",k:"#f0d7b0",d:"Питательная маска для сухих и окрашенных волос. Держать 5–7 минут.",top:1},
{id:9,n:"Парфюмерная вода «Белый цветок»",c:3,p:3200,s:"perf",k:"#f4cbd6",d:"Нежный цветочный аромат с нотами жасмина и ванили. Объём 50 мл.",top:0},
{id:10,n:"Мист для тела «Персик»",c:3,p:980,s:"bottle",k:"#f8c8a8",d:"Освежающий лёгкий аромат для тела и волос. Объём 150 мл.",top:0},
{id:11,n:"Скраб для тела «Кокос»",c:4,p:1100,s:"jar",k:"#efe3cf",d:"Мягко отшелушивает и оставляет кожу гладкой, с ароматом кокоса.",top:0},
{id:12,n:"Лосьон для тела «Мёд и молоко»",c:4,p:920,s:"bottle",k:"#f6e3a6",d:"Увлажняющий лосьон быстро впитывается и не оставляет липкости.",top:0}
];
function $(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function kgs(n){return n.toLocaleString("ru-RU")+" KGS"}
function art(p){
var k=p.k,o="#b8893a",sh={
jar:'<rect x="70" y="80" width="60" height="50" rx="8" fill="'+k+'"/><rect x="66" y="66" width="68" height="18" rx="5" fill="'+o+'"/>',
bottle:'<rect x="80" y="56" width="40" height="76" rx="10" fill="'+k+'"/><rect x="90" y="40" width="20" height="18" rx="3" fill="'+o+'"/>',
tube:'<rect x="86" y="50" width="28" height="82" rx="6" fill="'+k+'"/><rect x="90" y="38" width="20" height="14" rx="3" fill="'+o+'"/>',
stick:'<rect x="84" y="86" width="32" height="46" rx="4" fill="'+o+'"/><path d="M88 86V56l12-10 12 10v30z" fill="'+k+'"/>',
perf:'<rect x="66" y="70" width="68" height="62" rx="12" fill="'+k+'" stroke="'+o+'" stroke-width="2"/><rect x="92" y="52" width="16" height="18" fill="'+o+'"/><rect x="86" y="44" width="28" height="10" rx="3" fill="'+o+'"/>'};
return '<svg viewBox="0 0 200 170" role="img" aria-label="'+esc(p.n)+'"><defs><linearGradient id="g'+p.id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5f7"/><stop offset="1" stop-color="#f7dfe5"/></linearGradient></defs><rect width="200" height="170" fill="url(#g'+p.id+')"/><ellipse cx="100" cy="138" rx="50" ry="6" fill="rgba(184,137,58,.2)"/>'+sh[p.s]+'</svg>'}
function card(p){return '<article class="card"><div class="ph">'+art(p)+'<img src="img/'+p.id+'.jpg" alt="'+esc(p.n)+'" loading="lazy" onerror="this.remove()"></div>'+'<div class="cb"><small>'+CATS[p.c]+'</small><h3>'+esc(p.n)+'</h3><p>'+esc(p.d)+'</p><div class="row"><b>'+kgs(p.p)+'</b><button class="btn" data-add="'+p.id+'">Купить</button></div></div></article>'}
/* catalog */
var cat=-1,term="";
function renderCatalog(){
var t=term.toLowerCase().trim(),h=P.filter(function(p){return(cat<0||p.c===cat)&&(p.n+" "+p.d).toLowerCase().indexOf(t)>-1}).map(card).join("");
$("products").innerHTML=h||'<p class="empty">Ничего не найдено. Измените запрос или выберите другую категорию.</p>'}
function renderFilters(){var h='<button class="tab'+(cat<0?" on":"")+'" data-cat="-1">Все</button>';
CATS.forEach(function(c,i){h+='<button class="tab'+(cat===i?" on":"")+'" data-cat="'+i+'">'+c+'</button>'});$("filters").innerHTML=h}
$("filters").onclick=function(e){var c=e.target.getAttribute("data-cat");if(c!==null){cat=+c;renderFilters();renderCatalog()}};
$("search").oninput=function(e){term=e.target.value;renderCatalog()};
$("popular").innerHTML=P.filter(function(p){return p.top}).map(card).join("");
renderFilters();renderCatalog();
/* cart */
var cart={};
try{cart=JSON.parse(localStorage.getItem("bg_cart")||"{}")}catch(e){cart={}}
function save(){try{localStorage.setItem("bg_cart",JSON.stringify(cart))}catch(e){}}
function renderCart(){
var h="",sum=0,n=0;
P.forEach(function(p){var q=cart[p.id];if(!q)return;sum+=q*p.p;n+=q;
h+='<div class="it"><b>'+esc(p.n)+'</b><span>'+kgs(p.p*q)+'</span><span class="q"><button data-dec="'+p.id+'" aria-label="Меньше">−</button>'+q+'<button data-inc="'+p.id+'" aria-label="Больше">+</button></span><button class="rm" data-rm="'+p.id+'">Удалить</button></div>'});
$("items").innerHTML=h||'<p class="empty">Корзина пуста. Добавьте товары из каталога.</p>';
$("total").textContent=kgs(sum);$("count").textContent=n;
$("checkout").hidden=!n;if(!n)$("order").hidden=true;save()}
document.addEventListener("click",function(e){
var t=e.target,a=t.getAttribute("data-add"),i=t.getAttribute("data-inc"),d=t.getAttribute("data-dec"),r=t.getAttribute("data-rm");
if(a){cart[a]=(cart[a]||0)+1;renderCart();t.textContent="Добавлено ✓";setTimeout(function(){t.textContent="Купить"},900)}
if(i){cart[i]++;renderCart()}
if(d){cart[d]--;if(cart[d]<1)delete cart[d];renderCart()}
if(r){delete cart[r];renderCart()}});
function drawer(v){$("drawer").hidden=!v;$("shade").hidden=!v;if(v)$("orderOk").hidden=true}
$("openCart").onclick=function(){drawer(true)};$("closeCart").onclick=function(){drawer(false)};$("shade").onclick=function(){drawer(false)};
$("checkout").onclick=function(){$("order").hidden=false;$("order").querySelector("input").focus()};
$("order").onsubmit=function(e){e.preventDefault();var num=Math.floor(1000+Math.random()*9000);
cart={};renderCart();e.target.reset();e.target.hidden=true;
$("orderOk").textContent="Спасибо! Заказ №"+num+" принят. Это демо-магазин, оплата не списывается.";$("orderOk").hidden=false};
$("contact").onsubmit=function(e){e.preventDefault();e.target.reset();$("contactOk").hidden=false};
renderCart();
/* pages + menu */
function route(){var id=(location.hash||"#home").slice(1);if(!$(id)||!$(id).classList.contains("page"))id="home";
document.querySelectorAll(".page").forEach(function(s){s.classList.toggle("show",s.id===id)});
document.querySelectorAll("nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+id)});
$("nav").classList.remove("open");$("burger").setAttribute("aria-expanded","false");window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
$("burger").onclick=function(){var o=$("nav").classList.toggle("open");this.setAttribute("aria-expanded",o)};
