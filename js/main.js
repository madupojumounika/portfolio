document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const navItems = document.querySelectorAll('.nav-item');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const customModal = document.getElementById('customModal');
  const modalClose = document.getElementById('modalClose');
  const bgHelperToggle = document.getElementById('bgHelperToggle');
  const bgHelperMenu = document.getElementById('bgHelperMenu');
  const loadReferenceBtn = document.getElementById('loadReferenceBtn');
  const resetBgBtn = document.getElementById('resetBgBtn');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  const defaultBgImage = 'assets/images/background.jpg';
  const referenceBgImage = 'assets/images/reference.jpg';

  if (loadReferenceBtn) {
    loadReferenceBtn.addEventListener('click', () => {
      document.body.style.backgroundImage = `
        linear-gradient(to right, rgba(7, 10, 19, 0.15) 0%, rgba(7, 10, 19, 0.3) 100%),
        url('${referenceBgImage}')
      `;
      if (bgHelperMenu) bgHelperMenu.classList.remove('open');
    });
  }

  if (resetBgBtn) {
    resetBgBtn.addEventListener('click', () => {
      document.body.style.backgroundImage = `
        linear-gradient(to right, rgba(7, 10, 19, 0.15) 0%, rgba(7, 10, 19, 0.3) 100%),
        url('${defaultBgImage}')
      `;
      if (bgHelperMenu) bgHelperMenu.classList.remove('open');
    });
  }

  if (bgHelperToggle && bgHelperMenu) {
    bgHelperToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      bgHelperMenu.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!bgHelperMenu.contains(e.target) && e.target !== bgHelperToggle) {
        bgHelperMenu.classList.remove('open');
      }
    });
  }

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
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const subject = document.getElementById('formSubject').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !email || !message) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill in all required fields.';
        return;
      }

      const submitBtn = document.getElementById('formSubmitBtn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      }

      setTimeout(() => {
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `
          <strong>Thank you, ${name}!</strong><br>
          Your message has been sent to Mounika. I'll get back to you shortly! ✨
        `;

        const mailtoUrl = `mailto:madupojumounika0@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Mounika,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Message Sent!</span> <i class="fa-solid fa-check"></i>`;
          setTimeout(() => {
            submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
          }, 4000);
        }

        setTimeout(() => {
          window.location.href = mailtoUrl;
        }, 1200);

      }, 800);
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

  console.log('Mounika Portfolio loaded fully with all interactive sections.');
});