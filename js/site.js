// site.js: behaviour shared by the whole page. Animations live in motion.js
$(function(){
 // Highlight the menu link of the section in view
 const links=$('.menu a[href^="#"]');
 const seen=new IntersectionObserver(list=>list.forEach(e=>{
  if(!e.isIntersecting)return;
  links.removeClass('active').removeAttr('aria-current').filter('[href="#'+e.target.id+'"]').addClass('active').attr('aria-current','true');
  $(document).trigger('menu:change');
 }),{rootMargin:'-45% 0px -50% 0px'});
 $('main section[id],footer[id]').each((i,el)=>seen.observe(el));

 // Close the mobile menu after choosing a section, then go there
 $('#mobile').on('click','a[href^="#"]',function(e){
  e.preventDefault();const to=$(this).attr('href');
  $('#mobile').one('hidden.bs.offcanvas',()=>document.querySelector(to).scrollIntoView());
  bootstrap.Offcanvas.getInstance('#mobile').hide();
 });
 $(window).on('scroll',()=>{$('.totop').toggleClass('on',scrollY>innerHeight);$('.top').toggleClass('stuck',scrollY>30)}).trigger('scroll');

 // Playground filters
 $('.filters').on('click','button',function(){
  const f=$(this).data('filter'),$all=$('.piece'),motion=window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  $(this).attr('aria-pressed',true).siblings().attr('aria-pressed',false);
  const swap=()=>{
   $all.each(function(){$(this).toggleClass('off',f!=='all'&&!$(this).data('cats').split(' ').includes(f))});
   $('#count').text($all.not('.off').length+' pieces shown');
   if(window.ScrollTrigger)ScrollTrigger.refresh();
  };
  if(!motion)return swap();
  gsap.killTweensOf($all.toArray());
  gsap.to($all.toArray(),{opacity:0,scale:.94,duration:.2,onComplete(){
   swap();gsap.fromTo($all.not('.off').toArray(),{opacity:0,scale:.9,y:30},{opacity:1,scale:1,y:0,duration:.6,ease:'expo.out',stagger:.05,clearProps:'transform'});
  }});
 });

 // Playground viewer with previous and next
 let at=0;const shown=()=>$('.piece').not('.off');
 function show(i){
  const $s=shown();at=(i+$s.length)%$s.length;const $p=$s.eq(at),$i=$p.find('img');
  $('#lb-img').attr({src:$i.attr('src'),alt:$i.attr('alt'),width:$i.attr('width'),height:$i.attr('height')});
  $('#lb-title').text($p.data('title'));$('#lb-text').text($p.data('text'));$('#lb-at').text((at+1)+' of '+$s.length);
 }
 $('.gallery').on('click','.piece button',function(){show(shown().index($(this).closest('.piece')));bootstrap.Modal.getOrCreateInstance('#lightbox').show()});
 $('#lb-prev').on('click',()=>show(at-1));$('#lb-next').on('click',()=>show(at+1));
 $('#lightbox').on('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});

 // Copy email
 $('.copy').on('click',function(){
  const $b=$(this),say=t=>{$b.find('span').text(t);setTimeout(()=>$b.find('span').text('Copy email'),2200)};
  (navigator.clipboard?navigator.clipboard.writeText($b.data('copy')):Promise.reject()).then(()=>say('Copied'),()=>say('Select and copy it'));
 });
});
