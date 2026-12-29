document.addEventListener('DOMContentLoaded',()=>{
  const targets=[...document.querySelectorAll('.sidebar a[href^="#"]')];
  if('IntersectionObserver' in window){
    const obs=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        targets.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));
      }
    },{rootMargin:'-10% 0px -65% 0px'});
    targets.forEach(a=>{let el=document.getElementById(a.hash.slice(1));if(el)obs.observe(el)});
  }
  const input=document.getElementById('buscar');
  const items=[...document.querySelectorAll('[data-search]')];
  const normal=t=>t.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  if(input) input.addEventListener('input',()=>{
    const terms=normal(input.value.trim()).split(/\s+/).filter(Boolean);let n=0;
    for(const el of items){const ok=terms.every(t=>normal(el.textContent).includes(t));el.hidden=!ok;if(ok){n++;if(terms.length&&el.tagName==='DETAILS')el.open=true}}
    document.getElementById('resultados').textContent=terms.length?n+' bloques coincidentes':'Se muestran todos los bloques.';
  });
  document.getElementById('abrir')?.addEventListener('click',()=>document.querySelectorAll('details:not([hidden])').forEach(x=>x.open=true));
  document.getElementById('cerrar')?.addEventListener('click',()=>document.querySelectorAll('details').forEach(x=>x.open=false));
  document.querySelectorAll('[data-print]').forEach(x=>x.addEventListener('click',()=>window.print()));
  let previouslyClosed=[];
  window.addEventListener('beforeprint',()=>{previouslyClosed=[...document.querySelectorAll('details:not([open])')];previouslyClosed.forEach(x=>x.open=true)});
  window.addEventListener('afterprint',()=>previouslyClosed.forEach(x=>x.open=false));
  for (const a of document.querySelectorAll('a[href^="#"]')) a.addEventListener('click',()=>{
    let dest=document.getElementById(a.hash.slice(1));if(dest){let d=dest.closest('details');if(d)d.open=true}
  });
  if(location.hash){let el=document.getElementById(location.hash.slice(1));if(el?.closest('details'))el.closest('details').open=true}
});
