(() => {
  'use strict';
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (tag === 'button') el.type = 'button';
    if (text) el.textContent = text;
    return el;
  };
  // Keep the authored colour at the centre of each cell. Restrict shading
  // to broad filled forms, leaving data points and dashed reference rings intact.
  const ns = 'http://www.w3.org/2000/svg';
  let serial = 0;
  for (const svg of document.querySelectorAll('[data-story-frame] .story-image svg')) {
    const tones = new Map();
    for (const body of svg.querySelectorAll('ellipse[fill],circle[fill]')) {
      const colour = body.getAttribute('fill');
      if (!/^#[cdfe][0-9a-f]{5}$/i.test(colour) || /^#fff/i.test(colour) ||
          Number(body.getAttribute('r') || body.getAttribute('rx')) < 10) continue;
      if (!tones.has(colour)) {
        const tone = document.createElementNS(ns, 'radialGradient');
        tone.id = 'story-cell-' + (++serial);
        tone.setAttribute('cx', '36%');
        tone.setAttribute('cy', '28%');
        tone.setAttribute('r', '77%');
        const channels = colour.slice(1).match(/../g).map(hex => parseInt(hex,16));
        for (const [offset, tint] of [[0,.65],[.53,0],[1,-.1]]) {
          const stop = document.createElementNS(ns,'stop');
          stop.setAttribute('offset',offset);
          const rgb = channels.map(c => Math.round(tint > 0 ? c + (255-c)*tint : c*(1+tint)));
          stop.setAttribute('stop-color','rgb(' + rgb.join(',') + ')');
          tone.append(stop);
        }
        svg.append(tone);
        tones.set(colour,tone.id);
      }
      body.setAttribute('fill','url(#' + tones.get(colour) + ') ' + colour);
    }
    for (const current of svg.querySelectorAll('.water-current')) {
      const glint = current.querySelector('path').cloneNode(false);
      glint.classList.add('story-flow');
      glint.setAttribute('stroke-width', Number(current.getAttribute('stroke-width')) * .48);
      current.append(glint);
    }
  }

  for (const story of document.querySelectorAll('[data-story]')) {
    const frames = [...story.querySelectorAll('[data-story-frame]')];
    const jumps = [...story.querySelectorAll('[data-story-jump]')];
    const play = story.querySelector('[data-story-control="play"]');
    const count = story.querySelector('[data-story-count]');
    const staticKey = story.querySelector('[data-story-static]');
    const answers = [...story.querySelectorAll('[data-story-answer]')];
    const feedback = story.querySelector('[data-story-feedback]');
    if (!frames.length || frames.length !== jumps.length || !play || !count) continue;
    let current = 0, timer = null, comparing = false;

    const prev = make('button', 'story-step', '←');
    const next = make('button', 'story-step', '→');
    const speed = make('select', 'story-speed');
    const compare = make('button', 'story-compare', 'So sánh');
    const tools = play.parentNode;
    prev.setAttribute('aria-label', 'Khung trước');
    next.setAttribute('aria-label', 'Khung sau');
    prev.title = 'Khung trước';
    next.title = 'Khung sau';
    speed.setAttribute('aria-label', 'Tốc độ phát');
    speed.title = 'Tốc độ phát';
    for (const rate of [.75, 1, 1.5, 2]) {
      speed.add(new Option(rate.toLocaleString('vi-VN') + '×', rate, rate === 1, rate === 1));
    }
    play.classList.add('story-toggle');
    tools.replaceChildren(prev,play,next,speed,compare);
    const progress = make('div', 'story-progress');
    progress.setAttribute('data-story-tools','');
    count.setAttribute('aria-live','polite');
    count.setAttribute('aria-atomic','true');
    const track = make('span','story-rail');
    track.setAttribute('aria-hidden','true');
    const fill = make('span','story-fill');
    track.append(fill);
    progress.append(count,track);
    tools.after(progress);

    function updatePlay() {
      play.toggleAttribute('data-playing', timer !== null);
      story.classList.toggle('story-playing', timer !== null);
      play.textContent = timer !== null ? 'Tạm dừng' : current === frames.length - 1 ? 'Phát lại' : current ? 'Tiếp tục' : 'Phát';
    }
    function pause() {
      clearTimeout(timer);
      timer = null;
      updatePlay();
    }
    function draw(index, animate = true) {
      current = index;
      frames.forEach((frame, i) => {
        frame.hidden = !comparing && i !== index;
        frame.classList.toggle('story-enter', animate && !comparing && i === index);
        jumps[i].setAttribute('aria-pressed', String(!comparing && i === index));
      });
      count.textContent = comparing ? 'Cả ' + frames.length + ' khung' : 'Khung ' + (index + 1) + ' / ' + frames.length;
      fill.style.width = ((comparing ? 1 : (index + 1)/frames.length)*100) + '%';
      prev.disabled = comparing || current === 0;
      next.disabled = comparing || current === frames.length - 1;
      speed.disabled = play.disabled = comparing;
      compare.textContent = comparing ? 'Từng khung' : 'So sánh';
      compare.setAttribute('aria-pressed', String(comparing));
      story.classList.toggle('story-all', comparing);
      updatePlay();
    }
    function schedule() {
      clearTimeout(timer);
      const words = frames[current].innerText.trim().split(/s+/).length;
      timer = setTimeout(() => {
        draw(current + 1);
        if (current === frames.length - 1) pause();
        else schedule();
      }, Math.max(5000, Math.min(15000, words * 260))/Number(speed.value));
      updatePlay();
    }
    function go(index) {
      pause();
      comparing = false;
      draw(index);
    }
    prev.addEventListener('click', () => go(Math.max(0, current - 1)));
    next.addEventListener('click', () => go(Math.min(frames.length - 1, current + 1)));
    speed.addEventListener('change', () => { if (timer !== null) schedule(); });
    compare.addEventListener('click', () => {
      pause();
      comparing = !comparing;
      draw(current, false);
    });
    play.addEventListener('click', () => {
      if (timer !== null) return pause();
      if (current === frames.length - 1) draw(0);
      schedule();
    });
    jumps.forEach((jump, i) => {
      jump.addEventListener('click', () => go(i));
      jump.addEventListener('keydown', event => {
        const step = { ArrowLeft: Math.max(0, i - 1), ArrowRight: Math.min(frames.length - 1, i + 1), Home: 0, End: frames.length - 1 }[event.key];
        if (!Number.isInteger(step)) return;
        event.preventDefault();
        go(step);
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
    if (staticKey) staticKey.hidden = true;
    function printState(printing) {
      pause();
      if (staticKey) {
        staticKey.open = printing;
        staticKey.hidden = !printing;
      }
      if (printing) frames.forEach(frame => { frame.hidden = false; });
      else draw(current, false);
    }
    window.addEventListener('beforeprint', () => printState(true));
    window.addEventListener('afterprint', () => printState(false));
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
    window.addEventListener('pagehide', pause);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); }).observe(story.querySelector('.story-frames'));
    }
    function seekAnchor() {
      const index = frames.findIndex(frame => frame.id === location.hash.slice(1));
      if (index >= 0) {
        go(index);
        frames[index].scrollIntoView({block:'nearest'});
      }
    }
    draw(0, false);
    seekAnchor();
    window.addEventListener('hashchange', seekAnchor);
  }

  // The enlarged sarcomere in three plates needs more room below its Z lines.
  for (const group of document.querySelectorAll('.lens-plate svg g[transform="translate(30 36) scale(1.36)"]')) {
    if ([...group.querySelectorAll('text')].some(t => t.textContent === 'Z')) {
      group.setAttribute('transform','translate(30 25) scale(1.36)');
    }
  }

  for (const diagram of document.querySelectorAll('[data-section-map]')) {
    const action = diagram.querySelector('[data-map-recall]');
    const caption = diagram.querySelector('.map-caption');
    const track = diagram.querySelector('.map-track');
    const labels = [...diagram.querySelectorAll('[data-map-node]')];
    if (!action || !caption || !track || !labels.length) continue;
    const status = make('p','map-status');
    status.setAttribute('role','status');
    const choices = make('div','map-choices');
    track.after(choices,status);
    const words = labels.map(el => el.querySelector('.map-word')?.textContent.trim() || el.textContent.trim());
    const ordered = track.classList.contains('map-flow') && new Set(words).size === labels.length;
    const order = make('button','map-order','Xếp thứ tự');
    if (ordered) {
      const menu = make('div','map-actions');
      action.before(menu);
      menu.append(action,order);
    }
    let testing = false;
    function reset(message = '') {
      testing = false;
      for (const [i,node] of labels.entries()) {
        if (!node.isConnected) track.children[i].replaceChildren(node);
      }
      caption.hidden = false;
      action.textContent = 'Tự nhớ các nhãn';
      action.setAttribute('aria-pressed','false');
      choices.replaceChildren();
      order.hidden = false;
      status.textContent = message;
    }
    function begin() {
      testing = true;
      caption.hidden = true;
      order.hidden = true;
      status.textContent = '';
      action.textContent = 'Hiện toàn bộ sơ đồ';
      action.setAttribute('aria-pressed','true');
    }
    action.addEventListener('click', () => {
      if (testing) { reset(); return; }
      begin();
      labels.forEach((node,i) => {
        const button = make('button','map-node','Hiện nhãn ' + (i + 1));
        button.setAttribute('data-covered','');
        node.replaceWith(button);
        button.addEventListener('click', () => {
          button.replaceWith(node);
          const next = track.querySelector('button[data-covered]');
          const remaining = track.querySelectorAll('button[data-covered]').length;
          status.textContent = words[i] + ' · Đã mở ' + (labels.length - remaining) + '/' + labels.length;
          if (next) next.focus({preventScroll:true});
          else { reset(status.textContent); action.focus({preventScroll:true}); }
        });
      });
      track.querySelector('button').focus({preventScroll:true});
    });
    // Only sequences have a meaningful order. Comparisons and evidence maps keep free recall.
    if (ordered) order.addEventListener('click', () => {
      begin();
      let step = 0, misses = 0;
      const pool = labels.map((node,i) => {
        const slot = make('span','map-node','Bước ' + (i+1));
        slot.setAttribute('data-covered','');
        node.replaceWith(slot);
        const pick = make('button','map-pick',words[i]);
        pick.addEventListener('click', () => {
          if (i !== step) {
            misses++;
            status.textContent = 'Chưa đúng bước ' + (step + 1) + '. Hãy thử một nhãn khác.';
            pick.setAttribute('data-miss','');
            return;
          }
          slot.replaceWith(node);
          pick.remove();
          for (const left of choices.children) left.removeAttribute('data-miss');
          if (++step === labels.length) {
            reset(misses ? 'Đã xếp đúng. Thử kể lại diễn biến bằng lời của bạn.' : 'Chính xác ngay lần đầu. Hãy thử câu vận dụng.');
            order.focus({preventScroll:true});
          } else {
            status.textContent = 'Đúng. Chọn bước ' + (step + 1) + ' trong sơ đồ.';
            choices.firstElementChild.focus({preventScroll:true});
          }
        });
        return pick;
      });
      const original = pool.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i],pool[j]] = [pool[j],pool[i]];
      }
      if (pool.every((item,i) => original[i] === item)) pool.push(pool.shift());
      choices.append(...pool);
      status.textContent = 'Chọn từng nhãn theo thứ tự diễn biến.';
      pool[0].focus({preventScroll:true});
    });
    action.hidden = false;
    action.setAttribute('aria-pressed','false');
    let printOpen = false;
    const key = diagram.querySelector('.map-key');
    window.addEventListener('beforeprint', () => {
      reset();
      if (key) { printOpen = key.open; key.open = true; }
    });
    window.addEventListener('afterprint', () => { if (key) key.open = printOpen; });
  }

  // Use the original plate controls so the title picker and arrow navigation stay in sync.
  document.addEventListener('DOMContentLoaded', () => {
    for (const atlas of document.querySelectorAll('[data-section-map] [data-art]')) {
      const frames = [...atlas.querySelectorAll('[data-art-frame]')];
      const controls = atlas.querySelector('.lens-controls');
      const showAll = atlas.querySelector('[data-art-all]');
      if (!controls || controls.hidden || !showAll || !frames.length) continue;
      const picker = make('select','map-plate-picker');
      picker.setAttribute('aria-label','Chọn hình theo tên');
      for (const frame of frames) {
        const caption = frame.querySelector('figcaption').cloneNode(true);
        caption.querySelector('button')?.remove();
        picker.add(new Option(caption.textContent.trim(), picker.length));
      }
      const sync = () => {
        picker.disabled = showAll.getAttribute('aria-pressed') === 'true';
        picker.selectedIndex = picker.disabled ? -1 : frames.findIndex(f => !f.hidden);
      };
      picker.addEventListener('change', () => {
        const i = picker.selectedIndex;
        const start = i < 4 ? 0 : 4;
        atlas.querySelector('[data-art-group="'+start+'"]').click();
        for (let j=start; j<i; j++) atlas.querySelector('[data-art-next]').click();
      });
      controls.after(picker);
      new MutationObserver(sync).observe(showAll,{attributes:true,attributeFilter:['aria-pressed']});
      sync();
    }
  }, {once:true});
})();
