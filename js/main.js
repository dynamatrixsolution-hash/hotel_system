// document.addEventListener('DOMContentLoaded', () => {
//   // Initialize all core functions
//   initThemeToggle();
//   initNavbarScroll();
//   initScrollReveal();
//   initGalleryFilter();
//   initGalleryLightbox();
//   initContactBookingSystem();
// });

// /* ==========================================================================
//    1. DARK / LIGHT MODE THEME TOGGLE
//    ========================================================================== */
// function initThemeToggle() {
//   const toggleBtn = document.getElementById('theme-toggle');
//   if (!toggleBtn) return;

//   const toggleIcon = toggleBtn.querySelector('i');

//   // Check local storage or system preference
//   const savedTheme = localStorage.getItem('theme');
//   const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

//   // Set initial theme
//   if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
//     document.documentElement.setAttribute('data-theme', 'dark');
//     if (toggleIcon) {
//       toggleIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
//     }
//   } else {
//     document.documentElement.setAttribute('data-theme', 'light');
//     if (toggleIcon) {
//       toggleIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
//     }
//   }

//   // Toggle theme on click
//   toggleBtn.addEventListener('click', () => {
//     const currentTheme = document.documentElement.getAttribute('data-theme');
//     let newTheme = 'light';

//     if (currentTheme === 'light') {
//       newTheme = 'dark';
//       document.documentElement.setAttribute('data-theme', 'dark');
//       if (toggleIcon) {
//         toggleIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
//       }
//     } else {
//       document.documentElement.setAttribute('data-theme', 'light');
//       if (toggleIcon) {
//         toggleIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
//       }
//     }

//     localStorage.setItem('theme', newTheme);
//   });
// }

// /* ==========================================================================
//    2. NAVBAR SCROLL EFFECT
//    ========================================================================== */
// function initNavbarScroll() {
//   const navbar = document.querySelector('.custom-navbar');
//   if (!navbar) return;

//   // Initial check on load
//   if (window.scrollY > 30) {
//     navbar.classList.add('scrolled');
//   } else {
//     navbar.classList.remove('scrolled');
//   }

//   // Scroll listener
//   window.addEventListener('scroll', () => {
//     if (window.scrollY > 30) {
//       navbar.classList.add('scrolled');
//     } else {
//       navbar.classList.remove('scrolled');
//     }
//   });
// }

// /* ==========================================================================
//    3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
//    ========================================================================== */
// function initScrollReveal() {
//   const revealElements = document.querySelectorAll('.reveal');
//   if (revealElements.length === 0) return;

//   const observer = new IntersectionObserver((entries) => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         entry.target.classList.add('active');
//         observer.unobserve(entry.target);
//       }
//     });
//   }, {
//     threshold: 0.1,
//     rootMargin: '0px 0px -20px 0px'
//   });

//   revealElements.forEach(el => observer.observe(el));
// }

// /* ==========================================================================
//    4. GALLERY CATEGORY FILTER
//    ========================================================================== */
// function initGalleryFilter() {
//   const filterBtns = document.querySelectorAll('.filter-btn');
//   const galleryItems = document.querySelectorAll('.gallery-item');

//   if (filterBtns.length === 0 || galleryItems.length === 0) return;

//   filterBtns.forEach(btn => {
//     btn.addEventListener('click', () => {
//       filterBtns.forEach(b => b.classList.remove('active'));
//       btn.classList.add('active');

//       const filterValue = btn.getAttribute('data-filter');

//       galleryItems.forEach(item => {
//         item.style.opacity = '0';

//         setTimeout(() => {
//           if (filterValue === 'all' || item.classList.contains(filterValue)) {
//             item.style.display = 'block';
//             setTimeout(() => {
//               item.style.opacity = '1';
//             }, 50);
//           } else {
//             item.style.display = 'none';
//           }
//         }, 200);
//       });
//     });
//   });
// }

// /* ==========================================================================
//    5. GALLERY LIGHTBOX MODAL
//    ========================================================================== */
// function initGalleryLightbox() {
//   const galleryItems = document.querySelectorAll('.gallery-item');
//   const lightbox = document.getElementById('lightboxModal');

//   if (!lightbox || galleryItems.length === 0) return;

//   const lightboxImg = lightbox.querySelector('.lightbox-img');
//   const lightboxTitle = lightbox.querySelector('.lightbox-title');
//   const lightboxDesc = lightbox.querySelector('.lightbox-desc');
//   const closeBtn = lightbox.querySelector('.lightbox-close');
//   const prevBtn = lightbox.querySelector('.lightbox-prev');
//   const nextBtn = lightbox.querySelector('.lightbox-next');

//   let activeIndex = 0;
//   let visibleItems = [];

//   function updateVisibleItems() {
//     visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
//   }

//   function showImage(index) {
//     if (index < 0 || index >= visibleItems.length) return;

//     activeIndex = index;
//     const selectedItem = visibleItems[activeIndex];
//     const imgElement = selectedItem.querySelector('img');

//     const src = imgElement.getAttribute('src');
//     const title = selectedItem.getAttribute('data-title') || 'Hotel Visitors Inn';
//     const category = selectedItem.getAttribute('data-category') || 'Pokhara';

//     lightboxImg.style.opacity = '0';
//     setTimeout(() => {
//       lightboxImg.setAttribute('src', src);
//       lightboxTitle.textContent = title;
//       lightboxDesc.textContent = category.toUpperCase();
//       lightboxImg.style.opacity = '1';
//     }, 100);
//   }

//   galleryItems.forEach(item => {
//     item.addEventListener('click', () => {
//       updateVisibleItems();
//       const currentIdx = visibleItems.indexOf(item);

//       lightbox.classList.add('show');
//       document.body.style.overflow = 'hidden';
//       showImage(currentIdx);
//     });
//   });

//   function closeLightbox() {
//     lightbox.classList.remove('show');
//     document.body.style.overflow = '';
//   }

//   if (closeBtn) {
//     closeBtn.addEventListener('click', closeLightbox);
//   }

//   lightbox.addEventListener('click', (e) => {
//     if (e.target === lightbox) {
//       closeLightbox();
//     }
//   });

//   if (prevBtn) {
//     prevBtn.addEventListener('click', (e) => {
//       e.stopPropagation();
//       let prevIdx = activeIndex - 1;
//       if (prevIdx < 0) prevIdx = visibleItems.length - 1;
//       showImage(prevIdx);
//     });
//   }

//   if (nextBtn) {
//     nextBtn.addEventListener('click', (e) => {
//       e.stopPropagation();
//       let nextIdx = activeIndex + 1;
//       if (nextIdx >= visibleItems.length) nextIdx = 0;
//       showImage(nextIdx);
//     });
//   }

//   document.addEventListener('keydown', (e) => {
//     if (!lightbox.classList.contains('show')) return;

//     if (e.key === 'Escape') {
//       closeLightbox();
//     } else if (e.key === 'ArrowLeft') {
//       let prevIdx = activeIndex - 1;
//       if (prevIdx < 0) prevIdx = visibleItems.length - 1;
//       showImage(prevIdx);
//     } else if (e.key === 'ArrowRight') {
//       let nextIdx = activeIndex + 1;
//       if (nextIdx >= visibleItems.length) nextIdx = 0;
//       showImage(nextIdx);
//     }
//   });
// }

// /* ==========================================================================
//    6. PROFESSIONAL CONTACT & BOOKING SYSTEM (EMAIL / WHATSAPP PRE-FILL)
//    ========================================================================== */
// function initContactBookingSystem() {
//   const form = document.getElementById('bookingInquiryForm');
//   if (!form) return;

//   const btnEmail = document.getElementById('btnSubmitEmail');
//   const btnWhatsApp = document.getElementById('btnSubmitWhatsApp');

//   // Input Fields
//   const nameInput = document.getElementById('formName');
//   const emailInput = document.getElementById('formEmail');
//   const phoneInput = document.getElementById('formPhone');
//   const guestsSelect = document.getElementById('formGuests');
//   const checkinInput = document.getElementById('formCheckIn');
//   const checkoutInput = document.getElementById('formCheckOut');
//   const messageInput = document.getElementById('formMessage');

//   // Perform validation on all inputs
//   function validateForm() {
//     let isValid = true;

//     // Reset feedback
//     form.classList.remove('was-validated');
//     [nameInput, emailInput, phoneInput, guestsSelect, checkinInput, checkoutInput, messageInput].forEach(el => {
//       if (el) {
//         el.classList.remove('is-invalid');
//         el.classList.remove('is-valid');
//       }
//     });

//     // 1. Name validation
//     if (!nameInput.value.trim()) {
//       nameInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       nameInput.classList.add('is-valid');
//     }

//     // 2. Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
//       emailInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       emailInput.classList.add('is-valid');
//     }

//     // 3. Phone validation
//     const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
//     if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
//       phoneInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       phoneInput.classList.add('is-valid');
//     }

//     // 4. Guests validation
//     if (!guestsSelect.value) {
//       guestsSelect.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       guestsSelect.classList.add('is-valid');
//     }

//     // 5. Check-In validation
//     if (!checkinInput.value) {
//       checkinInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       checkinInput.classList.add('is-valid');
//     }

//     // 6. Check-Out validation
//     if (!checkoutInput.value) {
//       checkoutInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       // Validate that Check-Out is after Check-In
//       if (checkinInput.value && checkoutInput.value <= checkinInput.value) {
//         checkoutInput.classList.add('is-invalid');
//         isValid = false;
//       } else {
//         checkoutInput.classList.add('is-valid');
//       }
//     }

//     // 7. Message validation (optional but must be checked if text exists, min 5 chars)
//     if (!messageInput.value.trim()) {
//       messageInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       messageInput.classList.add('is-valid');
//     }

//     if (!isValid) {
//       form.classList.add('was-validated');
//     }
//     return isValid;
//   }

//   // Get pre-formatted values for text message templates
//   function getFormData() {
//     return {
//       name: nameInput.value.trim(),
//       email: emailInput.value.trim(),
//       phone: phoneInput.value.trim(),
//       guests: guestsSelect.options[guestsSelect.selectedIndex].text,
//       checkin: checkinInput.value,
//       checkout: checkoutInput.value,
//       message: messageInput.value.trim()
//     };
//   }

//   // Submit via Email (Opens Default Mail App)
//   if (btnEmail) {
//     btnEmail.addEventListener('click', (e) => {
//       e.preventDefault();
//       if (!validateForm()) return;

//       const data = getFormData();
//       const recipient = 'cnirmal811@gmail.com';
//       const subject = 'Hotel Inquiry - Hotel Visitors Inn Pokhara';

//       const body = `Hello Hotel Visitors Inn Team,

// I would like to inquire about room availability and booking details.

// Guest Information:
// - Name: ${data.name}
// - Email: ${data.email}
// - Phone: ${data.phone}
// - Number of Guests: ${data.guests}
// - Check-in Date: ${data.checkin}
// - Check-out Date: ${data.checkout}

// Additional Message:
// ${data.message}

// Thank you.
// Regards,
// ${data.name}`;

//       // Open in mail client
//       window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
//     });
//   }

//   // Submit via WhatsApp
//   if (btnWhatsApp) {
//     btnWhatsApp.addEventListener('click', (e) => {
//       e.preventDefault();
//       if (!validateForm()) return;

//       const data = getFormData();
//       const phoneNum = '9779845478587'; // Hotel's official phone code

//       const text = `Hello Hotel Visitors Inn,

// I would like to inquire about booking availability.

// Guest Details:
// - Name: ${data.name}
// - Guests: ${data.guests}
// - Check-in: ${data.checkin}
// - Check-out: ${data.checkout}

// Additional Message:
// ${data.message}

// Please provide room details and pricing.

// Thank you.`;

//       // Open in WhatsApp app/web
//       const waUrl = `https://wa.me/${phoneNum}?text=${encodeURIComponent(text)}`;
//       window.open(waUrl, '_blank');
//     });
//   }
// }


document.addEventListener('DOMContentLoaded', () => {
  // Initialize all core functions
  initThemeToggle();
  initNavbarScroll();
  initScrollReveal();
  initGalleryFilter();
  initGalleryLightbox();
  initContactBookingSystem();
});

/* ==========================================================================
   1. DARK / LIGHT MODE THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const toggleIcon = toggleBtn.querySelector('i');

  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Set initial theme
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (toggleIcon) {
      toggleIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
    }
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    if (toggleIcon) {
      toggleIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
    }
  }

  // Toggle theme on click
  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';

    if (currentTheme === 'light') {
      newTheme = 'dark';
      document.documentElement.setAttribute('data-theme', 'dark');
      if (toggleIcon) {
        toggleIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
      }
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      if (toggleIcon) {
        toggleIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
      }
    }

    localStorage.setItem('theme', newTheme);
  });
}

/* ==========================================================================
   2. NAVBAR SCROLL EFFECT
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.custom-navbar');
  if (!navbar) return;

  // Initial check on load
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll listener
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   4. GALLERY CATEGORY FILTER
   ========================================================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length === 0 || galleryItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        item.style.opacity = '0';

        setTimeout(() => {
          if (filterValue === 'all' || item.classList.contains(filterValue)) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
            }, 50);
          } else {
            item.style.display = 'none';
          }
        }, 200);
      });
    });
  });
}

/* ==========================================================================
   5. GALLERY LIGHTBOX MODAL
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightboxModal');

  if (!lightbox || galleryItems.length === 0) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxTitle = lightbox.querySelector('.lightbox-title');
  const lightboxDesc = lightbox.querySelector('.lightbox-desc');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let activeIndex = 0;
  let visibleItems = [];

  function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
  }

  function showImage(index) {
    if (index < 0 || index >= visibleItems.length) return;

    activeIndex = index;
    const selectedItem = visibleItems[activeIndex];
    const imgElement = selectedItem.querySelector('img');

    const src = imgElement.getAttribute('src');
    const title = selectedItem.getAttribute('data-title') || 'Hotel Visitors Inn';
    const category = selectedItem.getAttribute('data-category') || 'Pokhara';

    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.setAttribute('src', src);
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = category.toUpperCase();
      lightboxImg.style.opacity = '1';
    }, 100);
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      updateVisibleItems();
      const currentIdx = visibleItems.indexOf(item);

      lightbox.classList.add('show');
      document.body.style.overflow = 'hidden';
      showImage(currentIdx);
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      let prevIdx = activeIndex - 1;
      if (prevIdx < 0) prevIdx = visibleItems.length - 1;
      showImage(prevIdx);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      let nextIdx = activeIndex + 1;
      if (nextIdx >= visibleItems.length) nextIdx = 0;
      showImage(nextIdx);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('show')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      let prevIdx = activeIndex - 1;
      if (prevIdx < 0) prevIdx = visibleItems.length - 1;
      showImage(prevIdx);
    } else if (e.key === 'ArrowRight') {
      let nextIdx = activeIndex + 1;
      if (nextIdx >= visibleItems.length) nextIdx = 0;
      showImage(nextIdx);
    }
  });
}

/* ==========================================================================
   6. PROFESSIONAL CONTACT & BOOKING SYSTEM (EMAIL / WHATSAPP PRE-FILL)
//    ========================================================================== */
// function initContactBookingSystem() {
//   const form = document.getElementById('bookingInquiryForm');
//   if (!form) return;

//   const btnEmail = document.getElementById('btnSubmitEmail');
//   const btnWhatsApp = document.getElementById('btnSubmitWhatsApp');

//   // Input Fields
//   const nameInput = document.getElementById('formName');
//   const emailInput = document.getElementById('formEmail');
//   const phoneInput = document.getElementById('formPhone');
//   const guestsSelect = document.getElementById('formGuests');
//   const checkinInput = document.getElementById('formCheckIn');
//   const checkoutInput = document.getElementById('formCheckOut');
//   const messageInput = document.getElementById('formMessage');

//   // Perform validation on all inputs (message is now optional)
//   function validateForm() {
//     let isValid = true;

//     // Reset feedback
//     form.classList.remove('was-validated');
//     [nameInput, emailInput, phoneInput, guestsSelect, checkinInput, checkoutInput].forEach(el => {
//       if (el) {
//         el.classList.remove('is-invalid');
//         el.classList.remove('is-valid');
//       }
//     });
//     // Reset message field styling (optional)
//     if (messageInput) {
//       messageInput.classList.remove('is-invalid', 'is-valid');
//     }

//     // 1. Name validation
//     if (!nameInput.value.trim()) {
//       nameInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       nameInput.classList.add('is-valid');
//     }

//     // 2. Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
//       emailInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       emailInput.classList.add('is-valid');
//     }

//     // 3. Phone validation (accepts international format, spaces, dashes)
//     const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
//     if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
//       phoneInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       phoneInput.classList.add('is-valid');
//     }

//     // 4. Guests validation
//     if (!guestsSelect.value) {
//       guestsSelect.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       guestsSelect.classList.add('is-valid');
//     }

//     // 5. Check-In validation
//     if (!checkinInput.value) {
//       checkinInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       checkinInput.classList.add('is-valid');
//     }

//     // 6. Check-Out validation
//     if (!checkoutInput.value) {
//       checkoutInput.classList.add('is-invalid');
//       isValid = false;
//     } else {
//       // Validate that Check-Out is after Check-In
//       if (checkinInput.value && checkoutInput.value <= checkinInput.value) {
//         checkoutInput.classList.add('is-invalid');
//         isValid = false;
//       } else {
//         checkoutInput.classList.add('is-valid');
//       }
//     }

//     // 7. Message is OPTIONAL - no validation needed, just trim for template use

//     if (!isValid) {
//       form.classList.add('was-validated');
//     }
//     return isValid;
//   }

//   // Get pre-formatted values for text message templates
//   function getFormData() {
//     // Format dates nicely from YYYY-MM-DD to DD/MM/YYYY for better readability
//     let formattedCheckin = checkinInput.value;
//     let formattedCheckout = checkoutInput.value;
//     if (checkinInput.value) {
//       const [year, month, day] = checkinInput.value.split('-');
//       formattedCheckin = `${day}/${month}/${year}`;
//     }
//     if (checkoutInput.value) {
//       const [year, month, day] = checkoutInput.value.split('-');
//       formattedCheckout = `${day}/${month}/${year}`;
//     }

//     return {
//       name: nameInput.value.trim(),
//       email: emailInput.value.trim(),
//       phone: phoneInput.value.trim(),
//       guests: guestsSelect.options[guestsSelect.selectedIndex]?.text || guestsSelect.value,
//       checkin: formattedCheckin,
//       checkout: formattedCheckout,
//       message: messageInput.value.trim() || "No additional message provided."
//     };
//   }

//   // Submit via Email (Opens Default Mail App) - Updated recipient and professional template
//   if (btnEmail) {
//     btnEmail.addEventListener('click', (e) => {
//       e.preventDefault();
//       if (!validateForm()) return;

//       const data = getFormData();
//       const recipient = 'dynamtrix9@gmail.com';  // Updated recipient email
//       const subject = `Hotel Booking Inquiry from ${data.name} - Visitors Inn Pokhara`;

//       // Professional email template
//       const body = `Dear Hotel Visitors Inn Team,

// I hope this message finds you well. I would like to inquire about room availability and make a booking request for the following dates.

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📅 BOOKING REQUEST DETAILS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Guest Name: ${data.name}
// Contact Email: ${data.email}
// Contact Phone: ${data.phone}
// Number of Guests: ${data.guests}
// Check-in Date: ${data.checkin}
// Check-out Date: ${data.checkout}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📝 ADDITIONAL MESSAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ${data.message}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Please let me know about room availability, pricing, and any special offers you may have for these dates.

// Thank you for your kind assistance. I look forward to your prompt response.

// Warm Regards,
// ${data.name}
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Sent via Hotel Visitors Inn Booking System`;

//       // Open default email client with pre-filled fields
//       window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
//     });
//   }

//   // Submit via WhatsApp - Updated hotel phone number and enhanced template
//   if (btnWhatsApp) {
//     btnWhatsApp.addEventListener('click', (e) => {
//       e.preventDefault();
//       if (!validateForm()) return;

//       const data = getFormData();
//       const hotelPhone = '9779826136155'; // Updated: 982-6136155 with Nepal country code +977

//       // Professional WhatsApp message template
//       const text = `🏨 *HOTEL BOOKING INQUIRY - VISITORS INN POKHARA* 🏨

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 👤 *GUEST DETAILS*
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Name: ${data.name}
// Email: ${data.email}
// Phone: ${data.phone}
// Guests: ${data.guests}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📅 *DATES REQUESTED*
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Check-in: ${data.checkin}
// Check-out: ${data.checkout}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📝 *MESSAGE*
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ${data.message}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Kindly share room availability, rates, and booking process.
// Thank you! 🙏`;

//       // Open WhatsApp with pre-filled message
//       const waUrl = `https://wa.me/${hotelPhone}?text=${encodeURIComponent(text)}`;
//       window.open(waUrl, '_blank');
//     });
//   }
// }

/* ==========================================================================
   6. PROFESSIONAL CONTACT & BOOKING SYSTEM (GMAIL COMPOSE + WHATSAPP)
   ========================================================================== */
function initContactBookingSystem() {
  const form = document.getElementById('bookingInquiryForm');
  if (!form) return;

  const btnEmail = document.getElementById('btnSubmitEmail');
  const btnWhatsApp = document.getElementById('btnSubmitWhatsApp');

  // Input Fields
  const nameInput = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const phoneInput = document.getElementById('formPhone');
  const guestsSelect = document.getElementById('formGuests');
  const checkinInput = document.getElementById('formCheckIn');
  const checkoutInput = document.getElementById('formCheckOut');
  const messageInput = document.getElementById('formMessage');

  // Validation function (message is optional)
  function validateForm() {
    let isValid = true;

    // Reset feedback
    form.classList.remove('was-validated');
    [nameInput, emailInput, phoneInput, guestsSelect, checkinInput, checkoutInput].forEach(el => {
      if (el) {
        el.classList.remove('is-invalid', 'is-valid');
      }
    });
    if (messageInput) messageInput.classList.remove('is-invalid', 'is-valid');

    // Name
    if (!nameInput.value.trim()) {
      nameInput.classList.add('is-invalid');
      isValid = false;
    } else {
      nameInput.classList.add('is-valid');
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    } else {
      emailInput.classList.add('is-valid');
    }

    // Phone
    const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
    if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim())) {
      phoneInput.classList.add('is-invalid');
      isValid = false;
    } else {
      phoneInput.classList.add('is-valid');
    }

    // Guests
    if (!guestsSelect.value) {
      guestsSelect.classList.add('is-invalid');
      isValid = false;
    } else {
      guestsSelect.classList.add('is-valid');
    }

    // Check-in
    if (!checkinInput.value) {
      checkinInput.classList.add('is-invalid');
      isValid = false;
    } else {
      checkinInput.classList.add('is-valid');
    }

    // Check-out (must be after check-in)
    if (!checkoutInput.value) {
      checkoutInput.classList.add('is-invalid');
      isValid = false;
    } else if (checkinInput.value && checkoutInput.value <= checkinInput.value) {
      checkoutInput.classList.add('is-invalid');
      isValid = false;
    } else {
      checkoutInput.classList.add('is-valid');
    }

    // Message is optional – no validation needed

    if (!isValid) form.classList.add('was-validated');
    return isValid;
  }

  // Helper: format date from YYYY-MM-DD to DD/MM/YYYY
  function formatDate(dateString) {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  }

  // Get formatted booking data
  function getFormData() {
    return {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      guests: guestsSelect.options[guestsSelect.selectedIndex]?.text || guestsSelect.value,
      checkin: formatDate(checkinInput.value),
      checkout: formatDate(checkoutInput.value),
      message: messageInput.value.trim() || "No additional message provided."
    };
  }

  // Build email body (plain text, Gmail compatible)
  function buildEmailBody(data) {
    return `Dear Hotel Visitors Inn Team,

I hope this message finds you well. I would like to inquire about room availability and make a booking request for the following dates.

BOOKING REQUEST DETAILS


Guest Name: ${data.name}
Contact Email: ${data.email}
Contact Phone: ${data.phone}
Number of Guests: ${data.guests}
Check-in Date: ${data.checkin}
Check-out Date: ${data.checkout}


${data.message}

Please let me know about room availability, pricing, and any special offers you may have for these dates.

Thank you for your kind assistance. I look forward to your prompt response.

Warm Regards,
${data.name}
Sent via Hotel Visitors Inn Booking System`;
  }

  // Submit via Gmail Compose (opens Gmail in new tab with pre-filled fields)
  if (btnEmail) {
    btnEmail.addEventListener('click', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const data = getFormData();
      const recipient = 'dynamtrix9@gmail.com';
      const subject = `Hotel Booking Inquiry from ${data.name} - Visitors Inn Pokhara`;
      const body = buildEmailBody(data);

      // Gmail compose URL
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Open Gmail in a new tab
      window.open(gmailUrl, '_blank');
    });
  }

  // Submit via WhatsApp (unchanged, already works perfectly)
  if (btnWhatsApp) {
    btnWhatsApp.addEventListener('click', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const data = getFormData();
      const hotelPhone = '9779826136155'; // Updated: 982-6136155 with Nepal country code

      const text = ` *HOTEL BOOKING INQUIRY - VISITORS INN POKHARA*


Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Guests: ${data.guests}

Check-in: ${data.checkin}
Check-out: ${data.checkout}

${data.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Kindly share room availability, rates, and booking process.
Thank you! 🙏`;

      const waUrl = `https://wa.me/${hotelPhone}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    });
  }
}

/* ==========================================================================
   SAMPLE EMAIL TEMPLATE (for reference - matches the dynamic email body above)
   ========================================================================== 
   
   Subject: Hotel Booking Inquiry from [Guest Name] - Visitors Inn Pokhara

   Body:

   Dear Hotel Visitors Inn Team,

   I hope this message finds you well. I would like to inquire about room 
   availability and make a booking request for the following dates.

   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📅 BOOKING REQUEST DETAILS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Guest Name: [Guest Name]
   Contact Email: [guest@example.com]
   Contact Phone: [Phone Number]
   Number of Guests: [2 Adults, 1 Child]
   Check-in Date: [DD/MM/YYYY]
   Check-out Date: [DD/MM/YYYY]

   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📝 ADDITIONAL MESSAGE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   [User's custom message or "No additional message provided."]

   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   Please let me know about room availability, pricing, and any special offers 
   you may have for these dates.

   Thank you for your kind assistance. I look forward to your prompt response.

   Warm Regards,
   [Guest Name]
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Sent via Hotel Visitors Inn Booking System

   ========================================================================== */