(() => {
  const layout = document.querySelector(".reader-layout");
  if (layout) {
    const menu = layout.querySelector(".reader-menu");
    const select = layout.querySelector("[data-reading-size]");
    const sizeKey = "on-thi-21-ngay:co-chu";
    const narrow = matchMedia("(max-width: 56rem)");
    menu.open = !narrow.matches;
    narrow.addEventListener("change", () => { menu.open = !narrow.matches; });
    try {
      const size = localStorage.getItem(sizeKey);
      if (["small", "normal", "large"].includes(size)) select.value = size;
    } catch { /* The control also works without storage. */ }
    layout.dataset.size = select.value;
    select.addEventListener("change", () => {
      layout.dataset.size = select.value;
      try { localStorage.setItem(sizeKey, select.value); } catch { /* Size applies to this page. */ }
    });
    const links = [...menu.querySelectorAll("nav a")];
    menu.addEventListener("click", event => {
      if (narrow.matches && event.target.closest("a")) menu.open = false;
    });
    function markSection() {
      const target = document.getElementById(location.hash.slice(1));
      const section = target?.closest(".chapter-subsection");
      const activeHash = section ? "#" + section.id : location.hash;
      for (const item of links) {
        if (item.hash === activeHash) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
      }
    }
    const panel = layout.querySelector("[data-notebook]");
    if (panel) {
      const toggle = layout.querySelector("[data-notebook-toggle]");
      const sections = [...layout.querySelectorAll(".chapter-subsection")];
      const notes = [...panel.querySelectorAll("[data-note-number]")];
      const storageKey = "on-thi-21-ngay:so-tay:v1:" + panel.dataset.notebook;
      let unlocked = 0;
      try {
        const stored = Number(localStorage.getItem(storageKey));
        if (Number.isInteger(stored)) unlocked = Math.max(0, Math.min(notes.length, stored));
      } catch { /* The notebook also works for the current visit. */ }
      let active = -1, lastCount = -1;
      function present(position) {
        if (position > unlocked) {
          unlocked = position;
          try {
            const other = Number(localStorage.getItem(storageKey));
            if (Number.isInteger(other)) unlocked = Math.max(unlocked, Math.min(notes.length, other));
            localStorage.setItem(storageKey, String(unlocked));
          } catch { /* Use memory only. */ }
        }
        if (position === active && unlocked === lastCount) return;
        lastCount = unlocked;
        toggle.querySelector("[data-note-count]").textContent = unlocked + "/" + notes.length;
        panel.querySelector(".rail-empty").hidden = unlocked > 0;
        panel.querySelector(".rail-ending").hidden = unlocked < notes.length;
        notes.forEach((note, i) => {
          note.hidden = i >= unlocked;
          note.classList.toggle("current-note", i + 1 === position);
          if (position !== active && i + 1 === position) {
            const past = notes[active - 1];
            if (past && !past.contains(document.activeElement)) past.querySelector("details").open = false;
            note.querySelector("details").open = true;
          }
        });
        active = position;
      }
      function positionOnPage() {
        const boundary = narrow.matches
          ? Math.min(innerHeight * .45, layout.querySelector(".reader-rail").getBoundingClientRect().bottom + 75)
          : Math.min(175, innerHeight * .25);
        let index = 0;
        for (const [i, section] of sections.entries()) {
          if (section.getBoundingClientRect().top > boundary) break;
          index = i + 1;
        }
        present(index);
      }
      function presentHash() {
        const target = document.getElementById(location.hash.slice(1));
        const section = target?.closest(".chapter-subsection");
        if (section && sections.includes(section)) present(sections.indexOf(section) + 1);
        else if (target?.closest(".chapter-assessment")) present(sections.length);
        else positionOnPage();
      }
      function setPanel(open) {
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        layout.querySelector(".reader-rail").classList.toggle("show-notebook", open);
        if (open && active > 0) notes[active - 1].querySelector("details").open = true;
      }
      toggle.hidden = false;
      toggle.addEventListener("click", () => setPanel(panel.hidden));
      panel.addEventListener("click", event => {
        if (narrow.matches && event.target.closest("a")) setPanel(false);
      });
      layout.querySelector(".reader-rail").addEventListener("keydown", event => {
        if (event.key === "Escape" && !panel.hidden) { setPanel(false); toggle.focus(); }
      });
      let frame = 0;
      function schedulePosition() {
        if (frame) return;
        frame = requestAnimationFrame(() => { frame = 0; positionOnPage(); });
      }
      presentHash();
      window.addEventListener("scroll", schedulePosition, { passive: true });
      window.addEventListener("resize", schedulePosition);
      window.addEventListener("hashchange", presentHash);
      window.addEventListener("pageshow", presentHash);
      window.addEventListener("storage", event => {
        if (event.key !== storageKey) return;
        const count = Number(event.newValue);
        if (Number.isInteger(count) && count > unlocked && count <= notes.length) {
          unlocked = count;
          present(Math.max(active, 0));
        }
      });
    }
    markSection();
    window.addEventListener("hashchange", markSection);
  }
  const filters = document.querySelector(".notebook-filters");
  if (filters) {
    filters.hidden = false;
    const search = filters.querySelector("[data-note-search]");
    const onlyFormulas = filters.querySelector("[data-only-formulas]");
    const chapters = [...document.querySelectorAll(".lookup-chapter")];
    const tables = [...document.querySelectorAll(".notebook-tables > section")];
    const fold = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("vi").replaceAll("đ", "d");
    const entries = chapters.map(ch => [...ch.querySelectorAll(".lookup-entry")].map(el => ({
      el, text: fold(ch.dataset.chapterTitle + " " + el.textContent)
    })));
    function filter() {
      const terms = fold(search.value).trim().split(/\s+/).filter(Boolean);
      let count = 0, foundTables = 0;
      tables.forEach(table => {
        table.hidden = onlyFormulas.checked || !terms.every(t => fold(table.textContent).includes(t));
        if (!table.hidden) foundTables++;
      });
      chapters.forEach((chapter, i) => {
        let found = 0;
        for (const row of entries[i]) {
          row.el.hidden = (onlyFormulas.checked && row.el.dataset.formula !== "1") || !terms.every(t => row.text.includes(t));
          if (!row.el.hidden) found++;
        }
        chapter.hidden = !found;
        count += found;
      });
      filters.querySelector("output").textContent = count + " tiểu mục" + (foundTables ? " · " + foundTables + " bảng tra" : "");
    }
    search.addEventListener("input", filter);
    onlyFormulas.addEventListener("change", filter);
    filter();
  }
  const landingLink = document.querySelector("[data-current-lesson]");
  if (landingLink) {
    const formatter = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit",
    });
    const today = formatter.format(new Date());
    const scheduled = document.querySelector('time[datetime="' + today + '"]');
    const lesson = scheduled?.closest("li").querySelector("a");
    if (lesson) {
      landingLink.href = lesson.href;
      const row = scheduled.closest("li");
      document.querySelector("[data-today-course]").textContent = scheduled.textContent + " · " + row.dataset.course;
      document.querySelector("[data-today-focus]").textContent = lesson.textContent;
      document.querySelector("[data-today-stop]").textContent = row.dataset.stop;
    }
  }

  function showAnswer(hash) {
    const target = document.getElementById(hash.slice(1));
    const answers = target?.closest("details.embedded-answers");
    if (answers) {
      answers.open = true;
      if (target !== answers) target.scrollIntoView();
    }
  }

  for (const trigger of document.querySelectorAll("[data-open-answer]")) {
    trigger.addEventListener("click", () => showAnswer(trigger.hash));
  }
  window.addEventListener("hashchange", () => showAnswer(location.hash));
  showAnswer(location.hash);

  document.addEventListener("click", event => {
    const opener = event.target.closest("[data-zoom]");
    if (!opener) return;
    const figure = opener.closest("figure");
    const dialog = document.createElement("dialog");
    dialog.className = "diagram-zoom";
    dialog.setAttribute("aria-label", figure.querySelector("svg").getAttribute("aria-label"));
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Đóng hình";
    close.addEventListener("click", () => dialog.close());
    const viewport = document.createElement("div");
    viewport.className = "diagram-pan";
    // A standalone image also isolates clip paths in the enlarged drawing.
    const img = document.createElement("img");
    const svg = figure.querySelector("svg");
    img.alt = svg.getAttribute("aria-label");
    const asset = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {type: "image/svg+xml"}));
    img.src = asset;
    viewport.append(img);
    dialog.append(close, viewport);
    if (figure.querySelector(".figure-key[open]")) dialog.append(figure.querySelector(".figure-labels").cloneNode(true));
    dialog.addEventListener("close", () => { URL.revokeObjectURL(asset); dialog.remove(); opener.focus(); }, {once:true});
    document.body.append(dialog);
    dialog.showModal();
  });

  // Reading an alternative is independent of submitting or changing an answer.
  for(const directory of document.querySelectorAll(".mastery-directory")){
    const search=directory.querySelector(".mastery-search");
    const input=search.querySelector("input"),count=search.querySelector("output");
    const normalize=text=>text.toLocaleLowerCase("vi").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
    const groups=[...directory.querySelectorAll("[data-mastery-group]")].map(group=>({
      group,chapter:normalize(group.querySelector("h3").textContent),
      items:[...group.querySelectorAll("li")].map(item=>({item,label:normalize(item.textContent)}))}));
    function filter(){
      const words=normalize(input.value.trim()).split(/\s+/).filter(Boolean);
      let visible=0;
      for(const {group,chapter,items} of groups){
        let found=0;
        for(const {item,label} of items){
          item.hidden=!words.every(w=>(chapter+" "+label).includes(w));
          if(!item.hidden)found++;
        }
        group.hidden=!found;visible+=found;
      }
      count.textContent=words.length?(visible?visible+" bài phù hợp":"Chưa có bài khớp từ khóa này."):"";
    }
    input.addEventListener("input",filter);search.hidden=false;
  }


  function choicePanel(box, options, answer, selected, notes, order) {
    if (!Array.isArray(notes) || notes.length !== options.length) return;
    const panel=document.createElement("section");
    panel.className="choice-insight";
    panel.setAttribute("aria-label","Lập luận theo phương án");
    const title=document.createElement("strong"),message=document.createElement("p");
    message.className="choice-reason";
    const controls=document.createElement("div");
    controls.className="choice-controls";
    const group=document.createElement("div");
    group.className="choice-switch";
    group.setAttribute("role","group");group.setAttribute("aria-label","Đối chiếu các phương án");
    const label=document.createElement("span");
    label.textContent="Đối chiếu từng phương án";controls.append(label,group);
    const buttons=[];
    const show=i=>{
      title.textContent=(i===answer?"Đúng · ":"Vì sao loại ")+String.fromCharCode(65+order.indexOf(i))+". "+options[i];
      message.textContent=notes[i];
      buttons.forEach(({b,n})=>b.setAttribute("aria-pressed",String(n===i)));
    };
    order.forEach((n,pos)=>{
      const b=document.createElement("button");b.type="button";
      const letter=String.fromCharCode(65+pos);
      b.textContent=letter;b.setAttribute("aria-label",letter+". "+options[n]);
      b.title=options[n];b.addEventListener("click",()=>show(n));
      buttons.push({b,n});group.append(b);
    });
    panel.append(controls,title,message);show(selected);box.append(panel);
  }
  window.studyChoicePanel=choicePanel;


  function displayAnswer(box, fieldset, value, answer, explanation, notes) {
    const selected = String(value), correct = String(answer), right = selected === correct;
    const radios = [...fieldset.querySelectorAll('input[type="radio"]')];
    for (const radio of radios) {
      const label = radio.closest("label");
      label.classList.toggle("answer-option-correct", radio.value === correct);
      label.classList.toggle("answer-option-incorrect", radio.value === selected && !right);
      radio.disabled = radio.value !== selected;
    }
    const option = n => radios.find(r => r.value === n).closest("label").textContent.trim();
    const verdict = document.createElement("strong");
    verdict.className = "answer-verdict";
    verdict.textContent = right ? "Đúng" : "Chưa đúng";
    box.dataset.result = right ? "right" : "wrong";
    box.replaceChildren(verdict);
    if (!right) {
      const picked = document.createElement("p");
      picked.textContent = "Bạn chọn " + option(selected);
      box.append(picked);
    }
    if (!notes && fieldset.dataset.choiceNotes) notes=JSON.parse(fieldset.dataset.choiceNotes);
    if (notes) {
      const order=radios.map(r=>Number(r.value));
      const labels=[];
      radios.forEach(r=>{labels[Number(r.value)]=r.closest("label").textContent.trim().replace(/^[A-Z]\.\s*/,"");});
      choicePanel(box,labels,Number(answer),Number(value),notes,order);
    }
    const key = document.createElement("p");
    key.textContent = "Đáp án đúng · " + option(correct);
    box.append(key);
    // Show the full worked key once. Direct editorial feedback may add a different insight.
    if (typeof explanation === "string" && right && notes?.[Number(value)]===explanation) return;
    if (typeof explanation === "string") {
      const reason = document.createElement("p");
      reason.className = "practice-prose";
      reason.textContent = explanation;
      box.append(reason);
    } else {
      if (!right || !notes || explanation.textContent.trim()!==notes[Number(value)]) box.append(explanation);
    }
  }
  window.studyDisplayAnswer = displayAnswer;

  function setupStudyForm(form) {
    const fields = [...form.querySelectorAll('input[type="radio"][data-response]')];
    const essays = [...form.querySelectorAll("textarea[data-response]")];
    const marks = [...form.querySelectorAll("[data-criterion]")];
    const gradeButton = form.querySelector("[data-grade]");
    const score = form.querySelector(".daily-score");
    const status = form.querySelector(".save-status");
    const key = "on-thi-21-ngay:v1:" + form.dataset.study;
    const total = new Set(fields.map(field => field.name)).size;
    const groups = [...form.querySelectorAll("[data-group-progress]")].map(label => ({
      label,
      questions: [...document.getElementById(label.dataset.groupProgress).querySelectorAll("fieldset")],
    }));
    let storageAvailable = true;

    function restore() {
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "{}") || {};
        const choices = saved.choices || {};
        for (const field of fields) field.checked = choices[field.name] === field.value;
        for (const essay of essays) {
          const value = saved.essays?.[essay.id] ?? (essays.length === 1 ? saved.essay : "");
          if (typeof value === "string") essay.value = value;
        }
        for (const mark of marks) mark.checked = saved.marks?.[mark.id] === true;
      } catch {
        storageAvailable = false;
      }
    }
    restore();

    const progress = document.createElement("p");
    progress.className = "meta";
    const meter=document.createElement("progress"); meter.className="form-meter"; meter.max=Math.max(total,1); meter.setAttribute("aria-label","Trắc nghiệm đã chọn đáp án");
    form.prepend(progress,meter);

    function updateProgress() {
      const selected = fields.filter(field => field.checked);
      meter.value=selected.length;
      progress.textContent = selected.length + "/" + total + " câu trắc nghiệm đã chọn";
      for (const {label, questions} of groups) {
        const count = questions.filter(item => item.querySelector("input:checked")).length;
        label.textContent = count + "/" + questions.length;
        label.setAttribute("aria-label", "Đã chọn " + count + " trên " + questions.length + " câu");
      }
      for (const box of form.querySelectorAll(".rubric")) {
        const criteria=[...box.querySelectorAll("[data-criterion]")];
        const sum=rows=>rows.reduce((total,mark)=>total+Number(mark.dataset.weight||1),0);
        box.querySelector("[data-rubric-score]").textContent=sum(criteria.filter(mark=>mark.checked))+"/"+sum(criteria);
      }
      return selected;
    }

    function updateStatus() {
      status.textContent = storageAvailable
        ? "Bài làm được lưu trong trình duyệt này."
        : "Sao chép bài làm trước khi đóng trang nếu bạn muốn giữ lại.";
    }

    form.addEventListener("submit", event => event.preventDefault());
    for (const button of form.querySelectorAll("[data-grade-group]")) {
      const group = button.closest(".bank-group");
      const feedback = group.querySelector(".group-score");
      group.addEventListener("change", () => { feedback.textContent = ""; });
      button.addEventListener("click", () => {
        const items = [...group.querySelectorAll("[data-correct]")];
        const answered = items.filter(item => item.querySelector("input:checked"));
        if (answered.length !== items.length) {
          feedback.textContent = "Còn " + (items.length - answered.length) + " câu chưa chọn.";
          return;
        }
        const misses = items.filter(item => item.querySelector("input:checked").value !== item.dataset.correct);
        feedback.textContent = "Đúng " + (items.length - misses.length) + "/" + items.length + " câu.";
        if (misses.length) feedback.append(" Xem lời giải ");
        misses.forEach((item, index) => {
          const target = document.createElement("a");
          target.href = "#giai-" + item.id;
          target.textContent = item.querySelector(".question-code").textContent;
          target.addEventListener("click", () => showAnswer(target.hash));
          feedback.append(target, index + 1 === misses.length ? "." : ", ");
        });
      });
    }
    if (gradeButton) gradeButton.addEventListener("click", () => {
      const items = [...form.querySelectorAll("[data-correct]")];
      const missed = [];
      let attempted = 0;
      for (const item of items) {
        const checked = item.querySelector("input:checked");
        if (checked) attempted++;
        const correct = checked?.value === item.dataset.correct;
        if (!correct) missed.push(item);
      }
      if (attempted < items.length) {
        score.textContent = "Bạn đã chọn " + attempted + "/" + items.length + " câu. Chọn tiếp các câu còn trống để chấm bài.";
      } else {
        score.textContent = "Bạn đúng " + (items.length - missed.length) + "/" + items.length + " câu. " +
          (missed.length ? "Xem lời giải " : form.hasAttribute("data-daily") ? "Đối chiếu với điểm dừng của buổi học." : "Tự chấm bài viết theo từng ý trong phần lời giải.");
        missed.forEach((item, index) => {
          const link = document.createElement("a");
          link.href = "#giai-" + item.id;
          link.textContent = item.querySelector(".question-code").textContent;
          score.append(link, index === missed.length - 1 ? "." : ", ");
        });
        const answerSheet = form.querySelector(".daily-key") || form.parentElement.querySelector(".daily-key");
        if (answerSheet) answerSheet.open = missed.length > 0;
      }
    });
    form.addEventListener("input", event => {
      const field = event.target;
      updateProgress();
      if (score) score.textContent = "";
      try {
        const previous = JSON.parse(localStorage.getItem(key) || "{}") || {};
        if (fields.includes(field)) (previous.choices ??= {})[field.name] = field.value;
        else if (essays.includes(field)) (previous.essays ??= {})[field.id] = field.value;
        else if (marks.includes(field)) (previous.marks ??= {})[field.id] = field.checked;
        localStorage.setItem(key, JSON.stringify(previous));
        storageAvailable = true;
      } catch {
        storageAvailable = false;
      }
      updateStatus();
    });
    form.addEventListener("study:retry", event => {
      const radio = event.target.querySelector('input[type="radio"]');
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "{}") || {};
        if (saved.choices) delete saved.choices[radio.name];
        localStorage.setItem(key, JSON.stringify(saved));
      } catch { storageAvailable = false; }
      const groupScore = event.target.closest(".bank-group")?.querySelector(".group-score");
      if (groupScore) groupScore.textContent = "";
      if (score) score.textContent = "";
      updateProgress(); updateStatus();
    });
    function refresh() { restore(); updateProgress(); updateStatus(); }
    window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
    window.addEventListener("storage", event => { if (event.key === key) refresh(); });

    updateProgress();
    updateStatus();
  }

  document.querySelectorAll("form[data-study]").forEach(setupStudyForm);

  const courseSlugs = ["sinh-hoc-te-bao", "vi-sinh-vat", "sinh-hoc-phan-tu-di-truyen"];
  const course = document.body.dataset.studyCourse || location.pathname.split("/").find(part => courseSlugs.includes(part));
  const currentPath = location.pathname.split("/" + course + "/")[1] || "";
  const extraMemory = new Map();
  const bookQuestions = [...document.querySelectorAll("fieldset[data-correct]")];
  function extraKey(field) {
    return field.dataset.extraCode && course ? "on-thi:bo-tro:1:" + course + ":" + field.dataset.extraCode : "";
  }
  function readExtra(key) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw) || {};
    } catch {}
    return extraMemory.get(key) || {};
  }
  function writeExtra(field, choice) {
    const key = extraKey(field);
    if (!key) return;
    const record = readExtra(key);
    record.choice = choice;
    if (choice !== null) {
      record.tries = (record.tries || 0) + 1;
      record.last = record.shown = Date.now();
      record.right = choice === field.dataset.correct;
      record.label = field.querySelector("legend").textContent.trim();
      record.path = currentPath ? currentPath + "#" + field.id : "";
    }
    extraMemory.set(key, record);
    try { localStorage.setItem(key, JSON.stringify(record)); } catch {}
    window.dispatchEvent(new Event("study:progress"));
  }
  function clearAnswer(field) {
    field.querySelector(":scope > .answer-feedback")?.remove();
    delete field.dataset.gradedChoice;
    for (const radio of field.querySelectorAll('input[type="radio"]')) {
      radio.disabled = false;
      radio.closest("label").classList.remove("answer-option-correct", "answer-option-incorrect");
    }
  }
  function showBookAnswer(field, fresh) {
    const radio = field.querySelector('input[type="radio"]:checked');
    if (!radio) { clearAnswer(field); return; }
    if (field.dataset.gradedChoice === radio.value) return;
    const template = field.querySelector("template[data-explanation]");
    const original = document.getElementById("giai-" + field.id);
    if (!template && !original) return;
    const reason = document.createDocumentFragment();
    if (template) reason.append(template.content.cloneNode(true));
    else for (const node of original.children) {
      if (node.matches("p:not(.group-study-notes), .quant-solution, .formula-card, .follow-on")) reason.append(node.cloneNode(true));
    }
    let box = field.querySelector(":scope > .answer-feedback");
    if (!box) {
      box = document.createElement("div");
      box.className = "answer-feedback";
      box.setAttribute("aria-live", "polite");
      field.append(box);
    }
    const revision=field.dataset.choiceRevision?JSON.parse(field.dataset.choiceRevision):null;
    let historical=false;
    if(revision && Number(radio.value)===revision.slot){
      const revisionKey="on-thi:cau-hieu-dinh:1:"+revision.id;
      try {
        if(fresh)localStorage.setItem(revisionKey,"1");
        else historical=localStorage.getItem(revisionKey)!=="1";
      } catch {}
    }
    displayAnswer(box, field, radio.value, field.dataset.correct, reason);
    if(historical){
      const title=box.querySelector(".answer-verdict");
      title.textContent="Lựa chọn đã lưu trước khi hiệu đính";
      const picked=title.nextElementSibling;
      if(picked?.tagName==="P")picked.textContent="Trong bản trước, phương án bạn chọn ghi “"+revision.before+"”. "+revision.reason;
    }
    field.dataset.gradedChoice = radio.value;
    const retry = document.createElement("button");
    retry.type = "button"; retry.className = "button secondary"; retry.textContent = "Thử lại câu này";
    retry.addEventListener("click", () => {
      radio.checked = false;
      clearAnswer(field);
      writeExtra(field, null);
      field.dispatchEvent(new Event("study:retry", {bubbles:true}));
      field.querySelector('input[type="radio"]').focus();
    });
    box.append(retry);
    if (fresh) {
      writeExtra(field, radio.value);
      field.dispatchEvent(new CustomEvent("study:answered", {bubbles:true, detail:Number(radio.value)}));
    }
  }
  function restoreBookAnswers() {
    for (const field of bookQuestions) {
      const key = extraKey(field);
      if (key) {
        // Aliases in a combined worksheet do not share an HTML id, only a saved question.
        if (!field.id) field.id = "them-" + field.dataset.extraCode + "-" + field.querySelector("input").name;
        const prior = readExtra(key);
        if (Object.hasOwn(prior, "choice")) {
          for (const radio of field.querySelectorAll('input[type="radio"]')) radio.checked = radio.value === prior.choice;
        }
      }
      showBookAnswer(field, false);
    }
  }
  document.addEventListener("change", event => {
    const radio = event.target.closest('input[type="radio"]');
    const field = radio?.closest("fieldset[data-correct]");
    if (field) showBookAnswer(field, true);
  });
  restoreBookAnswers();
  window.addEventListener("pageshow", event => { if (event.persisted) restoreBookAnswers(); });
  window.addEventListener("storage", event => {
    if (!event.key || event.key.startsWith("on-thi-21-ngay:v1:") || event.key.startsWith("on-thi:bo-tro:1:")) restoreBookAnswers();
  });
})();


(() => {
  const panel = document.getElementById("reading-notes");
  if (!panel) return;
  const dialog = document.getElementById("term-dialog");
  const shortcut = document.querySelector("[data-note-open]");
  const wide = matchMedia("(min-width: 70rem)");
  const position = document.createComment("Ghi chú khi đọc");
  panel.before(position);
  const cards = new Map([...panel.querySelectorAll(".term-card")].map(card => [card.dataset.key, card]));
  const select = panel.querySelector("[data-term-select]");
  const nearby = panel.querySelector(".term-neighbors");
  const close = dialog.querySelector("[data-term-close]");
  const contexts = [...document.querySelectorAll(".chapter-reading [data-reading-keys]")];
  if (!cards.size || !contexts.length || !dialog.showModal) return;

  const announce = document.createElement("span");
  announce.className = "reading-announcement";
  announce.setAttribute("role", "status");
  announce.setAttribute("aria-live", "polite");
  panel.append(announce);
  const back = document.createElement("button");
  back.className = "back-to-term";
  back.type = "button";
  back.textContent = "Về từ vừa chọn";
  back.hidden = true;
  let lastLink;
  back.addEventListener("click", () => lastLink?.focus());
  panel.append(back);
  let current, picked, returnTo, pending = false;
  function show(key) {
    if (!cards.has(key)) return;
    for (const [id, card] of cards) card.hidden = id !== key;
    picked = select.value = key;
    nearby.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.key === key)));
  }
  function setContext(node) {
    if (!node || current === node) return;
    current = node;
    nearby.replaceChildren();
    const keys = node.dataset.readingKeys.split(/\s+/).filter(key => cards.has(key));
    for (const key of keys.slice(0, 4)) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.key = key;
      b.replaceChildren(...Array.from(cards.get(key).querySelector("h3").childNodes, node => node.cloneNode(true)));
      nearby.append(b);
    }
    if (keys.length) show(keys[0]);
    const unit = node.closest(".chapter-subsection");
    const jump = panel.querySelector(".reading-note-return");
    jump.hidden = !unit;
    if (unit) jump.href = "#" + unit.id + "-chot";
  }
  function contextAtScreen() {
    const edge = Math.min(innerHeight * .34, 235);
    let active = contexts[0];
    for (const context of contexts) {
      if (context.getBoundingClientRect().top > edge) break;
      active = context;
    }
    return active;
  }
  function open(key, trigger) {
    if (!wide.matches) {
      returnTo = trigger;
      if (!dialog.open) {
        dialog.append(panel);
        dialog.showModal();
        close.focus({preventScroll: true});
      }
    }
    show(key);
    if (wide.matches) {
      panel.scrollTop = 0;
      if (trigger?.classList.contains("term-link")) {
        const bottom = cards.get(key).querySelector(".term-example").getBoundingClientRect().bottom;
        const needed = bottom - innerHeight + 20;
        const available = Math.min(panel.getBoundingClientRect().top - 16, trigger.getBoundingClientRect().top - 72);
        if (needed > 0 && available > 0) window.scrollBy(0, Math.min(needed, available));
      }
    }
  }
  function backToReading() {
    position.after(panel);
    if (returnTo?.isConnected) returnTo.focus({preventScroll:true});
    returnTo = null;
  }
  panel.querySelector(".term-controls").hidden = false;
  panel.append(nearby);
  const jump = document.createElement("a");
  jump.className = "reading-note-return";
  jump.textContent = "Xem ý chốt của tiểu mục";
  jump.hidden = true;
  panel.append(jump);
  document.documentElement.classList.add("term-notes-ready");
  shortcut.hidden = wide.matches;
  select.addEventListener("change", () => show(select.value));
  nearby.addEventListener("click", e => {
    const b = e.target.closest("button[data-key]");
    if (b) show(b.dataset.key);
  });
  document.addEventListener("click", e => {
    const a = e.target.closest(".term-link");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || !cards.has(a.dataset.term)) return;
    e.preventDefault();
    const block = a.closest("[data-reading-keys]") ||
      a.closest(".chapter-subsection")?.querySelector(".reading-leadin");
    if (block) setContext(block);
    open(a.dataset.term, a);
    lastLink = a;
    back.hidden = !wide.matches;
    const card = cards.get(a.dataset.term);
    if (wide.matches && e.detail === 0) card.focus({preventScroll:true});
    if (wide.matches && e.detail !== 0) announce.textContent = card.querySelector("h3").textContent + ". " + card.querySelector("p").textContent;
  });
  shortcut.addEventListener("click", () => { setContext(contextAtScreen()); open(picked, shortcut); });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", backToReading);
  dialog.addEventListener("click", e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    }
  });
  panel.addEventListener("click", e => {
    if (dialog.open && e.target.closest("a[href]")) {returnTo = null; dialog.close();}
  });
  wide.addEventListener("change", () => {
    shortcut.hidden = wide.matches;
    back.hidden = !wide.matches || !lastLink;
    if (wide.matches && dialog.open) dialog.close();
  });
  function refresh() {
    pending = false;
    if (!dialog.open) setContext(contextAtScreen());
  }
  window.addEventListener("scroll", () => {
    if (!pending) { pending = true; requestAnimationFrame(refresh); }
  }, {passive:true});
  refresh();
  const target = document.getElementById(location.hash.slice(1));
  if (target?.classList.contains("term-card")) open(target.dataset.key, shortcut);
})();


(() => {
  const toggle = document.querySelector("[data-english-toggle]");
  if (toggle) {
    const preference = "on-thi:tu-vung:hien-tieng-anh";
    try { toggle.checked = localStorage.getItem(preference) !== "off"; } catch {}
    const apply = () => document.documentElement.classList.toggle("reading-vi-only", !toggle.checked);
    apply();
    toggle.addEventListener("change", () => {
      apply();
      try { localStorage.setItem(preference, toggle.checked ? "on" : "off"); } catch {}
    });
  }
  const index = document.querySelector(".vocab-index");
  if (!index) return;
  const field = index.querySelector("[data-vocab-search]");
  const count = index.querySelector("[data-vocab-count]");
  const fold = value => value.toLocaleLowerCase("vi").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const rows = Array.from(index.querySelectorAll("li"), item => [item,fold(item.textContent)]);
  function filter() {
    const words = fold(field.value.trim()).split(/\s+/);
    let shown = 0;
    for (const [item,text] of rows) {
      item.hidden = !words.every(word => text.includes(word));
      if (!item.hidden) shown++;
    }
    count.textContent = shown ? shown + " mục từ" : "Chưa thấy mục từ. Hãy thử một từ ngắn hơn.";
  }
  function openFromLink() { if (location.hash === "#tu-vung") index.open = true; }
  openFromLink();
  window.addEventListener("hashchange",openFromLink);
  field.addEventListener("input",filter);
  filter();
})();
