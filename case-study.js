const modal=document.getElementById('case-image-dialog'),large=document.getElementById('case-large'),frame=modal.querySelector('.full-image'),zoom=document.getElementById('case-zoom');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{
  const label=button.querySelector('img').alt;
  large.src='assets/'+button.dataset.image;large.alt=label;document.getElementById('case-image-title').textContent=label;document.getElementById('case-original').href=large.src;
  frame.classList.remove('actual');zoom.textContent='Actual size';zoom.setAttribute('aria-pressed','false');modal.showModal();document.body.classList.add('modal-open');modal.querySelector('.close').focus();frame.scrollTop=0;frame.scrollLeft=0;
}));
modal.querySelector('.close').onclick=()=>modal.close();modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});modal.addEventListener('close',()=>document.body.classList.remove('modal-open'));
zoom.onclick=()=>{const active=frame.classList.toggle('actual');zoom.textContent=active?'Fit to window':'Actual size';zoom.setAttribute('aria-pressed',String(active))};
