/* Big Life Financial inner pages for GHL Custom JS/HTML blocks.
   Port of blf-site-v1 assets/site.js + desk.js + the Tax Strategy inline scripts, scoped to #blf-page. */
(function(){
  var root=document.getElementById('blf-page');
  if(!root||root.__blfInit)return;
  root.__blfInit=true;
  root.classList.add('blf-js');
  var $$=function(s,r){return Array.prototype.slice.call((r||root).querySelectorAll(s))};
  var one=function(s,r){return (r||root).querySelector(s)};

  function navInit(){
    var nav=one('#blf-nav'),mb=one('#blf-mb'),mn=one('#blf-mnav');
    if(nav){var onScroll=function(){nav.classList.toggle('scrolled',(window.pageYOffset||document.documentElement.scrollTop||0)>8)};
      window.addEventListener('scroll',onScroll,{passive:true});onScroll();}
    if(mb&&mn){
      mb.addEventListener('click',function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
      $$('a',mn).forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');mb.setAttribute('aria-expanded','false')})});
    }
    // smooth in-page anchors (replaces html{scroll-behavior:smooth}); delegated so desk.js ghost links work too
    root.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href^="#blf-"]');
      if(!a||e.defaultPrevented)return;
      var t=one(a.getAttribute('href'));if(!t)return;
      e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }

  /* desk.js: desktop-only landing layout helpers. Mobile DOM is never touched. */
  function desk(){
    if(!window.matchMedia||!matchMedia('(min-width:1024px)').matches)return;
    var b=root; if(!b.classList.contains('lp'))return;
    if(one('main.tx'))return;
    var main=one('main'); if(!main)return;
    var isH=function(el){return /^H[1-4]$/.test(el.tagName)};
    var btns=$$('main a.btn'); var prim=btns[0]||one('header a.btn');
    var hero=one('.phero');
    var emb=main.querySelector('.embed iframe:not([src*="vimeo"])'), embSec=emb&&emb.closest('section');
    if(embSec){embSec.id=embSec.id||'blf-book';embSec.classList.add('d-form');}
    function ghost(a,cls,href,label){var x=document.createElement('a');x.className=cls;x.href=href;
      if(a&&a.target){x.target=a.target;x.rel='noopener'}x.setAttribute('data-label',label);x.setAttribute('aria-label',label);x.setAttribute('aria-hidden','true');x.tabIndex=-1;return x}
    var lbl=function(a){return a.textContent.replace(/\s+/g,' ').trim()};
    if(hero&&!hero.querySelector('.ctas')&&!b.classList.contains('legal')){
      var w=hero.querySelector('.wrap'),d=document.createElement('div');d.className='ctas d-ghost';
      var src=prim, href=prim&&prim.getAttribute('href'), L=prim&&lbl(prim);
      if(embSec){var h=embSec.querySelector('h2');if(h){href='#'+embSec.id;L=lbl(h);src=null}}
      if(L){d.appendChild(ghost(src,'btn btn-xl',href,L));w.insertBefore(d,w.querySelector('.dsk-img'));}
    }
    if(hero){$$('.ctas .btn',hero).forEach(function(a){a.classList.add('btn-xl')});}
    if(prim&&!b.classList.contains('legal')){
      var bar=document.createElement('div');bar.className='d-stick';bar.setAttribute('aria-hidden','true');
      var t=hero&&hero.querySelector('h1');
      if(t){var s=document.createElement('span');s.className='d-stick-t';s.setAttribute('data-label',t.textContent.replace(/\s+/g,' ').trim());bar.appendChild(s)}
      bar.appendChild(ghost(prim,'btn',prim.getAttribute('href'),lbl(prim)));
      root.appendChild(bar);
      var io=new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)});
      if(hero)io.observe(hero);
      if(embSec){new IntersectionObserver(function(e){bar.classList.toggle('hide',e[0].isIntersecting)}).observe(embSec)}
    }
    var secs=$$(':scope > section',main);
    secs.forEach(function(sec){
      $$('.flow.c',sec).forEach(function(f){
        if(f.closest('.card'))return;
        var kids=Array.prototype.slice.call(f.children);
        var heads=0;while(heads<kids.length&&isH(kids[heads]))heads++;
        var body=kids.length-heads;
        var onlyCta=kids.every(function(k){return k.classList.contains('ctas')||k.tagName==='P'&&k.textContent.length<60&&kids.length<=2});
        if(f.querySelector('.embed')){f.classList.add('d-wide');return}
        if(onlyCta){f.classList.add('d-ctaonly');return}
        if(heads>0&&body>=2){f.classList.add('d-split');
          var hw=document.createElement('div');hw.className='d-head';f.insertBefore(hw,kids[0]);
          for(var j=0;j<heads;j++)hw.appendChild(kids[j]);
          var bw=document.createElement('div');bw.className='d-body';f.appendChild(bw);
          for(var j=heads;j<kids.length;j++)bw.appendChild(kids[j]);
        } else f.classList.add('d-left');
      });
      $$('ul.checks',sec).forEach(function(u){var n=u.children.length;if(n>=4&&!u.closest('.card'))u.classList.add('d-grid');if(n>=6)u.classList.add('d-grid3')});
    });
    var cfg=[];try{cfg=JSON.parse(root.getAttribute('data-desk-groups')||'[]')}catch(e){}
    cfg.forEach(function(c){var sec=secs[c.s];if(!sec)return;var f=sec.querySelector(c.sel||'.flow');if(!f)return;
      if(c.unwrap){var bw=f.querySelector('.d-body');if(bw){f=bw}}
      var kids=Array.prototype.slice.call(f.children);var from=c.from||0,cnt=c.count||(kids.length-from);
      var g=document.createElement('div');g.className='d-cards c'+c.cols;f.insertBefore(g,kids[from]);
      for(var i=0;i<cnt;i+=c.size){var cd=document.createElement('div');cd.className='d-card '+(c.cls||'');kids.slice(from+i,from+i+c.size).forEach(function(k){cd.appendChild(k)});g.appendChild(cd)}
    });
    var last=secs[secs.length-1];
    if(last&&!b.classList.contains('legal')){last.classList.add('d-final');if(!/dk-navy|dk-teal/.test(last.className)&&!last.classList.contains('d-form'))last.classList.add('dk-navy','d-made')}
    b.classList.add('d-ready');
    if(window.ScrollTrigger)setTimeout(function(){window.ScrollTrigger.refresh()},300);
  }

  /* Only activate an embedded iframe (copy data-src into src) on the production host, over https, default port. Non-production hosts leave src unset so the embedded booking/lead tool is never reachable from a preview. */
  function isProductionHost(){
    if(location.protocol!=='https:')return false;
    if(location.port!==''&&location.port!=='443')return false;
    return location.hostname==='biglifefinancial.com'||location.hostname==='www.biglifefinancial.com';
  }
  function activate(el){if(el&&!el.getAttribute('src')&&isProductionHost())el.src=el.getAttribute('data-src')}

  /* Tax Strategy page: desktop layout (main.tx) at >=768px, mobile layout (main.mob) below. */
  function tax(){
    var txm=one('main.tx'); if(!txm)return;
    var mq=matchMedia("(min-width:768px)"),done=false;
    function init(){if(done||!mq.matches)return;done=true;var fr=one('.tx-form iframe');activate(fr);
      var s=one('#blf-txs'),h=one('.tx-hero'),f=one('.tx-form'),fv=true,hv=true;if(!s||!h||!f)return;
      function u(){s.classList.toggle('on',!hv&&!fv)}
      var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.target===h)hv=x.isIntersecting;else fv=x.isIntersecting});u()});o.observe(h);o.observe(f);
      $$('.tx a[href="#blf-book"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();f.scrollIntoView({behavior:'smooth',block:'center'})})})}
    init();mq.addEventListener?mq.addEventListener('change',init):mq.addListener(init);
    /* only one Zoom scheduler embed may be live at a time; two instances on one page leave the visible one blank */
    var m=one('#blf-mobook'),d=one('.tx-form iframe');
    function sync(){if(!m||!d)return;if(mq.matches){if(m.getAttribute('src'))m.removeAttribute('src');activate(d)}else{if(d.getAttribute('src'))d.removeAttribute('src');activate(m)}}
    sync();mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync);
  }

  /* site.js animations (GSAP + ScrollTrigger) */
  function anim(){
    function showAll(){root.classList.remove('blf-js')}
    if(!window.gsap||!window.ScrollTrigger){showAll();return}
    var gsap=window.gsap,ScrollTrigger=window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    var q=gsap.utils.selector(root);
    var $=function(s){return q(s)[0]||null};
    var mm=gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)",function(){showAll()});
    mm.add("(prefers-reduced-motion: no-preference)",function(){
      gsap.defaults({ease:"power3.out",duration:.9});
      if($(".phero"))gsap.from(q(".phero [data-ph]"),{y:26,autoAlpha:0,stagger:.12,duration:1,delay:.1});
      q(".par").forEach(function(img){
        gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
      });
      if($(".cta-bg"))gsap.fromTo($(".cta-bg"),{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:$(".cta"),start:"top bottom",end:"bottom top",scrub:true}});
      q("[data-r]").forEach(function(el){
        gsap.fromTo(el,{y:28,autoAlpha:0},{y:0,autoAlpha:1,scrollTrigger:{trigger:el,start:"top 88%",once:true}});
      });
      q(".cards3,.cmp,.svcs,.people,.grid2,.grid3,.grid4,.people2,.gallery").forEach(function(g){
        var kids=g.querySelectorAll(":scope > [data-c]"); if(!kids.length)return;
        gsap.fromTo(kids,{y:40,autoAlpha:0},{y:0,autoAlpha:1,stagger:.1,scrollTrigger:{trigger:g,start:"top 85%",once:true}});
      });
      if($(".beats"))gsap.from(q("[data-b]"),{x:-16,autoAlpha:0,stagger:.14,duration:.7,scrollTrigger:{trigger:$(".beats"),start:"top 80%",once:true}});
      q("ul.checks").forEach(function(u){
        gsap.from(u.querySelectorAll("li"),{y:16,autoAlpha:0,stagger:.07,duration:.6,scrollTrigger:{trigger:u,start:"top 85%",once:true}});
      });
      if($("[data-line]"))gsap.from($("[data-line]"),{scaleX:0,duration:1.4,ease:"power2.inOut",scrollTrigger:{trigger:$(".gap"),start:"top 75%",once:true}});
      q("[data-count]").forEach(function(el){
        var end=parseFloat(el.dataset.count),dec=+(el.dataset.dec||0),pre=el.dataset.pre||"",suf=el.dataset.suf||"",o={v:0};
        gsap.to(o,{v:end,duration:1.8,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 90%",once:true},
          onUpdate:function(){var n=o.v.toFixed(dec);if(el.hasAttribute("data-comma"))n=Math.round(o.v).toLocaleString("en-US");el.textContent=pre+n+suf}});
      });
      var rf=function(){ScrollTrigger.refresh()},t;
      var deb=function(){clearTimeout(t);t=setTimeout(rf,150)};
      $$("img").forEach(function(im){if(!im.complete)im.addEventListener("load",deb)});
      if(document.readyState==="complete")deb();else window.addEventListener("load",rf);
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(deb);
    });
  }

  function start(){
    navInit();
    try{desk()}catch(e){if(window.console)console.warn('blf desk',e)}
    try{tax()}catch(e){if(window.console)console.warn('blf tax',e)}
    var tries=0;
    (function wait(){
      if(window.gsap&&window.ScrollTrigger)return anim();
      if(++tries>100)return anim(); // ~10s, anim() falls back to showing all content
      setTimeout(wait,100);
    })();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
