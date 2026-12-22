// motion.js: hero screens, role demo, playground canvas and scroll animations
$(function(){
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------- Sliding marker behind the active menu link ---------- */
$('.bar .menu').append('<li class="blob" aria-hidden="true"></li>');
const mark=()=>{const a=$('.bar .menu a.active')[0];if(a)$('.blob').css({width:a.offsetWidth,transform:`translateX(${a.parentElement.offsetLeft+a.offsetLeft*(a.offsetParent===a.parentElement)}px)`})};
$(document).on('menu:change',mark);$(window).on('resize',mark);document.fonts.ready.then(mark);

/* ---------- Hero screens: side screens swap to the middle, the middle one opens its case study ---------- */
const $scr=$('.scr');let at=0,timer;
function show(i){at=i;$scr.each((n,b)=>{const p='clr'[(n-i+3)%3];$(b).removeClass('c l r').addClass(p).attr('aria-label',(p==='c'?'Open case study: ':'Show ')+$(b).data('name'))});$('#now-on').text($scr.eq(i).data('name'))}
const stop=()=>clearInterval(timer),play=()=>{stop();if(!still)timer=setInterval(()=>document.hidden||show((at+1)%3),4600)};
$scr.on('click',function(){const i=$scr.index(this);if(i===at)bootstrap.Modal.getOrCreateInstance('#case-'+$(this).data('k')).show();else show(i)});
$('#scene').on('mouseenter focusin',stop).on('mouseleave focusout',play);show(0);play();

/* ---------- About: the same booking seen through three roles ---------- */
const seen=['A traveller can use 2 of 5 actions.','An agent can use 3 of 5 actions.','An admin can use all 5 actions.'];
$('.who button').on('click',function(){const r=String($(this).data('role'));$('.who button').attr('aria-pressed',false);$(this).attr('aria-pressed',true);$('.slip').css('transform',`translateX(${r*100}%)`);$('.demo-n').text(seen[r]);
 $('.rights li').each((n,l)=>{const ok=String($(l).data('for')).includes(r),was=!$(l).hasClass('no');$(l).toggleClass('no',!ok).children('i').attr('class','bi bi-'+(ok?'check-lg':'lock'));$(l).find('.state').text(ok?'Allowed':'Locked');
  if(ok!==was&&!still&&window.gsap)gsap.fromTo($(l).children('i')[0],{scale:.3,rotation:ok?-90:0},{scale:1,rotation:0,duration:.8,delay:n*.05,ease:'back.out(2.4)'})});
 if(!still&&window.gsap)gsap.fromTo('.jet',{x:8,y:42,rotation:-32},{keyframes:[{x:54,y:20,rotation:-20},{x:100,y:12,rotation:0}],duration:.9,ease:'power2.out'})});

/* ---------- Playground canvas: drag in any direction ---------- */
const $h=$('.canvas-hold'),spots=[[90,70,330],[520,40,470],[1090,90,360],[1540,50,520],[600,430,360],[1060,560,500],[1660,470,380],[170,560,350],[600,890,470]];
$('.view').on('click',function(){const open=!$h.hasClass('open');
 if(window.gsap)gsap.killTweensOf('.piece,.piece .pic');$('.piece,.piece .pic').removeAttr('style');
 $(this).attr('aria-pressed',open).find('span').text(open?'Back to grid':'Open canvas');$h.toggleClass('open',open).toggleClass('wrap',!open).attr('tabindex',open?0:null);
 if(open){$('.piece').each((i,p)=>$(p).css({left:spots[i][0],top:spots[i][1],width:spots[i][2]}));$h.scrollLeft((2300-innerWidth)/2).scrollTop(160);
  if(!still&&window.gsap)gsap.from('.piece',{scale:.5,opacity:0,rotation:()=>gsap.utils.random(-14,14),duration:.9,stagger:.05,ease:'back.out(1.5)'})}
 if(window.ScrollTrigger)ScrollTrigger.refresh()});
let d=null,moved=false;
$h.on('pointerdown',e=>{if($h.hasClass('open')&&e.pointerType==='mouse'){d=[e.clientX,e.clientY,$h.scrollLeft(),$h.scrollTop()];moved=false}});
$(window).on('pointermove',e=>{if(!d)return;const x=e.clientX-d[0],y=e.clientY-d[1];if(Math.hypot(x,y)>6){moved=true;$h.addClass('drag')}$h.scrollLeft(d[2]-x).scrollTop(d[3]-y)}).on('pointerup',()=>{d=null;$h.removeClass('drag')});
$h[0].addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);$h.on('dragstart',e=>e.preventDefault());

/* ---------- How I work: one step open at a time ---------- */
const $step=$('.step');let step=0,flow=null;
function open(i){if(i===step)return;step=i;$step.removeClass('on').eq(i).addClass('on');$step.children('button').attr('aria-expanded',false).eq(i).attr('aria-expanded',true);
 if(!still&&window.gsap)gsap.from($step.eq(i).find('.viz').find('pre span,.v-pair>*,.v-menus li,.pt,.v-trip>*,.v-req,.big,.chunks span,.note,.v-live li').toArray(),{y:26,opacity:0,scale:.92,duration:.6,stagger:.045,ease:'back.out(1.6)',clearProps:'all'})}
$step.children('button').on('click',function(){const i=$step.index(this.parentElement);if(flow)scrollTo({top:flow.at(i),behavior:'smooth'});else open(i)});

if(still||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
const on=(t,s='top 84%')=>({trigger:t,start:s});

/* ---------- Hero ---------- */
gsap.timeline({defaults:{ease:'expo.out'}}).from('.panel',{clipPath:'inset(12% 8% 30% 8% round 60px)',duration:1.5,clearProps:'clipPath'}).from('.ln>span',{yPercent:115,duration:1.3,stagger:.1},.25).from('.lead-in,.hero .btns,.mods',{y:30,opacity:0,duration:1,stagger:.1},.65).from('.wall',{y:120,z:-700,opacity:0,duration:1.7},.35).from('.me',{yPercent:40,opacity:0,duration:1.5},.5).from('.now-on',{scale:0,duration:.9,ease:'back.out(2)'},1.3).from('.bar>*',{y:-60,duration:.9,stagger:.07,clearProps:'all'},.3);
gsap.to('.scene',{yPercent:9,ease:'none',scrollTrigger:{trigger:'.panel',start:'top top',end:'bottom top',scrub:true}});
if(fine){const q=(t,p,d)=>gsap.quickTo(t,p,{duration:d,ease:'power3'}),ry=q('.wall','rotationY',.9),rx=q('.wall','rotationX',.9),mx=q('.me','x',1.1),gx=q('.glow','x',1.4);
 $('.panel').on('mousemove',function(e){const r=this.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ry(x*13);rx(-y*8);mx(x*-22);gx(x*70)}).on('mouseleave',()=>{ry(0);rx(0);mx(0);gx(0)})}

/* ---------- Ribbon speeds up with the scroll ---------- */
const run=gsap.fromTo('.run',{xPercent:0},{xPercent:-33.333,duration:34,ease:'none',repeat:-1});
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>gsap.to(run,{timeScale:1+Math.min(Math.abs(s.getVelocity())/500,5),duration:.2,overwrite:true,onComplete:()=>gsap.to(run,{timeScale:1,duration:1.2})})});

/* ---------- About ---------- */
const st=$('.story');st.html(st.text().split(' ').map(w=>`<span class="w">${w}</span>`).join(' '));
gsap.from('.w',{opacity:.2,stagger:.05,ease:'none',scrollTrigger:{trigger:'.story',start:'top 86%',end:'bottom 62%',scrub:true}});
gsap.from('.demo',{y:120,rotation:3,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:on('.demo')});
gsap.from('.rights li',{x:50,opacity:0,duration:.9,stagger:.08,ease:'expo.out',scrollTrigger:on('.pass','top 74%')});
gsap.fromTo('.path li',{clipPath:'inset(-14px 100% -4px -14px)'},{clipPath:'inset(-14px -14px -4px -14px)',duration:1.2,stagger:.25,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:on('.path')});

/* ---------- Work: cards stack and shrink back ---------- */
gsap.matchMedia().add('(min-width:901px)',()=>{const c=gsap.utils.toArray('.proj');c.forEach((p,i)=>{if(i<c.length-1)gsap.to(p.firstElementChild,{scale:.9,rotation:i%2?1.2:-1.2,ease:'none',scrollTrigger:{trigger:c[i+1],start:'top bottom',end:'top 92px',scrub:true}})})});
gsap.utils.toArray('.proj-pic').forEach(p=>gsap.from(p,{y:110,rotation:4,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:on(p.closest('.proj'),'top 66%')}));

/* ---------- The rest ---------- */
gsap.from('.play .huge',{xPercent:22,ease:'none',scrollTrigger:{trigger:'.play',start:'top bottom',end:'top 10%',scrub:.6}});
gsap.utils.toArray('.piece').forEach((p,i)=>gsap.from(p,{y:130,rotation:i%2?5:-5,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:on(p,'top 98%')}));
gsap.from('.rail i',{scaleY:0,ease:'none',scrollTrigger:{trigger:'.jobs',start:'top 65%',end:'bottom 65%',scrub:.4}});
gsap.utils.toArray('.job').forEach(j=>gsap.from(j.children,{y:70,opacity:0,duration:1,stagger:.1,ease:'expo.out',scrollTrigger:on(j)}));
gsap.utils.toArray('.bento>li').forEach((b,i)=>{gsap.from(b,{y:110,scale:.88,opacity:0,duration:1.1,ease:'expo.out',delay:i%2*.1,scrollTrigger:on(b,'top 94%')});$(b).on('mouseenter',()=>gsap.fromTo(b.querySelector('i'),{rotation:-25,scale:1.4},{rotation:0,scale:1,duration:1.1,ease:'elastic.out(1,.35)'}))});
gsap.matchMedia().add('(min-width:901px) and (min-height:680px)',()=>{$('.track').addClass('long');const line=()=>Math.max(84,innerHeight/2-260),track=$('.track')[0];
 flow={at:i=>scrollY+track.getBoundingClientRect().top-line()+2400*(i+.5)/6,active(){const r=track.getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.4}};
 const follow=()=>{if(flow.active())open(Math.max(0,Math.min(5,Math.floor((line()-track.getBoundingClientRect().top)/400))))};
 addEventListener('scroll',follow,{passive:true});ScrollTrigger.refresh();return()=>{flow=null;removeEventListener('scroll',follow);$('.track').removeClass('long')}});
gsap.from('.plate',{clipPath:'inset(18% 12% 18% 12% round 40px)',ease:'none',scrollTrigger:{trigger:'.steps',start:'top 85%',end:'top 20%',scrub:.4}});
gsap.from('.ticket',{y:190,rotation:-5,ease:'none',scrollTrigger:{trigger:'.end',start:'top 85%',end:'bottom bottom+=40',scrub:.6}});
gsap.fromTo('.jet2',{x:8,y:60,rotation:-34},{keyframes:[{x:80,y:25,rotation:-18},{x:150,y:13,rotation:0},{x:220,y:25,rotation:18},{x:284,y:54,rotation:32}],ease:'none',duration:5,repeat:-1,repeatDelay:.6,scrollTrigger:on('.ticket','top 90%')});
if(fine){
 $('.mag').on('mousemove',function(e){const r=this.getBoundingClientRect();gsap.to(this,{x:(e.clientX-r.left-r.width/2)*.28,y:(e.clientY-r.top-r.height/2)*.36,duration:.4})}).on('mouseleave',function(){gsap.to(this,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'})});
 const x=gsap.quickTo('.cursor','x',{duration:.35,ease:'power3'}),y=gsap.quickTo('.cursor','y',{duration:.35,ease:'power3'});
 $(window).on('mousemove',e=>{x(e.clientX);y(e.clientY)});
 $('[data-cursor]').on('mouseenter',function(){$('.cursor').text($(this).data('cursor')).addClass('on')}).on('mouseleave click',()=>$('.cursor').removeClass('on'));
}
$(window).on('load',()=>ScrollTrigger.refresh());
});
