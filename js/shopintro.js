/* Darta home: the header turns solid once the page moves, and the bottom dock (Book, cart, call) appears after the hero.
   The best sellers under the hero are a plain row (tools/build-pages.py, gen:strip): it scrolls with the page, no pinning. */
(()=>{
'use strict';
const {$}=window.DARTA;
const hero=$('#heroCopy'),hdr=$('#hdr'),dock=$('#dock');
if(!hero)return;
let raf=0;
function draw(){
  raf=0;
  hdr&&hdr.classList.toggle('solid',scrollY>8);
  dock&&dock.classList.toggle('show',hero.getBoundingClientRect().bottom<innerHeight*.5);
}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(draw)},{passive:true});
draw();
})();
