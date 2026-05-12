
  // GSAP Animations
  gsap.registerPlugin(ScrollTrigger);

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
  });

  // Hero animations
  gsap.from('.hero-badge', { opacity:0, y:20, duration:0.7, delay:0.2 });
  gsap.from('#hero-title', { opacity:0, y:40, duration:0.9, delay:0.4 });
  gsap.from('.hero-sub', { opacity:0, y:30, duration:0.8, delay:0.6 });
  gsap.from('.hero-buttons', { opacity:0, y:25, duration:0.8, delay:0.8 });
  gsap.from('.hero-stats .stat-item', { opacity:0, y:20, duration:0.6, stagger:0.15, delay:1 });
  gsap.from('.hero-main-card', { opacity:0, scale:0.9, y:30, duration:1, delay:0.5, ease:'power3.out' });
  gsap.from('.floating-badge', { opacity:0, scale:0.8, duration:0.7, stagger:0.2, delay:1.2 });

  // Scroll reveal
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.fromTo(el, { opacity:0, y:40 }, {
      opacity:1, y:0, duration:0.8, ease:'power3.out',
      scrollTrigger: { trigger:el, start:'top 88%', toggleActions:'play none none none' }
    });
  });
  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.fromTo(el, { opacity:0, x:-50 }, {
      opacity:1, x:0, duration:0.9, ease:'power3.out',
      scrollTrigger: { trigger:el, start:'top 85%', toggleActions:'play none none none' }
    });
  });
  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.fromTo(el, { opacity:0, x:50 }, {
      opacity:1, x:0, duration:0.9, ease:'power3.out',
      scrollTrigger: { trigger:el, start:'top 85%', toggleActions:'play none none none' }
    });
  });

  // Animated counters
  document.querySelectorAll('.counter').forEach(el => {
    const target = +el.dataset.target;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val) + (el.closest('.hero-stats') && el.dataset.target === '98' ? '%' : '');
          }
        });
      }
    });
  });

  // Course card hover stagger
  gsap.utils.toArray('.course-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 0.04) + 's';
  });

  // FAQ toggle
  function toggleFaq(el) {
    const item = el.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  }

  // Mobile menu
  function openMenu() { document.getElementById('mobileMenu').classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeMenu() { document.getElementById('mobileMenu').classList.remove('open'); document.body.style.overflow = ''; }

  // Form submit
  function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.form-submit');
    btn.innerHTML = '<i class="fa fa-check-circle"></i> Request Received! We\'ll contact you soon.';
    btn.style.background = 'linear-gradient(135deg, #0A7C6E, #0d9e8d)';
    gsap.from(btn, { scale:0.96, duration:0.3, ease:'back.out' });
    setTimeout(() => {
      btn.innerHTML = '<i class="fa fa-paper-plane"></i> Submit Enrollment Request';
      btn.style.background = '';
      e.target.reset();
    }, 4000);
  }

  // Parallax hero circles
  window.addEventListener('mousemove', (e) => {
    const mx = (e.clientX / window.innerWidth - 0.5) * 30;
    const my = (e.clientY / window.innerHeight - 0.5) * 20;
    gsap.to('.hero-bg-circle.c1', { x: mx * 1.2, y: my * 1.2, duration:1.2, ease:'power1.out' });
    gsap.to('.hero-bg-circle.c2', { x: -mx * 0.8, y: -my * 0.8, duration:1.4, ease:'power1.out' });
  });
