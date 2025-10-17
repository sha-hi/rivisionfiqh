function clearFeedback(scope){
  scope.querySelectorAll('.opts label').forEach(l=>{
    l.classList.remove('correct','wrong');
    const msg = l.querySelector('.msg');
    if(msg) msg.remove();
  });
}

window.addEventListener('DOMContentLoaded', ()=>{
  // Per-question Check
  document.querySelectorAll('#quiz3 .q .check').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const card = btn.closest('.q');
      const qtext = card.querySelector('.qt')?.textContent?.trim() || 'ചോദ്യം';
      const correct = (card.dataset.answer || '').trim(); // 't' or 'f'
      const radios = [...card.querySelectorAll('input[type="radio"]')];

      clearFeedback(card);

      const picked = radios.find(r => r.checked);
      if(!picked){
        // announce need to pick
        const live = document.getElementById('live');
        if(live) live.textContent = `${qtext}: ഒരു ഉത്തരമെങ്കിലും തിരഞ്ഞെടുക്കുക.`;
        card.classList.add('wrong');
        setTimeout(()=>card.classList.remove('wrong'), 220);
        card.scrollIntoView({behavior:'smooth', block:'center'});
        return;
      }

      const lab = picked.closest('label');
      const ok = picked.value === correct;

      lab.classList.add(ok ? 'correct' : 'wrong');
      const tag = document.createElement('span');
      tag.className = `msg ${ok ? 'ok':'no'}`;
      tag.textContent = ok ? '✔️ ശരി' : '❌ തെറ്റ്';
      lab.appendChild(tag);

      const live = document.getElementById('live');
      if(live) live.textContent = `${qtext}: ${ok ? 'ശരി' : 'തെറ്റ്'}.`;

      card.scrollIntoView({behavior:'smooth', block:'center'});
    });
  });

  // Reset all
  const reset = document.getElementById('reset-quiz3');
  if(reset){
    reset.addEventListener('click', ()=>{
      document.querySelectorAll('#quiz3 input[type="radio"]').forEach(i=> i.checked = false);
      document.querySelectorAll('#quiz3 .q').forEach(clearFeedback);
      const live = document.getElementById('live');
      if(live) live.textContent = 'എല്ലാം പുനഃസജ്ജമാക്കി.';
    });
  }
});
