(() => {
  const guide = document.querySelector('[data-pulse-guide]');
  if (!guide) return;
  const compare = guide.querySelector('[data-pulse-compare]');
  guide.classList.add('pulse-ready');
  compare.addEventListener('click', () => {
    const visible = guide.classList.toggle('pulse-compare');
    compare.setAttribute('aria-expanded', String(visible));
    compare.textContent = visible ? 'Ẩn đường phân giải chậm' : 'Hiện đường phân giải chậm';
  });

  const form = guide.querySelector('form[data-pulse-quiz]');
  const fields = [...form.querySelectorAll('fieldset')];
  const results = form.querySelector('[data-pulse-results]');
  const score = form.querySelector('[data-pulse-score]');
  const submit = form.querySelector('[type=submit]');
  const reset = form.querySelector('[data-pulse-reset]');
  const key = 'on-thi:shtb:vn09:sau-xung:1';
  function picks() {
    return fields.map(field => field.querySelector('input:checked')?.value ?? null);
  }
  function save(done) {
    try { localStorage.setItem(key, JSON.stringify({picks:picks(), done})); } catch { /* The exercise works without storage. */ }
  }
  function display(done) {
    let total = 0;
    fields.forEach((field, i) => {
      const selected = field.querySelector('input:checked');
      const correct = selected && selected.value === field.dataset.key;
      if (correct) total++;
      field.disabled = done;
      if (done) {
        const line = document.createElement('p');
        line.className = 'pulse-verdict';
        line.textContent = (correct ? 'Đúng' : 'Chưa đúng') + ' · Bạn chọn ' + 'ABCD'[Number(selected.value)] +
            '. Đáp án ' + 'ABCD'[Number(field.dataset.key)] + '.';
        field.append(line);
      } else {
        field.querySelector('.pulse-verdict')?.remove();
      }
    });
    score.textContent = done ? 'Kết quả của bạn: ' + total + '/' + fields.length + ' câu đúng.' : '';
    results.hidden = !done;
    submit.hidden = done;
    reset.hidden = !done;
  }
  form.addEventListener('change', () => save(false));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (results.hidden && picks().every(x => x !== null)) { display(true); save(true); }
  });
  reset.addEventListener('click', () => {
    form.reset(); display(false);
    try { localStorage.removeItem(key); } catch { /* No saved attempt. */ }
    fields[0].querySelector('input').focus();
  });
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(stored?.picks) && stored.picks.length === fields.length) {
      stored.picks.forEach((x, i) => {
        if (typeof x === 'string' && /^[0-3]$/.test(x)) fields[i].querySelector('input[value="'+x+'"]').checked = true;
      });
      display(stored.done === true && picks().every(x => x !== null));
    }
  } catch { /* A missing or incomplete old attempt can be started again. */ }
})();

