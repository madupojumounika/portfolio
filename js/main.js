import { initGlowOrbCursor } from './cursor.js';

const initPortfolio = () => {
  const navbar = document.querySelector('.navbar');
  const navItems = document.querySelectorAll('.nav-item');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const customModal = document.getElementById('customModal');
  const modalClose = document.getElementById('modalClose');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#resume') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        if (navMenu && navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          const icon = mobileToggle?.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
          }
        }

        const navHeight = navbar ? navbar.offsetHeight : 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - (navHeight + 10);

        window.scrollTo({
          top: targetId === '#home' ? 0 : offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  const sections = document.querySelectorAll('section[id], main[id]');
  
  function updateActiveNavLink() {
    const scrollY = window.pageYOffset;
    const navHeight = navbar ? navbar.offsetHeight : 80;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - navHeight - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 50);
    }
  }

  window.addEventListener('scroll', updateActiveNavLink);
  updateActiveNavLink();

  if (contactForm && formStatus) {
    const submitBtn = document.getElementById('formSubmitBtn');

    async function handleFormSend(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      const nameInput = document.getElementById('formName');
      const emailInput = document.getElementById('formEmail');
      const subjectInput = document.getElementById('formSubject');
      const messageInput = document.getElementById('formMessage');
      const keyInput = document.getElementById('web3formsKey');
      const botCheckInput = document.getElementById('botcheck');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      const accessKey = keyInput ? keyInput.value.trim() : '';
      const botcheck = botCheckInput ? botCheckInput.checked : false;

      if (botcheck) {
        return;
      }

      if (!name || !email || !message) {
        formStatus.className = 'form-status error';
        formStatus.innerHTML = `
          <div style="display:flex;align-items:center;gap:0.4rem;font-weight:700;">
            <i class="fa-solid fa-circle-exclamation"></i>
            <span>Missing Information</span>
          </div>
          <div>Please fill in your name, email, and message.</div>
        `;
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formStatus.className = 'form-status error';
        formStatus.innerHTML = `
          <div style="display:flex;align-items:center;gap:0.4rem;font-weight:700;">
            <i class="fa-solid fa-circle-exclamation"></i>
            <span>Invalid Email</span>
          </div>
          <div>Please enter a valid email address.</div>
        `;
        return;
      }

      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        formStatus.className = 'form-status error';
        formStatus.innerHTML = `
          <div style="display:flex;align-items:center;gap:0.4rem;font-weight:700;">
            <i class="fa-solid fa-circle-exclamation"></i>
            <span>Access Key Required</span>
          </div>
          <div>Web3Forms access key is not configured yet. Please email <a href="mailto:madupojumounika0@gmail.com" style="color: #c084fc; text-decoration: underline; font-weight: 600;">madupojumounika0@gmail.com</a> directly.</div>
        `;
        return;
      }

      if (submitBtn) {
        if (submitBtn.disabled) return;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending Message...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      }

      formStatus.className = 'form-status';
      formStatus.innerHTML = '';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: name,
            email: email,
            replyto: email,
            from_name: 'Mounika Portfolio',
            subject: `Portfolio Message from ${name}: ${subject || 'New Inquiry'}`,
            message: message
          })
        });

        const data = await response.json();

        if (response.ok && data.success === true) {
          formStatus.className = 'form-status success';
          formStatus.innerHTML = `
            <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;font-weight:700;">
              <i class="fa-solid fa-circle-check" style="font-size:1.15rem;"></i>
              <span>Message Sent Successfully!</span>
            </div>
            <div>Thank you, <strong>${name}</strong>! Your message has been sent to Mounika's email. I will get back to you shortly.</div>
          `;
          contactForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span>Sent Successfully!</span> <i class="fa-solid fa-check"></i>`;
            submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            setTimeout(() => {
              submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
              submitBtn.style.background = '';
            }, 5000);
          }
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } catch (err) {
        formStatus.className = 'form-status error';
        formStatus.innerHTML = `
          <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;font-weight:700;">
            <i class="fa-solid fa-circle-exclamation" style="font-size:1.15rem;"></i>
            <span>Message Could Not Be Sent</span>
          </div>
          <div>Something went wrong. Please reach out directly to <a href="mailto:madupojumounika0@gmail.com" style="color: #991b1b; text-decoration: underline; font-weight: 700;">madupojumounika0@gmail.com</a>.</div>
        `;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
        }
      }
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', handleFormSend);
    }
    contactForm.addEventListener('submit', handleFormSend);
    ['formName', 'formEmail', 'formSubject'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            handleFormSend(e);
          }
        });
      }
    });
  }

  if (modalClose && customModal) {
    modalClose.addEventListener('click', () => {
      customModal.classList.remove('open');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === customModal) {
      customModal.classList.remove('open');
    }
  });

  const assetPrefix = window.location.pathname.includes('/html/') ? '../' : '';
  const bgPreloadList = [
    `${assetPrefix}assets/images/about_bg.jpg`,
    `${assetPrefix}assets/images/skills_bg.jpg`,
    `${assetPrefix}assets/images/projects_bg.jpg`,
    `${assetPrefix}assets/images/experience_bg.jpg`,
    `${assetPrefix}assets/images/education_bg.jpg`,
    `${assetPrefix}assets/images/contact_bg.jpg`
  ];
  bgPreloadList.forEach(src => {
    const preImg = new Image();
    preImg.src = src;
    if (preImg.decode) {
      preImg.decode().catch(() => {});
    }
  });

  const portfolioLoader = document.getElementById('portfolioLoader');
  const loaderSkipBtn = document.getElementById('loaderSkipBtn');
  const loaderBarFill = document.getElementById('loaderBarFill');
  const loaderPct = document.getElementById('loaderPct');
  const loaderDotsText = document.getElementById('loaderDotsText');

  if (portfolioLoader) {
    const hash = window.location.hash;
    if (hash && hash !== '#home') {
      portfolioLoader.remove();
    } else {
      let dismissed = false;
      const dismissLoader = () => {
        if (dismissed) return;
        dismissed = true;
        portfolioLoader.classList.add('is-hidden');
        setTimeout(() => {
          if (portfolioLoader.parentNode) portfolioLoader.parentNode.removeChild(portfolioLoader);
        }, 480);
      };

      const dotStates = ['Loading', 'Loading.', 'Loading..', 'Loading...'];
      let dotIdx = 0;
      const dotTimer = setInterval(() => {
        if (dismissed) {
          clearInterval(dotTimer);
          return;
        }
        dotIdx = (dotIdx + 1) % dotStates.length;
        if (loaderDotsText) loaderDotsText.textContent = dotStates[dotIdx];
      }, 360);

      const durationMs = 7000;
      const startTime = performance.now();

      const tickLoader = (now) => {
        if (dismissed) return;
        const elapsed = now - startTime;
        const raw = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - raw, 2.1);
        const pct = Math.min(100, Math.round(eased * 100));

        if (loaderBarFill) loaderBarFill.style.width = `${pct}%`;
        if (loaderPct) loaderPct.textContent = `${pct}%`;

        if (raw < 1) {
          requestAnimationFrame(tickLoader);
        } else {
          clearInterval(dotTimer);
          setTimeout(dismissLoader, 550);
        }
      };

      requestAnimationFrame(tickLoader);
      setTimeout(dismissLoader, 7800);
      if (loaderSkipBtn) {
        loaderSkipBtn.addEventListener('click', () => {
          clearInterval(dotTimer);
          dismissLoader();
        });
      }
    }
  }

  const cards3D = document.querySelectorAll('.card-3d, .card-3d-tilt, .skill-category-card, .about-kpi-bubble, .exp-glass-card, .exp-showcase-card, .skill-tile, .skills-desk-showcase, .project-card, .ed-content, .contact-info-card, .contact-form-card');
  cards3D.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.setProperty('--mx', `${((x / rect.width) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${((y / rect.height) * 100).toFixed(1)}%`);
      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  const rocketBtn = document.getElementById('rocketLaunchBtn');
  const dockedRocket = document.getElementById('dockedRocket');
  const rocketCanvas = document.getElementById('rocketFxCanvas');
  const telemetryEl = rocketBtn ? rocketBtn.querySelector('.rocket-telemetry') : null;

  if (rocketBtn && dockedRocket && rocketCanvas) {
    const ctx = rocketCanvas.getContext('2d');
    const particles = [];
    let animFrameId = null;
    let isLaunching = false;

    function resizeRocketCanvas() {
      rocketCanvas.width = window.innerWidth;
      rocketCanvas.height = window.innerHeight;
    }

    resizeRocketCanvas();
    window.addEventListener('resize', resizeRocketCanvas);

    function spawnBurst(x, y, count, speedScale = 1) {
      for (let i = 0; i < count; i++) {
        const isSmoke = Math.random() < 0.48;
        const angle = Math.PI / 2 + (Math.random() - 0.5) * 1.15;
        const speed = (isSmoke ? 1.2 + Math.random() * 2.8 : 2.8 + Math.random() * 5.2) * speedScale;
        particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed * (Math.random() < 0.5 ? 1 : -1) * 0.65 + (Math.random() - 0.5) * 1.6,
          vy: Math.abs(Math.sin(angle)) * speed * (isSmoke ? 0.45 : 1.0),
          radius: isSmoke ? 7 + Math.random() * 14 : 2 + Math.random() * 4.5,
          growth: isSmoke ? 0.35 + Math.random() * 0.45 : -0.04,
          alpha: isSmoke ? 0.55 + Math.random() * 0.25 : 0.95,
          decay: isSmoke ? 0.012 + Math.random() * 0.01 : 0.032 + Math.random() * 0.025,
          isSmoke,
          hue: isSmoke ? 215 : 18 + Math.random() * 34
        });
      }
    }

    function renderParticles() {
      ctx.clearRect(0, 0, rocketCanvas.width, rocketCanvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.radius = Math.max(0.5, p.radius + p.growth);
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        if (p.isSmoke) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(226, 232, 240, ${p.alpha * 0.65})`);
          grad.addColorStop(0.5, `rgba(148, 163, 184, ${p.alpha * 0.3})`);
          grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
          ctx.fillStyle = grad;
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.2);
          grad.addColorStop(0, `rgba(255, 255, 235, ${p.alpha})`);
          grad.addColorStop(0.4, `hsla(${p.hue}, 100%, 58%, ${p.alpha * 0.9})`);
          grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = grad;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isSmoke ? p.radius : p.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (particles.length > 0 || isLaunching) {
        animFrameId = requestAnimationFrame(renderParticles);
      } else {
        animFrameId = null;
        ctx.clearRect(0, 0, rocketCanvas.width, rocketCanvas.height);
      }
    }

    function ensureParticleLoop() {
      if (!animFrameId) {
        animFrameId = requestAnimationFrame(renderParticles);
      }
    }

    rocketBtn.addEventListener('click', () => {
      if (isLaunching) return;
      isLaunching = true;

      const rect = dockedRocket.getBoundingClientRect();
      const padCenterX = rect.left + rect.width / 2;
      const padNozzleY = rect.top + rect.height * 0.78;

      rocketBtn.classList.add('is-igniting');
      if (telemetryEl) telemetryEl.textContent = 'IGNITION...';

      ensureParticleLoop();

      const ignitionInterval = setInterval(() => {
        spawnBurst(padCenterX, padNozzleY, 10, 0.9);
      }, 45);

      setTimeout(() => {
        clearInterval(ignitionInterval);
        rocketBtn.classList.remove('is-igniting');
        rocketBtn.classList.add('is-launched');
        if (telemetryEl) telemetryEl.textContent = 'LIFTOFF!';

        const clone = dockedRocket.cloneNode(true);
        clone.removeAttribute('id');
        clone.className = 'rocket-flying-clone';
        clone.style.width = `${rect.width}px`;
        clone.style.height = `${rect.height}px`;
        clone.style.left = `${rect.left}px`;
        clone.style.top = `${rect.top}px`;
        document.body.appendChild(clone);

        const startScrollY = window.pageYOffset || document.documentElement.scrollTop;
        const startTop = rect.top;
        const endTop = -rect.height - 140;
        const totalDistance = startTop - endTop;
        const flightDuration = 1400;
        const flightStart = performance.now();

        function animateFlight(now) {
          const elapsed = now - flightStart;
          const t = Math.min(elapsed / flightDuration, 1);
          const rocketEase = t * t * (0.35 + 0.65 * t);
          const scrollEase = 1 - Math.pow(1 - t, 3);

          const currentTop = startTop - totalDistance * rocketEase;
          const scale3D = 1 + Math.sin(t * Math.PI) * 0.55;
          const yaw3D = Math.sin(t * Math.PI * 2.5) * 14;
          const pitch3D = 8 + t * 10;

          clone.style.top = `${currentTop}px`;
          clone.style.transform = `perspective(700px) scale(${scale3D.toFixed(3)}) rotateY(${yaw3D.toFixed(1)}deg) rotateX(${pitch3D.toFixed(1)}deg)`;

          window.scrollTo(0, startScrollY * (1 - scrollEase));

          const nozzleScreenY = currentTop + rect.height * 0.78 * scale3D;
          spawnBurst(padCenterX, nozzleScreenY, 8, 1.15);

          if (t < 1) {
            requestAnimationFrame(animateFlight);
          } else {
            clone.remove();
            window.scrollTo({ top: 0, behavior: 'auto' });
            setTimeout(() => {
              rocketBtn.classList.remove('is-launched');
              if (telemetryEl) telemetryEl.textContent = 'STAGE 01 • READY';
              isLaunching = false;
            }, 600);
          }
        }

        requestAnimationFrame(animateFlight);
      }, 300);
    });
  }

  function initStoryboardInteractions() {
    const skillsExploreBtn = document.getElementById('skillsExploreBtn');
    const skillsDrawerGrid = document.getElementById('skillsDrawerGrid');
    if (skillsExploreBtn && skillsDrawerGrid) {
      skillsExploreBtn.addEventListener('click', () => {
        const isOpen = !skillsDrawerGrid.hasAttribute('hidden');
        if (isOpen) {
          skillsDrawerGrid.setAttribute('hidden', '');
          skillsExploreBtn.setAttribute('aria-expanded', 'false');
          skillsExploreBtn.innerHTML = '<span>Explore Full Stack</span> <i class="fa-solid fa-arrow-right"></i>';
        } else {
          skillsDrawerGrid.removeAttribute('hidden');
          skillsExploreBtn.setAttribute('aria-expanded', 'true');
          skillsExploreBtn.innerHTML = '<span>Show Compact View</span> <i class="fa-solid fa-chevron-up"></i>';
          skillsDrawerGrid.querySelectorAll('.skill-category-card').forEach(c => c.classList.add('in-view'));
        }
      });
    }

    const ideBootLoader = document.getElementById('ideBootLoader');
    if (ideBootLoader) {
      setTimeout(() => {
        ideBootLoader.classList.add('is-ready');
        setTimeout(() => {
          if (ideBootLoader.parentNode) ideBootLoader.parentNode.removeChild(ideBootLoader);
        }, 420);
      }, 780);
    }

    const techOrbs = document.querySelectorAll('.tech-orb, .proj-tech-orb');
    if (techOrbs.length) {
      techOrbs.forEach(orb => {
        orb.addEventListener('click', (e) => {
          e.stopPropagation();
          const already = orb.classList.contains('is-popped');
          techOrbs.forEach(o => o.classList.remove('is-popped'));
          if (!already) orb.classList.add('is-popped');
        });
      });
      document.addEventListener('click', () => {
        techOrbs.forEach(o => o.classList.remove('is-popped'));
      });
    }

    const eduOrbitTimeline = document.getElementById('eduOrbitTimeline');
    if (eduOrbitTimeline) {
      const milestones = eduOrbitTimeline.querySelectorAll('.edu-milestone');
      milestones.forEach(item => {
        const toggleItem = () => {
          milestones.forEach(m => m.classList.remove('is-expanded'));
          item.classList.add('is-expanded');
        };
        item.addEventListener('click', toggleItem);
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleItem();
          }
        });
      });
    }

    const expSvgIcons = {
      'Node.js': '<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#539E43"/><text x="16" y="19.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF">JS</text></svg>',
      'Express.js': '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#222222"/><text x="16" y="19.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">ex</text></svg>',
      'PostgreSQL': '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M21.8 7.4c-1.7-.9-3.7-.7-5.8-.1-2.1-.6-4.1-.8-5.8.1-2.7 1.4-3.7 5.2-2.7 8.5.7 2.2 2.2 3.8 4.1 4.2.3 2 .8 4.7 2.6 4.7 1.3 0 1.7-1.6 1.9-3.2.5.1 1 .1 1.5 0 .2 1.6.6 3.2 1.9 3.2 1.8 0 2.3-2.7 2.6-4.7 1.9-.4 3.4-2 4.1-4.2 1-3.3 0-7.1-2.7-8.5z" fill="#336791"/><circle cx="13" cy="13" r="1.3" fill="#FFFFFF"/><circle cx="19" cy="13" r="1.3" fill="#FFFFFF"/></svg>',
      'React.js': '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="2.4" fill="#61DAFB"/><ellipse cx="16" cy="16" rx="11.5" ry="4.4" stroke="#087EA4" stroke-width="1.6" fill="none"/><ellipse cx="16" cy="16" rx="11.5" ry="4.4" transform="rotate(60 16 16)" stroke="#087EA4" stroke-width="1.6" fill="none"/><ellipse cx="16" cy="16" rx="11.5" ry="4.4" transform="rotate(120 16 16)" stroke="#087EA4" stroke-width="1.6" fill="none"/></svg>',
      'MongoDB': '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4c-3.8 4.6-6.2 9.4-6.2 13.7 0 4.4 2.4 7.7 5.5 9.1l.7 1.8.7-1.8c3.1-1.4 5.5-4.7 5.5-9.1C22.2 13.4 19.8 8.6 16 4z" fill="#47A248"/></svg>',
      'Tailwind CSS': '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 9.5c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6zm-6 7.7c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6z" fill="#06B6D4"/></svg>',
      'Java 17': '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M12.5 22.8c-2.6.7 1.6 2.1 5 1.5.5-.1 1-.3 1.4-.5-1.1.7-5.9 1.3-6.4-1zm-.4-2.8c-2.9.8 1.8 2.4 6.1 1.6.4-.1.9-.2 1.3-.4-1.3.7-6.7 1.2-7.4-1.2zm6.6-3.7c1.6-1.8-.3-3.6-1.2-4.8-.9-1.2-1.5-2.3.7-4.5-2.6 1.7-3.4 3.4-2.1 5 .9 1.2 1.7 2.5-.1 4.3h2.7z" fill="#E76F00"/><path d="M22.2 19.6c1.5-.9 2.4-2.1 1.8-3.1-.5-.8-1.8-.8-3-.3v.7c.9-.3 1.8-.2 2 .3.3.6-.4 1.3-1.4 1.9l.6.5zm-11.4 5.9c3.8.5 9.8.3 10.1-.8 0 0-.3.7-3.3 1.1-3.3.5-7.4.4-9.8-.1 0 0 .5.4 3-.2z" fill="#5382A1"/></svg>',
      'Spring Boot': '<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#6DB33F"/><circle cx="16" cy="16" r="5" fill="none" stroke="#FFFFFF" stroke-width="2.2"/><line x1="16" y1="8.5" x2="16" y2="15" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></svg>',
      'Apache Kafka': '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="16" r="3" fill="none" stroke="#FFFFFF" stroke-width="2.2"/><circle cx="21" cy="9" r="2.6" fill="none" stroke="#FFFFFF" stroke-width="2"/><circle cx="21" cy="23" r="2.6" fill="none" stroke="#FFFFFF" stroke-width="2"/><line x1="14.5" y1="14" x2="19" y2="10.6" stroke="#FFFFFF" stroke-width="2"/><line x1="14.5" y1="18" x2="19" y2="21.4" stroke="#FFFFFF" stroke-width="2"/><circle cx="12" cy="8" r="2" fill="#FFFFFF"/><line x1="12" y1="10" x2="12" y2="13" stroke="#FFFFFF" stroke-width="2"/></svg>',
      'JWT & RBAC': '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#1E1E24"/><path d="M16 6v6m0 8v6M6 16h6m8 0h6m-2.9-7.1l-4.2 4.2m-5.8 5.8l-4.2 4.2m0-14.2l4.2 4.2m5.8 5.8l4.2 4.2" stroke="#D63AFF" stroke-width="2.1" stroke-linecap="round"/></svg>'
    };

    const expOrbitConsole = document.getElementById('expOrbitConsole');
    if (expOrbitConsole) {
      const roles = [
        {
          color: 'color-amber',
          mode: 'ACTIVE FOUNDER',
          step: 'STOP 01 / 04',
          counter: '01 / 04',
          manifest: 'careerx-origin.manifest.json',
          location: 'Hyderabad, IN',
          icon: 'fa-solid fa-rocket',
          role: 'Co-Founder & Community Lead',
          org: 'CareerX Origin • June 2026 – Present',
          summary: 'Building a developer-first technical ecosystem connecting engineering students with hands-on mentorship, roadmaps, and real hackathon execution.',
          focus: [
            { icon: 'fa-solid fa-users', text: 'Technical Community' },
            { icon: 'fa-solid fa-compass', text: 'Developer Roadmaps' },
            { icon: 'fa-solid fa-handshake', text: 'Hackathon Outreach' }
          ],
          bullets: [
            'Co-founded and scaled CareerX Origin across collegiate engineering circles, connecting developers to curated internships and hackathons.',
            'Spearheaded 3+ student initiatives driving peer code reviews, technical roadmaps, and open-source readiness.'
          ],
          isSocial: true
        },
        {
          color: 'color-olive',
          mode: 'COHORT CAPTAIN',
          step: 'STOP 02 / 04',
          counter: '02 / 04',
          manifest: 'uptoskills-cohort.manifest.json',
          location: 'Hyderabad (Remote)',
          icon: 'fa-solid fa-crown',
          role: 'Captain & Full Stack Development Intern',
          org: 'UptoSkills • May – Aug 2026 (4 mos)',
          summary: 'Led cross-functional full-stack cohorts as Captain while architecting production RBAC APIs, query optimizations, and reusable Tailwind UI flows.',
          focus: [
            { icon: 'fa-solid fa-crown', text: 'Cohort Captain' },
            { icon: 'fa-solid fa-shield-halved', text: 'RBAC REST APIs' },
            { icon: 'fa-solid fa-gauge-high', text: 'Query Optimization' }
          ],
          bullets: [
            'Developed REST API endpoints using Node.js, Express.js, and PostgreSQL with role-based access control (RBAC) and validation.',
            'Optimized database queries and API workflows while leading cohort sprints and team code reviews as Captain.'
          ],
          tech: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT & RBAC', 'React.js', 'Tailwind CSS']
        },
        {
          color: 'color-blue',
          mode: 'MERN INTERNSHIP',
          step: 'STOP 03 / 04',
          counter: '03 / 04',
          manifest: 'decodelabs-mern.manifest.json',
          location: 'Hyderabad (Remote)',
          icon: 'fa-solid fa-layer-group',
          role: 'Full Stack Development Intern',
          org: 'Decodelabs • Jun – Jul 2026 (2 mos)',
          summary: 'Designed end-to-end MERN application layers from normalized MongoDB schemas and REST services to responsive React state interfaces.',
          focus: [
            { icon: 'fa-brands fa-react', text: 'React UI Architecture' },
            { icon: 'fa-solid fa-database', text: 'MongoDB Schemas' },
            { icon: 'fa-solid fa-network-wired', text: 'REST Integration' }
          ],
          bullets: [
            'Architected full-stack modules and normalized database schemas using React.js, Node.js, and MongoDB.',
            'Engineered responsive dynamic UI views and reliable REST endpoints with clean client state management.'
          ],
          tech: ['React.js', 'MongoDB', 'Node.js', 'Express.js']
        },
        {
          color: 'color-plum',
          mode: 'ENTERPRISE VIRTUAL',
          step: 'STOP 04 / 04',
          counter: '04 / 04',
          manifest: 'jpmorgan-kafka.manifest.json',
          location: 'Remote Simulation',
          icon: 'fa-solid fa-building-columns',
          role: 'Software Engineering Virtual Experience',
          org: 'JPMorgan Chase & Co. (Forage) • Mar – Apr 2026',
          summary: 'Built event-driven Java Spring Boot backend services processing transaction streams over Apache Kafka with strict JSON schema validation.',
          focus: [
            { icon: 'fa-brands fa-java', text: 'Java 17 & Spring Boot' },
            { icon: 'fa-solid fa-gears', text: 'Apache Kafka' },
            { icon: 'fa-solid fa-cubes', text: 'Event-Driven Backend' }
          ],
          bullets: [
            'Engineered Java and Spring Boot REST services for JSON transaction processing across integrated backend modules.',
            'Implemented Apache Kafka consumers enabling decoupled event-driven microservice architecture.'
          ],
          tech: ['Java 17', 'Spring Boot', 'Apache Kafka']
        }
      ];

      let activeIdx = 0;
      const railNodes = expOrbitConsole.querySelectorAll('.exp-orbit-node');
      const studioSplit = document.getElementById('expStudioSplit');
      const posterModeEl = document.getElementById('expPosterMode');
      const stepEl = document.getElementById('expStepBadge');
      const counterEl = document.getElementById('expStepCounter');
      const manifestEl = document.getElementById('expManifestFile');
      const locEl = document.getElementById('expLocation');
      const emblemEl = document.getElementById('expEmblem');
      const roleEl = document.getElementById('expRoleHeading');
      const orgEl = document.getElementById('expOrgTitle');
      const summaryEl = document.getElementById('expSpecSummary');
      const focusEl = document.getElementById('expFocusChips');
      const bulletEl = document.getElementById('expBulletList');
      const stackLabelEl = document.getElementById('expStackLabel');
      const stackEl = document.getElementById('expStackRow');
      const prevStepBtn = document.getElementById('expPrevStepBtn');
      const nextStepBtn = document.getElementById('expNextStepBtn');

      const activateStation = (idx) => {
        const safeIdx = ((idx % roles.length) + roles.length) % roles.length;
        activeIdx = safeIdx;
        const d = roles[safeIdx];
        if (!d || !studioSplit) return;

        railNodes.forEach((btn, i) => {
          const active = i === safeIdx;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        studioSplit.classList.remove('color-amber', 'color-olive', 'color-blue', 'color-plum');
        studioSplit.classList.add(d.color);
        if (posterModeEl) posterModeEl.textContent = d.mode;
        if (stepEl) stepEl.textContent = d.step;
        if (counterEl) counterEl.textContent = d.counter;
        if (manifestEl) manifestEl.textContent = d.manifest;
        if (locEl) locEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${d.location}`;
        if (emblemEl) emblemEl.innerHTML = `<i class="${d.icon}"></i>`;
        if (roleEl) roleEl.textContent = d.role;
        if (orgEl) orgEl.textContent = d.org;
        if (summaryEl) summaryEl.textContent = d.summary;

        if (focusEl) {
          focusEl.innerHTML = d.focus.map(f => `<span class="impact-chip"><i class="${f.icon}"></i> ${f.text}</span>`).join('');
        }
        if (bulletEl) {
          bulletEl.innerHTML = d.bullets.map(b => `<li>${b}</li>`).join('');
        }
        if (stackLabelEl) {
          stackLabelEl.textContent = d.isSocial ? '"channels_and_links"' : '"tech_stack_symbols"';
        }
        if (stackEl) {
          if (d.isSocial) {
            stackEl.innerHTML = `
              <a href="https://whatsapp.com/channel/0029VbDSjbhL7UVTRuKlPl2m" target="_blank" rel="noopener noreferrer" class="cx-pill-link wa"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
              <a href="https://www.instagram.com/careerxorigin/" target="_blank" rel="noopener noreferrer" class="cx-pill-link ig"><i class="fa-brands fa-instagram"></i> Instagram</a>
              <a href="https://www.linkedin.com/company/careerx-origin" target="_blank" rel="noopener noreferrer" class="cx-pill-link in"><i class="fa-brands fa-linkedin-in"></i> LinkedIn</a>
              <a href="mailto:careerx.official@gmail.com" class="cx-pill-link mail"><i class="fa-regular fa-envelope"></i> Email</a>
            `;
          } else {
            stackEl.innerHTML = d.tech.map(t => `<button type="button" class="proj-tech-orb" data-tech="${t}" aria-label="${t}">${expSvgIcons[t] || t}</button>`).join('');
            stackEl.querySelectorAll('.proj-tech-orb').forEach(orb => {
              orb.addEventListener('click', (ev) => {
                ev.stopPropagation();
                const already = orb.classList.contains('is-popped');
                stackEl.querySelectorAll('.proj-tech-orb').forEach(o => o.classList.remove('is-popped'));
                if (!already) orb.classList.add('is-popped');
              });
            });
          }
        }
      };

      railNodes.forEach(node => {
        const idx = Number(node.getAttribute('data-exp-station') || 0);
        node.addEventListener('click', () => activateStation(idx));
      });
      if (prevStepBtn) {
        prevStepBtn.addEventListener('click', () => activateStation(activeIdx - 1));
      }
      if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => activateStation(activeIdx + 1));
      }
    }

    const footerCopyEmailBtn = document.getElementById('footerCopyEmailBtn');
    if (footerCopyEmailBtn) {
      footerCopyEmailBtn.addEventListener('click', async () => {
        const email = footerCopyEmailBtn.getAttribute('data-email') || 'madupojumounika0@gmail.com';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          }
          footerCopyEmailBtn.innerHTML = '<i class="fa-solid fa-check"></i><span>Copied!</span>';
          footerCopyEmailBtn.classList.add('is-copied');
          setTimeout(() => {
            footerCopyEmailBtn.innerHTML = '<i class="fa-regular fa-copy"></i><span>Copy Email</span>';
            footerCopyEmailBtn.classList.remove('is-copied');
          }, 2200);
        } catch (err) {
          window.location.href = `mailto:${email}`;
        }
      });
    }

    const journeyKnowBtn = document.getElementById('journeyKnowBtn');
    const journeyDrawer = document.getElementById('journeyCredentialsDrawer');
    if (journeyKnowBtn && journeyDrawer) {
      journeyKnowBtn.addEventListener('click', () => {
        const isOpen = !journeyDrawer.hasAttribute('hidden');
        if (isOpen) {
          journeyDrawer.setAttribute('hidden', '');
          journeyKnowBtn.setAttribute('aria-expanded', 'false');
          journeyKnowBtn.innerHTML = '<span>Know More</span> <i class="fa-solid fa-arrow-right"></i>';
        } else {
          journeyDrawer.removeAttribute('hidden');
          journeyKnowBtn.setAttribute('aria-expanded', 'true');
          journeyKnowBtn.innerHTML = '<span>Show Less</span> <i class="fa-solid fa-chevron-up"></i>';
          journeyDrawer.querySelectorAll('.milestone-ribbon-card').forEach(b => b.classList.add('in-view'));
        }
      });
    }

    const track = document.getElementById('projectsTrack');
    const prevBtn = document.getElementById('projPrevBtn');
    const nextBtn = document.getElementById('projNextBtn');
    if (track && prevBtn && nextBtn) {
      const cards = Array.from(track.querySelectorAll('.project-card'));
      let pageIndex = 0;

      const getPerPage = () => {
        if (window.innerWidth <= 680) return 1;
        if (window.innerWidth <= 1080) return 2;
        return 3;
      };

      const renderCarousel = () => {
        const perPage = getPerPage();
        const maxPage = Math.max(0, Math.ceil(cards.length / perPage) - 1);
        pageIndex = Math.max(0, Math.min(pageIndex, maxPage));
        const start = pageIndex * perPage;
        const end = start + perPage;

        cards.forEach((card, idx) => {
          const visible = idx >= start && idx < end;
          card.style.display = visible ? '' : 'none';
          if (visible) {
            card.classList.add('in-view');
          }
        });

        prevBtn.disabled = pageIndex === 0;
        nextBtn.disabled = pageIndex >= maxPage;
      };

      prevBtn.addEventListener('click', () => {
        if (pageIndex > 0) {
          pageIndex -= 1;
          renderCarousel();
        }
      });

      nextBtn.addEventListener('click', () => {
        const perPage = getPerPage();
        const maxPage = Math.max(0, Math.ceil(cards.length / perPage) - 1);
        if (pageIndex < maxPage) {
          pageIndex += 1;
          renderCarousel();
        }
      });

      window.addEventListener('resize', renderCarousel);
      renderCarousel();
    }

    const skillsFilterBar = document.getElementById('skillsFilterBar');
    const skills3dDeck = document.getElementById('skills3dDeck');
    if (skillsFilterBar && skills3dDeck) {
      const stackPills = skillsFilterBar.querySelectorAll('.skills-filter-pill');
      const stackCards = skills3dDeck.querySelectorAll('.skill-category-card');
      stackPills.forEach(pill => {
        pill.addEventListener('click', () => {
          stackPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const group = pill.getAttribute('data-stack');
          stackCards.forEach(card => {
            const match = group === 'all' || card.getAttribute('data-stack') === group;
            card.style.display = match ? '' : 'none';
            if (match) card.classList.add('in-view');
          });
        });
      });
    }

    const filterBar = document.getElementById('projectFilterBar');
    const archiveGrid = document.getElementById('archiveProjectsGrid');
    if (filterBar && archiveGrid) {
      const filterPills = filterBar.querySelectorAll('.proj-filter-pill');
      const archiveCards = archiveGrid.querySelectorAll('.project-card');
      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          filterPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const cat = pill.getAttribute('data-filter');
          archiveCards.forEach(card => {
            const cats = (card.getAttribute('data-category') || '').split(' ');
            const match = cat === 'all' || cats.includes(cat);
            card.style.display = match ? '' : 'none';
            if (match) card.classList.add('in-view');
          });
        });
      });
    }

    const expFilterBar = document.getElementById('expFilterBar');
    const expGrid = document.getElementById('archiveExperienceGrid');
    if (expFilterBar && expGrid) {
      const expPills = expFilterBar.querySelectorAll('.proj-filter-pill');
      const expCards = expGrid.querySelectorAll('.exp-showcase-card');
      expPills.forEach(pill => {
        pill.addEventListener('click', () => {
          expPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const cat = pill.getAttribute('data-exp-filter');
          expCards.forEach(card => {
            const cats = (card.getAttribute('data-exp-category') || '').split(' ');
            const match = cat === 'all' || cats.includes(cat);
            card.style.display = match ? '' : 'none';
            if (match) card.classList.add('in-view');
          });
        });
      });
    }
  }

  function initScrollZoomBoxes() {
    const zoomGroups = [
      '#about .about-kpi-bubble',
      '#skills .skill-category-card',
      '#projects .projects-intro-col',
      '#projects .project-card',
      '#experience .exp-glass-card',
      '#education .edu-milestone',
      '#education .milestone-ribbon-card',
      '#contact .contact-info-col',
      '#contact .contact-form-card',
      '#all-projects .ide-build-card',
      '#all-experience .exp-orbit-node',
      '#all-experience .milestone-ribbon-card'
    ];

    const allZoomBoxes = [];
    zoomGroups.forEach(selector => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add('scroll-zoom-box');
        el.style.setProperty('--zoom-delay', `${(idx % 6) * 60}ms`);
        allZoomBoxes.push(el);
      });
    });

    if (!allZoomBoxes.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      allZoomBoxes.forEach(el => el.classList.add('is-zoomed'));
      return;
    }

    const zoomObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-zoomed', entry.isIntersecting);
      });
    }, { threshold: 0.08, rootMargin: '40px 0px 40px 0px' });

    allZoomBoxes.forEach(el => zoomObserver.observe(el));
  }

  function initDistinct3DFlow() {
    const flowTargets = [];

    const aboutText = document.querySelector('#about .about-text-col');
    const polaroidWrap = document.querySelector('#about .polaroid-wrapper');
    if (aboutText) {
      aboutText.classList.add('flow-3d-about-text');
      flowTargets.push(aboutText);
    }
    if (polaroidWrap) {
      polaroidWrap.classList.add('flow-3d-polaroid');
      flowTargets.push(polaroidWrap);
    }

    const expStudioSplit = document.getElementById('expStudioSplit');
    if (expStudioSplit) {
      expStudioSplit.classList.add('scroll-zoom-box');
      flowTargets.push(expStudioSplit);
    }

    if (!('IntersectionObserver' in window)) {
      flowTargets.forEach(el => el.classList.add('in-view', 'is-zoomed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view', 'is-zoomed');
        } else {
          entry.target.classList.remove('is-zoomed');
        }
      });
    }, { threshold: 0.05, rootMargin: '80px 0px 80px 0px' });

    flowTargets.forEach(el => observer.observe(el));
  }

  function initDriftingLeaves() {
    const leafCanvas = document.getElementById('botanicalLeafCanvas');
    if (!leafCanvas) return;
    const lctx = leafCanvas.getContext('2d');
    const leafColors = ['rgba(124, 134, 22, 0.38)', 'rgba(154, 176, 42, 0.34)', 'rgba(205, 121, 61, 0.28)'];
    const leaves = [];

    function resizeLeafCanvas() {
      leafCanvas.width = window.innerWidth;
      leafCanvas.height = window.innerHeight;
    }

    resizeLeafCanvas();
    window.addEventListener('resize', resizeLeafCanvas);

    for (let i = 0; i < 14; i++) {
      const onLeft = i % 2 === 0;
      leaves.push({
        x: onLeft ? Math.random() * 140 : window.innerWidth - Math.random() * 140,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: 0.35 + Math.random() * 0.45,
        size: 6 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.018 + Math.random() * 0.02,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        color: leafColors[i % leafColors.length],
        onLeft
      });
    }

    function drawLeaves() {
      lctx.clearRect(0, 0, leafCanvas.width, leafCanvas.height);

      if (document.body.classList.contains('projects-subpage') || window.pageYOffset > window.innerHeight * 0.45) {
        leaves.forEach(lf => {
          lf.phase += lf.phaseSpeed;
          lf.x += lf.vx + Math.sin(lf.phase) * 0.35;
          lf.y += lf.vy;
          lf.rot += lf.rotSpeed;

          if (lf.y > leafCanvas.height + 20) {
            lf.y = -20;
            lf.x = lf.onLeft ? Math.random() * 150 : leafCanvas.width - Math.random() * 150;
          }

          lctx.save();
          lctx.translate(lf.x, lf.y);
          lctx.rotate(lf.rot);
          lctx.scale(Math.cos(lf.phase * 1.4), 1);
          lctx.fillStyle = lf.color;
          lctx.beginPath();
          lctx.ellipse(0, 0, lf.size, lf.size * 0.48, 0, 0, Math.PI * 2);
          lctx.fill();
          lctx.restore();
        });
      }

      requestAnimationFrame(drawLeaves);
    }

    requestAnimationFrame(drawLeaves);
  }

  initStoryboardInteractions();
  initScrollZoomBoxes();
  initDistinct3DFlow();
  initDriftingLeaves();
  initGlowOrbCursor();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}