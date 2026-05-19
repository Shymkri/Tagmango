/* ==========================================================================
   TAGMANGO PREMIUM LANDING PAGE ACTIONS & LOGIC
   Includes Multi-step Calendar Booking, Urgency Timer & Glow Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // -------------------------------------------------------------
  // 1. Navigation Scroll Adjustments & CTA Bindings
  // -------------------------------------------------------------
  const ctaButtons = document.querySelectorAll('.scroll-to-booking');
  const bookingSection = document.getElementById('booking-section');
  
  ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (bookingSection) {
        const yOffset = -60; // Offset for the fixed glassmorphic nav header
        const y = bookingSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // -------------------------------------------------------------
  // 2. Interactive Scarcity Countdown Timer (24-Hour Loop)
  // -------------------------------------------------------------
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-mins');
  const secondsEl = document.getElementById('cd-secs');

  // Let's create an end time: 1 day, 4 hours, 32 minutes from now, persistent in localStorage
  let countdownTargetTime = localStorage.getItem('tagmango_countdown_target');
  
  if (!countdownTargetTime) {
    // 28 Hours, 32 Minutes, 15 Seconds from now
    const duration = (28 * 60 * 60 + 32 * 60 + 15) * 1000;
    countdownTargetTime = Date.now() + duration;
    localStorage.setItem('tagmango_countdown_target', countdownTargetTime);
  } else {
    // If the target has already passed, reset it to keep the urgency active
    if (Date.now() > parseInt(countdownTargetTime)) {
      const duration = (28 * 60 * 60 + 32 * 60 + 15) * 1000;
      countdownTargetTime = Date.now() + duration;
      localStorage.setItem('tagmango_countdown_target', countdownTargetTime);
    }
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = parseInt(countdownTargetTime) - now;
    
    if (distance < 0) {
      // Loop it so it stays ticking
      const duration = (28 * 60 * 60 + 32 * 60 + 15) * 1000;
      countdownTargetTime = Date.now() + duration;
      localStorage.setItem('tagmango_countdown_target', countdownTargetTime);
      return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // -------------------------------------------------------------
  // 3. Benefit Cards Mouse Glow Effect
  // -------------------------------------------------------------
  const benefitCards = document.querySelectorAll('.benefit-card');
  
  benefitCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });

  // -------------------------------------------------------------
  // 4. Multi-Step Calendly Funnel Controller
  // -------------------------------------------------------------
  let currentStep = 1;
  
  // Data State for Booking
  const bookingData = {
    name: '',
    email: '',
    instagram: '',
    businessType: ''
  };

  // UI Panels
  const step1Panel = document.getElementById('step-1-panel');
  const step2Panel = document.getElementById('step-2-panel');
  
  // Step Indicators & Line
  const stepNode1 = document.getElementById('step-node-1');
  const stepNode2 = document.getElementById('step-node-2');
  const progressLine = document.getElementById('step-progress-line');

  // Form Fields & Navigation
  const detailsForm = document.getElementById('booking-details-form');
  const nameInput = document.getElementById('booking-name');
  const emailInput = document.getElementById('booking-email');
  const instaInput = document.getElementById('booking-insta');
  const roleSelect = document.getElementById('booking-role');
  const prevBtnStep2 = document.getElementById('prev-btn-step2');

  function initCalendlyWidget() {
    const embedContainer = document.getElementById('calendly-inline-embed');
    if (!embedContainer) return;
    
    // Render a premium qualified confirmation card
    embedContainer.innerHTML = `
      <div class="calendly-qualifier-card" style="text-align: center; padding: 40px 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 480px; gap: 24px;">
        
        <!-- Checked Success Shield -->
        <div class="success-icon-circle" style="width: 72px; height: 72px; background: rgba(240, 135, 15, 0.1); border: 2px dashed var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--primary); animation: float-slow 6s infinite ease-in-out;">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        
        <div style="margin-top: 10px;">
          <span class="vsl-badge" style="display: inline-block; margin-bottom: 12px; font-weight:800; font-size:11px;">LEAD QUALIFIED</span>
          <h3 style="font-size: 22px; font-weight: 800; color: var(--text-primary); margin-bottom: 10px; letter-spacing: -0.02em;">Ready to Schedule!</h3>
          <p style="font-size: 14px; color: var(--text-secondary); max-width: 320px; margin: 0 auto; line-height: 1.6;">
            Hi <strong>${bookingData.name}</strong>, your business details have been qualified. Let's schedule your 1-on-1 strategy slot with our experts!
          </p>
        </div>

        <!-- Custom Summary Badges -->
        <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 12px 18px; border-radius: 8px; width: 100%;">
          <div style="font-size: 12px; color: var(--text-muted); text-overflow: ellipsis; overflow: hidden; white-space: nowrap; max-width: 180px;">Email: <span style="color: var(--text-primary); font-weight:600;">${bookingData.email}</span></div>
          <div style="font-size: 12px; color: var(--text-muted);">|</div>
          <div style="font-size: 12px; color: var(--text-muted);">IG: <span style="color: var(--text-primary); font-weight:600;">${bookingData.instagram}</span></div>
        </div>

        <!-- Action Button -->
        <button type="button" class="btn btn-primary" id="calendly-popup-trigger-btn" style="width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 16px 28px; font-size: 15px; font-weight: 700; border-radius: 8px; box-shadow: 0 0 25px var(--primary-glow-strong); transition: all 0.3s; cursor: pointer; border: none; color: var(--bg-dark);">
          <span>Choose Date & Time Slot</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        </button>

        <p style="font-size: 11px; color: var(--text-muted); margin-top: -8px;">
          Natively opens Calendly pre-filled to reserve your calendar seat.
        </p>
      </div>
    `;

    // Bind popup trigger action
    const triggerBtn = document.getElementById('calendly-popup-trigger-btn');
    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => {
        if (window.Calendly) {
          window.Calendly.initPopupWidget({
            url: 'https://calendly.com/d/cpdp-gp7-44x',
            prefill: {
              name: bookingData.name,
              email: bookingData.email,
              customAnswers: {
                a1: bookingData.instagram,
                a2: bookingData.businessType
              }
            }
          });
        } else {
          // Absolute fallback: Redirect to external pre-filled Calendly page in new tab
          window.open(`https://calendly.com/d/cpdp-gp7-44x?name=${encodeURIComponent(bookingData.name)}&email=${encodeURIComponent(bookingData.email)}&a1=${encodeURIComponent(bookingData.instagram)}`, '_blank');
        }
      });
    }
  }

  function transitionToStep(step) {
    if (step === 1) {
      if (step1Panel) step1Panel.classList.add('active');
      if (step2Panel) step2Panel.classList.remove('active');
      if (stepNode1) {
        stepNode1.classList.add('active');
        stepNode1.classList.remove('completed');
      }
      if (stepNode2) stepNode2.classList.remove('active');
      if (progressLine) progressLine.style.width = '0%';
      currentStep = 1;
    } else if (step === 2) {
      if (step1Panel) step1Panel.classList.remove('active');
      if (step2Panel) step2Panel.classList.add('active');
      if (stepNode1) {
        stepNode1.classList.add('completed');
        stepNode1.classList.remove('active');
      }
      if (stepNode2) stepNode2.classList.add('active');
      if (progressLine) progressLine.style.width = '100%';
      currentStep = 2;
      
      // Load/Rebuild Calendly Inline Embed with Prefilled details
      initCalendlyWidget();
    }
  }

  if (detailsForm) {
    detailsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clean previous error styles
      const inputs = [nameInput, emailInput, instaInput, roleSelect];
      inputs.forEach(i => {
        if (i) i.style.borderColor = '';
      });

      // Capture qualifiers
      bookingData.name = nameInput.value.trim();
      bookingData.email = emailInput.value.trim();
      bookingData.instagram = instaInput.value.trim();
      bookingData.businessType = roleSelect.options[roleSelect.selectedIndex].text;

      // Log/Store locally in your console (can be forwarded to webhook in future!)
      console.log('QUALIFIED LEAD CAPTURED:', bookingData);
      localStorage.setItem('tagmango_qualified_lead', JSON.stringify(bookingData));

      // Transition to Calendly Booking
      transitionToStep(2);
    });
  }

  if (prevBtnStep2) {
    prevBtnStep2.addEventListener('click', () => {
      transitionToStep(1);
    });
  }

  // -------------------------------------------------------------
  // 5. Interactive VSL Video Player Engine
  // -------------------------------------------------------------
  const vslVideo = document.getElementById('vsl-player');
  const vslCover = document.getElementById('vsl-cover');
  const vslPlayPause = document.getElementById('vsl-play-pause');
  const vslPlayIcon = document.getElementById('vsl-play-icon');
  const vslPauseIcon = document.getElementById('vsl-pause-icon');
  const vslFill = document.getElementById('vsl-fill');
  const vslTime = document.getElementById('vsl-time-display');

  if (vslVideo && vslCover) {
    function togglePlay() {
      if (vslVideo.paused) {
        vslVideo.play();
        vslCover.style.opacity = '0';
        vslCover.style.pointerEvents = 'none';
        vslPlayIcon.style.display = 'none';
        vslPauseIcon.style.display = 'block';
      } else {
        vslVideo.pause();
        vslCover.style.opacity = '1';
        vslCover.style.pointerEvents = 'auto';
        vslPlayIcon.style.display = 'block';
        vslPauseIcon.style.display = 'none';
      }
    }

    vslCover.addEventListener('click', togglePlay);
    vslPlayPause.addEventListener('click', togglePlay);

    vslVideo.addEventListener('timeupdate', () => {
      if (!vslVideo.duration) return;
      const progress = (vslVideo.currentTime / vslVideo.duration) * 100;
      vslFill.style.width = `${progress}%`;
      
      // Formats minutes & seconds
      const curMins = Math.floor(vslVideo.currentTime / 60);
      const curSecs = Math.floor(vslVideo.currentTime % 60).toString().padStart(2, '0');
      const durMins = Math.floor(vslVideo.duration) / 60;
      const durSecs = Math.floor(vslVideo.duration) % 60;
      
      vslTime.textContent = `${curMins}:${curSecs} / ${Math.floor(durMins)}:${durSecs.toString().padStart(2, '0')}`;
    });

    vslVideo.addEventListener('ended', () => {
      vslCover.style.opacity = '1';
      vslCover.style.pointerEvents = 'auto';
      vslPlayIcon.style.display = 'block';
      vslPauseIcon.style.display = 'none';
      vslFill.style.width = '0%';
    });
  }
});
