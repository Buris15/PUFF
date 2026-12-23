(() => {
  const opening = document.getElementById('agencyOpening');
  const enterButton = document.getElementById('enterAgency');
  const skipButton = document.getElementById('skipOpening');
  const replayButton = document.getElementById('replayOpening');
  const burst = document.getElementById('openingBlockBurst');
  if (!opening || !enterButton || !skipButton || !burst) return;

  const seenKey = 'puff-agency-opening-seen-v1';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let leaving = false;

  function showOpening() {
    leaving = false;
    opening.hidden = false;
    opening.classList.remove('is-leaving');
    document.body.classList.add('opening-active');
    document.body.classList.remove('agency-entered');
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.setTimeout(() => enterButton.focus({ preventScroll: true }), 30);
  }

  function makeBlockBurst() {
    burst.replaceChildren();
    if (reducedMotion) return;
    const count = 34;
    for (let index = 0; index < count; index += 1) {
      const block = document.createElement('span');
      const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.42;
      const distance = 120 + Math.random() * 420;
      block.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      block.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
      block.style.setProperty('--spin', `${Math.round(Math.random() * 300 - 150)}deg`);
      block.style.setProperty('--delay', `${Math.random() * 120}ms`);
      block.style.setProperty('--size', `${7 + Math.round(Math.random() * 13)}px`);
      block.className = `burst-block burst-${index % 4}`;
      burst.append(block);
    }
  }

  function enterAgency() {
    if (leaving) return;
    leaving = true;
    try { sessionStorage.setItem(seenKey, '1'); } catch (_) { /* Session storage may be disabled. */ }
    makeBlockBurst();
    opening.classList.add('is-leaving');
    document.body.classList.add('agency-entering');
    const duration = reducedMotion ? 0 : 920;
    window.setTimeout(() => {
      opening.hidden = true;
      opening.classList.remove('is-leaving');
      document.body.classList.remove('opening-active', 'agency-entering');
      document.body.classList.add('agency-entered');
      burst.replaceChildren();
      const firstHeading = document.getElementById('pageTitle');
      if (firstHeading) firstHeading.setAttribute('tabindex', '-1');
    }, duration);
  }

  enterButton.addEventListener('click', enterAgency);
  skipButton.addEventListener('click', enterAgency);
  replayButton?.addEventListener('click', showOpening);
  document.addEventListener('keydown', event => {
    if (opening.hidden) return;
    if (event.key === 'Enter' || event.key === ' ') {
      const tag = document.activeElement?.tagName;
      if (tag !== 'BUTTON' && tag !== 'A') {
        event.preventDefault();
        enterAgency();
      }
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      enterAgency();
    }
  });

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem(seenKey) === '1'; } catch (_) { alreadySeen = false; }
  if (alreadySeen) {
    opening.hidden = true;
    document.body.classList.remove('opening-active');
    document.body.classList.add('agency-entered');
  } else {
    document.body.classList.add('opening-active');
  }
})();
