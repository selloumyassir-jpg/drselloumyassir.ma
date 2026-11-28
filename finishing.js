(()=>{'use strict';
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(!motion.matches&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('finish-enter');observer.unobserve(entry.target)}});
  },{threshold:.08});
  document.querySelectorAll('.section-heading,.care-grouped-heading,.implant-hub,.contact-panel,.digital-note-inner').forEach(el=>observer.observe(el));
 }
})();
