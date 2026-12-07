/* Run before the first stylesheet, so a saved choice applies before the page is painted. */
(() => {
  const key = 'on-thi-sinh-hoc:giao-dien';
  const modes = [['light', 'Sáng'], ['dark', 'Tối'], ['system', 'Theo thiết bị']];
  const root = document.documentElement;
  let choice = 'system';
  let group;
  function apply(value) {
    choice = modes.some(([mode]) => mode === value) ? value : 'system';
    if (choice === 'system') delete root.dataset.uiMode;
    else root.dataset.uiMode = choice;
    if (group) group.querySelectorAll('input').forEach(input => { input.checked = input.value === choice; });
  }
  function restore() {
    try { apply(localStorage.getItem(key)); } catch { apply(choice); }
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main#noi-dung:not([tabindex])');
    if (main) main.tabIndex = -1;
    const header = document.querySelector('.masthead-inner');
    if (!header) return;
    group = document.createElement('fieldset');
    group.className = 'theme-choice';
    const legend = document.createElement('legend');
    legend.textContent = 'Giao diện';
    group.append(legend);
    for (const [value, text] of modes) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      const caption = document.createElement('span');
      radio.type = 'radio';
      radio.name = 'reading-appearance';
      radio.value = value;
      radio.checked = value === choice;
      caption.textContent = text;
      label.append(radio,caption);
      group.append(label);
    }
    group.addEventListener('change', event => {
      apply(event.target.value);
      try { localStorage.setItem(key, choice); } catch { /* The choice still applies on this page. */ }
    });
    header.append(group);
  }, {once:true});
})();

