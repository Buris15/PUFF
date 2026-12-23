/* PUFF World Explorer
   1) Day/night cycle  2) Block particles  3) Profile impact polish
   4) Achievements    5) Department effects 6) Creeper/chicken secrets
   7) Minecart section transitions
   All interactions are front-end decorations and local achievements.
*/
(() => {
  "use strict";

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const STORAGE_KEY = "puff-world-explorer-v1";
  const AGENT_TOTAL = 22;
  const SECTION_IDS = ["top", "teamSystem", "directoryTitle", "musicRoomTitle"];
  const particleColors = {
    default: ["#d7f36a", "#7bd6d4", "#ffb46f", "#c5a5ed", "#a3df91"],
    management: ["#f5d36c", "#d2a64c", "#fff0b3"],
    video: ["#ffb49d", "#e77f69", "#ffd58a"],
    programming: ["#75e0bf", "#74c7e8", "#c5f18a"],
    research: ["#a9c8ff", "#d6c2ff", "#e8f3ff"],
    design: ["#e7a9f2", "#9edcff", "#ffcf87"],
    photo: ["#ffcb89", "#f29b72", "#fff0bd"]
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const byId = (id) => document.getElementById(id);
  const safeRead = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch { return {}; }
  };
  const saved = safeRead();
  const progress = {
    achievements: new Set(Array.isArray(saved.achievements) ? saved.achievements : []),
    agents: new Set(Array.isArray(saved.agents) ? saved.agents : []),
    sections: new Set(Array.isArray(saved.sections) ? saved.sections : []),
    mode: saved.mode === "night" ? "night" : "day",
    paused: false
  };

  const achievements = {
    firstHelper: { id: "first-helper", title: "Hello, new friend!", description: "You met your first PUFF employee.", icon: "👋" },
    teamScout: { id: "team-scout", title: "Team Explorer", description: "You met all 22 helpers. Jarvis has logged your visit.", icon: "🧭" },
    worldTour: { id: "world-tour", title: "A Little World Tour", description: "You explored all four main areas of PUFF.", icon: "🚋" },
    musicFan: { id: "music-fan", title: "Block FM Listener", description: "You visited the team's music room.", icon: "🎵" },
    creeperPal: { id: "creeper-pal", title: "Not a Hostile Mob!", description: "You found the tiny Creeper. It just wanted a friend.", icon: "🟩" },
    chickenFriend: { id: "chicken-friend", title: "Chicken Crossing!", description: "You clicked the wandering office chicken.", icon: "🐔" },
    nightOwl: { id: "night-owl", title: "Night Owl", description: "You stayed to see the PUFF world after sunset.", icon: "🌙" }
  };

  let cycleTimer = 0;
  let eggTimers = [];
  let achievementTimer = 0;
  let minecartTimer = 0;
  let creeperVisible = false;
  let chickenVisible = false;
  let particleLayer;
  let achievementElement;

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        achievements: [...progress.achievements],
        agents: [...progress.agents],
        sections: [...progress.sections],
        mode: progress.mode
      }));
    } catch { /* Storage can be disabled; the experience still works for this visit. */ }
    updateProgressUI();
  }

  function updateProgressUI() {
    const count = progress.achievements.size;
    const label = byId("puffAchievementCount");
    const fill = byId("puffExplorerFill");
    if (label) label.textContent = `${count}/7`;
    if (fill) fill.style.width = `${(count / 7) * 100}%`;
  }

  function unlock(key) {
    const item = Object.values(achievements).find(entry => entry.id === key);
    if (!item || progress.achievements.has(key)) return;
    progress.achievements.add(key);
    persist();
    showAchievement(item);
  }

  function showAchievement(item) {
    if (!achievementElement) return;
    const icon = $(".puff-achievement-icon", achievementElement);
    const title = $(".puff-achievement-copy strong", achievementElement);
    const description = $(".puff-achievement-copy p", achievementElement);
    if (icon) { icon.src = "assets/puff-mascot/celebrate.webp"; icon.alt = "Puff celebrating"; }
    if (title) title.textContent = item.title;
    if (description) description.textContent = item.description;
    achievementElement.hidden = false;
    achievementElement.classList.remove("is-visible", "is-leaving");
    void achievementElement.offsetWidth;
    achievementElement.classList.add("is-visible");
    window.clearTimeout(achievementTimer);
    achievementTimer = window.setTimeout(() => {
      achievementElement.classList.remove("is-visible");
      achievementElement.classList.add("is-leaving");
      window.setTimeout(() => {
        achievementElement.hidden = true;
        achievementElement.classList.remove("is-leaving");
      }, reducedMotion ? 0 : 300);
    }, 3600);
  }

  function setWorldTime(mode, announce = false) {
    progress.mode = mode === "night" ? "night" : "day";
    document.body.dataset.puffWorldTime = progress.mode;
    const icon = byId("puffWorldStatusIcon");
    const title = byId("puffWorldStatusTitle");
    const detail = byId("puffWorldStatusDetail");
    const toggle = byId("puffWorldTimeToggle");
    if (icon) icon.textContent = progress.mode === "night" ? "🌙" : "☀️";
    if (title) title.textContent = progress.mode === "night" ? "Moonlight" : "Sunny day";
    if (detail) detail.textContent = progress.mode === "night" ? "FIRE-FLY TIME" : "WORLD 01 · MEADOW";
    if (toggle) {
      toggle.textContent = progress.mode === "night" ? "☀️ Day" : "🌙 Night";
      toggle.setAttribute("aria-label", progress.mode === "night" ? "Change to daytime" : "Change to nighttime");
      toggle.setAttribute("aria-pressed", String(progress.mode === "night"));
    }
    if (progress.mode === "night") unlock("night-owl");
    persist();
    if (announce) showSmallToast(progress.mode === "night" ? "The stars are out. Watch for fireflies!" : "Good morning! The meadow is sunny again.");
  }

  function scheduleDayNightCycle() {
    window.clearTimeout(cycleTimer);
    if (document.hidden || progress.paused) {
      cycleTimer = window.setTimeout(scheduleDayNightCycle, 12000);
      return;
    }
    cycleTimer = window.setTimeout(() => {
      setWorldTime(progress.mode === "day" ? "night" : "day", false);
      scheduleDayNightCycle();
    }, 90000);
  }

  function showSmallToast(message) {
    const toast = byId("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showSmallToast.timer);
    showSmallToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function makeParticle(x, y, color, index, total) {
    const particle = document.createElement("i");
    const angle = (Math.PI * 2 * index / total) + (Math.random() - .5) * .4;
    const distance = 18 + Math.random() * 44;
    particle.className = `puff-block-particle${Math.random() > .72 ? " is-spark" : ""}`;
    particle.style.setProperty("--particle-x", `${x}px`);
    particle.style.setProperty("--particle-y", `${y}px`);
    particle.style.setProperty("--particle-size", `${5 + Math.round(Math.random() * 7)}px`);
    particle.style.setProperty("--particle-color", color);
    particle.style.setProperty("--particle-dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--particle-dy", `${Math.sin(angle) * distance - 10}px`);
    particle.style.setProperty("--particle-spin", `${Math.round(Math.random() * 240 - 120)}deg`);
    particle.style.setProperty("--particle-duration", `${420 + Math.round(Math.random() * 280)}ms`);
    particleLayer.appendChild(particle);
    window.setTimeout(() => particle.remove(), 760);
  }

  function blockBurst(x, y, palette = "default", amount = 9) {
    if (reducedMotion || progress.paused || !particleLayer) return;
    const colors = particleColors[palette] || particleColors.default;
    for (let index = 0; index < amount; index += 1) {
      makeParticle(x, y, colors[index % colors.length], index, amount);
    }
  }

  function burstFromElement(element, palette = "default", amount = 9) {
    if (!element?.getBoundingClientRect) return;
    const rect = element.getBoundingClientRect();
    blockBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, palette, amount);
  }

  function recordAgentVisit(id, element, clickX = null, clickY = null) {
    if (!id) return;
    const record = typeof agents !== "undefined" ? agents.find(item => item.id === id) : null;
    const palette = record && particleColors[record.department] ? record.department : departmentForElement(element);
    if (!progress.agents.has(id)) {
      progress.agents.add(id);
      persist();
      if (progress.agents.size === 1) unlock("first-helper");
      if (progress.agents.size >= AGENT_TOTAL) unlock("team-scout");
    }
    if (Number.isFinite(clickX) && Number.isFinite(clickY)) blockBurst(clickX, clickY, palette, 10);
    else burstFromElement(element, palette, 10);
    window.setTimeout(() => {
      const dialog = byId("profileDialog");
      if (!dialog || !dialog.isConnected || document.getElementById("profileModal")?.hidden) return;
      const rect = dialog.getBoundingClientRect();
      blockBurst(rect.left + rect.width / 2, rect.top + 24, "default", 13);
    }, reducedMotion ? 0 : 680);
  }

  function departmentForElement(element) {
    const card = element?.closest?.(".employee-card");
    const color = card?.style?.getPropertyValue("--agent-color") || "";
    if (color.includes("#c28") || color.includes("#ff")) return "video";
    const department = element?.closest?.("[data-filter-dept]")?.dataset.filterDept
      || element?.closest?.("[data-filter]")?.dataset.filter
      || element?.closest?.("[data-department]")?.dataset.department;
    return particleColors[department] ? department : "default";
  }

  function addDepartmentMoment(button) {
    if (!button) return;
    const department = button.dataset.filterDept || button.dataset.filter || "default";
    const palette = particleColors[department] ? department : "default";
    button.classList.remove("puff-dept-picked");
    void button.offsetWidth;
    button.classList.add("puff-dept-picked");
    window.setTimeout(() => button.classList.remove("puff-dept-picked"), 560);
    burstFromElement(button, palette, 8);
  }

  function markSectionVisited(hash) {
    if (!hash) return;
    const normalized = hash.replace(/^#/, "");
    if (!SECTION_IDS.includes(normalized)) return;
    progress.sections.add(normalized);
    persist();
    if (progress.sections.size >= SECTION_IDS.length) unlock("world-tour");
    if (normalized === "musicRoomTitle" || normalized === "musicRoom") unlock("music-fan");
  }

  function rideMinecart(target) {
    const cart = byId("puffMinecartTransition");
    if (!cart || !target) return;
    window.clearTimeout(minecartTimer);
    cart.classList.remove("is-riding");
    void cart.offsetWidth;
    cart.classList.add("is-riding");
    window.setTimeout(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - 18;
      if (reducedMotion) window.scrollTo(0, Math.max(0, top));
      else window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, reducedMotion ? 0 : 100);
    minecartTimer = window.setTimeout(() => cart.classList.remove("is-riding"), reducedMotion ? 0 : 900);
  }

  function scheduleEgg(kind, delay) {
    const timer = window.setTimeout(() => showEgg(kind), delay);
    eggTimers.push(timer);
  }

  function canShowEgg() {
    return !document.hidden && !progress.paused && !document.body.classList.contains("opening-active")
      && !document.body.classList.contains("modal-open") && !document.querySelector(".union-entry-overlay.is-open");
  }

  function showEgg(kind) {
    const id = kind === "creeper" ? "puffCreeperCameo" : "puffChickenCameo";
    const element = byId(id);
    if (!element) return;
    if (!canShowEgg()) {
      scheduleEgg(kind, 10000 + Math.random() * 9000);
      return;
    }
    element.hidden = false;
    element.classList.remove("is-visible");
    void element.offsetWidth;
    element.classList.add("is-visible");
    if (kind === "creeper") creeperVisible = true;
    else chickenVisible = true;
    const duration = kind === "creeper" ? 5600 : 8800;
    window.setTimeout(() => {
      element.classList.remove("is-visible");
      window.setTimeout(() => { element.hidden = true; }, 400);
      if (kind === "creeper") creeperVisible = false;
      else chickenVisible = false;
      scheduleEgg(kind, (kind === "creeper" ? 26000 : 42000) + Math.random() * 22000);
    }, duration);
  }

  function addMotionPause() {
    progress.paused = !progress.paused;
    document.body.classList.toggle("puff-world-paused", progress.paused);
    const button = byId("puffMotionToggle");
    if (button) {
      button.textContent = progress.paused ? "▶ Play" : "Ⅱ Pause";
      button.setAttribute("aria-pressed", String(progress.paused));
      button.setAttribute("aria-label", progress.paused ? "Resume world animations" : "Pause world animations");
    }
    if (progress.paused) {
      eggTimers.forEach(window.clearTimeout);
      eggTimers = [];
      window.clearTimeout(cycleTimer);
      ["puffCreeperCameo", "puffChickenCameo"].forEach(id => { const egg = byId(id); if (egg) egg.hidden = true; });
      creeperVisible = false; chickenVisible = false;
    } else {
      scheduleDayNightCycle();
      scheduleEgg("creeper", 12000 + Math.random() * 8000);
      scheduleEgg("chicken", 24000 + Math.random() * 10000);
    }
    showSmallToast(progress.paused ? "The world is taking a tiny break." : "The world is moving again!");
  }

  function setupWorldControls() {
    const timeToggle = byId("puffWorldTimeToggle");
    const motionToggle = byId("puffMotionToggle");
    timeToggle?.addEventListener("click", () => {
      setWorldTime(progress.mode === "day" ? "night" : "day", true);
      scheduleDayNightCycle();
    });
    motionToggle?.addEventListener("click", addMotionPause);
    const wasNight = saved.mode === "night";
    setWorldTime(wasNight ? "night" : "day", false);
    scheduleDayNightCycle();
  }

  function setupEasterEggs() {
    byId("puffCreeperCameo")?.addEventListener("click", event => {
      const button = event.currentTarget;
      blockBurst(window.innerWidth - 42, window.innerHeight - 160, "programming", 16);
      button.classList.remove("is-visible");
      button.hidden = true;
      creeperVisible = false;
      unlock("creeper-pal");
      showSmallToast("The Creeper says hi. It is being very polite today.");
      scheduleEgg("creeper", 48000);
    });
    byId("puffChickenCameo")?.addEventListener("click", event => {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      blockBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, "photo", 12);
      button.classList.remove("is-visible");
      button.hidden = true;
      chickenVisible = false;
      unlock("chicken-friend");
      showSmallToast("Bawk! The chicken left you a tiny egg-shaped achievement.");
      scheduleEgg("chicken", 64000);
    });
    scheduleEgg("creeper", 17000 + Math.random() * 9000);
    scheduleEgg("chicken", 30000 + Math.random() * 12000);
  }

  function setupInteractions() {
    document.addEventListener("click", event => {
      const select = event.target.closest('[data-action="select"]');
      if (select) {
        recordAgentVisit(select.dataset.id, select.closest(".employee-card") || select, event.clientX, event.clientY);
        return;
      }

      const department = event.target.closest("[data-filter-dept], .filter-chip[data-filter]");
      if (department) addDepartmentMoment(department);

      const playMusic = event.target.closest('[data-action="music-play"], [data-action="play"]');
      if (playMusic) {
        unlock("music-fan");
        burstFromElement(playMusic, "default", 7);
      }

      const sectionLink = event.target.closest(".agency-nav a, .hero-link");
      if (sectionLink && sectionLink.hash) {
        const target = document.getElementById(sectionLink.hash.slice(1));
        if (target) {
          event.preventDefault();
          markSectionVisited(sectionLink.hash);
          rideMinecart(target);
          history.replaceState(null, "", sectionLink.hash);
          return;
        }
      }

      const importantButton = event.target.closest("button, .employee-card-main, .filter-chip, .pipeline-step");
      if (importantButton && !importantButton.matches("input, textarea, select")) {
        const rect = importantButton.getBoundingClientRect();
        const palette = departmentForElement(importantButton);
        blockBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, palette, importantButton.closest(".employee-card") ? 5 : 4);
      }
    });

    document.getElementById("agencyOpening")?.addEventListener("transitionend", event => {
      if (event.target.id === "agencyOpening" && event.target.classList.contains("is-leaving")) {
        scheduleEgg("creeper", 14000);
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !progress.paused) scheduleDayNightCycle();
    });
  }

  function addOverlays() {
    if (!byId("puffParticleLayer")) {
      particleLayer = document.createElement("div");
      particleLayer.id = "puffParticleLayer";
      particleLayer.className = "puff-particle-layer";
      particleLayer.setAttribute("aria-hidden", "true");
      document.body.appendChild(particleLayer);
    } else particleLayer = byId("puffParticleLayer");
    if (!byId("puffAchievementToast")) {
      const toast = document.createElement("div");
      toast.id = "puffAchievementToast";
      toast.className = "puff-achievement-toast";
      toast.hidden = true;
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.innerHTML = '<img class="puff-achievement-icon" src="assets/puff-mascot/celebrate.webp" alt="" width="52" height="52"><span class="puff-achievement-copy"><small>ACHIEVEMENT UNLOCKED</small><strong></strong><p></p></span>';
      document.body.appendChild(toast);
      achievementElement = toast;
    } else achievementElement = byId("puffAchievementToast");
    if (!byId("puffNightWash")) {
      const wash = document.createElement("div"); wash.id = "puffNightWash"; wash.className = "puff-night-wash"; wash.setAttribute("aria-hidden", "true"); document.body.appendChild(wash);
    }
    if (!byId("puffNightStars")) {
      const stars = document.createElement("div"); stars.id = "puffNightStars"; stars.className = "puff-night-stars"; stars.setAttribute("aria-hidden", "true"); document.body.appendChild(stars);
    }
    if (!byId("puffFireflies")) {
      const field = document.createElement("div"); field.id = "puffFireflies"; field.className = "puff-fireflies"; field.setAttribute("aria-hidden", "true");
      for (let i=0;i<9;i+=1) { const fly=document.createElement("i"); fly.className="puff-firefly"; fly.style.left=`${(i*13+7)%96}%`; fly.style.top=`${(i*19+14)%86}%`; fly.style.setProperty("--fly-time",`${6+(i%4)*1.5}s`); fly.style.setProperty("--fly-delay",`${-(i%5)}s`); field.appendChild(fly); }
      document.body.appendChild(field);
    }
    if (!byId("puffMinecartTransition")) {
      const ride = document.createElement("div"); ride.id = "puffMinecartTransition"; ride.className = "puff-minecart-transition"; ride.setAttribute("aria-hidden", "true");
      ride.innerHTML = '<span class="puff-minecart-track"></span><span class="puff-minecart"><i class="puff-minecart-body"></i><i class="puff-minecart-wheel one"></i><i class="puff-minecart-wheel two"></i><i class="puff-minecart-cargo"></i></span>';
      document.body.appendChild(ride);
    }
    if (!byId("puffCreeperCameo")) {
      const creeper = document.createElement("button"); creeper.id="puffCreeperCameo"; creeper.type="button"; creeper.className="puff-easter-egg puff-creeper-cameo"; creeper.hidden=true; creeper.setAttribute("aria-label","Say hello to the hidden Creeper");
      creeper.innerHTML='<span class="puff-creeper-art" aria-hidden="true"></span><span class="puff-creeper-label">psst… hello?</span>';
      document.body.appendChild(creeper);
    }
    if (!byId("puffChickenCameo")) {
      const chicken = document.createElement("button"); chicken.id="puffChickenCameo"; chicken.type="button"; chicken.className="puff-easter-egg puff-chicken-cameo"; chicken.hidden=true; chicken.setAttribute("aria-label","Click the wandering chicken");
      chicken.innerHTML='<span class="puff-chicken-art" aria-hidden="true"></span><span class="puff-chicken-label">bawk! click me</span>';
      document.body.appendChild(chicken);
    }
  }

  function setupHud() {
    if (!byId("puffWorldHud")) {
      const hud = document.createElement("div");
      hud.id = "puffWorldHud";
      hud.className = "puff-world-hud";
      hud.setAttribute("role", "group");
      hud.setAttribute("aria-label", "World controls");
      hud.innerHTML = `
        <div class="puff-world-status"><span class="puff-world-status-icon" id="puffWorldStatusIcon">☀️</span><strong id="puffWorldStatusTitle">Sunny day</strong><small id="puffWorldStatusDetail">WORLD 01 · MEADOW</small></div>
        <button class="puff-world-button" id="puffWorldTimeToggle" type="button">🌙 Night</button>
        <button class="puff-world-button pause" id="puffMotionToggle" type="button" aria-pressed="false">Ⅱ Pause</button>
        <div class="puff-explorer-progress"><span><span>DISCOVERIES</span><b id="puffAchievementCount">0/7</b></span><i class="puff-xp-track"><i class="puff-xp-fill" id="puffExplorerFill"></i></i></div>`;
      document.body.appendChild(hud);
    }
  }

  function setupAchievementsFromVisits() {
    if (!("IntersectionObserver" in window)) return;
    const targets = [
      { selector: ".intro-section", key: "top" },
      { selector: "#teamSystem", key: "teamSystem" },
      { selector: "#directoryTitle", key: "directoryTitle" },
      { selector: "#musicRoomTitle", key: "musicRoomTitle" }
    ];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        markSectionVisited(`#${entry.target.dataset.puffSectionKey}`);
        observer.unobserve(entry.target);
      });
    }, { threshold: .22, rootMargin: "0px 0px -8% 0px" });
    targets.forEach(item => {
      const target = document.querySelector(item.selector);
      if (target) { target.dataset.puffSectionKey = item.key; observer.observe(target); }
    });
  }

  function init() {
    addOverlays();
    setupHud();
    setupWorldControls();
    setupEasterEggs();
    setupInteractions();
    setupAchievementsFromVisits();
    updateProgressUI();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
