/* PUFF mascot controller: direction changes, expressions, helper bubble and reactions. */
(() => {
  "use strict";

  const base = "assets/puff-mascot/";
  const angles = ["front", "left", "right", "back", "top"];
  const angleAssets = {
    front: "assets/puff-angles/puff-front.png",
    left: "assets/puff-angles/puff-three-quarter-left.png",
    right: "assets/puff-angles/puff-three-quarter-right.png",
    back: "assets/puff-angles/puff-back.png",
    top: `${base}top.webp`
  };
  const expressions = ["happy", "winking", "excited", "confused", "sad", "surprised", "sleepy", "angry", "love", "celebrate"];
  const lines = [
    "Hi! I'm Puff. Click me and I'll turn around!",
    "Welcome to PUFF! The grass is soft. The deadlines are not.",
    "I found a secret! Jarvis says it needs a meeting.",
    "Need a hand? I have two tiny cloud hands. Sort of.",
    "You found me! No paperwork required. Yet.",
    "Psst… the jukebox has 22 songs. Toby backed them up twice."
  ];
  const buddy = document.createElement("div");
  buddy.className = "puff-buddy-shell";
  buddy.innerHTML = `
    <div class="puff-buddy-bubble" id="puffBuddyBubble" role="status" aria-live="polite">Hi! I'm Puff. Click me and I'll turn around!</div>
    <button class="puff-buddy-button" id="puffBuddyButton" type="button" aria-label="Puff mascot. Click to turn Puff around. Use arrow keys to change direction." aria-expanded="false" title="Click Puff to see another view">
      <img class="puff-buddy-image" id="puffBuddyImage" src="${base}front.webp" alt="Cute cloud mascot Puff" width="120" height="90">
      <span class="puff-buddy-sparkles" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i></span>
    </button>`;
  document.body.appendChild(buddy);

  const buddyButton = document.getElementById("puffBuddyButton");
  const buddyImage = document.getElementById("puffBuddyImage");
  const bubble = document.getElementById("puffBuddyBubble");
  const openingWrap = document.querySelector(".opening-mascot-wrap");
  const openingImage = document.querySelector(".opening-cloud-mascot");
  const profileModal = document.getElementById("profileModal");
  let angleIndex = 0;
  let bubbleTimer = 0;
  let poseTimer = 0;
  let lineIndex = 0;
  let isChatting = false;
  let buddyClickTimes = [];

  const assetPath = (name) => angleAssets[name] || `${base}${name}.webp`;
  const preload = [...angles, ...expressions].map(name => {
    const image = new Image(); image.src = assetPath(name); return image;
  });
  void preload;

  function applyImage(name) {
    const src = assetPath(name);
    if (buddyImage && buddyImage.getAttribute("src") !== src) buddyImage.src = src;
    if (openingImage && openingImage.getAttribute("src") !== src) openingImage.src = src;
  }

  function setAngle(name, updateMain = true) {
    const safe = angles.includes(name) ? name : "front";
    angleIndex = angles.indexOf(safe);
    if (buddyImage) buddyImage.src = assetPath(safe);
    if (updateMain && openingImage) openingImage.src = assetPath(safe);
    buddyButton?.setAttribute("aria-label", `Puff is facing ${safe}. Click to turn Puff around. Use arrow keys to change direction.`);
  }

  function setPose(name, duration = 0, message = "", options = {}) {
    const safe = expressions.includes(name) || angles.includes(name) ? name : "happy";
    window.clearTimeout(poseTimer);
    applyImage(safe);
    if (options.celebrate) {
      buddy.classList.remove("is-celebrating");
      void buddy.offsetWidth;
      buddy.classList.add("is-celebrating");
      window.setTimeout(() => buddy.classList.remove("is-celebrating"), 720);
    }
    if (message) showBubble(message, options.keepBubble ?? true);
    if (duration > 0) {
      poseTimer = window.setTimeout(() => {
        if (buddyImage) buddyImage.src = assetPath(angles[angleIndex] || "front");
        if (openingImage) openingImage.src = assetPath(angles[angleIndex] || "front");
      }, duration);
    }
  }

  function showBubble(message, keep = true) {
    if (!message) return;
    bubble.textContent = message;
    buddy.classList.add("is-chatting");
    buddyButton.setAttribute("aria-expanded", "true");
    isChatting = true;
    window.clearTimeout(bubbleTimer);
    if (!keep) {
      bubbleTimer = window.setTimeout(hideBubble, 3100);
    }
  }

  function hideBubble() {
    buddy.classList.remove("is-chatting");
    buddyButton.setAttribute("aria-expanded", "false");
    isChatting = false;
  }

  function cycleAngle(direction = 1) {
    angleIndex = (angleIndex + direction + angles.length) % angles.length;
    const next = angles[angleIndex];
    setAngle(next);
    buddy.classList.remove("is-clicked");
    void buddy.offsetWidth;
    buddy.classList.add("is-clicked");
    window.setTimeout(() => buddy.classList.remove("is-clicked"), 460);
    lineIndex = (lineIndex + 1) % lines.length;
    showBubble(lines[lineIndex], false);
    return next;
  }

  buddyButton.addEventListener("click", () => cycleAngle(1));
  buddyButton.addEventListener("pointerenter", () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setPose("winking");
  });
  buddyButton.addEventListener("pointerleave", () => {
    if (!isChatting) setAngle(angles[angleIndex], false);
  });
  buddyButton.addEventListener("pointermove", event => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = buddyButton.getBoundingClientRect();
    const x = event.clientX - rect.left;
    if (x < rect.width * .34) setAngle("left", false);
    else if (x > rect.width * .66) setAngle("right", false);
    else setAngle("front", false);
  });
  buddyButton.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); cycleAngle(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); cycleAngle(1); }
    if (event.key === "ArrowUp") { event.preventDefault(); setPose("happy", 1800, "Puff says hello!", { keepBubble: false }); }
    if (event.key === "ArrowDown") { event.preventDefault(); setPose("sleepy", 1800, "A tiny cloud nap. Just one minute.", { keepBubble: false }); }
  });

  if (openingWrap && openingImage) {
    openingWrap.style.pointerEvents = "auto";
    openingWrap.addEventListener("pointermove", event => {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const rect = openingWrap.getBoundingClientRect();
      const x = event.clientX - rect.left;
      if (x < rect.width * .38) openingImage.src = assetPath("left");
      else if (x > rect.width * .62) openingImage.src = assetPath("right");
      else openingImage.src = assetPath("front");
    });
    openingWrap.addEventListener("pointerenter", () => { openingImage.src = assetPath("winking"); });
    openingWrap.addEventListener("pointerleave", () => { openingImage.src = assetPath("front"); });
    openingWrap.addEventListener("click", () => {
      openingImage.src = assetPath("excited");
      window.setTimeout(() => { if (openingImage) openingImage.src = assetPath("front"); }, 1450);
    });
  }

  document.getElementById("enterAgency")?.addEventListener("click", () => setPose("excited", 1700, "Yay! Come on in!", { keepBubble: false }));
  document.getElementById("skipOpening")?.addEventListener("click", () => setPose("happy", 1200));
  document.getElementById("replayOpening")?.addEventListener("click", () => setPose("winking", 1600));

  document.addEventListener("click", event => {
    const select = event.target.closest('[data-action="select"]');
    if (select) return; // The profile observer below handles the employee reveal.
    if (event.target.closest('[data-action="close-profile"]')) {
      setPose("love", 1700, "Aww, thanks for saying hello!", { keepBubble: false });
      return;
    }
    if (event.target.closest('[data-action="favorite"], #favoritesToggle')) {
      setPose("love", 1500, "A new friend saved! Puff approves.", { keepBubble: false });
      return;
    }
    if (event.target.closest('[data-action="play"], .music-filter')) {
      setPose("happy", 1000, "Ooh, music time!", { keepBubble: false });
      return;
    }
    if (event.target.closest('#filterBar, #sortSelect, [data-pipeline-step]')) setPose("happy", 900);
  });

  if (profileModal && "MutationObserver" in window) {
    const observer = new MutationObserver(() => {
      if (!profileModal.hidden) {
        const heading = document.getElementById("profileModalTitle");
        const name = heading?.textContent?.trim();
        setPose("surprised", 1700, name ? `Ooh! ${name} is here!` : "A new friend!", { keepBubble: false });
      }
    });
    observer.observe(profileModal, { attributes: true, attributeFilter: ["hidden"] });
  }

  // Character expressions respond to simple visitor actions.
  buddyButton.addEventListener("click", () => {
    const now = Date.now();
    buddyClickTimes = buddyClickTimes.filter(time => now - time < 1100);
    buddyClickTimes.push(now);
    if (buddyClickTimes.length >= 3) {
      buddyClickTimes = [];
      setPose("angry", 1850, "Three clicks?! My tiny cloud hands need a break!", { keepBubble: false });
    }
  });

  document.addEventListener("click", event => {
    if (!event.target.closest("#puffWorldTimeToggle")) return;
    window.setTimeout(() => {
      if (document.body.dataset.puffWorldTime === "night") {
        setPose("sleepy", 1900, "It's bedtime. The office is still open, somehow.", { keepBubble: false });
      } else {
        setPose("happy", 1200, "Good morning, sunshine!", { keepBubble: false });
      }
    }, 40);
  });

  document.addEventListener("error", event => {
    if (event.target instanceof HTMLAudioElement) {
      setPose("sad", 2000, "That preview didn't load. Try the song link instead.", { keepBubble: false });
    }
  }, true);

  const agentGrid = document.getElementById("agentGrid");
  if (agentGrid && "MutationObserver" in window) {
    let lastEmptyState = false;
    const emptyObserver = new MutationObserver(() => {
      const isEmpty = Boolean(agentGrid.querySelector(".empty-results"));
      if (isEmpty && !lastEmptyState) setPose("confused", 2100, "Hmm… I can't find that helper. Try another name!", { keepBubble: false });
      lastEmptyState = isEmpty;
    });
    emptyObserver.observe(agentGrid, { childList: true, subtree: true });
  }

  // Small reactions when a visitor discovers one of the world secrets.
  document.addEventListener("click", event => {
    if (event.target.closest("#puffCreeperCameo, #puffChickenCameo")) {
      setPose("celebrate", 2300, "You made a new friend! Achievement unlocked!", { keepBubble: false, celebrate: true });
    }
  });

  window.PUFF_MASCOT = {
    setPose,
    setAngle,
    celebrate(message = "You did it! Great exploring!") { setPose("celebrate", 2400, message, { keepBubble: false, celebrate: true }); },
    say(message) { showBubble(message, false); },
    hideBubble
  };

  // Start with a gentle floating pose, then settle on the happy front view.
  setPose("happy", 1300);
})();
