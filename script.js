/**
 * SCRIPT.JS
 * Ethnify Wholesale - Luxury B2B Men's Ethnic Wear Manufacturer
 * Features: Page Loader, Custom Cursor, Scroll Progress, Spotlight, Slider, Flipbook, Counters, Filtering, Modals, Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. Page Loader Fade Out
  // ==========================================================================
  const pageLoader = document.getElementById('pageLoader');
  const dismissLoader = () => {
    if (pageLoader && pageLoader.style.opacity !== '0') {
      pageLoader.style.opacity = '0';
      pageLoader.style.visibility = 'hidden';
    }
  };
  
  window.addEventListener('load', () => {
    setTimeout(dismissLoader, 400); // Elegant quick fade out
  });

  // Fallback to guarantee preloader fades out quickly even on slower connections
  setTimeout(dismissLoader, 1000);

  // ==========================================================================
  // 2. Custom Luxury Cursor
  // ==========================================================================
  const cursor = document.getElementById('customCursor');
  const cursorDot = document.getElementById('customCursorDot');
  
  // Track cursor position
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Smooth cursor follow delay (Lerp)
  function animateCursor() {
    // Outer circle delay
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    
    // Inner dot delay
    dotX += (mouseX - dotX) * 0.25;
    dotY += (mouseY - dotY) * 0.25;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    cursorDot.style.left = `${dotX}px`;
    cursorDot.style.top = `${dotY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  const addHoverEffects = () => {
    const hoverElements = document.querySelectorAll('.cursor-hover, a, button, select, input, textarea, .faq-question, .lookbook-page');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
      });
    });
  };
  addHoverEffects();

  // Glass Card Mouse Spotlight
  document.querySelectorAll('.glass-card, .glass-card-dark').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ==========================================================================
  // 3. Scroll Progress Bar & Sticky Header
  // ==========================================================================
  const progressBar = document.getElementById('progressBar');
  const headerNav = document.getElementById('headerNav');
  const backToTopBtn = document.getElementById('backToTopBtn');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollY / docHeight) * 100;
    
    // Update Progress Bar
    progressBar.style.width = `${scrollPercent}%`;
    
    // Sticky Header Shrinking
    if (scrollY > 50) {
      headerNav.classList.add('scrolled');
    } else {
      headerNav.classList.remove('scrolled');
    }
    
    // Back To Top Visibility
    if (scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    // Scroll Parallax Effect
    document.querySelectorAll('.parallax-bg').forEach(el => {
      const speed = parseFloat(el.getAttribute('data-speed')) || 0.1;
      const offset = scrollY * speed;
      el.style.setProperty('--scroll-offset', `${offset}px`);
    });
  });

  // Back to Top Action
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Mobile Navigation toggle
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navLinks = document.getElementById('navLinks');

  mobileNavToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    if (navLinks.style.display === 'flex') {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '90px';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.backgroundColor = 'rgba(250, 248, 245, 0.98)';
      navLinks.style.padding = '2rem';
      navLinks.style.borderBottom = '1px solid var(--color-accent)';
      navLinks.style.gap = '1.5rem';
    }
  });

  // Close Mobile Menu on Link Click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 991) {
        navLinks.style.display = 'none';
      }
    });
  });

  // ==========================================================================
  // 4. Mouse Spotlight Parallax (Hero Section)
  // ==========================================================================
  const hero = document.getElementById('home');
  const spotlight = document.getElementById('mouseSpotlight');
  
  if (hero && spotlight) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spotlight.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
    });
  }

  // ==========================================================================
  // 5. Scroll Reveals (Intersection Observer)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-img-wrap');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // 6. Manufacturing Animated Counters
  // ==========================================================================
  const counterElements = document.querySelectorAll('.counter-val');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const valEl = entry.target;
        const targetVal = parseInt(valEl.getAttribute('data-target'), 10);
        let currentVal = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / targetVal), 15);
        
        const counterInterval = setInterval(() => {
          currentVal += Math.ceil(targetVal / (duration / stepTime));
          if (currentVal >= targetVal) {
            valEl.innerText = targetVal + (targetVal === 700 ? '+' : targetVal === 5000 ? '+' : '');
            clearInterval(counterInterval);
          } else {
            valEl.innerText = currentVal;
          }
        }, stepTime);
        
        counterObserver.unobserve(valEl);
      }
    });
  }, {
    threshold: 0.5
  });
  
  counterElements.forEach(el => counterObserver.observe(el));

  // ==========================================================================
  // 7. Interactive Collections Filters
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const collectionCards = document.querySelectorAll('.collection-card');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle Active Tab
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      // Filter Grid Items
      collectionCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 400);
        }
      });
      
      // Refresh cursor triggers after display updates
      setTimeout(addHoverEffects, 500);
    });
  });

  // ==========================================================================
  // 8. Trending Collection Drag Slider & Arrow Controls
  // ==========================================================================
  const slider = document.getElementById('trendingSlider');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  
  if (slider) {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    // Arrow Clicks
    nextBtn.addEventListener('click', () => {
      slider.scrollBy({ left: 380, behavior: 'smooth' });
    });
    
    prevBtn.addEventListener('click', () => {
      slider.scrollBy({ left: -380, behavior: 'smooth' });
    });
    
    // Drag Gestures
    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.classList.add('active');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });
    
    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.classList.remove('active');
    });
    
    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.classList.remove('active');
    });
    
    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5; // scroll speed multiplier
      slider.scrollLeft = scrollLeft - walk;
    });
  }

  // ==========================================================================
  // 9. Digital Lookbook Flipbook Animation
  // ==========================================================================
  const lookbook = document.getElementById('lookbook');
  const lookbookPages = document.querySelectorAll('.lookbook-page');
  
  if (lookbook && lookbookPages.length > 0) {
    lookbookPages.forEach((page, idx) => {
      page.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Toggle Flip
        if (page.classList.contains('flipped')) {
          page.classList.remove('flipped');
          // Adjust z-indexing so pages look stacked properly on close
          setTimeout(() => {
            page.style.zIndex = 10 - idx;
          }, 300);
        } else {
          page.classList.add('flipped');
          // Adjust z-indexing on open
          page.style.zIndex = 10 + idx;
        }
      });
    });
  }

  // ==========================================================================
  // 10. Modals Management (Catalogue, Quick View)
  // ==========================================================================
  const catalogueBtn = document.getElementById('downloadCatalogueBtn');
  const catalogueModal = document.getElementById('catalogueModal');
  const catalogueClose = document.getElementById('catalogueModalClose');
  const modalEnquireBtn = document.getElementById('modalEnquireBtn');
  
  // Catalogue modal open/close
  if (catalogueBtn && catalogueModal) {
    catalogueBtn.addEventListener('click', () => {
      catalogueModal.classList.add('active');
    });
    
    catalogueClose.addEventListener('click', () => {
      catalogueModal.classList.remove('active');
    });
    
    modalEnquireBtn.addEventListener('click', () => {
      catalogueModal.classList.remove('active');
    });
    
    catalogueModal.addEventListener('click', (e) => {
      if (e.target === catalogueModal) {
        catalogueModal.classList.remove('active');
      }
    });
  }

  // Quick View Modal
  const qvModal = document.getElementById('quickViewModal');
  const qvClose = document.getElementById('quickViewModalClose');
  const qvEnquireBtn = document.getElementById('qvEnquireBtn');
  
  const qvImage = document.getElementById('qvImage');
  const qvTitle = document.getElementById('qvTitle');
  const qvDesc = document.getElementById('qvDesc');
  const qvPrice = document.getElementById('qvPrice');
  const qvMoq = document.getElementById('qvMoq');
  
  // Mock Data
  const mockProducts = {
    "1": {
      title: "Royal Heritage Silk Sherwani",
      desc: "Zardozi royal velvet wedding Sherwani featuring gold thread embroidery and custom lining details. Direct from manufacturers.",
      price: "Wholesale: ₹2,499",
      moq: "MOQ: 5 Pcs",
      image: "images/wedding.png",
      badge: "Wedding Wear"
    },
    "2": {
      title: "Ivory Premium Silk Kurta",
      desc: "Pure mulberry silk festive kurta. Perfect pre-shrunk tailoring with subtle self-weaving embroidery collars.",
      price: "Wholesale: ₹699",
      moq: "MOQ: 10 Pcs",
      image: "images/festive.png",
      badge: "Festive Wear"
    },
    "3": {
      title: "Gold Brocade Nehru Jacket",
      desc: "Authentic Banarasi Jacquard brocade Nehru jacket with premium brass details and luxury collar linings.",
      price: "Wholesale: ₹1,199",
      moq: "MOQ: 8 Pcs",
      image: "images/nehru.png",
      badge: "Layering Piece"
    },
    "4": {
      title: "Charcoal Premium Linen Pathani",
      desc: "Linen-cotton blended premium Pathani suit offering tailored fit, shoulder tabs, and luxury button accents.",
      price: "Wholesale: ₹899",
      moq: "MOQ: 10 Pcs",
      image: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=600&auto=format&fit=crop",
      badge: "Traditional"
    },
    "5": {
      title: "Classic Raw Silk Kurta Pajama Set",
      desc: "Signature wedding Kurta pajama set. High thread count, durable wear and premium luxury packaging included.",
      price: "Wholesale: ₹549",
      moq: "MOQ: 12 Pcs",
      image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=600&auto=format&fit=crop",
      badge: "Bestseller"
    }
  };
  
  // Attach quick view click listeners
  document.querySelectorAll('.product-quick-view').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-product-id');
      const data = mockProducts[pid];
      if (data && qvModal) {
        qvImage.src = data.image;
        qvTitle.innerText = data.title;
        qvDesc.innerText = data.desc;
        qvPrice.innerText = data.price;
        qvMoq.innerText = data.moq;
        qvModal.classList.add('active');
      }
    });
  });
  
  if (qvClose) {
    qvClose.addEventListener('click', () => {
      qvModal.classList.remove('active');
    });
    
    qvEnquireBtn.addEventListener('click', () => {
      qvModal.classList.remove('active');
    });
    
    qvModal.addEventListener('click', (e) => {
      if (e.target === qvModal) {
        qvModal.classList.remove('active');
      }
    });
  }

  // ==========================================================================
  // 11. B2B Enquiry Form & Custom Validation
  // ==========================================================================
  const form = document.getElementById('b2bEnquiryForm');
  const successOverlay = document.getElementById('formSuccessOverlay');
  
  if (form) {
    // Simple helper to append validation error messages
    const showError = (input, msg) => {
      const parent = input.parentElement;
      input.classList.add('error');
      
      // Check if error already appended
      let errorEl = parent.querySelector('.error-message');
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        parent.appendChild(errorEl);
      }
      errorEl.innerText = msg;
    };
    
    const clearError = (input) => {
      input.classList.remove('error');
      const parent = input.parentElement;
      const errorEl = parent.querySelector('.error-message');
      if (errorEl) {
        parent.removeChild(errorEl);
      }
    };
    
    // Clear errors on input focus
    form.querySelectorAll('.form-input, .form-select').forEach(input => {
      input.addEventListener('input', () => clearError(input));
      input.addEventListener('change', () => clearError(input));
    });
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      
      // Fields Selection
      const businessName = document.getElementById('businessName');
      const ownerName = document.getElementById('ownerName');
      const phone = document.getElementById('phoneNumber');
      const email = document.getElementById('email');
      const city = document.getElementById('city');
      const businessType = document.getElementById('businessType');
      const monthlyReq = document.getElementById('monthlyReq');
      
      // 1. Business Name Validation
      if (!businessName.value.trim()) {
        showError(businessName, 'Business Name is required');
        isValid = false;
      }
      
      // 2. Owner Name Validation
      if (!ownerName.value.trim()) {
        showError(ownerName, 'Contact Person Name is required');
        isValid = false;
      }
      
      // 3. Phone Validation (Indian 10-digit format)
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phone.value.trim())) {
        showError(phone, 'Enter a valid 10-digit phone number');
        isValid = false;
      }
      
      // 4. Email Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Enter a valid corporate email address');
        isValid = false;
      }
      
      // 5. City Validation
      if (!city.value.trim()) {
        showError(city, 'City / Region name is required');
        isValid = false;
      }
      
      // 6. Business Type Dropdown Validation
      if (!businessType.value) {
        showError(businessType, 'Please select your Business Type');
        isValid = false;
      }

      // 7. Monthly Requirement Dropdown Validation
      if (!monthlyReq.value) {
        showError(monthlyReq, 'Select estimated volume');
        isValid = false;
      }
      
      // Process successful form submission
      if (isValid) {
        // Trigger Success Overlay animation
        successOverlay.classList.add('active');
        
        // Mock Form Submission
        console.log({
          businessName: businessName.value,
          ownerName: ownerName.value,
          phone: phone.value,
          email: email.value,
          city: city.value,
          businessType: businessType.value,
          monthlyRequirement: monthlyReq.value,
          message: document.getElementById('message').value
        });
        
        // Reset form fields after delay
        setTimeout(() => {
          form.reset();
        }, 1000);
      }
    });
  }

  // ==========================================================================
  // 12. Floating Action Redirects
  // ==========================================================================
  const whatsappBtn = document.getElementById('whatsappBtn');
  const callBtn = document.getElementById('callBtn');
  
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const text = encodeURIComponent("Hi Ethnify Wholesale Sales Team, I would like to receive catalogues and B2B pricing sheets for the Men's Ethnic Wear Collection.");
      window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
    });
  }
  
  if (callBtn) {
    callBtn.addEventListener('click', () => {
      window.location.href = "tel:+919876543210";
    });
  }

  // ==========================================================================
  // 13. Interactive B2B Wholesale Pricing Calculator
  // ==========================================================================
  const calcQty = document.getElementById('calcQty');
  const calcQtyVal = document.getElementById('calcQtyVal');
  const calcCategory = document.getElementById('calcCategory');
  const calcWholesalePrice = document.getElementById('calcWholesalePrice');
  const calcDiscount = document.getElementById('calcDiscount');
  const calcFinalPrice = document.getElementById('calcFinalPrice');
  const calcOrderValue = document.getElementById('calcOrderValue');
  const calcMargin = document.getElementById('calcMargin');
  const calcTierBadge = document.getElementById('calcTierBadge');
  const lockPriceBtn = document.getElementById('lockPriceBtn');
  
  if (calcQty && calcCategory) {
    const updateCalculator = () => {
      const qty = parseInt(calcQty.value);
      const selectedOption = calcCategory.options[calcCategory.selectedIndex];
      const basePrice = parseInt(selectedOption.getAttribute('data-base'));
      const retailPrice = parseInt(selectedOption.getAttribute('data-retail'));
      
      // Update Qty Counter Label
      calcQtyVal.textContent = `${qty} Pcs`;
      
      // Calculate Discount Tier
      let discountPct = 0;
      let tierName = "Standard Wholesale";
      
      if (qty >= 5 && qty < 20) {
        discountPct = 0;
        tierName = "Bronze Partner";
      } else if (qty >= 20 && qty < 50) {
        discountPct = 5;
        tierName = "Silver Partner";
      } else if (qty >= 50 && qty < 100) {
        discountPct = 10;
        tierName = "Gold Boutique Tier";
      } else if (qty >= 100 && qty < 200) {
        discountPct = 15;
        tierName = "Platinum Distributor";
      } else {
        discountPct = 22;
        tierName = "Royal Partner Tier";
      }
      
      const finalPrice = Math.round(basePrice * (1 - discountPct / 100));
      const orderValue = finalPrice * qty;
      const profitMarginPct = Math.round(((retailPrice - finalPrice) / retailPrice) * 100);
      
      // Update UI Text
      calcWholesalePrice.textContent = `₹${basePrice.toLocaleString('en-IN')}`;
      calcDiscount.textContent = discountPct > 0 ? `${discountPct}% Off` : `Regular Wholesale`;
      calcFinalPrice.textContent = `₹${finalPrice.toLocaleString('en-IN')}`;
      calcOrderValue.textContent = `₹${orderValue.toLocaleString('en-IN')}`;
      calcMargin.textContent = `${profitMarginPct}% Margin`;
      calcTierBadge.textContent = tierName;
    };
    
    calcQty.addEventListener('input', updateCalculator);
    calcCategory.addEventListener('change', updateCalculator);
    
    // Initial Calc Run
    updateCalculator();
    
    // Lock in price action
    if (lockPriceBtn) {
      lockPriceBtn.addEventListener('click', (e) => {
        // Pre-fill form quantity and fabric/product category
        const messageTextarea = document.getElementById('message');
        const qty = calcQty.value;
        const selectedText = calcCategory.options[calcCategory.selectedIndex].text;
        
        if (messageTextarea) {
          messageTextarea.value = `I am interested in placing an order for approximately ${qty} Pcs of the ${selectedText}. Please send fabric swatches and detailed catalog listings for this tier.`;
          
          // Scroll smoothly to enquiry form
          const enquirySection = document.getElementById('enquiry');
          if (enquirySection) {
            e.preventDefault();
            enquirySection.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }
  }

  // ==========================================================================
  // 14. 3D Card Hover Tilt Effect
  // ==========================================================================
  const tiltCards = document.querySelectorAll('.collection-card, .retailer-card, .product-card');
  
  // Disable 3D tilt on touch devices for performance and smooth native scrolling
  if (window.matchMedia('(hover: hover)').matches) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        
        // Mouse coordinates relative to card center
        const mouseX = e.clientX - rect.left - (cardWidth / 2);
        const mouseY = e.clientY - rect.top - (cardHeight / 2);
        
        // Calculate rotation angles (max 6 degrees)
        const rotateX = -(mouseY / (cardHeight / 2)) * 6;
        const rotateY = (mouseX / (cardWidth / 2)) * 6;
        
        // Apply 3D transform with slight vertical lift
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        card.style.transition = 'transform 0.1s ease';
      });
      
      card.addEventListener('mouseleave', () => {
        // Return to original state with smooth transition
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      });
    });
  }
});
