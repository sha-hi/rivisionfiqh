function clearFeedback(scope){
  scope.querySelectorAll('.opts label').forEach(l=>{
    l.classList.remove('correct','wrong','miss');
    const msg=l.querySelector('.msg');
    if(msg) msg.remove();
  });
}

window.addEventListener('DOMContentLoaded', ()=>{
  // Handle Check per question (supports radio or checkbox groups)
  document.querySelectorAll('#quiz1 .q .check').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const card = btn.closest('.q');
      const qtext = card.querySelector('.qt')?.textContent?.trim() || 'ചോദ്യം';

      const hasMulti = card.querySelector('input[type="checkbox"]') !== null;
      const correctAttr = card.dataset.answers || card.dataset.answer || '';
      const correctSet = new Set(
        correctAttr.split(',').map(s=>s.trim()).filter(Boolean)
      );

      clearFeedback(card);

      if(hasMulti){
        // Multi-correct evaluation
        const inputs = [...card.querySelectorAll('input[type="checkbox"]')];
        let anyChecked = false;
        let allGood = true;

        inputs.forEach(inp=>{
          const lab = inp.closest('label');
          const val = inp.value;
          const isCorrect = correctSet.has(val);

          if(inp.checked){
            anyChecked = true;
            const ok = isCorrect;
            lab.classList.add(ok ? 'correct' : 'wrong');
            const tag = document.createElement('span');
            tag.className = `msg ${ok ? 'ok' : 'no'}`;
            tag.textContent = ok ? '✔️ ശരി' : '❌ തെറ്റ്';
            lab.appendChild(tag);
            if(!ok) allGood = false;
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
          live.textContent = anyChecked
            ? `${qtext}: ${allGood ? 'എല്ലാം ശരി' : 'ചിലത് തെറ്റ്/വിട്ടുപോയി' }.`
            : `${qtext}: ഒരു ഉത്തരമെങ്കിലും തിരഞ്ഞെടുക്കുക.`;
        }
      } else {
        // Single-correct evaluation (radio)
        const radios = [...card.querySelectorAll('input[type="radio"]')];
        const picked = radios.find(r=>r.checked);
        if(!picked){
          const live = document.getElementById('live');
          if(live) live.textContent = `${qtext}: ഒരു ഉത്തരമെങ്കിലും തിരഞ്ഞെടുക്കുക.`;
          card.classList.add('wrong');
          setTimeout(()=>card.classList.remove('wrong'), 220);
          card.scrollIntoView({behavior:'smooth', block:'center'});
          return;
        }
        const lab = picked.closest('label');
        const ok = correctSet.has(picked.value);
        lab.classList.add(ok ? 'correct' : 'wrong');
        const tag = document.createElement('span');
        tag.className = `msg ${ok ? 'ok':'no'}`;
        tag.textContent = ok ? '✔️ ശരി' : '❌ തെറ്റ്';
        lab.appendChild(tag);

        const live = document.getElementById('live');
        if(live) live.textContent = `${qtext}: ${ok ? 'ശരി' : 'തെറ്റ്'}.`;
      }

      card.scrollIntoView({behavior:'smooth', block:'center'});
    });
  });

  // Reset all
  const reset = document.getElementById('reset-quiz1');
  if(reset){
    reset.addEventListener('click', ()=>{
      document.querySelectorAll('#quiz1 input[type="radio"], #quiz1 input[type="checkbox"]').forEach(i=> i.checked=false);
      document.querySelectorAll('#quiz1 .q').forEach(clearFeedback);
      const live = document.getElementById('live');
      if(live) live.textContent = 'എല്ലാം പുനഃസജ്ജമാക്കി.';
    });
  }
});
