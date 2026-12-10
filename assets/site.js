(function(){
  var nav=document.getElementById('nav'),mb=document.getElementById('mb'),mn=document.getElementById('mnav');
  if(nav)addEventListener('scroll',function(){nav.classList.toggle('scrolled',scrollY>8)},{passive:true});
  if(mb&&mn){mb.addEventListener('click',function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
    mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open')})});}
  function showAll(){document.documentElement.classList.remove('js')}
  if(!window.gsap||!window.ScrollTrigger){showAll();return}
  gsap.registerPlugin(ScrollTrigger);
  var $=function(s){return document.querySelector(s)},$$=function(s){return gsap.utils.toArray(s)};
  var mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: reduce)",function(){showAll()});
  mm.add("(prefers-reduced-motion: no-preference)",function(){
    gsap.defaults({ease:"power3.out",duration:.9});
    // home hero
    if($(".hero h1 .l")){
      var tl=gsap.timeline({delay:.1});
      tl.from(".hero h1 .l>span",{yPercent:110,duration:1.1,stagger:.12,ease:"power4.out"})
        .from("[data-h]",{y:20,autoAlpha:0,stagger:.1},"-=.6")
        .from("[data-hm]",{clipPath:"inset(12% 12% 12% 12% round 24px)",autoAlpha:0,duration:1.3,ease:"power3.inOut"},0.15)
        .from(".hero-badge",{y:20,autoAlpha:0},"-=.5");
    }
    // inner page hero
    if($(".phero")){
      gsap.from(".phero [data-ph]",{y:26,autoAlpha:0,stagger:.12,duration:1,delay:.1});
    }
    $$(".par").forEach(function(img){
      gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
    });
    if($(".cta-bg"))gsap.fromTo(".cta-bg",{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:".cta",start:"top bottom",end:"bottom top",scrub:true}});
    $$("[data-r]").forEach(function(el){
      gsap.fromTo(el,{y:28,autoAlpha:0},{y:0,autoAlpha:1,scrollTrigger:{trigger:el,start:"top 88%",once:true}});
    });
    $$(".cards3,.cmp,.svcs,.people,.grid2,.grid3,.grid4,.people2,.gallery").forEach(function(g){
      var kids=g.querySelectorAll(":scope > [data-c]"); if(!kids.length)return;
      gsap.fromTo(kids,{y:40,autoAlpha:0},{y:0,autoAlpha:1,stagger:.1,scrollTrigger:{trigger:g,start:"top 85%",once:true}});
    });
    if($(".beats"))gsap.from("[data-b]",{x:-16,autoAlpha:0,stagger:.14,duration:.7,scrollTrigger:{trigger:".beats",start:"top 80%",once:true}});
    $$("ul.checks").forEach(function(u){
      gsap.from(u.querySelectorAll("li"),{y:16,autoAlpha:0,stagger:.07,duration:.6,scrollTrigger:{trigger:u,start:"top 85%",once:true}});
    });
    if($("[data-line]"))gsap.from("[data-line]",{scaleX:0,duration:1.4,ease:"power2.inOut",scrollTrigger:{trigger:".gap",start:"top 75%",once:true}});
    if($("#bookimg"))gsap.fromTo("#bookimg",{rotate:-3,y:30},{rotate:0,y:0,ease:"none",scrollTrigger:{trigger:".book",start:"top bottom",end:"center center",scrub:true}});
    $$("[data-count]").forEach(function(el){
      var end=parseFloat(el.dataset.count),dec=+(el.dataset.dec||0),pre=el.dataset.pre||"",suf=el.dataset.suf||"",o={v:0};
      gsap.to(o,{v:end,duration:1.8,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 90%",once:true},
        onUpdate:function(){var n=o.v.toFixed(dec);if(el.hasAttribute("data-comma"))n=Math.round(o.v).toLocaleString("en-US");el.textContent=pre+n+suf}});
    });
    // refresh after images load
    addEventListener("load",function(){ScrollTrigger.refresh()});
  });
})();
