/* Desktop-only landing layout helpers. Mobile DOM is never touched. */
(function(){
  if(!window.matchMedia||!matchMedia('(min-width:1024px)').matches)return;
  var b=document.body; if(!b.classList.contains('lp'))return;
  if(document.querySelector('main.tx'))return; // page ships its own desktop layout (tax-strategy)
  var main=document.querySelector('main'); if(!main)return;
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var isH=function(el){return /^H[1-4]$/.test(el.tagName)};
  // primary CTA: first real button in main, else header button
  var btns=$$('main a.btn'); var prim=btns[0]||document.querySelector('header a.btn');
  var hero=document.querySelector('.phero');
  // form / embed signposting
  var emb=main.querySelector('.embed iframe:not([src*="vimeo"])'), embSec=emb&&emb.closest('section');
  if(embSec){embSec.id=embSec.id||'book';embSec.classList.add('d-form');}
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
  // sticky CTA bar
  if(prim&&!b.classList.contains('legal')){
    var bar=document.createElement('div');bar.className='d-stick';bar.setAttribute('aria-hidden','true');
    var t=hero&&hero.querySelector('h1');
    if(t){var s=document.createElement('span');s.className='d-stick-t';s.setAttribute('data-label',t.textContent.replace(/\s+/g,' ').trim());bar.appendChild(s)}
    bar.appendChild(ghost(prim,'btn',prim.getAttribute('href'),lbl(prim)));
    document.body.appendChild(bar);
    var io=new IntersectionObserver(function(e){bar.classList.toggle('on',!e[0].isIntersecting)});
    if(hero)io.observe(hero);
    if(embSec){new IntersectionObserver(function(e){bar.classList.toggle('hide',e[0].isIntersecting)}).observe(embSec)}
  }
  // section classification
  var secs=$$(':scope > section',main);
  secs.forEach(function(sec,i){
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
  // grouping helper: wrap runs of N <p> into cards
  function group(f,start,size,cls,cols){
    var kids=Array.prototype.slice.call(f.children).slice(start);var g=document.createElement('div');g.className='d-cards c'+cols;
    f.insertBefore(g,kids[0]);
    for(var i=0;i<kids.length;i+=size){var c=document.createElement('div');c.className='d-card '+cls;
      kids.slice(i,i+size).forEach(function(k){c.appendChild(k)});g.appendChild(c)}
  }
  var cfg=window.DESK_GROUPS||[];
  cfg.forEach(function(c){var sec=secs[c.s];if(!sec)return;var f=sec.querySelector(c.sel||'.flow');if(!f)return;
    if(c.unwrap){var bw=f.querySelector('.d-body');if(bw){f=bw}}
    var kids=Array.prototype.slice.call(f.children);var from=c.from||0,cnt=c.count||(kids.length-from);
    var tail=kids.slice(from+cnt);var g=document.createElement('div');g.className='d-cards c'+c.cols;f.insertBefore(g,kids[from]);
    for(var i=0;i<cnt;i+=c.size){var cd=document.createElement('div');cd.className='d-card '+(c.cls||'');kids.slice(from+i,from+i+c.size).forEach(function(k){cd.appendChild(k)});g.appendChild(cd)}
  });
  // last section becomes a conversion band
  var last=secs[secs.length-1];
  if(last&&!b.classList.contains('legal')){last.classList.add('d-final');if(!/dk-navy|dk-teal/.test(last.className)&&!last.classList.contains('d-form'))last.classList.add('dk-navy','d-made')}
  b.classList.add('d-ready');
  if(window.ScrollTrigger)setTimeout(function(){ScrollTrigger.refresh()},300);
})();
