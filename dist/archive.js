// Homepage folio: switch between the four featured projects.
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function animateIn(element) {
  if (!reduced() && element?.animate) element.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'});
}
function initializeFolio() {
  const buttons=[...document.querySelectorAll('[data-folio]')];
  const panels=[...document.querySelectorAll('[data-folio-panel]')];
  // Panels share one grid cell so the folio keeps the tallest panel's height
  // without reserved gaps; inactive panels are invisible and unfocusable.
  document.querySelector('.folio-panels')?.classList.add('is-stacked');
  function select(index,animate=true){
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    panels.forEach((panel,i)=>{panel.hidden=false;panel.inert=i!==index;panel.classList.toggle('is-inactive',i!==index);});
    document.dispatchEvent(new CustomEvent('portfolio:folio'));
    if(animate)animateIn(panels[index]);
  }
  if(buttons.length) select(Math.max(0,buttons.findIndex(button=>button.getAttribute('aria-pressed')==='true')),false);
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>select(i));
    button.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(i+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      select(next);buttons[next].focus();
    });
  });
}
export function initializeArchive() {
  initializeFolio();
}
