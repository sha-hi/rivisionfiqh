function clearFeedback(scope){
  scope.querySelectorAll('.opts label').forEach(l=>{
    l.classList.remove('correct','wrong');
    const msg=l.querySelector('.msg');
    if(msg) msg.remove();
  });
}

window.addEventListener('DOMContentLoaded',()=>{
  // per-question Check
  document.querySelectorAll('.q .check').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const q=btn.closest('.q');
      const correct=q.dataset.answer; clearFeedback(q);
      const radios=q.querySelectorAll('input[type="radio"]');
      let picked=false;
      radios.forEach(inp=>{
        const lab=inp.closest('label');
        if(inp.checked){
          picked=true;
          const ok=inp.value===correct;
          lab.classList.add(ok?'correct':'wrong');
          const tag=document.createElement('span');
          tag.className='msg';
          tag.textContent= ok ? '✔️ ശരി' : '❌ തെറ്റ്';
          lab.appendChild(tag);
        }
      });
      if(!picked){
        q.classList.add('wrong');
        setTimeout(()=>q.classList.remove('wrong'),240);
        q.scrollIntoView({behavior:'smooth',block:'center'});
        return;
      }
      q.scrollIntoView({behavior:'smooth',block:'center'});
    });
  });

  // Reset all
  const reset=document.getElementById('reset-quiz');
  if(reset){
    reset.addEventListener('click',()=>{
      document.querySelectorAll('#quiz1 input[type="radio"]').forEach(i=>i.checked=false);
      document.querySelectorAll('#quiz1 .q').forEach(clearFeedback);
    });
  }
});
