/* Darta home, first scroll: the hero copy steps back and the products slide in from the right, then pass one by one while
   the section is pinned (vertical scroll -> sideways move, 1:1). The row itself is static HTML (tools/build-pages.py, gen:strip),
   so with no script or with reduced motion it is a plain row you can swipe. Also keeps the header and the dock in step. */
(()=>{
'use strict';
const D=window.DARTA,{$,$$}=D;
const root=document.documentElement,journey=$('#journey'),row=$('#siRow'),hero=$('#heroCopy'),pic=$('#heroPic'),head=$('.si-head'),hdr=$('#hdr'),dock=$('#dock');
if(!journey||!row||!hero)return;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const items=$$('.si-p',row);
const live=root.classList.contains('gl');   // set before first paint by the inline script; off with reduced motion

let start=0,end=0,centers=[],raf=0;
function measure(){
  const w=innerWidth;
  start=w*1.02;                                     // the row waits just off the right edge: the salon photo stands beside the hero copy
  end=Math.min(0,w-row.scrollWidth-w*.08);          // the last tile ("Vai allo shop") ends near the right edge
  centers=items.map(li=>li.offsetLeft+li.offsetWidth/2);
  journey.style.height=live?`${Math.round(innerHeight+(start-end)*1.15)}px`:'';
  draw();
}
function draw(){
  raf=0;
  const r=journey.getBoundingClientRect(),travel=Math.max(1,r.height-innerHeight);
  const p=cl(-r.top/travel,0,1);
  hdr&&hdr.classList.toggle('solid',scrollY>8);
  dock&&dock.classList.toggle('show',-r.top>innerHeight*.5);
  if(!live)return;
  const h=cl(p/.22,0,1);                            // the hero leaves over the first fifth of the scroll
  hero.style.opacity=(1-h).toFixed(3);
  hero.style.transform=`translate3d(${(-h*8).toFixed(2)}vw,0,0)`;
  hero.style.visibility=h>.99?'hidden':'visible';
  if(pic){pic.style.opacity=(1-h).toFixed(3);pic.style.transform=`scale(${(1+h*.06).toFixed(3)})`}   // the salon recedes as the products arrive
  if(head)head.classList.toggle('on',h>.5);
  const x=start+(end-start)*cl(p/.88,0,1);         // the row arrives a little early and rests on the last tile
  row.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;
  const mid=innerWidth/2-x;                         // the screen's centre, in row coordinates
  let best=0;centers.forEach((c,i)=>{if(Math.abs(c-mid)<Math.abs(centers[best]-mid))best=i});
  items.forEach((li,i)=>li.classList.toggle('on',i===best&&h>.5));
}
const ask=()=>{if(!raf)raf=requestAnimationFrame(draw)};
// keyboard: a product reached with Tab is scrolled to the centre, so the focused link is never off-screen in the pinned row
row.addEventListener('focusin',e=>{
  const i=items.findIndex(li=>li.contains(e.target));if(!live||i<0)return;
  const q=cl((innerWidth/2-centers[i]-start)/(end-start),0,1)*.88,travel=journey.offsetHeight-innerHeight;
  scrollTo({top:journey.offsetTop+q*travel,behavior:'instant'});
});
if(live)root.classList.add('si-live');
addEventListener('scroll',ask,{passive:true});
addEventListener('resize',measure);
addEventListener('load',measure);                   // the cutouts give the row its final width
measure();
})();
