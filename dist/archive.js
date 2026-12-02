// Homepage folio: switch between the four featured projects.
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function animateIn(element) {
  if (!reduced() && element?.animate) element.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'});
}
function initializeFolio() {
  const buttons=[...document.querySelectorAll('[data-folio]')];
  const panels=[...document.querySelectorAll('[data-folio-panel]')];
  function select(index){
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    panels.forEach((panel,i)=>{panel.hidden=i!==index;});
    animateIn(panels[index]);
  }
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
