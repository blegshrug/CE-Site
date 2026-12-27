const commands = [
  { name: '!balance', category: 'economy', description: 'View wallet, bank, net worth, and prestige' },
  { name: '!work', category: 'economy', description: 'Earn coins and XP' },
  { name: '!crime', category: 'economy', description: 'Take a risky income chance' },
  { name: '!daily', category: 'economy', description: 'Claim streak rewards' },
  { name: '!weekly', category: 'economy', description: 'Claim weekly rewards' },
  { name: '!profile', category: 'economy', description: 'Open a complete player profile' },
  { name: '!shop', category: 'market', description: 'Browse the economy market' },
  { name: '!trade', category: 'market', description: 'Create secure item or coin trades' },
  { name: '!buy', category: 'market', description: 'Purchase items and properties' },
  { name: '!collect', category: 'market', description: 'Redeem property income' },
  { name: '!battle', category: 'combat', description: 'Start a turn-based duel' },
  { name: '!battleboard', category: 'combat', description: 'View global battle rankings' },
  { name: '!ranks', category: 'combat', description: 'Inspect rank and battle record' },
  { name: '!bounty', category: 'combat', description: 'Post or claim bounty contracts' },
  { name: '!clan', category: 'clans', description: 'Create or open a clan panel' },
  { name: '!clanboard', category: 'clans', description: 'View clan rankings' },
  { name: '!clan invite', category: 'clans', description: 'Invite a player to your clan' },
  { name: '!roulette', category: 'casino', description: 'Bet on roulette outcomes' },
  { name: '!blackjack', category: 'casino', description: 'Play a blackjack hand' },
  { name: '!crash', category: 'casino', description: 'Cash out before the crash' },
  { name: '!coinflip', category: 'casino', description: 'Bet on heads or tails' },
];

const particleCanvas = document.querySelector('#particle-field');
const context = particleCanvas?.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const cursorGlow = document.querySelector('.cursor-glow');
let particles = [];
let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

function resizeParticles() {
  if (!particleCanvas || !context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  particleCanvas.width = window.innerWidth * ratio;
  particleCanvas.height = window.innerHeight * ratio;
  particleCanvas.style.width = `${window.innerWidth}px`;
  particleCanvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(90, Math.floor(window.innerWidth / 14));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    r: Math.random() * 1.5 + 0.3,
    a: Math.random() * 0.45 + 0.08,
  }));
}

function animateParticles() {
  if (!particleCanvas || !context || reducedMotion.matches || document.hidden) return;
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const particle of particles) {
    const dx = particle.x - pointer.x;
    const dy = particle.y - pointer.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < 130) {
      particle.vx += dx * 0.00008;
      particle.vy += dy * 0.00008;
    }
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < -10) particle.x = window.innerWidth + 10;
    if (particle.x > window.innerWidth + 10) particle.x = -10;
    if (particle.y < -10) particle.y = window.innerHeight + 10;
    if (particle.y > window.innerHeight + 10) particle.y = -10;
    context.beginPath();
    context.fillStyle = `rgba(232, 189, 98, ${particle.a})`;
    context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    context.fill();
  }
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeParticles);
window.addEventListener('pointermove', (event) => {
  pointer = { x: event.clientX, y: event.clientY };
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});
resizeParticles();
if (!reducedMotion.matches) animateParticles();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !reducedMotion.matches) requestAnimationFrame(animateParticles);
});
reducedMotion.addEventListener('change', (event) => {
  if (!event.matches) requestAnimationFrame(animateParticles);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${y * -7}deg) rotateY(${x * 7}deg) translateY(-3px)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

document.querySelectorAll('.magnetic').forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
  });
  button.addEventListener('pointerleave', () => {
    button.style.transform = '';
  });
});

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector(`#${button.dataset.scroll}`)?.scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('.count').forEach((counter) => {
  const target = Number(counter.dataset.count);
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    counter.textContent = Math.floor(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});

const rankProgress = document.querySelector('#rank-progress');
const rankNodes = [...document.querySelectorAll('.rank-node')];
let selectedRank = 0;
rankNodes.forEach((node, index) => {
  node.addEventListener('pointerenter', () => {
    if (rankProgress) rankProgress.style.width = `${(index / (rankNodes.length - 1)) * 100}%`;
  });
  node.addEventListener('pointerleave', () => {
    if (rankProgress) rankProgress.style.width = `${(selectedRank / (rankNodes.length - 1)) * 100}%`;
  });
  node.addEventListener('click', () => {
    selectedRank = index;
    rankNodes.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    node.classList.add('active');
    node.setAttribute('aria-pressed', 'true');
    if (rankProgress) rankProgress.style.width = `${(index / (rankNodes.length - 1)) * 100}%`;
  });
});

const commandList = document.querySelector('#command-list');
const commandSearch = document.querySelector('#command-search');
const commandCount = document.querySelector('#command-count');
const commandStatus = document.querySelector('#command-status');
const commandClear = document.querySelector('#command-clear');
let activeCategory = 'all';

function renderCommands() {
  if (!commandList || !commandSearch) return;
  const query = commandSearch.value.trim().toLowerCase();
  const filtered = commands.filter((command) => {
    const categoryMatches = activeCategory === 'all' || command.category === activeCategory;
    const queryMatches = !query || command.name.includes(query) || command.description.toLowerCase().includes(query);
    return categoryMatches && queryMatches;
  });
  if (commandCount) {
    commandCount.textContent = `Showing ${filtered.length} of ${commands.length} commands`;
  }
  if (commandClear) commandClear.hidden = !query;
  if (commandStatus) commandStatus.textContent = '';
  if (!filtered.length) {
    commandList.classList.add('is-empty');
    commandList.innerHTML = '<p class="command-empty">No commands match that search. Try another term or category.</p>';
    return;
  }
  commandList.classList.remove('is-empty');
  commandList.innerHTML = filtered.map((command) => `
    <button class="command-item" type="button" data-command="${command.name}" aria-label="Copy ${command.name} command">
      <code>${command.name}</code>
      <span class="command-description">${command.description}</span>
      <span class="command-copy-cue" aria-hidden="true">Copy</span>
    </button>
  `).join('');
}

commandList?.addEventListener('click', async (event) => {
  const item = event.target.closest('.command-item');
  if (!item) return;
  const command = item.dataset.command;
  if (!navigator.clipboard?.writeText) {
    if (commandStatus) commandStatus.textContent = `Clipboard access is unavailable. Copy ${command} manually.`;
    return;
  }
  try {
    await navigator.clipboard.writeText(command);
  } catch (error) {
    console.error(`Could not copy ${command} to the clipboard.`, error);
    if (commandStatus) commandStatus.textContent = `Could not copy ${command}. Please copy it manually.`;
    return;
  }
  const cue = item.querySelector('.command-copy-cue');
  item.classList.add('is-copied');
  item.setAttribute('aria-label', `Copied ${command} to clipboard`);
  if (cue) cue.textContent = 'Copied';
  if (commandStatus) commandStatus.textContent = `Copied ${command} to your clipboard.`;
  setTimeout(() => {
    item.classList.remove('is-copied');
    item.setAttribute('aria-label', `Copy ${command} command`);
    if (cue) cue.textContent = 'Copy';
  }, 1200);
});

document.querySelectorAll('.category-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.category-tab').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-pressed', 'true');
    activeCategory = tab.dataset.category;
    renderCommands();
  });
});
commandSearch?.addEventListener('input', renderCommands);
commandClear?.addEventListener('click', () => {
  if (!commandSearch) return;
  commandSearch.value = '';
  renderCommands();
  commandSearch.focus();
});
renderCommands();

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  const setNavOpen = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('open', open);
  };
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    setNavOpen(!open);
  });
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) setNavOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setNavOpen(false);
  });
}
