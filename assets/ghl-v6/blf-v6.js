(function(){

var routes={"/":"/home","/about":"/about","/affiliate-program":"/affiliate-program","/build-wealth":"/build-wealth","/business-growth":"/business-growth","/calculators":"/calculators","/contact-us":"/contact-us","/financial-gps":"/financial-gps","/health-insurance":"/health-insurance","/offer":"/offer","/rd-tax-credits":"/rd-tax-credits","/services":"/services","/tax-strategy-book":"/tax-strategy-book","/tax-strategy":"/tax-strategy","/team":"/team","/testimonials":"/testimonials","/wyw":"/wyw","/terms-conditions":"/terms-conditions","/privacy-policy":"/privacy-policy","/earnings-disclaimer":"/earnings-disclaimer","/do-not-sell-or-share":"/do-not-sell-or-share"};
function mapPath(h){var m=h.match(/^([^?#]*)(.*)$/);return (routes[m[1]]||m[1])+m[2]}
function mediaUrl(f){return (window.BLFV6_MEDIA&&window.BLFV6_MEDIA[f])||''}
function init(){
var blfRoot=document.getElementById('blf-v6');if(!blfRoot||blfRoot.dataset.designReady)return;blfRoot.dataset.designReady='1';
blfRoot.querySelectorAll('.selector:not(.plain) ol>li').forEach(function(li){li.addEventListener('click',function(){li.parentNode.querySelectorAll(':scope>li').forEach(function(x){x.classList.remove('open')});li.classList.add('open')})});
blfRoot.querySelectorAll('form.form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault()})});
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce&&window.gsap&&window.ScrollTrigger){
gsap.registerPlugin(ScrollTrigger);
var hero=blfRoot.querySelector('.stage .copy');
if(hero)gsap.from(hero.children,{y:28,opacity:0,duration:1,ease:'power2.out',stagger:.12,delay:.1});
var bg=blfRoot.querySelector('.stage>.bg');
if(bg)gsap.fromTo(bg,{scale:1.08},{scale:1,duration:2.2,ease:'power2.out'});
blfRoot.querySelectorAll('main section:not(.hero) .wrap').forEach(function(w){
var kids=[].slice.call(w.children).filter(function(k){return !k.matches('.grid3,.steps,.rows,.compare')});if(!kids.length)return;
gsap.from(kids,{y:26,opacity:0,duration:.85,ease:'power2.out',stagger:.09,scrollTrigger:{trigger:w,start:'top 86%',once:true}});
});
blfRoot.querySelectorAll('.grid3,.steps,.rows,.compare').forEach(function(g){
gsap.from(g.children,{y:22,opacity:0,duration:.7,ease:'power2.out',stagger:.08,scrollTrigger:{trigger:g,start:'top 88%',once:true}});
});
blfRoot.querySelectorAll('.metrics b,.num b').forEach(function(el){
var t=el.textContent;if(/\u2013|-/.test(t))return;
var m=t.match(/^([^0-9]*)([0-9][0-9,]*[.]?[0-9]*)(.*)$/);if(!m)return;
var pre=m[1],raw=m[2],suf=m[3],dec=(raw.split('.')[1]||'').length,comma=raw.indexOf(',')>-1,val=parseFloat(raw.replace(/,/g,''));
var o={v:0};
function fmt(v){var s=v.toFixed(dec);if(comma)s=Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});return pre+s+suf}
el.textContent=fmt(0);
gsap.to(o,{v:val,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},onUpdate:function(){el.textContent=fmt(o.v)},onComplete:function(){el.textContent=t}});
});
}
var top=blfRoot.querySelector('header.top');
if(top){
var wrap=top.querySelector('.wrap');
var G=[
{id:'services',name:'Services',line:'Tax, wealth and growth strategy, coordinated by one team.',links:[
['/tax-strategy','Tax Strategy','Free 3-year tax review and proactive planning'],
['/build-wealth','Build Wealth','Your financial operating system'],
['/rd-tax-credits','R&D Tax Credits','Credits most qualifying businesses never claim'],
['/business-growth','Business Growth','Turn your business into a transferable asset'],
['/financial-gps','Financial GPS','The 12-month, done-with-you wealth system'],
['/wyw','Wealth Your Way','The mastermind for business owners'],
['/health-insurance','Health Insurance','A licensed expert shops your options'],
['/services','All services','See everything we do',1]],
card:['Not sure where to start?','Book a 20-minute strategy call','/contact-us','Book a call']},
{id:'resources',name:'Free Resources',line:'Books and tools you can use today.',links:[
['/tax-strategy-book','Tax Strategy Book','Tax strategies your CPA isn\u2019t telling you about'],
['/offer','Auto Shop Tax Book','Free tax strategy book for auto shop owners'],
['/calculators','Calculators','Home loan, payoff, savings, tax and pay'],
['https://biglife-insight-wheel.lovable.app/','Wealth Gap Score','Get your free score']],
card:['The book','Tax strategies your CPA isn\u2019t telling you about.','/tax-strategy-book','Get My Free Book',mediaUrl('blf-v6-tax-strategies-your-cpa-isn-55a11e.png')]},
{id:'company',name:'Company',line:'Who we are and how to reach us.',links:[
['/about','About','Why Big Life exists'],
['/team','Team','Meet the strategists'],
['/testimonials','Testimonials','Client stories'],
['/affiliate-program','Affiliate Program','Refer a business owner'],
['/contact-us','Contact','Get in touch with our team']],
card:['The partners','Five partners. One focus.','/team','Meet the team']}
];
G.forEach(function(g){g.links.forEach(function(l){l[0]=mapPath(l[0])});g.card[2]=mapPath(g.card[2])});
var here=location.pathname.replace(/[/]+$/,'').replace('.html','')||'/';
function cur(h){return h===here}
var openG=0;G.forEach(function(g,i){g.links.forEach(function(l){if(cur(l[0]))openG=i})});
function ext(h){return h.indexOf('http')===0?' target=_blank rel=noopener':''}
var nav=document.createElement('nav');nav.className='mnav';nav.setAttribute('aria-label','Main');
var megas=[];
G.forEach(function(g,i){
var b=document.createElement('button');b.type='button';b.className='mtrig';b.setAttribute('aria-expanded','false');b.innerHTML=g.name+'<i></i>';nav.appendChild(b);
var p=document.createElement('div');p.className='mega';p.id='mega-'+g.id;
var links=g.links.map(function(l){return '<a class=mlink'+(l[3]?' data-all=1':'')+(cur(l[0])?' aria-current=page':'')+' href='+l[0]+ext(l[0])+'><b>'+l[1]+'</b><span>'+l[2]+'</span></a>'}).join('');
var c=g.card;
p.innerHTML='<div class=mega-in><div class=mega-intro><span class=eyebrow>'+g.name+'</span><p>'+g.line+'</p></div><div class=mega-links>'+links+'</div><div class=mega-card>'+(c[4]?'<img src='+c[4]+' alt>':'')+'<span>'+c[0]+'</span><b>'+c[1]+'</b><a class=pill href='+c[2]+'>'+c[3]+'</a></div></div>';
top.appendChild(p);megas.push([b,p]);
function show(){megas.forEach(function(m){var on=m[0]===b;m[0].setAttribute('aria-expanded',on);m[1].classList.toggle('on',on)});top.classList.add('mega-open')}
b.addEventListener('click',function(){if(p.classList.contains('on')&&!window.matchMedia('(hover:hover)').matches)hide();else show()});
b.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches)show()});
});
function hide(){megas.forEach(function(m){m[0].setAttribute('aria-expanded','false');m[1].classList.remove('on')});top.classList.remove('mega-open')}
top.addEventListener('mouseleave',hide);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hide();closeM()}});
document.addEventListener('click',function(e){if(!top.contains(e.target))hide()});
var cta=wrap.querySelector('.btn');
if(cta)wrap.insertBefore(nav,cta);else wrap.appendChild(nav);
var t=document.createElement('button');t.type='button';t.className='mtoggle';t.setAttribute('aria-expanded','false');t.innerHTML='<i></i><span>Menu</span>';wrap.appendChild(t);
var mp=document.createElement('div');mp.className='mpanel';mp.setAttribute('aria-label','Menu');
mp.innerHTML='<div class=mgroups>'+G.map(function(g,i){
return '<div class=mgroup><button type=button class=mhead aria-expanded='+(i===openG)+'>'+g.name+'<i></i></button><div class=mlinks>'+g.links.map(function(l){return '<a href='+l[0]+ext(l[0])+(cur(l[0])?' aria-current=page':'')+'>'+l[1]+(l[3]?' \u2192':'')+'</a>'}).join('')+'</div></div>'}).join('')+'</div><div class=mcta><a class=pill href="'+mapPath('/contact-us')+'">Book a strategy call</a><p>20 minutes. No pitch. Just clarity.</p></div>';
blfRoot.appendChild(mp);mp.querySelectorAll('.mgroup')[openG].classList.add('open');
mp.querySelectorAll('.mhead').forEach(function(h){h.addEventListener('click',function(){var g=h.parentNode,was=g.classList.contains('open');mp.querySelectorAll('.mgroup').forEach(function(x){x.classList.remove('open');x.querySelector('.mhead').setAttribute('aria-expanded','false')});if(!was){g.classList.add('open');h.setAttribute('aria-expanded','true')}})});
function closeM(){blfRoot.classList.remove('menu-open');t.setAttribute('aria-expanded','false')}
t.addEventListener('click',function(){var o=blfRoot.classList.toggle('menu-open');t.setAttribute('aria-expanded',o)});
window.addEventListener('resize',function(){if(window.innerWidth>1080)closeM()});
}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();
