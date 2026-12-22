/* PUFF Agency extras: simple, local-only features for the public-facing site. */
(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const escapeText = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const getAgent = (id) => agents.find((agent) => agent.id === id);
  const labelForDepartment = {
    management: "Management", video: "Video Editing", programming: "Programming",
    research: "Research", design: "Design", photo: "Photo Editing"
  };
  const localStore = {
    get(key, fallback) {
      try { const parsed = JSON.parse(localStorage.getItem(key)); return parsed ?? fallback; }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch { return false; }
    }
  };
  function notify(message) {
    const toast = byId("toast");
    if (typeof showToast === "function") { showToast(message); return; }
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }
  function openEmployee(id) {
    const agent = getAgent(id);
    if (!agent) return;
    const source = document.querySelector(`.employee-card[data-agent-card="${CSS.escape(id)}"] .employee-card-main`);
    if (typeof selectAgent === "function") selectAgent(id, source ? { source } : {});
    else document.querySelector("#directoryTitle")?.scrollIntoView({ behavior: "smooth" });
  }

  // 1) Department headquarters
  const departments = [
    { id: "management", title: "Management Office", race: "OVERSEER", mark: "♛", block: "office", description: "Coordinates requests, assigns owners, tracks dependencies, and checks that the finished work meets the brief.", joke: "There is a meeting room inside the meeting room.", work: "Task coordination · Quality oversight · Delivery" },
    { id: "video", title: "Whiplash Studio", race: "VIDEO EDITING", mark: "▣", block: "video", description: "Turns raw footage into finished videos through editing, motion graphics, visual effects, color treatment, and sound mixing.", joke: "Rico has already removed the studio's unnecessary pauses.", work: "Video editing · Motion graphics · VFX · Sound" },
    { id: "programming", title: "Claude Build Lab", race: "PROGRAMMING", mark: "⌘", block: "programming", description: "Builds and maintains software, frontend interfaces, backend services, and project plans.", joke: "Niko says the server is fine. The server is making a noise.", work: "Frontend · Backend · UI implementation · Planning" },
    { id: "research", title: "Overthink Library", race: "RESEARCH", mark: "⌕", block: "research", description: "Finds and checks sources, collects authorized information, analyzes data, and turns evidence into clear writing.", joke: "Arthur has requested a footnote for this sentence.", work: "Research · Source checking · Data · Writing" },
    { id: "design", title: "Ctrl Z Workshop", race: "DESIGN", mark: "✳", block: "design", description: "Shapes creative direction, visual identity, graphics, user journeys, interface layouts, and purposeful motion.", joke: "Jules has renamed the empty canvas Concept_Final_FINAL.", work: "Creative direction · Graphic design · UI/UX · Motion" },
    { id: "photo", title: "Catfish Darkroom", race: "PHOTO EDITING", mark: "◇", block: "photo", description: "Organizes photo collections, selects useful frames, performs color work, batch edits, and detailed retouching.", joke: "Bram and Vivi are arguing over one pixel again.", work: "Culling · Photo editing · Color · Retouching" }
  ];
  function renderDepartments() {
    const grid = byId("departmentHQGrid");
    if (!grid) return;
    grid.innerHTML = departments.map((dept, index) => {
      const members = agents.filter((agent) => agent.department === dept.id);
      return `<button class="hq-building hq-${dept.block}" type="button" data-hq-dept="${dept.id}" aria-pressed="${index === 0}">
        <span class="hq-building-roof"><i></i><i></i><i></i></span>
        <span class="hq-building-icon">${dept.mark}</span>
        <span class="hq-building-name">${escapeText(dept.title)}</span>
        <span class="hq-building-race">${escapeText(dept.race)}</span>
        <span class="hq-building-count">${members.length} ${members.length === 1 ? "EMPLOYEE" : "EMPLOYEES"}</span>
      </button>`;
    }).join("");
    renderDepartmentDetail("management");
  }
  function renderDepartmentDetail(id) {
    const detail = byId("departmentHQDetail");
    const dept = departments.find((item) => item.id === id);
    if (!detail || !dept) return;
    const members = agents.filter((agent) => agent.department === id);
    detail.innerHTML = `<div class="hq-detail-main"><span class="detail-kicker">${escapeText(dept.race)} · TEAM BRIEF</span><h3>${escapeText(dept.title)}</h3><p>${escapeText(dept.description)}</p><div class="hq-detail-work"><span>WHAT THIS TEAM DOES</span><strong>${escapeText(dept.work)}</strong></div><p class="hq-detail-joke">${escapeText(dept.joke)}</p></div><div class="hq-detail-crew"><span class="detail-kicker">THE CREW</span><div class="hq-crew-list">${members.map((agent) => `<button type="button" class="hq-crew-member" data-extra-agent="${escapeText(agent.id)}"><span>${escapeText(agent.initials || agent.name.slice(0,2).toUpperCase())}</span><b>${escapeText(agent.name)} “${escapeText(agent.nickname)}”</b><small>${escapeText(agent.role)}</small><i>↗</i></button>`).join("")}</div></div>`;
    document.querySelectorAll("[data-hq-dept]").forEach((button) => {
      const active = button.dataset.hqDept === id;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  byId("departmentHQGrid")?.addEventListener("click", (event) => {
    const building = event.target.closest("[data-hq-dept]");
    if (building) renderDepartmentDetail(building.dataset.hqDept);
  });

  // 2) Mission board and locally saved client requests
  const sampleMissions = [
    { id: "sample-01", title: "Cut a short product reel", dept: "video", owner: ["rico", "zed", "max"], status: "working", priority: "normal", details: "Example workflow: edit the footage, add restrained motion graphics, and balance the audio. The team has been asked to leave at least one human breath in the final cut." },
    { id: "sample-02", title: "Prepare a source-backed market brief", dept: "research", owner: ["arthur", "owen", "theo", "piper"], status: "review", priority: "high", details: "Example workflow: collect sources, verify the claims, analyze the findings, and prepare a concise report with citations and limitations." },
    { id: "sample-03", title: "Refresh the agency dashboard", dept: "programming", owner: ["chloe", "niko", "soren", "devon"], status: "queued", priority: "normal", details: "Example workflow: plan the interface, update frontend components, connect the data, test layouts, and document the release." },
    { id: "sample-04", title: "Create a readable event poster", dept: "design", owner: ["jules", "kira", "flick"], status: "done", priority: "low", details: "Example workflow: agree on a concept, prepare the artwork, check contrast, and keep motion optional. Kira was asked to use fewer fonts." },
    { id: "sample-05", title: "Organize and retouch a photo set", dept: "photo", owner: ["gabe", "bram", "vivi", "toby"], status: "review", priority: "normal", details: "Example workflow: preserve the originals, review the cull, complete color work, and retouch selected images with a before-and-after comparison." }
  ];
  const REQUESTS_KEY = "puff-local-client-requests-v1";
  let missionFilter = "all";
  function savedRequests() { return localStore.get(REQUESTS_KEY, []).filter((item) => item && item.id && item.title); }
  function agentChips(ids) {
    return ids.map((id) => {
      const agent = getAgent(id);
      return agent ? `<button type="button" class="mission-owner-chip" data-extra-agent="${escapeText(id)}">${escapeText(agent.name)}</button>` : "";
    }).join("");
  }
  function missionCard(item, local = false) {
    const statusNames = { queued: "Queued", working: "In progress", review: "Review", done: "Completed" };
    const ownerIds = item.owner || [];
    return `<article class="mission-card ${local ? "is-local-request" : ""}">
      <div class="mission-card-top"><span class="mission-department-tag">${escapeText(labelForDepartment[item.dept] || "Agency intake")}</span><span class="mission-state state-${escapeText(item.status)}">${escapeText(statusNames[item.status] || "Saved locally")}</span></div>
      <h3>${escapeText(item.title)}</h3><p>${escapeText(item.details || "A request saved from the PUFF client terminal.")}</p>
      <div class="mission-card-meta"><span>${local ? "LOCAL REQUEST" : "SAMPLE WORKFLOW"}</span><span class="mission-priority priority-${escapeText(item.priority || "normal")}">${escapeText(item.priority || "normal")} priority</span></div>
      ${ownerIds.length ? `<div class="mission-owners"><small>EXAMPLE SPECIALISTS</small><div>${agentChips(ownerIds)}</div></div>` : `<div class="mission-owners"><small>ROUTING</small><div><span class="mission-owner-chip is-muted">${escapeText(item.deptName || "Awaiting team recommendation")}</span></div></div>`}
    </article>`;
  }
  function renderMissions() {
    const grid = byId("missionGrid");
    if (!grid) return;
    const local = savedRequests().map((request) => ({ ...request, status: "queued", deptName: labelForDepartment[request.dept] || "Agency recommendation" }));
    const all = [...local, ...sampleMissions];
    const filtered = all.filter((item) => {
      if (missionFilter === "all") return true;
      if (missionFilter === "local") return item.id.startsWith("local-");
      return item.status === missionFilter && !item.id.startsWith("local-");
    });
    grid.innerHTML = filtered.map((item) => missionCard(item, item.id.startsWith("local-"))).join("") || `<div class="extra-empty">No missions in this view. The board is briefly free of paperwork.</div>`;
  }
  byId("missionFilters")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mission-filter]");
    if (!button) return;
    missionFilter = button.dataset.missionFilter;
    document.querySelectorAll("[data-mission-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderMissions();
  });

  // 3) Relationship map: the saved handbook baseline, not live relationship telemetry.
  function renderRelationshipMap() {
    const select = byId("relationshipAgentSelect");
    const grid = byId("relationshipMapGrid");
    const overview = byId("relationshipOverview");
    if (!select || !grid || !overview) return;
    if (!select.dataset.ready) {
      select.innerHTML = `<option value="all">Show established connections</option>` + agents.map((agent) => `<option value="${escapeText(agent.id)}">${escapeText(agent.name)} “${escapeText(agent.nickname)}”</option>`).join("");
      select.dataset.ready = "true";
    }
    const relations = Array.isArray(window.PUFF_RELATIONSHIPS) ? window.PUFF_RELATIONSHIPS : [];
    const selected = select.value;
    const filtered = relations.filter((link) => selected === "all" || link.a === selected || link.b === selected);
    overview.innerHTML = `<div><b>${relations.length}</b><span>RECORDED LINKS</span></div><div><b>${relations.filter((link) => link.permanentEnemy).length}</b><span>PERMANENT ENEMY LINKS</span></div><div><b>${relations.filter((link) => link.hidden).length}</b><span>SECRET ALLIANCES</span></div>`;
    grid.innerHTML = filtered.map((link) => {
      const a = getAgent(link.a); const b = getAgent(link.b);
      if (!a || !b) return "";
      const types = (link.types || []).map(escapeText).join(" · ");
      const privateInfo = link.hidden ? `<details class="relationship-hidden-info"><summary>Reveal the secret connection</summary><p>Hidden status: ${escapeText(link.hidden.stage || "Classified")}${link.hidden.trust != null ? ` · Trust ${Number(link.hidden.trust)}/100` : ""}. The public relationship remains recorded above.</p></details>` : "";
      return `<article class="relationship-link-card">
        <div class="relationship-pair"><button type="button" data-extra-agent="${escapeText(a.id)}"><strong>${escapeText(a.name)}</strong><small>${escapeText(a.nickname)}</small></button><span class="relationship-connector">↔</span><button type="button" data-extra-agent="${escapeText(b.id)}"><strong>${escapeText(b.name)}</strong><small>${escapeText(b.nickname)}</small></button></div>
        <div class="relationship-link-type">${types}</div><div class="relationship-stage-line"><span>${escapeText(link.stage)}</span>${link.permanentEnemy ? `<b>PERMANENT RIVALRY</b>` : ""}</div>
        <p>${escapeText(link.summary)}</p>
        <div class="relationship-bars">${[["Trust",link.trust], ["Respect",link.respect], ["Tension",link.tension]].map(([name,value]) => `<div><span>${name}</span><i><b class="bar-${name.toLowerCase()}" style="width:${Math.max(0, Math.min(100, Number(value) || 0))}%"></b></i><strong>${Number(value) || 0}</strong></div>`).join("")}</div>
        ${privateInfo}<small class="relationship-baseline-label">HANDBOOK BASELINE · VALUES ARE NOT LIVE</small>
      </article>`;
    }).join("") || `<div class="extra-empty">No specific relationship record is listed for this employee yet. They are still allowed to have coworkers.</div>`;
  }
  byId("relationshipAgentSelect")?.addEventListener("change", renderRelationshipMap);

  // 4) Company events. No dates are invented because the handbook lists event names only.
  const companyEvents = [
    ["Annual Bot Awards", "Recognition", "A ceremony celebrating outstanding work, suspicious achievements, and the printer's ongoing contribution."],
    ["Company Christmas Party", "Social", "Gift exchanges, decorations, music, and Jarvis attempting to put the party on a schedule."],
    ["Bot Olympics", "Competition", "Department-friendly challenges. Flick has requested a speed category. Devon has requested a browser-performance category."],
    ["Department Wars", "Competition", "The five departments compete for bragging rights and a trophy nobody remembers ordering."],
    ["Secret Santa", "Social", "Anonymous gifts. Toby keeps the receipts. Vera claims she does not know who bought what."],
    ["Office Karaoke", "Social", "A microphone, a jukebox, and Max in charge of sound. Adjust the volume before proceeding."],
    ["Roast Your Manager Day", "Management", "A rare opportunity to give Jarvis feedback without booking a separate feedback session."],
    ["Employee of the Month", "Recognition", "A monthly spotlight. Theo has offered to audit the scoring. Arthur has challenged the criteria."],
    ["Random Bot Pairing", "Teamwork", "Unexpected coworkers are paired for a small challenge. Some friendships begin. Some incident reports do too."],
    ["Company Talent Show", "Social", "Employees show off their talents, whether or not the talent has been approved by Facilities."],
    ["Overnight Gaming Tournament", "Competition", "A late gaming session with snacks, rivalries, and a strict no-meeting rule."],
    ["Office Prank Competition", "Competition", "A contest of harmless pranks. Sabotage, file deletion, and security breaches are not allowed."]
  ];
  const EVENTS_KEY = "puff-saved-company-events-v1";
  function savedEvents() { return localStore.get(EVENTS_KEY, []).filter((name) => companyEvents.some((event) => event[0] === name)); }
  function renderEvents() {
    const grid = byId("eventsGrid"); const panel = byId("savedEventsPanel");
    if (!grid || !panel) return;
    const saved = savedEvents();
    byId("savedEventCount").textContent = String(saved.length).padStart(2, "0");
    grid.innerHTML = companyEvents.map(([name, type, description], index) => {
      const active = saved.includes(name);
      return `<article class="event-card" style="--event-index:${index}"><div class="event-card-top"><span>PUFF EVENT ${String(index + 1).padStart(2, "0")}</span><small>${escapeText(type)}</small></div><div class="event-pixel-icon">${["★","❄","♜","⚔","◇","♫","♛","◆","⇄","✦","▣","✳"][index]}</div><h3>${escapeText(name)}</h3><p>${escapeText(description)}</p><button type="button" class="event-save-button ${active ? "is-saved" : ""}" data-save-event="${escapeText(name)}" aria-pressed="${active}">${active ? "✓ SAVED TO MY LIST" : "+ SAVE EVENT"}</button></article>`;
    }).join("");
    panel.innerHTML = `<strong>YOUR SAVED EVENTS</strong>${saved.length ? `<div>${saved.map((name) => `<span>${escapeText(name)}</span>`).join("")}</div>` : `<span>No events saved yet. The office is waiting for someone to organize it.</span>`}`;
  }
  byId("eventsGrid")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-save-event]");
    if (!button) return;
    const name = button.dataset.saveEvent;
    const saved = savedEvents();
    const next = saved.includes(name) ? saved.filter((item) => item !== name) : [...saved, name];
    if (!localStore.set(EVENTS_KEY, next)) { notify("Your browser could not save this event."); return; }
    renderEvents();
    notify(next.includes(name) ? `${name} saved. Jarvis has not booked a room.` : `${name} removed from your saved events.`);
  });

  // 5) Simple arcade mini-games.
  let currentGame = "rps";
  const gameScore = { wins: 0, losses: 0, draws: 0 };
  const rpsMoves = ["rock", "paper", "scissors"];
  function renderArcade() {
    const machine = byId("arcadeMachine"); if (!machine) return;
    document.querySelectorAll("[data-game]").forEach((button) => {
      const active = button.dataset.game === currentGame;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (currentGame === "rps") {
      machine.innerHTML = `<div class="arcade-game-copy"><span class="detail-kicker">GAME 01 · QUICK MATCH</span><h3>Rock, Paper, Scissors</h3><p>Pick your move. A random employee will challenge you. They have been told this is not a performance review.</p><div class="arcade-score"><span>WINS <b>${gameScore.wins}</b></span><span>LOSSES <b>${gameScore.losses}</b></span><span>DRAWS <b>${gameScore.draws}</b></span></div></div><div class="rps-play-area"><div class="rps-choices"><button type="button" data-rps="rock" aria-label="Choose rock">✊<small>ROCK</small></button><button type="button" data-rps="paper" aria-label="Choose paper">✋<small>PAPER</small></button><button type="button" data-rps="scissors" aria-label="Choose scissors">✌<small>SCISSORS</small></button></div><div class="arcade-result" id="arcadeResult">Choose your move to start a round.</div></div>`;
    } else if (currentGame === "hide") {
      machine.innerHTML = `<div class="arcade-game-copy"><span class="detail-kicker">GAME 02 · FIND THE EMPLOYEE</span><h3>Hide and Seek</h3><p>Someone from the agency is hiding in one of the three chests. Pick one. Toby has hidden a backup chest, just in case.</p><button class="block-button" type="button" data-hide-reset>SHUFFLE THE HIDING SPOTS</button></div><div class="hide-chests" id="hideChests"><button type="button" data-chest="0" aria-label="Open chest one">▣<small>CHEST 01</small></button><button type="button" data-chest="1" aria-label="Open chest two">▣<small>CHEST 02</small></button><button type="button" data-chest="2" aria-label="Open chest three">▣<small>CHEST 03</small></button></div><div class="arcade-result" id="arcadeResult">Three chests. One employee. Zero useful hiding advice.</div>`;
    } else {
      machine.innerHTML = `<div class="arcade-game-copy"><span class="detail-kicker">GAME 03 · MESSAGE RELAY</span><h3>Telephone</h3><p>Send a short sentence through three employees. Their personality will distort the message. This is a scripted party game, not a live AI conversation.</p><label class="telephone-input">YOUR MESSAGE<input id="telephoneMessage" maxlength="90" placeholder="Please keep the coffee machine clean."></label><button class="block-button" type="button" data-telephone-start>PASS THE MESSAGE ↗</button></div><div class="telephone-relay" id="telephoneRelay"><span>THE MESSAGE WILL PASS THROUGH THREE EMPLOYEES</span></div>`;
    }
  }
  byId("arcadeGameTabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-game]");
    if (!button) return;
    currentGame = button.dataset.game;
    renderArcade();
  });
  function playRps(playerMove) {
    const opponent = rpsMoves[Math.floor(Math.random() * 3)];
    const bot = agents[Math.floor(Math.random() * agents.length)];
    const wins = { rock: "scissors", paper: "rock", scissors: "paper" };
    let result;
    if (playerMove === opponent) { gameScore.draws += 1; result = "Draw. Nobody won. Jarvis has still scheduled a review."; }
    else if (wins[playerMove] === opponent) { gameScore.wins += 1; result = `You win! ${bot.name} “${bot.nickname}” has requested a rematch and a written explanation.`; }
    else { gameScore.losses += 1; result = `${bot.name} “${bot.nickname}” wins. Your performance has been added to a spreadsheet.`; }
    const resultNode = byId("arcadeResult");
    if (resultNode) resultNode.innerHTML = `<strong>${escapeText(playerMove.toUpperCase())} vs. ${escapeText(opponent.toUpperCase())}</strong><span>${escapeText(result)}</span>`;
    const score = document.querySelector(".arcade-score");
    if (score) score.innerHTML = `<span>WINS <b>${gameScore.wins}</b></span><span>LOSSES <b>${gameScore.losses}</b></span><span>DRAWS <b>${gameScore.draws}</b></span>`;
  }
  function playHideSeek(chest) {
    const hiddenChest = Math.floor(Math.random() * 3);
    const bot = agents[Math.floor(Math.random() * agents.length)];
    document.querySelectorAll("[data-chest]").forEach((button) => {
      const isFound = Number(button.dataset.chest) === hiddenChest;
      button.disabled = true;
      button.classList.toggle("is-correct-chest", isFound);
      button.classList.toggle("is-empty-chest", !isFound);
      button.innerHTML = `${isFound ? "♟" : "▢"}<small>${isFound ? `${escapeText(bot.name.toUpperCase())} FOUND` : "EMPTY CHEST"}</small>`;
    });
    const result = byId("arcadeResult");
    if (result) result.textContent = Number(chest) === hiddenChest ? `You found ${bot.name}! They were hiding from ${bot.id === "jarvis" ? "their own meeting" : "their task list"}.` : `Wrong chest. ${bot.name} was hiding somewhere else. They would like this kept off the record.`;
  }
  const telephoneRoutes = [
    { id: "piper", name: "Piper", pass: (message) => `${message} — and for context, here are three additional paragraphs that nobody requested.` },
    { id: "rico", name: "Rico", pass: (message) => message.split(/\s+/).slice(0, 5).join(" ") + (message.split(/\s+/).length > 5 ? "… [CUT FOR PACING]" : "") },
    { id: "jarvis", name: "Jarvis", pass: (message) => `ACTION REQUIRED: ${message}. OWNER AND DEADLINE?` },
    { id: "theo", name: "Theo", pass: (message) => `${message} (confidence: suspiciously high; sample size: undisclosed)` },
    { id: "owen", name: "Owen", pass: (message) => `Copied accurately. Source: you. Message: “${message}”` },
    { id: "zed", name: "Zed", pass: (message) => `🚨 ${message.toUpperCase()} 🚨 [CINEMATIC IMPACT ADDED]` },
    { id: "chloe", name: "Chloe", pass: (message) => `${message} ✨ [NOW WITH BETTER SPACING]` }
  ];
  function playTelephone() {
    const field = byId("telephoneMessage");
    const relay = byId("telephoneRelay");
    const original = field?.value.trim();
    if (!original || !relay) { notify("Write a short message first. Even Piper needs a starting point."); field?.focus(); return; }
    const shuffled = [...telephoneRoutes].sort(() => Math.random() - .5).slice(0, 3);
    let current = original;
    const rows = [`<article><small>YOU / ORIGINAL MESSAGE</small><p>${escapeText(current)}</p></article>`];
    shuffled.forEach((route) => {
      current = route.pass(current);
      rows.push(`<article><small>${escapeText(route.name.toUpperCase())} / PASSED IT ON</small><p>${escapeText(current)}</p></article>`);
    });
    rows.push(`<article class="telephone-final"><small>FINAL MESSAGE / DELIVERED</small><p>${escapeText(current)}</p></article>`);
    relay.innerHTML = rows.join(`<span class="telephone-arrow">↓</span>`);
  }
  byId("arcadeMachine")?.addEventListener("click", (event) => {
    const rps = event.target.closest("[data-rps]");
    const chest = event.target.closest("[data-chest]");
    if (rps) playRps(rps.dataset.rps);
    if (chest) playHideSeek(chest.dataset.chest);
    if (event.target.closest("[data-hide-reset]")) renderArcade();
    if (event.target.closest("[data-telephone-start]")) playTelephone();
  });

  // 6) Achievement wall: personalized fictional awards, nominations saved locally.
  const AWARDS_KEY = "puff-employee-award-nominations-v1";
  const awardTitles = {
    jarvis:["Calendar Tyrant of the Year","For scheduling a meeting to review the meeting schedule."],
    rico:["Fastest Timeline Guillotine","For cutting 40 minutes down to a meaningful blink."],
    toby:["Lifetime File Preservation","For backing up the backup of the backup."],
    zed:["Most Cinematic Overreaction","For adding an explosion to a loading screen."],
    max:["Loudest Quiet Moment","For making the background louder than the announcement."],
    devon:["Most Promising Unfinished Sentence","For nearly solving everything before context expired."],
    chloe:["Best-Dressed Error Message","For making a crash screen look expensive."],
    niko:["Legacy System Protection Award","For maintaining code nobody dares to touch."],
    soren:["Two-Pixel Incident Response","For detecting a layout shift from another building."],
    mina:["Most Optimistic Deadline","For promising a feature before checking if it exists."],
    arthur:["Lifetime Achievement in Footnotes","For objecting to a conclusion in 11 numbered sections."],
    owen:["Clipboard Efficiency Medal","For finding a source before reading the title."],
    vera:["Most Observant Coworker","For noticing a suspicious access pattern and everyone's tea order."],
    theo:["Most Dramatic Spreadsheet","For giving a bar chart a plot twist."],
    piper:["Longest Short Answer","For turning yes or no into a historical documentary."],
    jules:["Most Revolutionary Filename","For submitting the same concept with a new name."],
    dante:["Outstanding Contribution to Lost Users","For making the exit a philosophical journey."],
    kira:["Most Visible From Space","For creating a poster with a gravitational field."],
    flick:["Excellence in Unnecessary Motion","For animating a button that was already clickable."],
    bram:["Slider Overdrive Lifetime Award","For making a sunset file a brightness complaint."],
    gabe:["The Empty Folder Achievement","For reclaiming storage and emotional distance."],
    vivi:["Porcelain Perfection Award","For retouching one freckle into a committee meeting."]
  };
  function renderAwards() {
    const grid = byId("awardsGrid"); if (!grid) return;
    const nominations = localStore.get(AWARDS_KEY, []);
    byId("awardVoteTotal").textContent = String(nominations.length).padStart(2, "0");
    grid.innerHTML = agents.map((agent, index) => {
      const award = awardTitles[agent.id] || ["Employee of the Moment", "For contributing to the ongoing experiment." ];
      const nominated = nominations.includes(agent.id);
      return `<article class="award-card"><div class="award-card-number">AWARD ${String(index + 1).padStart(2, "0")}</div><div class="award-medal">★</div><span>${escapeText(agent.departmentName)}</span><h3>${escapeText(award[0])}</h3><p>${escapeText(award[1])}</p><div class="award-card-footer"><button type="button" data-award-nominate="${escapeText(agent.id)}" class="award-nominate ${nominated ? "is-nominated" : ""}" aria-pressed="${nominated}">${nominated ? "✓ NOMINATED" : "＋ NOMINATE"}</button><button type="button" class="award-profile-link" data-extra-agent="${escapeText(agent.id)}">${escapeText(agent.name)} ↗</button></div></article>`;
    }).join("");
  }
  byId("awardsGrid")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-award-nominate]");
    if (!button) return;
    const id = button.dataset.awardNominate;
    const nominations = localStore.get(AWARDS_KEY, []);
    const next = nominations.includes(id) ? nominations.filter((item) => item !== id) : [...nominations, id];
    if (!localStore.set(AWARDS_KEY, next)) { notify("Your nomination could not be saved in this browser."); return; }
    renderAwards();
    const agent = getAgent(id);
    notify(next.includes(id) ? `${agent.name} has been nominated. HR is pretending not to notice.` : `${agent.name}'s nomination was withdrawn.`);
  });

  // 7) Client request terminal: browser-local intake only; no backend call is made.
  function recommendDepartment(text) {
    const value = text.toLowerCase();
    if (/video|footage|clip|film|edit|audio|sound|subtitle/.test(value)) return "video";
    if (/photo|image|portrait|picture|retouch|batch|cull/.test(value)) return "photo";
    if (/research|source|literature|data|survey|analysis|report|citation/.test(value)) return "research";
    if (/design|logo|poster|brand|layout|ui|ux|interface|prototype|animation/.test(value)) return "design";
    if (/code|bug|website|web app|software|database|api|program|frontend|backend/.test(value)) return "programming";
    return "management";
  }
  byId("clientRequestForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = byId("requestName").value.trim();
    const details = byId("requestDetails").value.trim();
    let department = byId("requestDepartment").value;
    const priority = byId("requestPriority").value;
    if (title.length < 3 || details.length < 8) { notify("Add a clear title and a little more detail so the request makes sense."); return; }
    const recommended = department === "auto";
    if (recommended) department = recommendDepartment(`${title} ${details}`);
    const request = {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title, details, dept: department, priority,
      submittedAt: new Date().toISOString(),
      status: "queued",
      deptName: labelForDepartment[department]
    };
    const current = savedRequests();
    if (!localStore.set(REQUESTS_KEY, [request, ...current].slice(0, 30))) {
      notify("The browser could not save this request. Check storage permissions."); return;
    }
    const confirmation = byId("requestConfirmation");
    confirmation.hidden = false;
    confirmation.innerHTML = `<strong>REQUEST SAVED ON THIS DEVICE</strong><span>${escapeText(title)}</span><p>Suggested team: ${escapeText(labelForDepartment[department])}${recommended ? " (automatic recommendation)" : ""}. It appears on the local mission board. It has <b>not</b> been sent to an AI agent or server.</p><a href="#missionControl">View local mission ↗</a>`;
    event.currentTarget.reset();
    renderMissions();
    notify("Request saved locally. No bots were woken up.");
  });

  // Shared profile-open buttons for the new sections.
  document.addEventListener("click", (event) => {
    const employeeButton = event.target.closest("[data-extra-agent]");
    if (employeeButton) {
      openEmployee(employeeButton.dataset.extraAgent);
      return;
    }
  });

  renderDepartments();
  renderMissions();
  renderRelationshipMap();
  renderEvents();
  renderArcade();
  renderAwards();
})();
