(function(){

var routes={"/":"/home","/about":"/about","/affiliate-program":"/affiliate-program","/build-wealth":"/build-wealth","/business-growth":"/business-growth","/calculators":"/calculators","/contact-us":"/contact-us","/financial-gps":"/financial-gps","/health-insurance":"/health-insurance","/offer":"/offer","/rd-tax-credits":"/rd-tax-credits","/services":"/services","/tax-strategy-book":"/tax-strategy-book","/tax-strategy":"/tax-strategy","/team":"/team","/testimonials":"/testimonials","/wyw":"/wyw","/terms-conditions":"/terms-conditions","/privacy-policy":"/privacy-policy","/earnings-disclaimer":"/earnings-disclaimer","/do-not-sell-or-share":"/do-not-sell-or-share"};
function mapPath(h){var m=h.match(/^([^?#]*)(.*)$/);return (routes[m[1]]||m[1])+m[2]}
function mediaUrl(f){return (window.BLFV6_MEDIA&&window.BLFV6_MEDIA[f])||''}
/* BLF V6 forms: send submissions to the blf-form-proxy Vercel function, which holds the real GHL webhook URL server-side. Shows inline thank-you or error, pushes blf_form_success once. Health insurance: after a successful send, redirect to the booking page once GA4 has had the event (eventCallback) or after a short timeout. */
var BLF_PROXY_URL='https://blf-form-proxy.vercel.app/api/lead';
/* Josh's booking calendar. Old GHL form "Health Insurance Sign Up" (xNnAlofeB1YC9iL7HO7w) redirected here after submit; the short link go.appointmentcore.com/BigLifeFinHealth lands on the same page. */
var BLF_HEALTH_BOOKING_URL='https://go.appointmentcore.com/guest/book/fGzDiv';
var BLF_HEALTH_REDIRECT_TIMEOUT=1200;
var BLF_FETCH_TIMEOUT=12000;
var BLF_FORMS={
contact:{form_name:'blf_contact_form',lead_source:'contact_us',thanks:'Thanks, we got your message. A member of our team will reach out within one business day.',fields:['how_can_we_help','current_financial_stage','message']},
affiliate:{form_name:'blf_affiliate_form',lead_source:'affiliate_program',thanks:'Thanks, we got your referral. A member of our team will reach out within one business day.',fields:['business_name','referrer_name','referrer_email']},
health:{form_name:'blf_health_insurance_form',lead_source:'health_insurance',thanks:'Thanks, we got your request. Taking you to pick a time now.',redirect:BLF_HEALTH_BOOKING_URL,fields:['sms_consent_non_marketing','sms_consent_marketing']}
};
var BLF_FORM_ERROR='Sorry, something went wrong and your message was not sent. Please try again in a moment.';
var BLF_PREVIEW_LABEL='Preview only: this submission was not sent.';
var BLF_COMMON_FIELDS=['form_name','lead_source','page_url','utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','idempotency_key','blf_company_website','first_name','last_name','full_name','email','phone'];
var BLF_FIELD_LIMITS={first_name:120,last_name:120,full_name:120,business_name:120,referrer_name:120,current_financial_stage:120,email:254,referrer_email:254,phone:40,sms_consent_non_marketing:40,sms_consent_marketing:40,message:4000,how_can_we_help:4000,page_url:2000,idempotency_key:80,blf_company_website:200,utm_source:500,utm_medium:500,utm_campaign:500,utm_content:500,utm_term:500,gclid:500};
var BLF_TRACK_KEYS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid'];
var BLF_TRACK_STORE='blf_form_tracking';
function blfReadTracking(){
var saved={};
try{saved=JSON.parse(window.sessionStorage.getItem(BLF_TRACK_STORE)||'{}')||{}}catch(e){saved={}}
try{
var q=new URLSearchParams(window.location.search),changed=false;
BLF_TRACK_KEYS.forEach(function(k){var v=q.get(k);if(v){saved[k]=v.slice(0,500);changed=true}});
if(changed){try{window.sessionStorage.setItem(BLF_TRACK_STORE,JSON.stringify(saved))}catch(e){}}
}catch(e){}
return saved;
}
function blfFormKind(f){
if(f.id==='josh-form')return 'health';
var p=window.location.pathname.toLowerCase();
if(p.indexOf('affiliate')>-1)return 'affiliate';
if(p.indexOf('health-insurance')>-1)return 'health';
if(p.indexOf('contact')>-1)return 'contact';
if(f.querySelector('[name=referrer_email]'))return 'affiliate';
if(f.querySelector('[name=first_name]')&&!f.querySelector('[name=full_name]'))return 'health';
return 'contact';
}
function blfFormStyles(){
if(document.getElementById('blf-v6-form-status-css'))return;
var s=document.createElement('style');s.id='blf-v6-form-status-css';
s.textContent="#blf-v6 .blf-form-status{background:#fff;border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:20px;padding:36px;box-shadow:0 30px 60px rgba(11,31,42,.08);color:var(--body);max-width:100%;overflow-wrap:anywhere}"+
"#blf-v6 .blf-form-status:focus{outline:2px solid var(--teal);outline-offset:3px}"+
"#blf-v6 .blf-form-status .eyebrow{margin-bottom:12px}"+
"#blf-v6 .blf-form-status h3{margin:0 0 8px;color:var(--ink)}"+
"#blf-v6 .blf-form-status p{margin:0;font-size:17px;line-height:1.65;color:var(--body)}"+
"#blf-v6 .blf-form-error{margin:14px 0 0;padding:12px 14px;border:1px solid #E3B8B8;border-left:4px solid #B23A3A;border-radius:10px;background:#FDF4F4;color:#7A1F1F;font-size:15px;line-height:1.5;overflow-wrap:anywhere}"+
"#blf-v6 .blf-form-error:focus{outline:2px solid #B23A3A;outline-offset:2px}"+
"#blf-v6 .form button[disabled]{opacity:.7;cursor:progress;transform:none;box-shadow:none}"+
"#blf-v6 .blf-preview-label{margin:14px 0 0;padding:10px 14px;border:1px dashed var(--gold-deep);border-radius:10px;background:#FBF4E4;color:var(--ink);font-size:14px;font-weight:600}"+
"@media(max-width:560px){#blf-v6 .blf-form-status{padding:24px;border-radius:16px}}";
document.head.appendChild(s);
}
function blfCollect(f,cfg,idKey){
var raw={};
Array.prototype.forEach.call(f.elements,function(el){
if(!el.name||el.disabled)return;
var tag=el.tagName.toLowerCase(),type=(el.type||'').toLowerCase();
if(tag==='button'||type==='submit'||type==='button'||type==='reset'||type==='file')return;
if(type==='checkbox'){raw[el.name]=el.checked?(el.value&&el.value!=='on'?el.value:'yes'):'no';return}
if(type==='radio'){if(el.checked)raw[el.name]=el.value;else if(!(el.name in raw))raw[el.name]='';return}
raw[el.name]=typeof el.value==='string'?el.value.trim():el.value;
});
var consents=f.querySelectorAll('label.consent input[type=checkbox]');
if(consents[0]&&!consents[0].name)raw.sms_consent_non_marketing=consents[0].checked?'yes':'no';
if(consents[1]&&!consents[1].name)raw.sms_consent_marketing=consents[1].checked?'yes':'no';
if('full_name' in raw&&!('first_name' in raw)){
var parts=String(raw.full_name||'').trim().split(/\s+/).filter(Boolean);
raw.first_name=parts.shift()||'';raw.last_name=parts.join(' ');
}else if(!('full_name' in raw)&&('first_name' in raw||'last_name' in raw)){
raw.full_name=[raw.first_name,raw.last_name].filter(Boolean).join(' ');
}
raw.form_name=cfg.form_name;
raw.lead_source=cfg.lead_source;
raw.page_url=window.location.href;
var t=blfReadTracking();
BLF_TRACK_KEYS.forEach(function(k){if(t[k])raw[k]=t[k]});
if(idKey)raw.idempotency_key=idKey;
/* Drop any key the proxy doesn't allow for this form, and enforce the same per-field length limits the proxy enforces, so an over-limit field fails fast in the browser instead of round-tripping. */
var allowed=BLF_COMMON_FIELDS.concat(cfg.fields||[]);
var data={};
allowed.forEach(function(k){if(k in raw)data[k]=raw[k]});
for(var k in data){
var limit=BLF_FIELD_LIMITS[k];
if(limit&&typeof data[k]==='string'&&data[k].length>limit)return null;
}
return data;
}
function blfIsProductionHost(){
var loc=window.location;
if(loc.protocol!=='https:')return false;
if(loc.port!==''&&loc.port!=='443')return false;
return loc.hostname==='biglifefinancial.com'||loc.hostname==='www.biglifefinancial.com';
}
function blfPost(url,data){
if(!blfIsProductionHost()){
console.info('[blf-v6] non-production host, live write skipped');
return Promise.resolve(true);
}
var ctrl=window.AbortController?new AbortController():null;
var timer=ctrl?setTimeout(function(){ctrl.abort()},BLF_FETCH_TIMEOUT):null;
return fetch(url,{method:'POST',mode:'cors',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ctrl?ctrl.signal:undefined}).then(function(r){
if(timer)clearTimeout(timer);
if(!r.ok)throw new Error('HTTP '+r.status);
return true;
},function(err){
if(timer)clearTimeout(timer);
throw err;
});
}
function blfShowError(f,msg){
var box=f.querySelector('.blf-form-error');
if(!box){box=document.createElement('p');box.className='blf-form-error';box.setAttribute('role','alert');box.setAttribute('aria-live','polite');box.setAttribute('tabindex','-1');
var btn=f.querySelector('button[type=submit],button:not([type]),input[type=submit]');
if(btn&&btn.parentNode===f)f.insertBefore(box,btn.nextSibling);else f.appendChild(box);}
box.textContent=msg;box.hidden=false;
try{box.focus({preventScroll:false})}catch(e){box.focus()}
}
function blfShowThanks(f,cfg){
blfFormStyles();
var box=document.createElement('div');
box.className='blf-form-status';box.setAttribute('role','status');box.setAttribute('aria-live','polite');box.setAttribute('tabindex','-1');
box.setAttribute('data-form-name',cfg.form_name);
var eb=document.createElement('span');eb.className='eyebrow';eb.textContent='Thank you';
var p=document.createElement('p');p.textContent=cfg.thanks;
box.appendChild(eb);box.appendChild(p);
if(!blfIsProductionHost()){
var preview=document.createElement('p');preview.className='blf-preview-label';preview.textContent=BLF_PREVIEW_LABEL;
box.appendChild(preview);
}
f.parentNode.insertBefore(box,f.nextSibling);
f.hidden=true;f.style.display='none';
try{box.focus({preventScroll:false})}catch(e){box.focus()}
}
function blfPushSuccess(f,cfg,onEventDone){
if(!blfIsProductionHost())return;
if(f.dataset.blfSuccessPushed)return;
f.dataset.blfSuccessPushed='1';
window.dataLayer=window.dataLayer||[];
var ev={event:'blf_form_success',form_name:cfg.form_name,lead_source:cfg.lead_source};
if(onEventDone){ev.eventCallback=onEventDone;ev.eventTimeout=BLF_HEALTH_REDIRECT_TIMEOUT}
window.dataLayer.push(ev);
}
function blfRedirectOnce(url){
var redirected=false;
return function(){
if(redirected)return;
redirected=true;
window.location.assign(url);
};
}
function blfAddHoneypot(f){
if(f.querySelector('[name=blf_company_website]'))return;
var hp=document.createElement('input');
hp.type='text';hp.name='blf_company_website';hp.setAttribute('autocomplete','off');
hp.setAttribute('tabindex','-1');hp.setAttribute('aria-hidden','true');
hp.style.cssText='position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
f.appendChild(hp);
}
function blfIdempotencyKey(f){
if(!f.dataset.blfIdempotencyKey){
f.dataset.blfIdempotencyKey=(window.crypto&&window.crypto.randomUUID)?window.crypto.randomUUID():('blf-'+Date.now()+'-'+Math.random().toString(36).slice(2));
}
return f.dataset.blfIdempotencyKey;
}
function blfWireForms(blfRoot){
blfReadTracking();
blfRoot.querySelectorAll('form.form').forEach(function(f){
if(f.dataset.blfWired)return;f.dataset.blfWired='1';
var cfg=BLF_FORMS[blfFormKind(f)];
f.setAttribute('data-form-name',cfg.form_name);
blfAddHoneypot(f);
f.addEventListener('submit',function(e){
e.preventDefault();
if(f.dataset.blfSending||f.dataset.blfSent)return;
if(typeof f.checkValidity==='function'&&!f.checkValidity()){if(typeof f.reportValidity==='function')f.reportValidity();return}
var btn=f.querySelector('button[type=submit],button:not([type]),input[type=submit]');
var label=btn?(btn.tagName==='INPUT'?btn.value:btn.textContent):'';
var oldErr=f.querySelector('.blf-form-error');if(oldErr)oldErr.hidden=true;
var data=blfCollect(f,cfg,blfIdempotencyKey(f));
if(!data){blfShowError(f,BLF_FORM_ERROR);return}
f.dataset.blfSending='1';
if(btn){btn.disabled=true;btn.setAttribute('aria-busy','true');if(btn.tagName==='INPUT')btn.value='Sending...';else btn.textContent='Sending...'}
blfPost(BLF_PROXY_URL,data).then(function(){
f.dataset.blfSent='1';
blfShowThanks(f,cfg);
if(cfg.redirect&&blfIsProductionHost()){
var go=blfRedirectOnce(cfg.redirect);
blfPushSuccess(f,cfg,go);
setTimeout(go,BLF_HEALTH_REDIRECT_TIMEOUT);
}else{
blfPushSuccess(f,cfg);
}
}).catch(function(){
blfShowError(f,BLF_FORM_ERROR);
if(btn){btn.disabled=false;btn.removeAttribute('aria-busy');if(btn.tagName==='INPUT')btn.value=label;else btn.textContent=label}
}).then(function(){delete f.dataset.blfSending});
});
});
}
function blfGuardAllForms(){
document.querySelectorAll('form').forEach(function(f){
if(f.dataset.blfGuarded)return;f.dataset.blfGuarded='1';
var method=(f.getAttribute('method')||'').toLowerCase();
if(!method||method==='get')f.setAttribute('method','post');
if(!f.getAttribute('action'))f.setAttribute('action',window.location.pathname);
f.addEventListener('submit',function(e){
if(!f.dataset.blfWired)e.preventDefault();
});
});
}
function init(){
blfGuardAllForms();
var blfRoot=document.getElementById('blf-v6');if(!blfRoot||blfRoot.dataset.designReady)return;blfRoot.dataset.designReady='1';
blfRoot.querySelectorAll('.selector:not(.plain) ol>li').forEach(function(li){li.addEventListener('click',function(){li.parentNode.querySelectorAll(':scope>li').forEach(function(x){x.classList.remove('open')});li.classList.add('open')})});
blfWireForms(blfRoot);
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
