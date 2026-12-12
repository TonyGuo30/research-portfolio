// Carry the entry card through related projects, refreshes and browser history.
export function initializeWorkNavigation(projects) {
  const ids = new Set(projects.map(project=>project.id));
  const page = new URL(location.href);
  const encoded = page.searchParams.get('fromWork') || history.state?.fromWork;
  // Origin is "layout.projectId"; older links carried a filter in the middle.
  const parts = String(encoded || '').split('.');
  const [layout, id] = [parts[0], parts[parts.length - 1]];
  const valid = ids.has(id) && ['folio','gallery'].includes(layout);
  const study = document.querySelector('.case-study');
  function markSharedElements(container) {
    if (!container) return;
    const title = container.querySelector('h1,h2,h3');
    const media = container.querySelector('.card-media,.folio-image,.case-teaser .teaser-frame,.lead-figure-paper');
    if (title) title.style.viewTransitionName = 'project-title';
    if (media) media.style.viewTransitionName = 'project-art';
  }

  function originElement(origin) {
    const [view,projectId] = origin.split('.');
    if (!ids.has(projectId)) return;
    return view === 'folio' ? document.querySelector(`.folio-panel[data-project="${projectId}"]`) :
      document.getElementById('project-'+projectId);
  }
  // Match only the originating project. Clear names after a history traversal.
  addEventListener('pageswap',event => {
    if (!event.viewTransition) return;
    const origin = history.state?.fromWork || encoded;
    if (!origin) return;
    markSharedElements(study || originElement(origin));
    event.viewTransition.finished.then(clearNames,clearNames);
  });
  function clearNames() {
    document.querySelectorAll('[style*="view-transition-name"]').forEach(el => el.style.viewTransitionName = '');
  }
  addEventListener('pagereveal',event => {
    if (!event.viewTransition || !valid) return;
    if (!study) restore();
    markSharedElements(study || originElement(encoded));
    event.viewTransition.finished.then(clearNames,clearNames);
  });
  if (!study && page.searchParams.has('fromWork')) {
    page.searchParams.delete('fromWork');
    history.replaceState({...history.state,fromWork:valid ? encoded : null},'',page);
  }

  if (study) {
    if (!valid) return;
    // Keep the origin in same-page chapter URLs so an immediate refresh is safe.
    document.querySelectorAll('a[href]').forEach(link=>{
      const url = new URL(link.href);
      if (url.pathname===page.pathname && url.origin===page.origin && url.hash) {
        url.searchParams.set('fromWork',encoded);
        link.href=url.href;
      }
    });
    const home = new URL('.',document.baseURI);
    home.searchParams.set('fromWork',encoded);
    home.hash = layout==='folio' ? 'hero-title' : 'project-'+id;
    study.querySelectorAll('.back-link,.case-navigation .text-link').forEach(link=>link.href=home.href);
    const related = study.querySelector('.next-project-link');
    const next = new URL(related.href);
    next.searchParams.set('fromWork',encoded);
    related.href=next.href;
    return;
  }

  function restore() {
    if (!valid) return;
    const card = document.getElementById('project-'+id);
    let target = card.querySelector('h3 a');
    if (layout==='folio') {
      const panel = document.querySelector(`.folio-panel:has(a[href="work/${id}/"])`);
      if (!panel) return;
      document.querySelector(`[data-folio="${panel.dataset.folioPanel}"]`).click();
      target=panel.querySelector('h2 a');
    }
    target.focus({preventScroll:true});
    try {
      const position = JSON.parse(sessionStorage.getItem('portfolio-position'));
      if (position?.origin === encoded && position.width === innerWidth) {
        scrollTo({top:position.top,behavior:'instant'});
        return;
      }
    } catch { /* Center the link when storage is unavailable. */ }
    target.scrollIntoView({block:'center',behavior:'instant'});
  }
  // pageshow follows native fragment scrolling for explicit return links.
  addEventListener('pageshow',event=>{
    if (!event.persisted && valid) requestAnimationFrame(restore);
  });

  document.addEventListener('click',event=>{
    const link=event.target.closest('a');
    const card=link?.closest('.project-row,.folio-panel');
    if(!card || link.classList.contains('paper-figure-link')) return;
    const destination=new URL(link.href);
    const projectId=destination.pathname.split('/').filter(Boolean).pop();
    if (!ids.has(projectId)) return;
    const view=card.matches('.folio-panel')?'folio':'gallery';
    const origin=[view,projectId].join('.');
    try {
      sessionStorage.setItem('portfolio-position',JSON.stringify({origin,top:scrollY,width:innerWidth}));
    } catch { /* Plain card navigation remains available. */ }
    destination.searchParams.set('fromWork',origin);
    // Keep the plain link as the fallback, including for copied links.
    link.href=destination.href;
    history.replaceState({...history.state,fromWork:origin},'');
    setTimeout(()=>{link.href=new URL('work/'+projectId+'/',document.baseURI).href;},0);
  });
}
