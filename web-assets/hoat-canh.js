(() => {
  'use strict';
  for (const story of document.querySelectorAll('[data-story]')) {
    const frames = [...story.querySelectorAll('[data-story-frame]')];
    const jumps = [...story.querySelectorAll('[data-story-jump]')];
    const play = story.querySelector('[data-story-control="play"]');
    const count = story.querySelector('[data-story-count]');
    const staticKey = story.querySelector('[data-story-static]');
    const answers = [...story.querySelectorAll('[data-story-answer]')];
    const feedback = story.querySelector('[data-story-feedback]');
    if (!frames.length || frames.length !== jumps.length || !play) continue;
    let current = 0;
    let timer = null;

    function updatePlay() {
      play.toggleAttribute('data-playing', timer !== null);
      play.textContent = timer !== null ? 'Tạm dừng' : current === frames.length - 1 ? 'Phát lại' : 'Phát từng bước';
    }
    function pause() {
      clearTimeout(timer);
      timer = null;
      updatePlay();
    }
    function draw(index, animate = true) {
      current = index;
      frames.forEach((frame, i) => {
        frame.hidden = i !== index;
        frame.classList.toggle('story-enter', animate && i === index);
        jumps[i].setAttribute('aria-pressed', String(i === index));
      });
      count.textContent = 'Khung ' + (index + 1) + ' / ' + frames.length;
      updatePlay();
    }
    function schedule() {
      // Leave time to read each caption. Manual step buttons are always available.
      const words = frames[current].innerText.trim().split(/\s+/).length;
      timer = setTimeout(() => {
        draw(current + 1);
        if (current === frames.length - 1) pause();
        else schedule();
      }, Math.max(5000, Math.min(15000, words * 260)));
      updatePlay();
    }
    play.addEventListener('click', () => {
      if (timer !== null) return pause();
      if (current === frames.length - 1) draw(0);
      schedule();
    });
    jumps.forEach((jump, i) => {
      jump.addEventListener('click', () => { pause(); draw(i); });
      jump.addEventListener('keydown', event => {
        const step = { ArrowLeft: Math.max(0, i - 1), ArrowRight: Math.min(frames.length - 1, i + 1), Home: 0, End: frames.length - 1 }[event.key];
        if (step === undefined) return;
        event.preventDefault();
        pause();
        draw(step);
        jumps[step].focus();
      });
    });
    answers.forEach(answer => answer.addEventListener('click', () => {
      pause();
      answers.forEach(other => other.setAttribute('aria-pressed', String(other === answer)));
      const outcome = document.createElement('strong');
      outcome.textContent = answer.dataset.result === '1' ? 'Đúng. ' : 'Chưa đúng. ';
      feedback.replaceChildren(outcome, document.createTextNode(answer.dataset.reason));
      feedback.hidden = false;
    }));
    for (const tool of story.querySelectorAll('[data-story-tools]')) tool.hidden = false;
    staticKey.hidden = true;
    function printState(printing) {
      pause();
      staticKey.open = printing;
      staticKey.hidden = !printing;
      if (printing) frames.forEach(frame => { frame.hidden = false; });
      else draw(current, false);
    }
    window.addEventListener('beforeprint', () => printState(true));
    window.addEventListener('afterprint', () => printState(false));
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
    window.addEventListener('pagehide', pause);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); }).observe(story);
    }
    draw(0, false);
  }
})();

// Compact concept diagrams
(() => {
  for (const diagram of document.querySelectorAll('[data-section-map]')) {
    const action = diagram.querySelector('[data-map-recall]');
    const caption = diagram.querySelector('.map-caption');
    if (!action || !caption) continue;
    const entries = [...diagram.querySelectorAll('[data-map-node]')].map((node, i) => {
      const button = document.createElement('button');
      button.className = 'map-node';
      button.type = 'button';
      button.textContent = 'Hiện nhãn ' + (i + 1);
      button.setAttribute('data-covered', '');
      button.addEventListener('click', () => {
        button.replaceWith(node);
        const next = diagram.querySelector('button[data-covered]');
        if (next) next.focus();
        else { reset(); action.focus(); }
      });
      return {node, button};
    });
    let testing = false;
    function reset() {
      testing = false;
      for (const {node,button} of entries) if (button.isConnected) button.replaceWith(node);
      caption.hidden = false;
      action.textContent = 'Tự nhớ các nhãn';
      action.setAttribute('aria-pressed','false');
    }
    action.addEventListener('click', () => {
      if (testing) { reset(); return; }
      testing = true;
      caption.hidden = true;
      for (const {node,button} of entries) node.replaceWith(button);
      action.textContent = 'Hiện toàn bộ sơ đồ';
      action.setAttribute('aria-pressed','true');
      entries[0].button.focus();
    });
    action.hidden = false;
    action.setAttribute('aria-pressed','false');
    let printOpen = false;
    const key = diagram.querySelector('.map-key');
    window.addEventListener('beforeprint', () => {
      reset();
      printOpen = key.open;
      key.open = true;
    });
    window.addEventListener('afterprint', () => { key.open = printOpen; });
  }
})();

