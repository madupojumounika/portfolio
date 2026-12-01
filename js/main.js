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
      if (scrollY > 50) {
        navbar.style.background = 'rgba(7, 10, 19, 0.85)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
      } else {
        navbar.style.background = 'rgba(7, 10, 19, 0.45)';
        navbar.style.boxShadow = 'none';
      }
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
            <div>Thank you, <strong>${name}</strong>! Your message has been sent to Mounika's email. I will get back to you shortly. ✨</div>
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
          <div>Something went wrong. Please reach out directly to <a href="mailto:madupojumounika0@gmail.com" style="color: #c084fc; text-decoration: underline; font-weight: 600;">madupojumounika0@gmail.com</a>.</div>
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

  const cards3D = document.querySelectorAll('.card-3d, .card-3d-tilt');
  cards3D.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}