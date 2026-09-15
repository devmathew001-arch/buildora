// Initialize Lucide Icons
document.addEventListener("DOMContentLoaded", () => {
    if (window.lucide) lucide.createIcons();
    initializeTheme();
    initializeLanguage();
    initializeHeaderScroll();
    initializeMobileDrawer();
    initializeScrollAnimations();
    initializeManifestoScrollEffect();
    initializeHeroCarousel();
    initializeSystemBuilderDemo();
    initializeCardSpotlights();
    initialize3DTilt();
    initializeDevice3DTilt();
    initializeAutoDeviceMorph();
    initializeSystemTemplates();
    updateCopyrightYear();
});

// ==========================================================================
// 1. Theme Configuration (Pure Light Gradient Mode)
// ==========================================================================
function initializeTheme() {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
}

// ==========================================================================
// 1b. Global Language Manager (Persistent AR / EN Engine)
// ==========================================================================
const LANG_STORAGE_KEY = 'buildora_lang';

function getPreferredLanguage() {
    return localStorage.getItem(LANG_STORAGE_KEY) || 'en';
}

function setLanguage(lang) {
    if (window.buildoraLocale) {
        window.buildoraLocale.setLanguageOnly(lang);
        return;
    }
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    applyLanguage(lang);
}

function applyLanguage(lang) {
    const isAr = lang === 'ar';
    const html = document.documentElement;

    html.setAttribute('lang', lang);
    html.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    document.body.style.fontFamily = isAr 
        ? "'Cairo', 'Outfit', sans-serif" 
        : "'Inter', 'Outfit', sans-serif";

    // Toggle active state on buttons
    const btnEn = document.getElementById('btn-lang-en');
    const btnAr = document.getElementById('btn-lang-ar');
    if (btnEn && btnAr) {
        btnEn.classList.toggle('active', !isAr);
        btnAr.classList.toggle('active', isAr);
    }

    // 1. Translate all text elements with data-en & data-ar
    document.querySelectorAll('[data-en]').forEach(el => {
        const text = el.getAttribute(isAr ? 'data-ar' : 'data-en');
        if (text !== null && text !== undefined) {
            if (text.includes('<')) {
                el.innerHTML = text;
            } else {
                el.textContent = text;
            }
        }
    });

    // 2. Translate all input & textarea placeholders
    document.querySelectorAll('input[data-placeholder-en], textarea[data-placeholder-en]').forEach(inp => {
        const placeholder = inp.getAttribute(isAr ? 'data-placeholder-ar' : 'data-placeholder-en');
        if (placeholder) inp.placeholder = placeholder;
    });

    // 3. Update search input icon & padding in catalog if present
    const searchIcon = document.querySelector('.sys-search-icon');
    const searchInput = document.getElementById('sys-search-input');
    if (searchIcon && searchInput) {
        if (isAr) {
            searchIcon.style.right = '20px';
            searchIcon.style.left = 'auto';
            searchInput.style.padding = '18px 56px 18px 24px';
        } else {
            searchIcon.style.left = '20px';
            searchIcon.style.right = 'auto';
            searchInput.style.padding = '18px 24px 18px 56px';
        }
    }

    // 4. Update systems catalog if active
    if (typeof renderSystemsGrid === 'function' && typeof availableSystems !== 'undefined') {
        const activePill = document.querySelector('.sys-pill.active');
        let cat = 'all';
        if (activePill) {
            const onclickAttr = activePill.getAttribute('onclick') || '';
            const match = onclickAttr.match(/filterSystems\('([^']+)'\)/);
            if (match) cat = match[1];
        }
        const searchVal = searchInput ? searchInput.value.trim().toLowerCase() : '';
        renderSystemsGrid(cat, searchVal);
    }

    // 5. Update purchase modal total display if available
    if (typeof updateModalPricingDisplay === 'function') {
        updateModalPricingDisplay();
    }
}

function initializeLanguage() {
    if (window.buildoraLocale) {
        window.buildoraLocale.applyLocalization();
        return;
    }
    const savedLang = getPreferredLanguage();
    applyLanguage(savedLang);
}

window.setLanguage = setLanguage;
window.applyLanguage = applyLanguage;

// ==========================================================================
// 2. Header Scroll Effect
// ==========================================================================
function initializeHeaderScroll() {
    const header = document.getElementById("main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// ==========================================================================
// 3. Mobile Navigation Drawer
// ==========================================================================
function initializeMobileDrawer() {
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const drawerCloseBtn = document.getElementById("drawer-close-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    const openDrawer = () => mobileDrawer.classList.add("open");
    const closeDrawer = () => mobileDrawer.classList.remove("open");

    mobileMenuBtn.addEventListener("click", openDrawer);
    drawerCloseBtn.addEventListener("click", closeDrawer);

    // Close drawer when a link is clicked
    drawerLinks.forEach(link => {
        link.addEventListener("click", closeDrawer);
    });

    // Close drawer on window resize if larger than tablet breakpoint
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1024) {
            closeDrawer();
        }
    });
}

// ==========================================================================
// 4. Scroll-Driven Animations via IntersectionObserver
// ==========================================================================
function initializeScrollAnimations() {
    const animElements = document.querySelectorAll(".scroll-anim");

    // On mobile screens, immediately reveal all elements without scroll waiting or GPU lag
    if (window.innerWidth <= 768) {
        animElements.forEach(el => el.classList.add("visible"));
        return;
    }

    const observerOptions = {
        root: null,
        threshold: 0.08,
        rootMargin: "0px 0px 50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => observer.observe(el));
}

// ==========================================================================
// 5b. Manifesto Dynamic Scroll-Driven Strikethrough Effect
// ==========================================================================
function initializeManifestoScrollEffect() {
    const section = document.getElementById('manifesto-statement');
    if (!section) return;

    const strikeLines = section.querySelectorAll('.strike-item');
    const highlightLine = section.querySelector('.highlight-item');

    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                strikeLines.forEach((line, idx) => {
                    setTimeout(() => {
                        line.classList.add('is-struck');
                    }, idx * 350 + 150);
                });
                setTimeout(() => {
                    if (highlightLine) highlightLine.classList.add('is-visible');
                }, strikeLines.length * 350 + 250);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    observer.observe(section);
}

// ==========================================================================
// 6. Hero AI Generator Typing Carousel
// ==========================================================================
function initializeHeroCarousel() {
    const promptTextEl = document.getElementById("hero-prompt-text");
    const prompts = [
        "Generating customized CRM and Restaurant POS system...",
        "Creating online fashion store with automated payment sync...",
        "Structuring QR menu for downtown French Bistro café...",
        "Analyzing medical clinic site to export administrative portal..."
    ];

    let currentPromptIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 60;

    function typeEffect() {
        const currentFullText = prompts[currentPromptIndex];

        if (isDeleting) {
            charIndex--;
            typingSpeed = 30; // Delete faster
        } else {
            charIndex++;
            typingSpeed = 60;
        }

        promptTextEl.textContent = currentFullText.substring(0, charIndex);

        // Word completed
        if (!isDeleting && charIndex === currentFullText.length) {
            isDeleting = true;
            typingSpeed = 3000; // Hold full text for 3s
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            currentPromptIndex = (currentPromptIndex + 1) % prompts.length;
            typingSpeed = 500; // Short break before next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start loop
    setTimeout(typeEffect, 1000);
}

// ==========================================================================
// 7. Service 1: AI System Builder Interactive Demo
// ==========================================================================
function initializeSystemBuilderDemo() {
    const selectorButtons = document.querySelectorAll(".sys-sel-btn");
    const previewContent = document.getElementById("system-preview-content");

    const templates = {
        crm: `
            <div class="sys-crm-view scroll-anim visible">
                <div class="sys-row"><strong>Lead Pipeline</strong><span class="badge-status">Active</span></div>
                <div class="sys-bar"><div style="width: 75%; background: var(--accent-purple); height: 6px; border-radius: 10px;"></div></div>
                <div class="sys-row" style="margin-top: 5px; font-size: 0.65rem; color: var(--text-muted);">Converted: 14 new leads</div>
            </div>
        `,
        erp: `
            <div class="sys-erp-view scroll-anim visible">
                <div class="sys-row"><strong>Resource Allocation</strong><span class="badge-status" style="color: var(--accent-cyan); background: var(--accent-cyan-glow);">94% Capacity</span></div>
                <div class="sys-row" style="font-size: 0.65rem; margin-top: 5px;">
                    <span>HR Modules</span>
                    <span>Inventory</span>
                </div>
            </div>
        `,
        pos: `
            <div class="sys-pos-view scroll-anim visible">
                <div class="sys-row"><strong>Live Checkout Terminal</strong><span class="badge-status" style="color: var(--accent-green); background: var(--accent-green-glow);">Ready</span></div>
                <div class="sys-row" style="font-size: 0.65rem; margin-top: 5px;">
                    <span>Table 4: 2 Orders</span>
                    <strong>Total: $84.50</strong>
                </div>
            </div>
        `,
        school: `
            <div class="sys-school-view scroll-anim visible">
                <div class="sys-row"><strong>Student Grade Registry</strong><span class="badge-status" style="color: var(--accent-pink); background: var(--accent-pink-glow);">Grading Term</span></div>
                <div class="sys-row" style="font-size: 0.65rem; margin-top: 5px;">
                    <span>Maths Section A</span>
                    <span>98% Attendance</span>
                </div>
            </div>
        `
    };

    selectorButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active states
            selectorButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Swap preview HTML
            const systemKey = btn.getAttribute("data-system");
            previewContent.innerHTML = templates[systemKey];
        });
    });
}


// ==========================================================================
// 10. Service Card Radial Spotlights
// ==========================================================================
function initializeCardSpotlights() {
    // Disable on mobile/touch screens
    if (window.innerWidth <= 768 || ('ontouchstart' in window)) return;
    const cards = document.querySelectorAll(".service-card, .feature-card, .cta-banner");

    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
}

// ==========================================================================
// 11. Helper Functions & Utilities
// ==========================================================================
function showToast(message, type = "success") {
    const toastContainer = document.getElementById("alert-toast");
    const toastMessage = toastContainer.querySelector(".toast-message");
    const toastIcon = toastContainer.querySelector(".toast-icon");

    toastMessage.textContent = message;

    // Adjust theme styling based on success/error
    const toastCard = toastContainer.querySelector(".toast");
    if (type === "error") {
        toastIcon.setAttribute("data-lucide", "alert-circle");
        toastIcon.style.color = "var(--accent-red)";
        toastCard.style.borderLeft = "4px solid var(--accent-red)";
    } else {
        toastIcon.setAttribute("data-lucide", "check-circle-2");
        toastIcon.style.color = "var(--accent-green)";
        toastCard.style.borderLeft = "4px solid var(--accent-green)";
    }
    
    // Re-render icons
    lucide.createIcons();

    // Show toast
    toastContainer.classList.add("show");

    // Hide toast after 3.5 seconds
    setTimeout(() => {
        toastContainer.classList.remove("show");
    }, 3500);
}

function updateCopyrightYear() {
    const copyrightYearEl = document.getElementById("copyright-year");
    if (copyrightYearEl) {
        copyrightYearEl.textContent = new Date().getFullYear();
    }
}

// ==========================================================================
// 12. 3D Parallax Tilt Effects
// ==========================================================================
function initialize3DTilt() {
    // Disable on mobile/touch screens to eliminate jitter and battery drain
    if (window.innerWidth <= 768 || ('ontouchstart' in window)) return;
    const cards = document.querySelectorAll(".service-card, .feature-card");

    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            
            // Calculate cursor position relative to the element width & height
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const w = rect.width;
            const h = rect.height;
            
            // Calculate tilt angle based on distance from center
            // max rotation: 12 degrees
            const maxRotation = 12;
            const rx = ((y / h) - 0.5) * -maxRotation; 
            const ry = ((x / w) - 0.5) * maxRotation;
            
            // Apply 3D perspective rotation
            card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
        });

        card.addEventListener("mouseleave", () => {
            // Smoothly snap back to origin
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)";
        });
    });
}

// ==========================================================================
// 13. System Templates Selector & Purchase Handler
// ==========================================================================
function initializeSystemTemplates() {
    const dropdown = document.getElementById("template-select-dropdown");
    if (!dropdown) return;

    const templates = {
        realestate: {
            price: "1,499 EGP",
            demoLink: "https://realestate-demo.buildora.org",
            buyLink: "systems-catalog.html?feature=system&template=realestate",
            features: [
                "🏢 Multi-agent Lead Pipeline",
                "📊 Client Interaction Log CRM",
                "🔑 Property Units Status Ledger",
                "📈 Sales Forecast Performance"
            ]
        },
        medical: {
            price: "2,199 EGP",
            demoLink: "https://clinic-demo.buildora.org",
            buyLink: "systems-catalog.html?feature=system&template=medical",
            features: [
                "🏥 Patient Profiles & Medical Records",
                "📅 Doctors Schedule Appointments",
                "💊 Pharmacy Prescription Orders",
                "💳 Invoices & Expense Billings"
            ]
        },
        gym: {
            price: "990 EGP",
            demoLink: "https://gym-demo.buildora.org",
            buyLink: "systems-catalog.html?feature=system&template=gym",
            features: [
                "🏋️ Member RFID Attendance Logs",
                "💳 Automated Recurring Subscriptions",
                "🥗 Diet & Workout Schedule Planner",
                "📊 Analytics Member Check-ins"
            ]
        },
        school: {
            price: "3,490 EGP",
            demoLink: "https://school-demo.buildora.org",
            buyLink: "systems-catalog.html?feature=system&template=school",
            features: [
                "🏫 Student Profiles & Grade Registries",
                "📅 Interactive Class Time Schedules",
                "💵 Fee Ledger Payments Tracking",
                "🔒 Parents Portal Interface Logs"
            ]
        },
        restaurant: {
            price: "1,800 EGP",
            demoLink: "https://restaurant-demo.buildora.org",
            buyLink: "systems-catalog.html?feature=system&template=restaurant",
            features: [
                "🛒 Point of Sale & Table Billings",
                "🍳 Kitchen Display System Queue",
                "📦 Inventory Ingredients Check",
                "📊 Interactive Sales Revenue Hub"
            ]
        }
    };

    window.updateSelectedTemplateDetails = function() {
        const val = dropdown.value;
        const data = templates[val];
        if (!data) return;

        // Update price badge
        const priceBadge = document.getElementById("tmpl-price-badge");
        priceBadge.textContent = data.price;
        // Fade effect
        priceBadge.style.opacity = 0;
        setTimeout(() => priceBadge.style.opacity = 1, 100);

        // Update features list
        const featuresList = document.getElementById("tmpl-features-list");
        featuresList.innerHTML = data.features
            .map(feat => `<div><i data-lucide="check-circle-2" style="width:12px;height:12px;color:var(--accent-green)"></i> <span>${feat}</span></div>`)
            .join("");

        // Reinitialize lucide icons for newly injected markup
        if (window.lucide) {
            lucide.createIcons();
        }

        // Update links
        document.getElementById("tmpl-demo-link").href = data.demoLink;
        document.getElementById("btn-buy-template").href = data.buyLink;
    };

    // Initial load
    updateSelectedTemplateDetails();
}



// ==========================================================================
// 12. Interactive 3D Device Morphing (Phone <-> iPad) & 3D Parallax Tilt
// ==========================================================================
let currentDeviceState = 'mobile';
let autoMorphTimer = null;
let isUserInteractingWithDevice = false;

function morphToDevice(device, isManual = true) {
    if (isManual) {
        isUserInteractingWithDevice = true;
    }
    currentDeviceState = device;

    const chassis = document.getElementById('morph-device-chassis');
    const btnMobile = document.getElementById('morph-btn-mobile');
    const btnIpad = document.getElementById('morph-btn-ipad');
    const island = document.getElementById('device-island');
    const screenInner = document.getElementById('screen-inner-content');

    if (!chassis) return;

    const isMobileViewport = window.innerWidth <= 768;

    if (device === 'ipad') {
        chassis.classList.remove('mode-mobile');
        chassis.classList.add('mode-ipad');
        btnMobile?.classList.remove('active');
        btnIpad?.classList.add('active');

        // Morph to Tablet / iPad Pro 13"
        chassis.style.width = isMobileViewport ? '94%' : '780px';
        chassis.style.height = isMobileViewport ? '600px' : '540px';
        chassis.style.borderRadius = '32px';
        chassis.style.borderWidth = '12px';

        if (island) {
            island.style.width = '48px';
            island.style.height = '12px';
            island.style.top = '7px';
            island.style.padding = '0 4px';
        }

        if (screenInner && !isMobileViewport) {
            screenInner.style.flexDirection = 'row';
            screenInner.style.alignItems = 'stretch';
        }
    } else {
        chassis.classList.remove('mode-ipad');
        chassis.classList.add('mode-mobile');
        btnIpad?.classList.remove('active');
        btnMobile?.classList.add('active');

        // Morph to Smartphone / iPhone 16 Pro
        chassis.style.width = isMobileViewport ? '340px' : '380px';
        chassis.style.height = '730px';
        chassis.style.borderRadius = '48px';
        chassis.style.borderWidth = '11px';

        if (island) {
            island.style.width = '110px';
            island.style.height = '25px';
            island.style.top = '10px';
            island.style.padding = '0 12px';
        }

        if (screenInner) {
            screenInner.style.flexDirection = 'column';
        }
    }

    if (window.lucide) {
        lucide.createIcons();
    }
}
window.morphToDevice = morphToDevice;

function initializeAutoDeviceMorph() {
    const section = document.getElementById('mobile-ipad-showcase');
    if (!section) return;

    if (autoMorphTimer) {
        clearInterval(autoMorphTimer);
    }

    // On mobile screens (<= 768px), keep device in clean phone mode and disable auto-loop
    if (window.innerWidth <= 768) {
        morphToDevice('mobile', false);
        return;
    }

    // Auto-morph on desktop only every 4.5s
    autoMorphTimer = setInterval(() => {
        if (window.innerWidth <= 768) {
            clearInterval(autoMorphTimer);
            return;
        }
        const nextDevice = (currentDeviceState === 'mobile') ? 'ipad' : 'mobile';
        morphToDevice(nextDevice, false);
    }, 4500);
}

function initializeDevice3DTilt() {
    // Disable on mobile/touch screens
    if (window.innerWidth <= 768 || ('ontouchstart' in window)) return;

    const stage = document.getElementById('device-3d-stage');
    const chassis = document.getElementById('morph-device-chassis');
    const floatCards = document.querySelectorAll('.floating-3d-card');

    if (!stage || !chassis) return;

    stage.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -9;
        const rotateY = ((x - centerX) / centerX) * 11;

        chassis.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        floatCards.forEach((card, idx) => {
            const factor = (idx + 1) * 1.3;
            card.style.transform = `translateZ(${55 + idx * 15}px) rotateX(${rotateX * factor}deg) rotateY(${rotateY * factor}deg)`;
        });
    });

    stage.addEventListener('mouseleave', () => {
        chassis.style.transform = `rotateX(0deg) rotateY(0deg)`;
        floatCards.forEach((card, idx) => {
            card.style.transform = `translateZ(${45 + idx * 15}px) rotateX(0deg) rotateY(0deg)`;
        });
    });
}

// Buildora Floating WhatsApp Support Widget Injection
(function() {
    function injectWhatsAppWidget() {
        if (document.getElementById('whatsapp-support-widget')) return;

        // Create widget element
        const widget = document.createElement('a');
        widget.id = 'whatsapp-support-widget';
        
        // WhatsApp API configuration
        const phone = "201030263160";
        
        // Grab dynamic user details from localStorage if set
        const activeName = localStorage.getItem('active_user_name') || 'Guest';
        const activeEmail = localStorage.getItem('active_user_email') || 'Guest';
        
        const message = `اريد الدعم الفني للمساعدا\nاسم الاكونت: ${activeName}\nالاميل: ${activeEmail}`;
        const encodedMsg = encodeURIComponent(message);
        
        widget.href = `https://wa.me/${phone}?text=${encodedMsg}`;
        widget.target = '_blank';
        
        // Modern neomorphic floating widget styling
        widget.style.position = 'fixed';
        widget.style.bottom = '20px';
        widget.style.right = '20px';
        widget.style.zIndex = '999999';
        widget.style.display = 'flex';
        widget.style.alignItems = 'center';
        widget.style.gap = '8px';
        widget.style.padding = '10px 16px';
        widget.style.borderRadius = '50px';
        widget.style.backgroundColor = '#25D366'; // WhatsApp Green
        widget.style.color = '#FFFFFF';
        widget.style.textDecoration = 'none';
        widget.style.fontWeight = '700';
        widget.style.fontSize = '14px';
        widget.style.boxShadow = '0 8px 24px rgba(37, 211, 102, 0.4)';
        widget.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        widget.style.cursor = 'pointer';
        widget.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
        
        // Hover effects
        widget.onmouseover = function() {
            widget.style.transform = 'translateY(-4px) scale(1.03)';
            widget.style.boxShadow = '0 12px 28px rgba(37, 211, 102, 0.6)';
        };
        widget.onmouseout = function() {
            widget.style.transform = 'translateY(0) scale(1)';
            widget.style.boxShadow = '0 8px 24px rgba(37, 211, 102, 0.4)';
        };

        // WhatsApp Icon SVG & Support Label
        widget.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="display:block;">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.707 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>Support</span>
        `;
        
        document.body.appendChild(widget);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectWhatsAppWidget);
    } else {
        injectWhatsAppWidget();
    }
})();

// ==========================================================================
// FAQ Accordion Toggle Function (Luxury 2-Column Accordion)
// ==========================================================================
function toggleFaq(btn) {
    const card = btn.closest('.faq-card');
    if (!card) return;
    const isActive = card.classList.contains('active');
    
    // Close other faq cards in accordion
    document.querySelectorAll('.faq-card').forEach(el => {
        el.classList.remove('active');
    });

    if (!isActive) {
        card.classList.add('active');
    }
}
window.toggleFaq = toggleFaq;

// ==========================================================================
// Copy Support Email with Animated Feedback
// ==========================================================================
function copySupportEmail(container) {
    const email = 'support@buildora.com';
    const btn = container ? container.querySelector('.copy-email-btn') : null;
    const text = container ? container.querySelector('.copy-text') : null;
    const isAr = (localStorage.getItem('buildora_lang') || 'en') === 'ar';

    const showSuccess = () => {
        if (btn && text) {
            text.textContent = isAr ? 'تم النسخ! ✓' : 'Copied! ✓';
            btn.style.background = 'rgba(34, 197, 94, 0.2)';
            btn.style.borderColor = 'rgba(34, 197, 94, 0.5)';
            btn.style.color = '#34d399';
            setTimeout(() => {
                text.textContent = isAr ? 'نسخ' : 'Copy';
                btn.style.background = 'rgba(56, 189, 248, 0.15)';
                btn.style.borderColor = 'rgba(56, 189, 248, 0.35)';
                btn.style.color = '#38bdf8';
            }, 2000);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showSuccess).catch(() => {
            const ta = document.createElement('textarea');
            ta.value = email;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showSuccess();
        });
    } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showSuccess();
    }
}
window.copySupportEmail = copySupportEmail;



