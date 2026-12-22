/* PUFF Playful World — lightweight ambient and scroll effects. */
(() => {
  "use strict";
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  function addAmbientBlocks() {
    if (document.querySelector(".puff-world-motes")) return;
    const field = document.createElement("div");
    field.className = "puff-world-motes";
    field.setAttribute("aria-hidden", "true");
    const colors = ["#d7f36a", "#7bd6d4", "#ffb46f", "#c5a5ed", "#a3df91"];
    for (let i = 0; i < 15; i += 1) {
      const mote = document.createElement("i");
      mote.className = "puff-mote";
      mote.style.left = `${(i * 37 + 7) % 100}%`;
      mote.style.top = `${(i * 23 + 9) % 100}%`;
      mote.style.setProperty("--mote-size", `${6 + (i % 4) * 3}px`);
      mote.style.setProperty("--mote-color", colors[i % colors.length]);
      mote.style.setProperty("--mote-time", `${11 + (i % 6) * 2}s`);
      mote.style.setProperty("--mote-delay", `${-(i % 9)}s`);
      field.appendChild(mote);
    }
    document.body.prepend(field);
  }

  function setupReveal() {
    if (reduced || !("IntersectionObserver" in window)) return;
    document.body.classList.add("puff-motion-ready");
    const selectors = [
      ".intro-copy", ".intro-side", ".team-mission-card", ".pipeline-shell",
      ".department-role", ".section-heading", ".directory-overview-strip",
      ".employee-card", ".jukebox-panel", ".soundtrack-card"
    ].join(",");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("puff-in-view");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    const mark = (root = document) => {
      root.querySelectorAll?.(selectors).forEach((element) => {
        if (element.classList.contains("puff-reveal")) return;
        element.classList.add("puff-reveal");
        observer.observe(element);
      });
    };
    mark();

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.matches?.(selectors)) mark(node.parentElement || document);
          else mark(node);
        }
      }));
    });
    ["agentGrid", "soundtrackGrid"].forEach((id) => {
      const target = document.getElementById(id);
      if (target) mutationObserver.observe(target, { childList: true });
    });
  }

  function addSoftCardStagger() {
    const grids = ["agentGrid", "soundtrackGrid"];
    grids.forEach((id) => {
      const target = document.getElementById(id);
      if (!target) return;
      const apply = () => target.querySelectorAll(":scope > *").forEach((card, index) => {
        card.style.setProperty("--puff-card-delay", `${Math.min(index % 9, 8) * 35}ms`);
      });
      apply();
      new MutationObserver(apply).observe(target, { childList: true });
    });
  }

  const start = () => {
    addAmbientBlocks();
    setupReveal();
    addSoftCardStagger();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
