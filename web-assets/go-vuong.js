/* Optional, ungraded help attached only to questions with a curated diagnostic. */
(() => {
  "use strict";

  const packet = document.getElementById("go-vuong-packet");
  if (!packet) return;
  const {topics, links} = JSON.parse(packet.textContent);
  const mounted = new WeakMap();
  let nextId = 0;

  function element(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    return result;
  }

  function control(label, className, act) {
    const button = element("button", className, label);
    button.type = "button";
    button.addEventListener("click", act);
    return button;
  }

  function focal(tag, text) {
    const heading = element(tag, "diagnostic-heading", text);
    heading.tabIndex = -1;
    return heading;
  }

  function choices(prompt, labels, onPick) {
    const group = element("div", "diagnostic-options");
    group.setAttribute("role", "group");
    prompt.id = "diagnostic-prompt-" + (++nextId);
    group.setAttribute("aria-labelledby", prompt.id);
    const list = labels.map((label, i) => control(label, "diagnostic-option", () => {
      list.forEach((button, j) => button.setAttribute("aria-pressed", String(i === j)));
      onPick(i);
    }));
    list.forEach(button => button.setAttribute("aria-pressed", "false"));
    group.append(...list);
    return group;
  }

  function illustration(figure) {
    const frame = element("figure", "diagnostic-figure");
    const caption = element("figcaption", "", figure.caption);
    const drawing = new DOMParser().parseFromString(figure.svg, "image/svg+xml").documentElement;
    if (drawing.localName === "svg") {
      const graphic = document.importNode(drawing, true);
      const prefix = "diagnostic-graphic-" + (++nextId);
      const ids = new Map();
      for (const item of [graphic, ...graphic.querySelectorAll("[id]")]) {
        if (item.id) {
          const original = item.id;
          item.id = prefix + "-" + original;
          ids.set(original, item.id);
        }
      }
      if (ids.size) {
        for (const item of [graphic, ...graphic.querySelectorAll("*")]) {
          for (const attr of Array.from(item.attributes)) {
            const value = attr.value.replace(/url\(#([^)]+)\)/g, (original, id) =>
              ids.has(id) ? "url(#" + ids.get(id) + ")" : original);
            if (value !== attr.value) item.setAttribute(attr.name, value);
          }
        }
      }
      graphic.removeAttribute("width");
      graphic.removeAttribute("height");
      graphic.setAttribute("role", "img");
      if (!graphic.getAttribute("aria-label")) graphic.setAttribute("aria-label", figure.caption);
      graphic.removeAttribute("aria-labelledby");
      graphic.removeAttribute("aria-describedby");
      frame.append(graphic);
    }
    frame.append(caption);
    return frame;
  }

  function makePanel(topic) {
    const details = element("details", "diagnostic");
    details.setAttribute("aria-live", "off");
    const summary = element("summary", "diagnostic-open", "Tôi vướng ở bước nào?");
    const content = element("div", "diagnostic-body");
    const routeBox = element("div", "diagnostic-route");
    const topicName = element("p", "diagnostic-topic", topic.title);
    const probe = focal("h4", topic.probe.q);
    const probeOptions = choices(probe, topic.probe.options, pickRoute);
    const finish = control("Trở lại câu đang ôn", "diagnostic-back", () => {
      details.open = false;
      summary.focus();
    });

    function pickRoute(index) {
      const route = topic.routes[topic.probe.routes[index]];
      const title = focal("h4", route.heading);
      const explanation = element("p", "diagnostic-explanation", route.explanation);
      const transfer = route.transfer || topic.transfer;
      const exercise = element("section", "diagnostic-transfer");
      const transferTitle = focal("h5", transfer.q);
      const feedback = element("p", "diagnostic-transfer-feedback");
      feedback.setAttribute("role", "status");
      feedback.hidden = true;
      const buttons = choices(transferTitle, transfer.options, answer => {
        Array.from(buttons.children).forEach((button, i) => {
          delete button.dataset.answer;
          if (answer === i) button.dataset.answer = answer === transfer.correct ? "right" : "wrong";
        });
        feedback.hidden = false;
        feedback.dataset.answer = answer === transfer.correct ? "right" : "wrong";
        feedback.textContent = (answer === transfer.correct ? "Đúng. " : "Chưa đúng. ") + transfer.feedback[answer];
      });
      exercise.append(element("p", "diagnostic-step", "Thử một trường hợp khác"), transferTitle, buttons, feedback);
      const reset = control("Xét lại bước đầu", "diagnostic-reset", () => {
        Array.from(probeOptions.children).forEach(button => button.setAttribute("aria-pressed", "false"));
        routeBox.replaceChildren();
        probe.focus();
      });
      const actions = element("div", "diagnostic-actions");
      actions.append(reset, finish);
      routeBox.replaceChildren(title, explanation, illustration(route.figure), exercise, actions);
      title.focus({preventScroll:true});
      if (title.getBoundingClientRect().top > innerHeight - 42) title.scrollIntoView({block:"nearest"});
    }

    content.append(topicName, probe, probeOptions, routeBox);
    details.append(summary, content);
    return details;
  }

  function mount(feedback, itemId, position) {
    const topicId = links[itemId];
    if (!topicId || !feedback) return;
    const prior = mounted.get(feedback);
    if (prior?.parentNode) return;
    const panel = makePanel(topics[topicId]);
    panel.dataset.diagnosticTopic = topicId;
    if (position === "after") feedback.after(panel);
    else if (position && position.nodeType === 1) feedback.insertBefore(panel, position);
    else feedback.append(panel);
    mounted.set(feedback, panel);
  }

  // The grading engines know the exact durable question ID when they reveal the answer.
  window.studyDiagnostic = mount;

  function listenToExplanation(block, feedback, key) {
    if (!feedback || !links[key]) return;
    const refresh = () => {
      if (!feedback.hidden && feedback.textContent.trim()) mount(feedback, key, "after");
      else mounted.get(feedback)?.remove();
    };
    refresh();
    new MutationObserver(refresh).observe(feedback, {
      childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:["hidden"]
    });
  }

  for (const block of document.querySelectorAll("[data-story][id],[data-process][id]")) {
    const feedback = block.querySelector("[data-story-feedback],[data-feedback]");
    listenToExplanation(block, feedback, block.id);
  }
  for (const marker of document.querySelectorAll("[data-unsure-key]")) {
    const solution = marker.closest(".map-application")?.querySelector("details.map-key");
    if (solution) mount(solution, marker.dataset.unsureKey);
  }

  const quizPacket = document.getElementById("review-packet");
  if (quizPacket) {
    const quiz = JSON.parse(quizPacket.textContent);
    // An exam can opt into help on its submitted answer sheet and its retake, after grading.
    if (!quiz.page.startsWith("thi-")) {
      for (const item of quiz.items) {
        if (!links[item.id] || !item.anchor) continue;
        const field = document.getElementById(item.anchor);
        if (!field?.matches("fieldset[data-correct]")) continue;
        const refresh = () => {
          const solution = field.querySelector(":scope > .answer-feedback");
          if (solution && field.hasAttribute("data-graded-choice")) {
            mount(solution, item.id, solution.querySelector(":scope > button:last-child"));
          }
        };
        refresh();
        new MutationObserver(refresh).observe(field, {attributes:true, attributeFilter:["data-graded-choice"]});
      }
    }
  }
})();
