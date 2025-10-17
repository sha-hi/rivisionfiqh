function clearFeedback(scope){
  scope.querySelectorAll('.opts label').forEach(l=>{
    l.classList.remove('correct','wrong','miss');
    const msg = l.querySelector('.msg');
    if(msg) msg.remove();
  });
}

window.addEventListener('DOMContentLoaded', ()=>{
  // Per-question Check (multi-correct)
  document.querySelectorAll('#quiz2 .q .check').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const card = btn.closest('.q');
      const qtext = card.querySelector('.qt')?.textContent?.trim() || 'ചോദ്യം';
      const correctSet = new Set(
        (card.dataset.answers || '')
          .split(',')
          .map(s=>s.trim())
          .filter(Boolean)
      );

      clearFeedback(card);

      const inputs = [...card.querySelectorAll('input[type="checkbox"]')];
      let anyChecked = false;
      let allGood = true;

      inputs.forEach(inp=>{
        const lab = inp.closest('label');
        const val = inp.value;
        const isCorrect = correctSet.has(val);

        if(inp.checked){
          anyChecked = true;
          if(isCorrect){
            lab.classList.add('correct');
            const tag = document.createElement('span');
            tag.className = 'msg ok';
            tag.textContent = '✔️ ശരി';
            lab.appendChild(tag);
          }else{
            lab.classList.add('wrong');
            const tag = document.createElement('span');
            tag.className = 'msg no';
            tag.textContent = '❌ തെറ്റ്';
            lab.appendChild(tag);
            allGood = false;
          }
        }else if(isCorrect){
          lab.classList.add('miss');
          const tag = document.createElement('span');
          tag.className = 'msg mz';
          tag.textContent = '➕ തിരഞ്ഞെടുക്കണം';
          lab.appendChild(tag);
          allGood = false;
        }
      });

      const live = document.getElementById('live');
      if(live){
        if(!anyChecked){
          live.textContent = `${qtext}: ഒരു ഉത്തരമെങ്കിലും തിരഞ്ഞെടുക്കുക.`;
        }else{
          live.textContent = `${qtext}: ${allGood ? 'എല്ലാം ശരി' : 'ചിലത് തെറ്റ്/വിട്ടുപോയി' }.`;
        }
      }

      card.scrollIntoView({behavior:'smooth', block:'center'});
    });
  });

  // Reset all
  const reset = document.getElementById('reset-quiz2');
  if(reset){
    reset.addEventListener('click', ()=>{
      document.querySelectorAll('#quiz2 input[type="checkbox"]').forEach(i=> i.checked=false);
      document.querySelectorAll('#quiz2 .q').forEach(clearFeedback);
      const live = document.getElementById('live');
      if(live) live.textContent = 'എല്ലാം പുനഃസജ്ജമാക്കി.';
    });
  }
});
  // Per-question Check (single-correct)
  document.querySelectorAll('#quiz1 .q .check').forEach(btn=>{
    btn.addEventListener('click', ()=>{