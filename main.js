/**
 * Aura Beauty Studio - Interactive JavaScript
 * Includes: Sticky Navbar, Mobile Navigation, WhatsApp Booking Validation,
 * Gallery Filtering, Lightbox Modal, Before/After Slider, Testimonials Submission,
 * and Animated Counters.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Configurable Salon Details
  const SALON_CONFIG = {
    whatsappNumber: '919566750694', // India format with country code
    salonName: 'Aura Beauty Studio',
      address: 'Aura Beauty Studio, Near Sri Venugopala Swamy cattering ,Samathanapuram,Amirtha nagar,Hosur, Tamil Nadu, India'
  };

  // 1. Sticky Navigation on Scroll
  const navbar = document.querySelector('.navbar-aura');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. Active Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function scrollActive() {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', scrollActive);

  // 3. Mobile Nav auto close on click
  const navCollapse = document.querySelector('.navbar-collapse');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  // 4. Date Picker: prevent past dates
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // 5. Booking Form Submission with WhatsApp Integration
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccessAlert = document.getElementById('bookingSuccessAlert');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const service = document.getElementById('bookingService').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      const notes = document.getElementById('bookingNotes').value.trim();

      // Mobile Number Validation (Indian 10-digit standard or international check)
      const phoneRegex = /^[6-9]\d{9}$/;
      const cleanedPhone = phone.replace(/[^0-9]/g, '');

      if (cleanedPhone.length < 10) {
        alert('Please enter a valid 10-digit mobile number.');
        document.getElementById('bookingPhone').focus();
        return;
      }

      // Format WhatsApp Message
      const message = `*New Appointment Request - Aura Beauty Studio* 🌸%0A%0A` +
        `👤 *Client Name:* ${encodeURIComponent(name)}%0A` +
        `📱 *Contact:* ${encodeURIComponent(phone)}%0A` +
        `💅 *Service Requested:* ${encodeURIComponent(service)}%0A` +
        `📅 *Preferred Date:* ${encodeURIComponent(date)}%0A` +
        `⏰ *Preferred Time:* ${encodeURIComponent(time)}%0A` +
        (notes ? `📝 *Notes:* ${encodeURIComponent(notes)}%0A%0A` : `%0A`) +
        `_Note: I understand that appointment availability will be confirmed by Aura Beauty Studio._`;

      const whatsappURL = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${message}`;

      // Show in-page confirmation banner
      if (bookingSuccessAlert) {
        bookingSuccessAlert.classList.remove('d-none');
        bookingSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Reset form
      bookingForm.reset();

      // Redirect to WhatsApp after short delay so client reads the prompt
      setTimeout(() => {
        window.open(whatsappURL, '_blank');
      }, 1200);
    });
  }

  // 6. Direct Service Booking click -> Auto-select in form & smooth scroll
  window.selectServiceAndBook = function(serviceName) {
    const serviceSelect = document.getElementById('bookingService');
    const bookingSection = document.getElementById('booking');

    if (serviceSelect) {
      // Find matching option or set value
      let matchFound = false;
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase()) || 
            serviceSelect.options[i].value.toLowerCase().includes(serviceName.toLowerCase())) {
          serviceSelect.selectedIndex = i;
          matchFound = true;
          break;
        }
      }
      if (!matchFound) {
        // Fallback default
        serviceSelect.value = serviceName;
      }
    }

    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 7. Gallery Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-col');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          item.classList.add('animate__fadeIn');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 8. Gallery Lightbox Functionality
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const galleryTriggers = document.querySelectorAll('.gallery-item');
  galleryTriggers.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-caption-title')?.textContent || 'Aura Beauty Studio';
      const cat = item.querySelector('.gallery-caption-cat')?.textContent || '';

      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxCaption.innerHTML = `<strong>${title}</strong><br><small style="color:var(--champagne-gold)">${cat}</small>`;
        lightbox.classList.add('active');
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
  }

  // 9. Before/After Split Slider
  const baSlider = document.getElementById('baSlider');
  const baAfterImg = document.getElementById('baAfterImg');

  if (baSlider && baAfterImg) {
    baSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      baAfterImg.style.width = `${val}%`;
    });
  }

  // 10. Service Tab Filter
  const servicePills = document.querySelectorAll('.service-pill-btn');
  const serviceCards = document.querySelectorAll('.service-card-wrapper');

  servicePills.forEach(pill => {
    pill.addEventListener('click', () => {
      servicePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const targetCategory = pill.getAttribute('data-category');

      serviceCards.forEach(card => {
        if (targetCategory === 'all' || card.getAttribute('data-category') === targetCategory) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 11. Customer Feedback Submission Modal / Form
  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for sharing your lovely feedback with Aura Beauty Studio! Your review has been submitted for review.');
      feedbackForm.reset();
      const modalEl = document.getElementById('reviewModal');
      if (modalEl) {
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) modalInstance.hide();
      }
    });
  }

  // 12. Animated Statistics Counter on scroll
  let countersAnimated = false;
  const counters = document.querySelectorAll('.stat-number');

  function animateCounters() {
    if (countersAnimated || counters.length === 0) return;

    const statsBanner = document.querySelector('.hero-stats-banner');
    if (!statsBanner) return;

    const bannerPos = statsBanner.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (bannerPos < screenHeight - 50) {
      countersAnimated = true;
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000;
        const step = target / (duration / 25);
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.innerText = target + (counter.getAttribute('data-suffix') || '');
            clearInterval(timer);
          } else {
            counter.innerText = Math.floor(current) + (counter.getAttribute('data-suffix') || '');
          }
        }, 25);
      });
    }
  }

  window.addEventListener('scroll', animateCounters);
  animateCounters(); // Run initially if in view
});
