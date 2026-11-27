const grid = document.getElementById('exerciseGrid');
const home = document.getElementById('home');
const detail = document.getElementById('detail');
const back = document.getElementById('backBtn');
const labels = {1:'Conditions & comparison',2:'Operators, recursion & series',3:'Decision making & loops',4:'Arrays, strings & functions',5:'Structures, unions & records'};
for (let n = 1; n <= 5; n++) {
  const card = document.createElement('button');
  card.type = 'button'; card.className = 'exercise-card';
  card.innerHTML = `<span class="ex-number">Ex${n}</span><h3>Exercise ${n}</h3><p>${labels[n]}</p>`;
  card.addEventListener('click', () => openExercise(n));
  grid.appendChild(card);
}
function openExercise(n) {
  home.hidden = true; detail.hidden = false; back.hidden = false;
  document.getElementById('exerciseTag').textContent = `EXERCISE ${n}`;
  document.getElementById('exerciseTitle').textContent = `Exercise ${n} programs`;
  document.getElementById('exerciseDescription').textContent = 'Each card contains the question and C code. Use Copy Code to copy a program.';
  const programGrid = document.getElementById('programGrid'); programGrid.innerHTML = '';
  (PROGRAMS[String(n)] || []).forEach((program, index) => {
    const card = document.createElement('article'); card.className = 'program-card';
    const head = document.createElement('div'); head.className = 'card-head';
    const heading = document.createElement('h3'); heading.textContent = program.label || `Program ${index + 1}`;
    const question = document.createElement('p'); question.className = 'question'; question.textContent = program.question || 'Program from your PDF';
    head.append(heading, question);
    const codeHead = document.createElement('div'); codeHead.className = 'code-head';
    const codeLabel = document.createElement('span'); codeLabel.textContent = 'C source code';
    const copyButton = document.createElement('button'); copyButton.type = 'button'; copyButton.className = 'copy'; copyButton.textContent = 'Copy code';
    copyButton.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(program.code); }
      catch (error) { const textarea = document.createElement('textarea'); textarea.value = program.code; textarea.style.position = 'fixed'; textarea.style.opacity = '0'; document.body.appendChild(textarea); textarea.select(); document.execCommand('copy'); textarea.remove(); }
      copyButton.textContent = 'Copied!'; setTimeout(() => { copyButton.textContent = 'Copy code'; }, 1200);
    });
    codeHead.append(codeLabel, copyButton);
    const pre = document.createElement('pre'); pre.className = 'code'; const code = document.createElement('code'); code.textContent = program.code; pre.appendChild(code);
    card.append(head, codeHead, pre); programGrid.appendChild(card);
  });
  window.scrollTo({top:0,behavior:'smooth'});
}
back.addEventListener('click', () => { detail.hidden = true; home.hidden = false; back.hidden = true; window.scrollTo({top:0,behavior:'smooth'}); });
