/*
   THEME: ROYAL MIDNIGHT GARDEN (CINEMATIC CORE ENGINE)
   Orchestrates preloader, responsive stargazing canvas, countdown timer, and interactive elements.
*/

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. PRELOADER CONTROLLER ---
  const preloader = document.querySelector('.preloader');
  
  window.addEventListener('load', () => {
    // Subtle delay to appreciate the opening Bismillah animation
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('fade-out');
        document.body.style.overflowY = 'auto';
      }
    }, 1500);
  });

  // Fallback in case window load event is delayed
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
      document.body.style.overflowY = 'auto';
    }
  }, 4000);

  // --- 2. SCROLL PROGRESS INDICATOR ---
  const progressBar = document.querySelector('.scroll-progress');
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  });

  // --- 3. DUAL-ENGINE CELESTIAL CANVAS (TWINKLING STARS & FLOATING LANTERNS) ---
  const canvas = document.getElementById('particlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let starsArray = [];
    let lanternsArray = [];
    
    // Set Canvas Dimensions
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Star Object Blueprint (Background Twinkle)
    class Star {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5; // tiny stars
        this.alpha = Math.random();
        this.twinkleSpeed = Math.random() * 0.02 + 0.005; // speed of fade in/out
        this.direction = Math.random() > 0.5 ? 1 : -1;
      }

      update() {
        // Twinkle Effect (pulsating opacity)
        this.alpha += this.twinkleSpeed * this.direction;
        if (this.alpha >= 1) {
          this.alpha = 1;
          this.direction = -1;
        } else if (this.alpha <= 0.1) {
          this.alpha = 0.1;
          this.direction = 1;
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.fillStyle = `rgba(251, 245, 183, ${this.alpha})`; // soft warm white-gold star
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = '#FBF5B7';
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Lantern Object Blueprint (Foreground slow float up)
    class Lantern {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 4 + 2; // medium golden circles
        this.speedY = Math.random() * 0.3 + 0.1; // slow drift upwards
        this.speedX = Math.random() * 0.15 - 0.075; // slow sway side to side
        this.alpha = Math.random() * 0.5 + 0.3;
        this.angle = Math.random() * Math.PI * 2;
        this.swaySpeed = Math.random() * 0.01 + 0.005;
        this.color = Math.random() > 0.4 ? '229, 169, 59' : '251, 245, 183'; // gold/ivory glow
      }

      update() {
        this.y -= this.speedY;
        this.angle += this.swaySpeed;
        this.x += Math.sin(this.angle) * 0.2 + this.speedX;

        // Reset if float off-screen
        if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
          this.y = canvas.height + Math.random() * 50;
          this.x = Math.random() * canvas.width;
          this.size = Math.random() * 4 + 2;
          this.speedY = Math.random() * 0.3 + 0.1;
          this.alpha = Math.random() * 0.5 + 0.3;
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        // Bokeh gold gradient fill
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
        gradient.addColorStop(0, `rgba(${this.color}, ${this.alpha})`);
        gradient.addColorStop(0.35, `rgba(${this.color}, ${this.alpha * 0.45})`);
        gradient.addColorStop(1, `rgba(${this.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Celebration Burst Star Blueprint
    class BurstStar {
      constructor(x, y) {
        this.x = x || canvas.width / 2;
        this.y = y || canvas.height / 2;
        this.size = Math.random() * 3 + 1.5;
        this.speedX = (Math.random() - 0.5) * 8;
        this.speedY = (Math.random() - 0.5) * 8 - 2; // general upwards burst
        this.gravity = 0.08;
        this.alpha = 1;
        this.fadeSpeed = Math.random() * 0.015 + 0.01;
        this.color = Math.random() > 0.5 ? '251, 245, 183' : '229, 169, 59'; // white-gold / deep gold
      }

      update() {
        this.x += this.speedX;
        this.speedY += this.gravity;
        this.y += this.speedY;
        this.alpha -= this.fadeSpeed;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        ctx.shadowBlur = this.size * 4;
        ctx.shadowColor = `rgba(${this.color}, 0.8)`;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    let celebrationParticles = [];

    // Trigger celebration star burst
    window.triggerCelebration = function() {
      // Create bursts across multiple horizontal coordinates
      const burstPoints = [
        { x: canvas.width * 0.25, y: canvas.height * 0.6 },
        { x: canvas.width * 0.5, y: canvas.height * 0.5 },
        { x: canvas.width * 0.75, y: canvas.height * 0.6 }
      ];
      
      burstPoints.forEach(pt => {
        for (let i = 0; i < 40; i++) {
          celebrationParticles.push(new BurstStar(pt.x, pt.y));
        }
      });
    };

    // Initialize arrays according to screen sizes (responsively capped)
    function initCanvasElements() {
      starsArray = [];
      lanternsArray = [];
      const densityMultiplier = Math.min(1.2, window.innerWidth / 768);
      
      const starsCount = Math.floor(100 * densityMultiplier);
      const lanternsCount = Math.floor(35 * densityMultiplier);
      
      for (let i = 0; i < starsCount; i++) {
        starsArray.push(new Star());
      }
      for (let i = 0; i < lanternsCount; i++) {
        lanternsArray.push(new Lantern());
      }
    }
    
    initCanvasElements();
    window.addEventListener('resize', initCanvasElements);

    // Animation Render Loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Render background stars
      for (let i = 0; i < starsArray.length; i++) {
        starsArray[i].update();
        starsArray[i].draw();
      }

      // Render drifting gold lanterns
      for (let i = 0; i < lanternsArray.length; i++) {
        lanternsArray[i].update();
        lanternsArray[i].draw();
      }

      // Render interactive celebration star bursts
      for (let i = celebrationParticles.length - 1; i >= 0; i--) {
        celebrationParticles[i].update();
        celebrationParticles[i].draw();
        if (celebrationParticles[i].alpha <= 0) {
          celebrationParticles.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    }
    animate();
  }

  // --- 4. VALIMA EVENT COUNTDOWN CLOCK ---
  // Target date: May 31, 2026, 7:30 PM (PKT - Pakistan Standard Time)
  const targetDate = new Date("May 31, 2026 19:30:00").getTime();
  
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      if (daysEl) daysEl.innerText = "00";
      if (hoursEl) hoursEl.innerText = "00";
      if (minutesEl) minutesEl.innerText = "00";
      if (secondsEl) secondsEl.innerText = "00";
      const titleEl = document.querySelector('.countdown-title');
      if (titleEl) titleEl.innerText = "The Valima Ceremony has Commenced";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Format double digits
    if (daysEl) daysEl.innerText = days < 10 ? '0' + days : days;
    if (hoursEl) hoursEl.innerText = hours < 10 ? '0' + hours : hours;
    if (minutesEl) minutesEl.innerText = minutes < 10 ? '0' + minutes : minutes;
    if (secondsEl) secondsEl.innerText = seconds < 10 ? '0' + seconds : seconds;
  }

  setInterval(updateCountdown, 1000);
  updateCountdown(); // Run immediately

  // --- 5. TIMELINE HEIGHT FILL SCROLL TRACKER ---
  const timelineProgress = document.querySelector('.timeline-progress');
  const timelineSection = document.querySelector('.timeline-section');

  window.addEventListener('scroll', () => {
    if (timelineProgress && timelineSection) {
      const rect = timelineSection.getBoundingClientRect();
      const sectionHeight = rect.height;
      const screenHeight = window.innerHeight;
      
      // Calculate active progress relative to screen scroll crossing the viewport middle
      const topOffset = -rect.top + (screenHeight / 2);
      let progress = (topOffset / (sectionHeight - 200)) * 100;
      
      progress = Math.max(0, Math.min(100, progress));
      timelineProgress.style.height = progress + '%';
    }
  });

  // --- 6. INTERSECTION OBSERVER FOR CINEMATIC SCROLL REVEALS ---
  const revealElements = document.querySelectorAll('.reveal-fade-up');
  const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

});
