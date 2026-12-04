export function initGlowOrbCursor() {
  const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopQuery = window.matchMedia('(min-width: 769px)');

  let active = false;
  let root = null;
  let orb = null;
  let ring = null;
  let labelEl = null;
  let rafId = null;

  let targetX = -120;
  let targetY = -120;
  let orbX = -120;
  let orbY = -120;
  let ringX = -120;
  let ringY = -120;
  let lastParticleX = -120;
  let lastParticleY = -120;
  let visible = false;
  let activeParticles = 0;
  const maxParticles = 14;

  function isEligible() {
    return hoverQuery.matches && desktopQuery.matches && !motionQuery.matches;
  }

  function setHoverState(target) {
    if (!root || !orb || !ring || !labelEl) return;

    const editable = target && target.closest('input, textarea, select, [contenteditable="true"]');
    if (editable) {
      root.classList.add('is-text-field');
      root.classList.remove('is-hover-interactive', 'is-hover-project');
      labelEl.textContent = '';
      return;
    }

    root.classList.remove('is-text-field');

    const interactive = target && target.closest('a, button, [role="button"], .ed-flow-item, .proj-filter-pill, .skills-filter-pill');
    const projectCard = target && target.closest('.project-card');

    if (interactive) {
      root.classList.add('is-hover-interactive');
      root.classList.remove('is-hover-project');
      labelEl.textContent = '';
    } else if (projectCard) {
      root.classList.add('is-hover-project');
      root.classList.remove('is-hover-interactive');
      labelEl.textContent = 'View';
    } else {
      root.classList.remove('is-hover-interactive', 'is-hover-project');
      labelEl.textContent = '';
    }
  }

  function spawnSparkle(x, y) {
    if (!root || activeParticles >= maxParticles) return;

    activeParticles += 1;
    const dot = document.createElement('span');
    const tones = ['tone-gold', 'tone-olive', 'tone-cream'];
    dot.className = `orb-sparkle ${tones[activeParticles % tones.length]}`;

    const driftX = (Math.random() - 0.5) * 18;
    const driftY = (Math.random() - 0.5) * 18;
    const size = 4 + Math.random() * 4;

    dot.style.width = `${size.toFixed(1)}px`;
    dot.style.height = `${size.toFixed(1)}px`;
    dot.style.left = `${x.toFixed(1)}px`;
    dot.style.top = `${y.toFixed(1)}px`;
    dot.style.setProperty('--sx', `${driftX.toFixed(1)}px`);
    dot.style.setProperty('--sy', `${driftY.toFixed(1)}px`);

    root.appendChild(dot);

    const cleanup = () => {
      dot.removeEventListener('animationend', cleanup);
      if (dot.parentNode) dot.parentNode.removeChild(dot);
      activeParticles = Math.max(0, activeParticles - 1);
    };

    dot.addEventListener('animationend', cleanup);
  }

  function spawnRipple(x, y) {
    if (!root || root.classList.contains('is-text-field')) return;
    const ripple = document.createElement('span');
    ripple.className = 'orb-click-ripple';
    ripple.style.left = `${x.toFixed(1)}px`;
    ripple.style.top = `${y.toFixed(1)}px`;
    root.appendChild(ripple);

    const cleanup = () => {
      ripple.removeEventListener('animationend', cleanup);
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    };

    ripple.addEventListener('animationend', cleanup);
  }

  function onMouseMove(e) {
    targetX = e.clientX;
    targetY = e.clientY;

    if (!visible) {
      visible = true;
      orbX = targetX;
      orbY = targetY;
      ringX = targetX;
      ringY = targetY;
      if (root) root.classList.add('is-visible');
    }

    setHoverState(e.target);

    if (!root.classList.contains('is-text-field')) {
      const dx = targetX - lastParticleX;
      const dy = targetY - lastParticleY;
      if (dx * dx + dy * dy >= 520) {
        lastParticleX = targetX;
        lastParticleY = targetY;
        spawnSparkle(targetX, targetY);
      }
    }
  }

  function onMouseDown(e) {
    if (e.button !== 0 || !visible) return;
    spawnRipple(e.clientX, e.clientY);
    if (root) root.classList.add('is-pressed');
  }

  function onMouseUp() {
    if (root) root.classList.remove('is-pressed');
  }

  function onMouseLeave() {
    visible = false;
    if (root) root.classList.remove('is-visible', 'is-pressed');
  }

  function onTouchStart() {
    teardown();
  }

  function renderFrame() {
    if (!active || !orb || !ring) return;

    orbX += (targetX - orbX) * 0.36;
    orbY += (targetY - orbY) * 0.36;
    ringX += (targetX - ringX) * 0.14;
    ringY += (targetY - ringY) * 0.14;

    orb.style.transform = `translate3d(${orbX.toFixed(2)}px, ${orbY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;

    rafId = requestAnimationFrame(renderFrame);
  }

  function setup() {
    if (active || !isEligible()) return;
    active = true;

    root = document.createElement('div');
    root.className = 'glow-orb-cursor-layer';
    root.setAttribute('aria-hidden', 'true');

    ring = document.createElement('div');
    ring.className = 'glow-orb-ring';

    orb = document.createElement('div');
    orb.className = 'glow-orb-core';

    labelEl = document.createElement('span');
    labelEl.className = 'glow-orb-label';
    orb.appendChild(labelEl);

    root.appendChild(ring);
    root.appendChild(orb);
    document.body.appendChild(root);
    document.documentElement.classList.add('custom-cursor-active');

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });

    rafId = requestAnimationFrame(renderFrame);
  }

  function teardown() {
    if (!active) return;
    active = false;
    visible = false;

    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mousedown', onMouseDown);
    window.removeEventListener('mouseup', onMouseUp);
    document.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('touchstart', onTouchStart);

    document.documentElement.classList.remove('custom-cursor-active');
    if (root && root.parentNode) {
      root.parentNode.removeChild(root);
    }
    root = null;
    orb = null;
    ring = null;
    labelEl = null;
    activeParticles = 0;
  }

  function syncEnvironment() {
    if (isEligible()) {
      setup();
    } else {
      teardown();
    }
  }

  if (hoverQuery.addEventListener) {
    hoverQuery.addEventListener('change', syncEnvironment);
    motionQuery.addEventListener('change', syncEnvironment);
    desktopQuery.addEventListener('change', syncEnvironment);
  }
  window.addEventListener('resize', syncEnvironment, { passive: true });
  window.addEventListener('pagehide', teardown);

  syncEnvironment();

  return () => {
    if (hoverQuery.removeEventListener) {
      hoverQuery.removeEventListener('change', syncEnvironment);
      motionQuery.removeEventListener('change', syncEnvironment);
      desktopQuery.removeEventListener('change', syncEnvironment);
    }
    window.removeEventListener('resize', syncEnvironment);
    window.removeEventListener('pagehide', teardown);
    teardown();
  };
}
