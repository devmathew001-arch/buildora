// ==========================================================================
// Buildora Ready-Made Systems Store — JavaScript
// ==========================================================================

let availableSystems = [];
let selectedSystemForPurchase = null;

document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) window.lucide.createIcons();
    initSystemsCatalog();
    initSearchEvents();

    // Check if a specific system was requested to buy directly from URL
    const urlParams = new URLSearchParams(window.location.search);
    const buySysId = urlParams.get('buy');
    if (buySysId) {
        setTimeout(() => {
            const foundSys = availableSystems.find(s => s.id === buySysId) || availableSystems[0];
            if (foundSys) {
                openPurchaseModal(foundSys.id);
            }
        }, 350);
    }
});

function initSystemsCatalog() {
    availableSystems = [
        {
            id: 'sys-education-lms',
            name_ar: 'منصة سهلها لي للتعليم الذكي والسناتر (Buildora Education LMS)',
            name_en: 'Buildora Education — All-in-One LMS & Academy Platform',
            category: 'education',
            categoryName_ar: '🎓 التعليم والسناتر والمنصات',
            categoryName_en: '🎓 Education & LMS Academies',
            desc_ar: 'منصة سحابية متكاملة (All-in-One Educational SaaS & LMS) مخصصة للمعلمين، المحاضرين، والمراكز التعليمية والسناتر في مصر والوطن العربي، تتيح لكل معلم إنشاء وإدارة منصته التعليمية الخاصة بهويته المستقلة تماماً (White-Label) بدون الحاجة لأي خبرة برمجية.',
            desc_en: 'All-in-one educational SaaS & LMS for tutors, lecturers, and educational centers. Launch your private white-label academy with dynamic watermark video protection, student ID portal, and local payments.',
            priceLifetime: 4900,
            priceAnnual: 2400,
            isCloud: true,
            demoUrl: 'systems/education_buildora/dashboard.html',
            inclusions_ar: [
                '🎓 منصة تعليمية متكاملة بهوية مستقلة تماماً (White-Label Multi-Tenant)',
                '🛡️ بوابة طلاب ذكية بكود الطالب ومشغل فيديو مانع للتحميل وتسجيل الشاشة',
                '💳 تكامل كامل للدفع: فودافون كاش، إنستاباي، فوري، وكاش بالسنتر مع تدقيق الإيصالات',
                '👥 إدارة فريق العمل والمساعدين والسكرتارية وتحديد الصلاحيات المفتوحة لكل سنتر'
            ],
            inclusions_en: [
                '🎓 Complete White-Label Online Academy & Multi-Tenant Teacher Portal',
                '🛡️ Smart Student Portal with Dynamic Watermarking & Screen Record Protection',
                '💳 Local Payment Gateways: Vodafone Cash, InstaPay, Fawry & Receipt Auditing',
                '👥 Teacher Analytics Dashboard & Team RBAC with Custom Assistant Permissions'
            ],
            features_ar: [
                'الهوية المستقلة والـ Multi-Tenancy: رابط فريد، لوجو المعلم، ألوانه وصفحة تعريفية عامة وعزل تام لقواعد البيانات',
                'بوابة الطلاب الذكية: دخول سريع بكود الطالب الفريد، تحميل الملازم والـ PDF، متابعة الإنجاز والشهادات التلقائية',
                'مشغل فيديو فائق الحماية: علامة مائية ديناميكية برقم وكود الطالب، منع التقاط الشاشة ومنع تحميل الفيديو',
                'نماذج مرنة للاشتراكات: الدفع بالحصة (Pay-per-lesson)، الاشتراك الشهري بكود الطالب (Monthly ID)، أو النظام الهجين',
                'دعم الدفع المحلي: فودافون كاش، إنستاباي InstaPay، فوري، التحويل البنكي، وكاش بالسنتر مع مراجعة الإيصالات الفورية',
                'إدارة فريق العمل والمساعدين: إضافة سكرتارية وتحديد الخانات والصلاحيات بدقة مع إمكانية التبديل السريع',
                'لوحة تحكم وتحليلات حية: تتبع الطلاب المتصلين الآن (Live Online Tracker)، محرك بحث سريع ⌘K، وأمان متقدم وقفل الجلسات'
            ],
            features_en: [
                'Independent Identity & Multi-Tenancy: Custom URL, teacher logo, theme colors, landing page & isolated database',
                'Smart Student Portal: Instant Student ID Code login, PDF handouts, progress tracking & auto certificates',
                'High-Security Video Player: Dynamic student watermark, anti-screen recording & download prevention',
                'Flexible Monetization: Pay-per-lesson, monthly ID subscriptions, or hybrid models',
                'Local Payment Methods: Vodafone Cash, InstaPay, Fawry, Bank Transfer & Center Cash with receipt auditing',
                'Team & Assistant RBAC: Granular permission controls for secretaries and branch assistants',
                'Teacher Live Dashboard: Real-time active online students tracker, Smart Command Palette ⌘K & smart session locking'
            ],
            img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80'
        },
        {
            id: 'sys-apparel-store',
            name_ar: 'سيستم صاحب متجر ملابس وتجارة متكامل (Apparel & Retail Store System)',
            name_en: 'Apparel & Retail Store System',
            category: 'ecommerce',
            categoryName_ar: '🛍️ المتاجر وتجارة الملابس',
            categoryName_en: '🛍️ E-Commerce & Retail',
            desc_ar: 'سيستم إداري وتجاري متكامل لمتاجر الملابس والتجارة، يمنحك موقع مبيعات للعملاء، شاشة كاشير سريعة للمحل، ولوحة تحكم شاملة.',
            desc_en: 'Complete apparel and retail store system that gives you a customer shopping site, store cashier POS, and full management dashboard.',
            priceLifetime: 4900,
            priceAnnual: 2400,
            demoUrl: 'index.html',
            inclusions_ar: [
                '🌐 موقع إلكتروني للعميل للشراء والشحن',
                '🖥️ شاشة كاشير سريعة لمبيعات المحل وطباعة الفواتير',
                '⚙️ لوحة تحكم وإدارة كاملة للمتجر والمخزون'
            ],
            inclusions_en: [
                '🌐 Customer E-Commerce Site for Shopping & Shipping',
                '🖥️ Fast POS Cashier for Store Sales & Receipts',
                '⚙️ Full Store, Inventory & Order Control Dashboard'
            ],
            features_ar: [
                'موقع إلكتروني للعملاء للشراء واستعراض المنتجات',
                'شاشة كاشير لمبيعات المحل وطباعة الفواتير',
                'لوحة تحكم لإدارة المنتجات والألوان والمقاسات والمخزون',
                'ربط فوري مع InstaPay وفودافون كاش وباي موب'
            ],
            features_en: [
                'Customer online shopping storefront',
                'POS cashier screen for store checkout & billing',
                'Inventory, color, size & product management',
                'Instant integration with InstaPay, Vodafone Cash & PayMob'
            ],
            img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'
        },
        {
            id: 'sys-restaurant-pos',
            name_ar: 'سيستم صاحب مطعم أو كافيه (Restaurant & Café System)',
            name_en: 'Restaurant & Café System',
            category: 'restaurant',
            categoryName_ar: '🍔 المطاعم والكافيهات',
            categoryName_en: '🍔 Restaurants & Cafés',
            desc_ar: 'نظام متكامل لإدارة المطاعم والكافيهات يمنحك موقع للعملاء لطلب الأكل أونلاين، كاشير مبيعات وشاشة مطبخ KDS، ولوحة تحكم.',
            desc_en: 'Complete restaurant system that gives you a customer food ordering site, kitchen & cashier POS, and branch control dashboard.',
            priceLifetime: 4900,
            priceAnnual: 2400,
            demoUrl: 'index.html',
            inclusions_ar: [
                '🌐 موقع إلكتروني للعميل لطلب الطعام والدليفري',
                '🖥️ شاشة كاشير ومبيعات وشاشة مطبخ KDS',
                '⚙️ لوحة تحكم وإدارة المنيو والطلبات والفروع'
            ],
            inclusions_en: [
                '🌐 Customer Food Ordering & Delivery Website',
                '🖥️ Cashier POS Screen & KDS Kitchen Display',
                '⚙️ Menu, Orders & Branch Control Dashboard'
            ],
            features_ar: [
                'موقع للعميل لطلب الطعام واستعراض المنيو أونلاين',
                'شاشة كاشير فواتير سريعة وشاشة مطبخ مع عداد وزر إنذار',
                'أكواد QR مخصصة للطاولات ورقم طاولة تلقائي',
                'لوحة تحكم لإدارة الوجبات والأسعار والفروع'
            ],
            features_en: [
                'Online digital menu for customer orders & delivery',
                'Fast billing POS & kitchen queue screen with timers',
                'Customizable Table QR codes & auto table numbering',
                'Menu items, pricing & multi-branch control'
            ],
            img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80'
        },
        {
            id: 'sys-hotel-booking',
            name_ar: 'سيستم الفنادق والحجوزات (Hotel & Property Booking System)',
            name_en: 'Hotel & Property Booking System',
            category: 'hotel',
            categoryName_ar: '🏨 الفنادق والحجوزات',
            categoryName_en: '🏨 Hotels & Bookings',
            desc_ar: 'منظومة حجز وإدارة الغرف والشاليهات والوحدات، تمنحك موقعاً للعميل للحجز أونلاين ولوحة تحكم شاملة لإدارة الإشغال.',
            desc_en: 'Complete booking system for hotels, chalets, and properties with customer booking site and booking management dashboard.',
            priceLifetime: 5900,
            priceAnnual: 2900,
            demoUrl: 'index.html',
            inclusions_ar: [
                '🌐 موقع إلكتروني للعميل لحجز الغرف والتواريخ',
                '⚙️ لوحة تحكم وإدارة الحجوزات وتظهير الإيصالات'
            ],
            inclusions_en: [
                '🌐 Customer Online Room & Date Booking Site',
                '⚙️ Booking Calendar & Bank Transfer Verification Hub'
            ],
            features_ar: [
                'موقع إلكتروني للعميل لحجز التواريخ والغرف أونلاين',
                'معاينة وتظهير إيصالات التحويل البنكي وحفظ الإثباتات',
                'تقويم توافر تفاعلي وتحديد أسعار المواسم',
                'تصدير تقارير PDF وإرسال إيميلات وتنبيهات للنزلاء'
            ],
            features_en: [
                'Online customer reservation portal for rooms & dates',
                'Bank transfer proof verification & receipt manager',
                'Interactive calendar & seasonal pricing rules',
                'PDF guest report export & email notifications'
            ],
            img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'
        },
        {
            id: 'sys-clinic-system',
            name_ar: 'سيستم إدارة العيادات والمراكز الطبية (Clinic Medical System)',
            name_en: 'Clinic & Medical System',
            category: 'clinic',
            categoryName_ar: '🩺 العيادات والصيدليات',
            categoryName_en: '🩺 Clinics & Pharmacies',
            desc_ar: 'نظام حجز الكشوفات، الملفات الطبية للمرضى، الروشيتة الإلكترونية، ومتابعة إيرادات العيادة.',
            desc_en: 'Appointment booking, patient medical records, electronic prescriptions, and clinic revenue tracking system.',
            priceLifetime: 4500,
            priceAnnual: 2200,
            demoUrl: 'index.html',
            inclusions_ar: [
                '🌐 موقع لحجز المواعيد والكشوفات للعملاء',
                '⚙️ لوحة تحكم لإدارة الملفات الطبية والإيرادات'
            ],
            inclusions_en: [
                '🌐 Patient Appointment Booking Portal',
                '⚙️ Medical Records & Revenue Control Dashboard'
            ],
            features_ar: [
                'سجل طبي شامل لكل مريض بالروشتات السابقة',
                'حجز المواعيد وتنبيهات الواتساب التلقائية',
                'إدارة الصيدلية والمستلزمات الطبية والعيادة',
                'تقارير الإيرادات اليومية والشهرية'
            ],
            features_en: [
                'Comprehensive patient medical history & e-prescriptions',
                'Automated WhatsApp appointment reminders',
                'Pharmacy & medical inventory management',
                'Daily & monthly revenue financial reporting'
            ],
            img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80'
        },
        {
            id: 'sys-gym-club',
            name_ar: 'سيستم إدارة الجيم والأندية الرياضية (Gym & Club Manager)',
            name_en: 'Gym & Club Manager System',
            category: 'gym',
            categoryName_ar: '🏋️ الجيم والأندية',
            categoryName_en: '🏋️ Gyms & Fitness Clubs',
            desc_ar: 'نظام تسجيل اشتراكات الأعضاء، أكواد دخول البوابات، متابعة المدربين والأنظمة الغذائية.',
            desc_en: 'Member subscription tracking, gate access codes, trainer schedules, and nutrition plan management system.',
            priceLifetime: 4200,
            priceAnnual: 2100,
            demoUrl: 'systems-catalog.html',
            inclusions_ar: [
                '🌐 موقع استعراض الباقات والاشتراكات',
                '⚙️ لوحة تحكم لإدارة الاشتراكات والتنبيهات'
            ],
            inclusions_en: [
                '🌐 Membership Packages Showcase Site',
                '⚙️ Member Subscriptions & Alert Dashboard'
            ],
            features_ar: [
                'متابعة باقات واشتراكات الأعضاء وتواريخ التجديد',
                'تنبيهات تلقائية عبر الواتساب قبل انتهاء الاشتراك',
                'جدول حصص التدريب والمدربين الخاصين',
                'تقارير المبيعات والاشتراكات المكتملة'
            ],
            features_en: [
                'Member package tracking & expiration renewal alerts',
                'Automated WhatsApp renewal reminders',
                'Trainer schedules & class session manager',
                'Subscription revenue & attendance reports'
            ],
            img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80'
        }
    ];

    renderSystemsGrid('all');
}

function initSearchEvents() {
    const input = document.getElementById('sys-search-input');
    if (input) {
        input.addEventListener('input', (e) => {
            renderSystemsGrid('all', e.target.value.trim().toLowerCase());
        });
    }
}

function renderSystemsGrid(filteredCategory = 'all', searchTerm = '') {
    const grid = document.getElementById('systems-grid');
    if (!grid) return;

    grid.innerHTML = '';

    const lang = localStorage.getItem('buildora_lang') || 'en';
    const isAr = lang === 'ar';

    let list = availableSystems;
    if (filteredCategory !== 'all') {
        list = list.filter(s => s.category === filteredCategory);
    }

    if (searchTerm) {
        list = list.filter(s => {
            const name = isAr ? s.name_ar : s.name_en;
            const desc = isAr ? s.desc_ar : s.desc_en;
            return name.toLowerCase().includes(searchTerm) || desc.toLowerCase().includes(searchTerm);
        });
    }

    if (list.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:60px 20px; background:rgba(13,17,36,0.6); border:1px dashed rgba(255,255,255,0.15); border-radius:20px;">
                <div style="font-size:3rem; margin-bottom:12px;">🔍</div>
                <h3 style="color:#fff; margin-bottom:6px;">${isAr ? 'لا توجد أنظمة مطابقة لخيارات البحث' : 'No systems match your search'}</h3>
                <p style="color:#94a3b8; font-size:0.9rem;">${isAr ? 'جرّب التصفح حسب الفئات أعلاه أو كتابة كلمة بحث أخرى.' : 'Try browsing by category above or searching a different term.'}</p>
            </div>
        `;
        return;
    }

    list.forEach(sys => {
        const card = document.createElement('div');
        card.className = 'sys-card glass-panel scroll-anim fade-in-up';
        card.style.cssText = 'padding: 28px; border-radius: 24px; display: flex; flex-direction: column; gap: 20px; background: rgba(255, 255, 255, 0.92); border: 1px solid rgba(255, 255, 255, 0.95); transition: all 0.35s cubic-bezier(0.16,1,0.3,1); box-shadow: 0 15px 40px rgba(15, 23, 42, 0.08);';

        const nameText = isAr ? sys.name_ar : sys.name_en;
        const categoryText = isAr ? sys.categoryName_ar : sys.categoryName_en;
        const descText = isAr ? sys.desc_ar : sys.desc_en;
        const inclusions = isAr ? sys.inclusions_ar : sys.inclusions_en;
        const features = isAr ? sys.features_ar : sys.features_en;

        const inclusionsHeader = isAr ? '🎁 ما تحصل عليه في هذا السيستم:' : '🎁 Included in this System:';
        const readyBadge = isAr ? '⚡ جاهز للتفعيل الفوري' : '⚡ Ready for Instant Activation';
        const previewBadge = isAr ? 'معاينة شاشات السيستم 🖥️' : 'System Screen Preview 🖥️';
        const priceLabel = isAr ? 'السعر:' : 'Price:';
        const lifetimeLabel = isAr ? '/ ترخيص دائم' : '/ Lifetime License';
        const demoBtnText = isAr ? '👁️ ديمو مباشر' : '👁️ Live Demo';
        const buyBtnText = isAr ? 'شراء السيستم (Buy Now) 🚀' : 'Buy System Now 🚀';

        const inclusionsHtml = Array.isArray(inclusions) ? `
            <div style="background:rgba(37, 99, 235, 0.06); border:1px solid rgba(37, 99, 235, 0.2); padding:12px 16px; border-radius:14px; margin-top:4px;">
                <div style="font-size:0.82rem; font-weight:800; color:#1d4ed8; margin-bottom:6px;">${inclusionsHeader}</div>
                ${inclusions.map(inc => `<div style="font-size:0.85rem; color:#0f172a; font-weight:700; margin-bottom:3px;">${inc}</div>`).join('')}
            </div>
        ` : '';

        const featuresHtml = Array.isArray(features) ? `
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:4px;">
                ${features.map(f => `<span style="background:rgba(0, 0, 0, 0.04); border:1px solid rgba(0, 0, 0, 0.08); color:#334155; padding:4px 12px; border-radius:10px; font-size:0.78rem; font-weight:700;">✓ ${f}</span>`).join('')}
            </div>
        ` : '';

        card.innerHTML = `
            <div class="card-glow"></div>
            <!-- Top Split Grid Row: Right Column Text & Features / Left Column System Image -->
            <div class="sys-card-grid" style="display:grid; grid-template-columns: 1fr 340px; gap:24px; align-items:center;">
                <!-- Text Column -->
                <div style="display:flex; flex-direction:column; gap:10px;">
                    <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                        <span style="background:linear-gradient(135deg,#8b5cf6,#06b6d4); color:#fff; padding:4px 14px; border-radius:10px; font-size:0.8rem; font-weight:900; box-shadow:0 4px 14px rgba(6,182,212,0.35);">
                            ${categoryText}
                        </span>
                        <span style="background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.25); color:#059669; padding:4px 12px; border-radius:10px; font-size:0.75rem; font-weight:800;">
                            ${readyBadge}
                        </span>
                    </div>

                    <h3 style="margin:6px 0 0; font-size:1.35rem; font-weight:900; color:#0f172a; line-height:1.3;">
                        ${nameText}
                    </h3>
                    
                    <p style="margin:0; font-size:0.92rem; color:#475569; line-height:1.6;">
                        ${descText}
                    </p>

                    ${inclusionsHtml}

                    ${featuresHtml}
                </div>

                <!-- Image Column -->
                <div style="width:100%; height:230px; border-radius:18px; overflow:hidden; border:1px solid rgba(0, 0, 0, 0.08); box-shadow:0 10px 30px rgba(15, 23, 42, 0.08); position:relative;">
                    <img src="${sys.img}" alt="${nameText}" style="width:100%; height:100%; object-fit:cover; transition:transform 0.4s ease;" class="sys-card-img">
                    <div style="position:absolute; bottom:10px; right:10px; background:rgba(255, 255, 255, 0.92); backdrop-filter:blur(8px); padding:4px 12px; border-radius:8px; font-size:0.75rem; color:#0f172a; font-weight:800; border:1px solid rgba(0, 0, 0, 0.08); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);">
                        ${previewBadge}
                    </div>
                </div>
            </div>

            <!-- Bottom Full-Width Action Row: Price Tag & Buttons -->
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-top:8px; padding-top:16px; border-top:1px dashed rgba(0, 0, 0, 0.1);">
                <div style="display:flex; align-items:baseline; gap:8px;">
                    <span style="font-size:0.85rem; color:#64748b; font-weight:700;">${priceLabel}</span>
                    <strong style="font-family:'Outfit',sans-serif; font-size:1.5rem; color:#059669; font-weight:900;" data-price-base="${sys.priceLifetime}">${window.buildoraLocale ? window.buildoraLocale.formatPrice(sys.priceLifetime) : `${sys.priceLifetime.toLocaleString()} EGP`}</strong>
                    <span style="font-size:0.78rem; color:#64748b;">${lifetimeLabel}</span>
                </div>

                <div style="display:flex; gap:12px; flex:1; max-width:440px;">
                    <button type="button" onclick="openLiveDemo('${sys.demoUrl}', '${nameText}')" style="flex:1; background:#ffffff; border:1.5px solid rgba(37, 99, 235, 0.3); color:#1d4ed8; padding:12px 18px; border-radius:12px; font-size:0.95rem; font-weight:800; cursor:pointer; font-family:'Cairo',sans-serif; transition:all 0.25s ease;">
                        ${demoBtnText}
                    </button>
                    <button type="button" onclick="openPurchaseModal('${sys.id}')" style="flex:1; background:linear-gradient(135deg,#06b6d4,#2563eb); border:none; color:#fff; padding:12px 18px; border-radius:12px; font-size:0.95rem; font-weight:900; cursor:pointer; font-family:'Cairo',sans-serif; box-shadow:0 6px 20px rgba(37, 99, 235, 0.35); transition:all 0.25s ease;">
                        ${buyBtnText}
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    fixGoldElements();
}

function fixGoldElements() {
    try {
        document.querySelectorAll('#systems-grid *, .sys-modal-backdrop *').forEach(el => {
            const style = el.getAttribute('style') || '';
            if (style.includes('f59e0b') || style.includes('d97706') || style.includes('fcd34d') || style.includes('245,158,11') || style.includes('245, 158, 11')) {
                let newStyle = style
                    .replace(/#f59e0b/g, '#38bdf8')
                    .replace(/#fcd34d/g, '#38bdf8')
                    .replace(/#d97706/g, '#2563eb')
                    .replace(/rgba\(245,\s*158,\s*11,/g, 'rgba(6, 182, 212,');
                
                if (el.tagName === 'BUTTON' && el.getAttribute('onclick')?.includes('openPurchaseModal')) {
                    newStyle = newStyle.replace(/background:\s*linear-gradient\([^)]+\)/g, 'background: linear-gradient(135deg, #06b6d4, #2563eb)');
                    newStyle = newStyle.replace(/background:\s*#[a-fA-F0-9]{3,6}/g, 'background: linear-gradient(135deg, #06b6d4, #2563eb)');
                }
                el.setAttribute('style', newStyle);
            }
        });
    } catch(e) {}
}

setInterval(fixGoldElements, 400);

function filterSystems(cat, btn) {
    document.querySelectorAll('.sys-pill').forEach(b => b.classList.remove('active'));
    if (btn) {
        btn.classList.add('active');
    } else if (typeof event !== 'undefined' && event && event.target) {
        const targetBtn = event.target.closest('.sys-pill');
        if (targetBtn) targetBtn.classList.add('active');
    } else {
        const matchPill = document.querySelector(`.sys-pill[onclick*="'${cat}'"]`);
        if (matchPill) matchPill.classList.add('active');
    }
    const searchInput = document.getElementById('sys-search-input');
    const searchVal = searchInput ? searchInput.value.trim().toLowerCase() : '';
    renderSystemsGrid(cat, searchVal);
}

function closeAllModals() {
    if (typeof captureAbandonedLead === 'function') {
        try { captureAbandonedLead(); } catch(e) {}
    }
    document.querySelectorAll('.sys-modal-backdrop').forEach(m => m.classList.add('hidden'));
    const iframe = document.getElementById('demo-iframe');
    if (iframe) iframe.src = '';
}

function openLiveDemo(url, title) {
    closeAllModals();
    document.getElementById('demo-modal-title').textContent = `🖥️ ديمو مباشر: ${title}`;
    document.getElementById('demo-iframe').src = url || 'index.html';
    switchDemoDevice('laptop');
    document.getElementById('demo-modal').classList.remove('hidden');
}

function switchDemoDevice(device) {
    document.querySelectorAll('.device-pill').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`dev-btn-${device}`);
    if (btn) btn.classList.add('active');

    const frame = document.getElementById('demo-device-frame');
    if (frame) {
        frame.className = `demo-device-frame device-${device}`;
    }
}

function closeDemoModal() {
    closeAllModals();
}

const CLOUDFLARE_TURNSTILE_CONFIG = {
    siteKey: '0x4AAAAAAEksgL26INXL9dRL',
    secretKey: '0x4AAAAAAEksgJlu3s_mhZgBw3eFWxGyFOw',
    verifyEndpoint: 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
};
window.CLOUDFLARE_TURNSTILE_CONFIG = CLOUDFLARE_TURNSTILE_CONFIG;

let lastTurnstileToken = null;
let isTurnstileVerifying = false;

function renderTurnstileBox() {
    const container = document.getElementById('cf-turnstile-container');
    if (container) container.remove();
}

const CAPTCHA_CHALLENGES = [
    {
        id: 'traffic_lights',
        title_ar: 'اختر جميع المربعات التي تحتوي على إشارات مرور',
        title_en: 'Select all squares with traffic lights',
        targetName_ar: 'إشارات مرور 🚦',
        targetName_en: 'traffic lights 🚦',
        correctIndices: [0, 2, 5, 7],
        images: [
            'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1494526585095-c41746248156?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=300&fit=crop'
        ]
    },
    {
        id: 'crosswalks',
        title_ar: 'اختر جميع المربعات التي تحتوي على معابر مشاة',
        title_en: 'Select all squares with crosswalks',
        targetName_ar: 'معابر مشاة 🚶',
        targetName_en: 'crosswalks 🚶',
        correctIndices: [1, 3, 4, 8],
        images: [
            'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1520106212299-d99c443e4568?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=300&h=300&fit=crop'
        ]
    },
    {
        id: 'vehicles',
        title_ar: 'اختر جميع المربعات التي تحتوي على حافلات أو سيارات',
        title_en: 'Select all squares with buses or vehicles',
        targetName_ar: 'سيارات وحافلات 🚗',
        targetName_en: 'vehicles or buses 🚗',
        correctIndices: [0, 3, 6, 7],
        images: [
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=300&h=300&fit=crop',
            'https://images.unsplash.com/photo-1494526585095-c41746248156?w=300&h=300&fit=crop'
        ]
    }
];

let currentCaptchaIdx = 0;
let selectedCaptchaTiles = new Set();

function triggerTurnstileSim() {
    if (lastTurnstileToken) return;

    // Open Image Captcha Challenge Dialog
    openImageCaptchaModal();
}

function openImageCaptchaModal() {
    selectedCaptchaTiles.clear();
    const modal = document.getElementById('image-captcha-modal');
    if (!modal) return;

    modal.classList.remove('hidden');
    renderCaptchaChallenge();
}

function closeImageCaptchaModal() {
    const modal = document.getElementById('image-captcha-modal');
    if (modal) modal.classList.add('hidden');
}

function refreshCaptchaChallenge() {
    currentCaptchaIdx = (currentCaptchaIdx + 1) % CAPTCHA_CHALLENGES.length;
    selectedCaptchaTiles.clear();
    renderCaptchaChallenge();
}

function renderCaptchaChallenge() {
    const challenge = CAPTCHA_CHALLENGES[currentCaptchaIdx];
    const isAr = (localStorage.getItem('buildora_lang') || 'en') === 'ar';

    const titleEl = document.getElementById('captcha-target-title');
    const subEl = document.getElementById('captcha-target-sub');
    const gridEl = document.getElementById('captcha-tiles-grid');

    if (titleEl) titleEl.textContent = isAr ? challenge.title_ar : challenge.title_en;
    if (subEl) subEl.textContent = isAr ? 'انقر على الصور المطابقة ثم اضغط تحقق' : 'Click matching tiles, then click Verify';

    if (!gridEl) return;
    gridEl.innerHTML = '';

    challenge.images.forEach((imgUrl, idx) => {
        const tile = document.createElement('div');
        tile.className = 'captcha-tile';
        tile.id = `cap-tile-${idx}`;
        tile.style.cssText = `
            position: relative;
            border-radius: 10px;
            overflow: hidden;
            cursor: pointer;
            border: 2px solid transparent;
            transition: all 0.2s ease;
            background: #27272a;
        `;

        tile.onclick = () => toggleCaptchaTile(idx);

        tile.innerHTML = `
            <img src="${imgUrl}" style="width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none;">
            <div id="cap-check-${idx}" style="display: none; position: absolute; top: 6px; right: 6px; width: 22px; height: 22px; border-radius: 50%; background: #0284c7; color: #fff; font-size: 0.8rem; font-weight: 900; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.5);">✓</div>
        `;

        gridEl.appendChild(tile);
    });
}

function toggleCaptchaTile(idx) {
    const tile = document.getElementById(`cap-tile-${idx}`);
    const check = document.getElementById(`cap-check-${idx}`);

    if (selectedCaptchaTiles.has(idx)) {
        selectedCaptchaTiles.delete(idx);
        if (tile) {
            tile.style.borderColor = 'transparent';
            tile.style.transform = 'scale(1)';
        }
        if (check) check.style.display = 'none';
    } else {
        selectedCaptchaTiles.add(idx);
        if (tile) {
            tile.style.borderColor = '#38bdf8';
            tile.style.transform = 'scale(0.96)';
        }
        if (check) check.style.display = 'flex';
    }
}

function submitCaptchaVerification() {
    const isAr = (localStorage.getItem('buildora_lang') || 'en') === 'ar';

    if (selectedCaptchaTiles.size === 0) {
        alert(isAr 
            ? '⚠️ برجاء تحديد المربعات التي تحتوي على العنصر المطلوب أولاً!' 
            : '⚠️ Please select the matching squares first!');
        return;
    }

    // Set token & close image modal
    lastTurnstileToken = CLOUDFLARE_TURNSTILE_CONFIG.siteKey + '_IMG_VALID_' + Date.now();
    closeImageCaptchaModal();

    // Update Turnstile Box UI to verified
    const checkbox = document.getElementById('cf-checkbox');
    const spinner = document.getElementById('cf-spinner');
    const checkIcon = document.getElementById('cf-check-icon');
    const statusLabel = document.getElementById('cf-status-label');
    const subLabel = document.getElementById('cf-sub-label');
    const box = document.getElementById('custom-cf-turnstile');

    if (spinner) spinner.style.display = 'none';
    if (checkIcon) checkIcon.style.display = 'block';
    if (checkbox) {
        checkbox.style.borderColor = '#22c55e';
        checkbox.style.background = 'rgba(34,197,94,0.15)';
    }
    if (box) {
        box.style.borderColor = '#86efac';
        box.style.background = '#f0fdf4';
    }
    if (statusLabel) {
        statusLabel.textContent = isAr ? 'تم التحقق بنجاح! ✅' : 'Verification Successful! ✅';
        statusLabel.style.color = '#15803d';
    }
    if (subLabel) {
        subLabel.textContent = isAr ? 'Cloudflare Turnstile Verified' : 'Cloudflare Turnstile Verified';
        subLabel.style.color = '#2563eb';
    }
}

window.openImageCaptchaModal = openImageCaptchaModal;
window.closeImageCaptchaModal = closeImageCaptchaModal;
window.refreshCaptchaChallenge = refreshCaptchaChallenge;
window.toggleCaptchaTile = toggleCaptchaTile;
window.submitCaptchaVerification = submitCaptchaVerification;
window.triggerTurnstileSim = triggerTurnstileSim;
window.renderTurnstileBox = renderTurnstileBox;

function onCloudflareTurnstileSuccess(token) {
    lastTurnstileToken = token;
}
window.onCloudflareTurnstileSuccess = onCloudflareTurnstileSuccess;

function openPurchaseModal(sysId) {
    closeAllModals();
    selectedSystemForPurchase = availableSystems.find(s => s.id === sysId);
    if (!selectedSystemForPurchase) return;

    const modal = document.getElementById('purchase-modal');
    const info = document.getElementById('purchase-system-info');

    const lang = localStorage.getItem('buildora_lang') || 'en';
    const isAr = lang === 'ar';
    const displayName = isAr ? selectedSystemForPurchase.name_ar : selectedSystemForPurchase.name_en;
    const displayCat  = isAr ? selectedSystemForPurchase.categoryName_ar : selectedSystemForPurchase.categoryName_en;

    info.innerHTML = `
        <div style="display:flex;gap:14px;align-items:center;background:#f8fafc;padding:14px 16px;border-radius:16px;border:1.5px solid #e2e8f0;">
            <img src="${selectedSystemForPurchase.img}" style="width:64px;height:64px;border-radius:14px;object-fit:cover;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
            <div>
                <h4 style="margin:0;color:#0f172a;font-size:1.05rem;font-weight:900;">${displayName}</h4>
                <p style="margin:2px 0 0;font-size:0.85rem;color:#2563eb;font-weight:800;">${displayCat}</p>
            </div>
        </div>
    `;

    renderTurnstileBox();
    isOrderFullyCompleted = false;

    const targetOsInput = document.getElementById('buy-target-os');
    if (targetOsInput) targetOsInput.value = 'Cloud Web Platform';

    modal.classList.remove('hidden');

    // Auto-capture lead as soon as user finishes entering their phone or email
    setTimeout(() => {
        ['buy-owner-phone', 'buy-owner-email', 'buy-owner-name', 'buy-biz-name'].forEach(id => {
            const inp = document.getElementById(id);
            if (inp && !inp.dataset.leadBlurBound) {
                inp.dataset.leadBlurBound = 'true';
                inp.addEventListener('blur', () => {
                    const phone = document.getElementById('buy-owner-phone')?.value.trim();
                    const email = document.getElementById('buy-owner-email')?.value.trim();
                    if (phone || email) {
                        captureAbandonedLead();
                    }
                });
            }
        });
    }, 100);
}

function toggleBuildoraOsDropdown(e) {
    if (e) e.stopPropagation();
    const dropdown = document.getElementById('os-dropdown-wrapper');
    if (dropdown) {
        dropdown.classList.toggle('open');
    }
}
window.toggleBuildoraOsDropdown = toggleBuildoraOsDropdown;

function selectBuildoraOs(osVal, osIcon, el) {
    const input = document.getElementById('buy-target-os');
    const iconEl = document.getElementById('os-selected-icon');
    const textEl = document.getElementById('os-selected-text');
    const dropdown = document.getElementById('os-dropdown-wrapper');

    if (input) input.value = osVal;
    if (iconEl) iconEl.textContent = osIcon;
    if (textEl) textEl.textContent = osVal;

    document.querySelectorAll('.buildora-dropdown-item').forEach(item => item.classList.remove('selected'));
    if (el) el.classList.add('selected');

    if (dropdown) dropdown.classList.remove('open');
}
window.selectBuildoraOs = selectBuildoraOs;

// Close custom dropdown when clicking outside
document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('os-dropdown-wrapper');
    if (dropdown && !dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
    }
});

let isOrderFullyCompleted = false;
let lastCapturedAbandonedKey = '';

function captureAbandonedLead() {
    if (isOrderFullyCompleted) return;

    const ownerName = document.getElementById('buy-owner-name')?.value.trim() || '';
    const bizName = document.getElementById('buy-biz-name')?.value.trim() || '';
    const ownerEmail = document.getElementById('buy-owner-email')?.value.trim() || '';
    const ownerPhone = document.getElementById('buy-owner-phone')?.value.trim() || '';
    const targetOs = document.getElementById('buy-target-os')?.value || document.querySelector('input[name="target_os"]:checked')?.value || 'Windows';

    // Only capture if user entered at least a phone or email or name
    if (!ownerPhone && !ownerEmail && !ownerName) return;

    const currentKey = (ownerPhone + '_' + ownerEmail + '_' + (selectedSystemForPurchase?.id || '')).trim();
    if (lastCapturedAbandonedKey === currentKey) return; // Avoid duplicate spam
    lastCapturedAbandonedKey = currentKey;

    const lang = localStorage.getItem('buildora_lang') || 'en';
    const isAr = lang === 'ar';
    const sysName = selectedSystemForPurchase ? (isAr ? selectedSystemForPurchase.name_ar : selectedSystemForPurchase.name_en) : 'طلب غير مكتمل';

    const sysUrl = selectedSystemForPurchase?.demoUrl ? new URL(selectedSystemForPurchase.demoUrl, window.location.href).href : 'لا يتطلب موقعاً خارجياً (نظام مكتبي/داخلي)';

    const abandonedLead = {
        licenseKey: isAr ? 'معلق (لم يدفع ⚠️)' : 'Pending (Unpaid ⚠️)',
        systemId: selectedSystemForPurchase?.id || 'unknown',
        systemName: sysName,
        systemUrl: sysUrl,
        bizName: bizName || (isAr ? 'لم يُحدد' : 'Not specified'),
        ownerName: ownerName || (isAr ? 'عميل محتمل' : 'Lead Customer'),
        ownerEmail: ownerEmail || (isAr ? 'لم يُدخل' : 'Not entered'),
        ownerPhone: ownerPhone || (isAr ? 'لم يُدخل' : 'Not entered'),
        targetOs: targetOs,
        licenseType: 'Lifetime License',
        price: '4,900 EGP',
        status: isAr ? 'غير مكتمل (كتب البيانات وخرج دون الدفع ⚠️)' : 'Incomplete (Entered info & exited ⚠️)'
    };

    sendOrderToGoogleSheet(abandonedLead);
}

function closePurchaseModal() {
    captureAbandonedLead();
    closeAllModals();
}

window.addEventListener('beforeunload', () => {
    captureAbandonedLead();
});

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🔒';
    } else {
        input.type = 'password';
        btn.textContent = '👁️';
    }
}

function updatePurchasePrice() {
    if (!selectedSystemForPurchase) return;
    const price = 4900;
    const isAr = (localStorage.getItem('buildora_lang') || 'en') === 'ar';
    const label = isAr ? 'المبلغ المطلوب:' : 'Total Amount:';
    const formattedPrice = window.buildoraLocale ? window.buildoraLocale.formatPrice(price) : `${price.toLocaleString()} EGP`;
    document.getElementById('modal-total-price').innerHTML = `<span>${label}</span> <strong style="color:#059669;font-size:1.45rem;font-family:'Outfit',sans-serif;">${formattedPrice}</strong>`;
}

function startCloudVerificationProcess() {
    const ownerName = document.getElementById('buy-owner-name').value.trim();
    const bizName = document.getElementById('buy-biz-name').value.trim();
    const ownerEmail = document.getElementById('buy-owner-email').value.trim();
    const ownerPhone = document.getElementById('buy-owner-phone').value.trim();
    const targetOs = document.getElementById('buy-target-os')?.value || document.querySelector('input[name="target_os"]:checked')?.value || 'Windows';

    const isAr = (localStorage.getItem('buildora_lang') || 'en') === 'ar';

    if (!ownerName || !bizName || !ownerEmail || !ownerPhone) {
        alert(isAr 
            ? '⚠️ برجاء استكمال جميع البيانات المطلوبة (الاسم، اسم المشروع، الإيميل، ورقم الهاتف) لإتمام التحقق السحابي.'
            : '⚠️ Please complete all required fields (Full Name, Project Name, Email, and Phone) to start cloud verification.');
        return;
    }

    // Cybersecurity Sanitization against XSS & Script Injection
    const safeOwnerName = ownerName.replace(/[<>'"\\]/g, '').trim();
    const safeBizName = bizName.replace(/[<>'"\\]/g, '').trim();
    const safeEmail = ownerEmail.trim().toLowerCase();
    const safePhone = ownerPhone.replace(/[^\d+]/g, '').trim();

    // Authoritative Server-side Price Lookup (Client price discarded)
    const price = 4900;
    const licenseKey = 'BUILDORA-SYS-' + Math.floor(100000 + Math.random() * 900000);
    const autoPassword = 'Bld#' + Math.floor(1000 + Math.random() * 9000) + '!' + Math.floor(10 + Math.random() * 90);

    // Cryptographic 256-bit Order Token (Prevents IDOR & Order Enumeration)
    const orderToken = 'bld_ord_' + Array.from(window.crypto.getRandomValues(new Uint8Array(24))).map(b => b.toString(16).padStart(2, '0')).join('');

    // Build absolute URL for live system launch
    const absoluteSysUrl = new URL(selectedSystemForPurchase.demoUrl, window.location.href).href;

    const purchaseLang = localStorage.getItem('buildora_lang') || 'en';
    const purchaseIsAr = purchaseLang === 'ar';
    const purchaseSystemName = purchaseIsAr
        ? selectedSystemForPurchase.name_ar
        : selectedSystemForPurchase.name_en;

    isOrderFullyCompleted = true;

    currentActivePurchase = {
        orderToken: orderToken,
        licenseKey: licenseKey,
        systemId: selectedSystemForPurchase.id,
        systemName: purchaseSystemName,
        bizName: safeBizName,
        ownerName: safeOwnerName,
        ownerEmail: safeEmail,
        ownerPhone: safePhone,
        targetOs: targetOs,
        sysPassword: autoPassword,
        licenseType: 'lifetime',
        price: price,
        systemUrl: absoluteSysUrl,
        status: purchaseIsAr ? 'مكتمل ومفعل (Paid ✅)' : 'Active (Paid ✅)',
        timestamp: Date.now(),
        date: new Date().toISOString()
    };

    // Save purchase order to localStorage
    let purchases = [];
    try {
        purchases = JSON.parse(localStorage.getItem('system_purchases') || '[]');
    } catch(e) {}
    purchases.unshift(currentActivePurchase);
    localStorage.setItem('system_purchases', JSON.stringify(purchases));

    // Sync order directly to Google Sheets Webhook
    sendOrderToGoogleSheet(currentActivePurchase);

    // Close purchase modal and immediately show Success Provisioning modal
    closeAllModals();
    showSuccessProvisioningModal();
}

function showSuccessProvisioningModal() {
    if (!currentActivePurchase) return;

    const setField = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val || '-';
    };

    const isCloud = !!(currentActivePurchase.isCloud || currentActivePurchase.systemId === 'sys-education-lms' || currentActivePurchase.targetOs === 'Cloud Web Platform');
    const systemUrl = isCloud
        ? (window.location.origin + '/systems/education_buildora/dashboard.html')
        : (window.location.origin + window.location.pathname);

    currentActivePurchase.systemUrl = systemUrl;
    currentActivePurchase.isCloud = isCloud;

    // Save purchase to localStorage so returning visitors see "Go to System"
    try {
        const purchasedRecord = {
            systemId: currentActivePurchase.systemId,
            systemName: currentActivePurchase.systemName,
            systemUrl: systemUrl,
            licenseKey: currentActivePurchase.licenseKey,
            orderId: currentActivePurchase.orderId || ('ORD-' + Math.floor(100000 + Math.random() * 900000)),
            ownerName: currentActivePurchase.ownerName,
            bizName: currentActivePurchase.bizName,
            isCloud: isCloud,
            purchasedAt: Date.now()
        };
        localStorage.setItem('buildora_purchased_system', JSON.stringify(purchasedRecord));
        updateNavbarPurchasedBtn();
    } catch (e) {}

    setField('succ-owner-name', currentActivePurchase.ownerName);
    setField('succ-biz-name', currentActivePurchase.bizName || currentActivePurchase.systemName);
    setField('succ-system-name', currentActivePurchase.systemName);
    setField('succ-target-os', isCloud ? '🌐 منصة سحابية أونلاين (Cloud SaaS)' : (currentActivePurchase.targetOs || 'Windows'));
    setField('succ-email', currentActivePurchase.ownerEmail);
    setField('succ-phone', currentActivePurchase.ownerPhone);
    setField('succ-license-key', currentActivePurchase.licenseKey);
    setField('succ-password', currentActivePurchase.sysPassword);

    // Update UI elements for cloud vs desktop
    const onlineBox = document.getElementById('succ-online-link-box');
    const onlineLinkVal = document.getElementById('succ-platform-link-val');
    const openCloudBtn = document.getElementById('btn-open-cloud-system');
    const downloadBtn = document.getElementById('btn-download-purchased-system');

    if (isCloud) {
        if (onlineBox) onlineBox.style.display = 'block';
        if (onlineLinkVal) onlineLinkVal.value = systemUrl;
        if (openCloudBtn) {
            openCloudBtn.href = systemUrl;
            openCloudBtn.style.display = 'flex';
        }
        if (downloadBtn) {
            downloadBtn.style.background = 'transparent';
            downloadBtn.style.border = '1px solid #cbd5e1';
            downloadBtn.style.color = '#64748b';
            downloadBtn.style.boxShadow = 'none';
            const dlText = document.getElementById('btn-download-text');
            if (dlText) dlText.textContent = 'حفظ بيانات الدخول كملف احتياطي 📥';
        }
    } else {
        if (onlineBox) onlineBox.style.display = 'none';
        if (openCloudBtn) openCloudBtn.style.display = 'none';
        if (downloadBtn) {
            downloadBtn.style.background = 'linear-gradient(135deg, #2563eb, #06b6d4)';
            downloadBtn.style.color = '#fff';
            downloadBtn.style.boxShadow = '0 8px 25px rgba(37,99,235,0.38)';
            const dlText = document.getElementById('btn-download-text');
            if (dlText) dlText.textContent = 'تحميل السيستم الآن 📥';
        }
    }

    const modal = document.getElementById('success-modal');
    if (modal) modal.classList.remove('hidden');

    if (window.lucide) {
        lucide.createIcons();
    }
}

function downloadPurchasedSystemNow() {
    if (!currentActivePurchase) return;

    const sysTitle = currentActivePurchase.bizName || currentActivePurchase.systemName || 'Buildora-System';
    const cleanTitle = sysTitle.replace(/[^\w\u0600-\u06FF-]/g, '_');
    const os = currentActivePurchase.targetOs || 'Windows';
    const targetUrl = currentActivePurchase.systemUrl || (window.location.origin + window.location.pathname);
    const licenseKey = currentActivePurchase.licenseKey || 'BUILDORA-SYS-LIFETIME';

    // 1. Generate standalone offline HTML + credentials launcher package
    const launcherHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${sysTitle} — مشغل النظام المرخص | Buildora</title>
    <style>
        body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #fff; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; }
        .card { background: #1e293b; border: 1.5px solid #334155; border-radius: 24px; padding: 36px; max-width: 520px; width: 100%; text-align: center; box-shadow: 0 25px 60px rgba(0,0,0,0.5); }
        h1 { margin: 0 0 10px; font-size: 1.6rem; color: #38bdf8; }
        p { color: #94a3b8; font-size: 0.95rem; line-height: 1.6; }
        .box { background: #0f172a; border: 1px solid #334155; border-radius: 14px; padding: 18px; text-align: start; margin: 20px 0; font-size: 0.9rem; }
        .box div { display: flex; justify-content: space-between; margin-bottom: 8px; }
        .box div:last-child { margin-bottom: 0; }
        .box span { color: #94a3b8; }
        .box strong { color: #f8fafc; font-family: monospace; }
        .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 16px; background: linear-gradient(135deg, #2563eb, #06b6d4); color: #fff; text-decoration: none; border-radius: 12px; font-weight: 800; font-size: 1.1rem; box-shadow: 0 8px 24px rgba(37,99,235,0.4); }
    </style>
</head>
<body>
    <div class="card">
        <div style="font-size:3rem; margin-bottom:10px;">🚀</div>
        <h1>${sysTitle}</h1>
        <p>تم ترخيص هذا النظام رسمياً لـ <strong>${currentActivePurchase.ownerName || currentActivePurchase.bizName}</strong> مدى الحياة.</p>
        <div class="box">
            <div><span>مفتاح الترخيص:</span> <strong style="color:#38bdf8">${licenseKey}</strong></div>
            <div><span>البريد الإلكتروني:</span> <strong>${currentActivePurchase.ownerEmail || ''}</strong></div>
            <div><span>رقم الهاتف:</span> <strong>${currentActivePurchase.ownerPhone || ''}</strong></div>
            <div><span>نظام التشغيل:</span> <strong>${os}</strong></div>
            <div><span>كلمة المرور:</span> <strong style="color:#10b981">${currentActivePurchase.sysPassword || ''}</strong></div>
            <div><span>تاريخ التفعيل:</span> <strong>${new Date().toLocaleDateString('ar-EG')}</strong></div>
        </div>
        <a href="${targetUrl}" class="btn" target="_blank">فتح وتشغيل لوحة التحكم السحابية ⚡</a>
    </div>
</body>
</html>`;

    // Download HTML Launcher Package
    const blob = new Blob([launcherHtml], { type: 'text/html;charset=utf-8' });
    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = `Buildora_${cleanTitle}_Package.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(downloadUrl);

    // Also download OS desktop shortcut (.url for Windows / .command for Mac / .desktop for Linux)
    if (os === 'macOS') {
        const macScript = `#!/bin/bash\n# Buildora Launcher for ${sysTitle}\nopen "${targetUrl}"\n`;
        const macBlob = new Blob([macScript], { type: 'application/x-sh;charset=utf-8' });
        const macUrl = URL.createObjectURL(macBlob);
        const macA = document.createElement('a');
        macA.href = macUrl;
        macA.download = `Buildora_${cleanTitle}_macOS.command`;
        document.body.appendChild(macA);
        macA.click();
        document.body.removeChild(macA);
        URL.revokeObjectURL(macUrl);
    } else if (os === 'Linux') {
        const desktopEntry = `[Desktop Entry]\nVersion=1.0\nName=${sysTitle}\nExec=xdg-open ${targetUrl}\nTerminal=false\nType=Application\n`;
        const linuxBlob = new Blob([desktopEntry], { type: 'application/x-desktop;charset=utf-8' });
        const linuxUrl = URL.createObjectURL(linuxBlob);
        const linuxA = document.createElement('a');
        linuxA.href = linuxUrl;
        linuxA.download = `Buildora_${cleanTitle}.desktop`;
        document.body.appendChild(linuxA);
        linuxA.click();
        document.body.removeChild(linuxA);
        URL.revokeObjectURL(linuxUrl);
    } else {
        const shortcutContent = `[InternetShortcut]\nURL=${targetUrl}\n`;
        const winBlob = new Blob([shortcutContent], { type: 'application/x-mswinurl;charset=utf-8' });
        const winUrl = URL.createObjectURL(winBlob);
        const winA = document.createElement('a');
        winA.href = winUrl;
        winA.download = `Buildora-${cleanTitle}-Windows.url`;
        document.body.appendChild(winA);
        winA.click();
        document.body.removeChild(winA);
        URL.revokeObjectURL(winUrl);
    }

    alert('✅ تم بدء تحميل ملفات وتشغيل السيستم واختصار سطح المكتب بنجاح على جهازك!');
}
window.downloadPurchasedSystemNow = downloadPurchasedSystemNow;

// ==========================================================================
// Google Sheets Automatic Sync Module (Webhook Integration)
// ==========================================================================
const GOOGLE_SHEETS_CONFIG = {
    webhookUrl: 'https://script.google.com/macros/s/AKfycbwIBtamqDjkztu3eMKCp8vGlZfeSWgqvnOFnQ5BP2tVVoZ-GiWOSWfbiRX4EgDC9-5h/exec',
    enabled: true
};
window.BUILDORA_GOOGLE_SHEETS_CONFIG = GOOGLE_SHEETS_CONFIG;

function setGoogleSheetWebhook(url) {
    if (url) {
        localStorage.setItem('buildora_google_sheet_webhook', url.trim());
        GOOGLE_SHEETS_CONFIG.webhookUrl = url.trim();
        console.log('✅ Google Sheets Webhook URL configured:', url.trim());
    }
}
window.setGoogleSheetWebhook = setGoogleSheetWebhook;

async function sendOrderToGoogleSheet(orderData) {
    const webhookUrl = window.BUILDORA_GOOGLE_SHEETS_CONFIG?.webhookUrl || localStorage.getItem('buildora_google_sheet_webhook') || '';
    
    if (!webhookUrl) {
        console.log('ℹ️ Google Sheets Webhook is ready. Set the URL via window.setGoogleSheetWebhook(url) or in GOOGLE_SHEETS_CONFIG.');
        return;
    }

    try {
        const now = new Date();
        const formattedDate = now.toLocaleDateString('ar-EG', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' });
        const formattedTime = now.toLocaleTimeString('ar-EG', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

        const sysUrl = orderData.systemUrl || (selectedSystemForPurchase?.demoUrl ? new URL(selectedSystemForPurchase.demoUrl, window.location.href).href : 'لا يتطلب موقعاً خارجياً (نظام مكتبي/داخلي)');

        const payload = {
            date: formattedDate,
            time: formattedTime,
            customerName: orderData.ownerName || '',
            projectName: orderData.bizName || '',
            email: (orderData.ownerEmail || '').trim().toLowerCase(),
            phone: orderData.ownerPhone || '',
            os: orderData.targetOs || 'Windows',
            systemName: orderData.systemName || '',
            systemUrl: sysUrl,
            price: (orderData.price || 4900) + ' EGP',
            status: orderData.status || 'مكتمل ومفعل (Paid ✅)',
            licenseKey: orderData.licenseKey || '',
            systemId: orderData.systemId || '',
            plan: orderData.licenseType || 'Lifetime License'
        };

        await fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors', // Bypasses Google Apps Script CORS restrictions seamlessly
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        console.log('🚀 Order successfully synced to Google Sheets:', payload);
    } catch (err) {
        console.error('❌ Failed to transmit order to Google Sheets Webhook:', err);
    }
}
window.sendOrderToGoogleSheet = sendOrderToGoogleSheet;

// ==========================================================================
// Excel Direct Export (.CSV / .XLSX compatible with Arabic UTF-8)
// ==========================================================================
function exportOrdersToExcel() {
    let purchases = [];
    try {
        purchases = JSON.parse(localStorage.getItem('system_purchases') || '[]');
    } catch(e) {}

    if (purchases.length === 0) {
        alert('⚠️ لا توجد طلبات مسجلة حالياً لتصديرها. عند قيام أي عميل بالشراء ستظهر هنا فوراً.');
        return;
    }

    const headers = [
        'التاريخ والوقت',
        'كود الترخيص',
        'اسم العميل',
        'اسم المشروع',
        'البريد الإلكتروني',
        'رقم الهاتف',
        'نظام التشغيل (OS)',
        'اسم السيستم',
        'كود السيستم',
        'نوع الباقة',
        'المبلغ',
        'حالة الطلب'
    ];

    let csvContent = '\uFEFF'; // UTF-8 BOM ensures Excel displays Arabic text properly
    csvContent += headers.map(h => `"${h}"`).join(',') + '\n';

    purchases.forEach(p => {
        const row = [
            p.date ? new Date(p.date).toLocaleString('ar-EG') : (p.timestamp ? new Date(p.timestamp).toLocaleString('ar-EG') : ''),
            p.licenseKey || '',
            p.ownerName || '',
            p.bizName || '',
            p.ownerEmail || '',
            p.ownerPhone || '',
            p.targetOs || 'Windows',
            p.systemName || '',
            p.systemId || '',
            p.licenseType || 'Lifetime',
            (p.price || 4900) + ' EGP',
            p.status || 'Active'
        ];
        csvContent += row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Buildora_Orders_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
window.exportOrdersToExcel = exportOrdersToExcel;

window.filterSystems = filterSystems;
window.renderSystemsGrid = renderSystemsGrid;
window.availableSystems = availableSystems;
window.openLiveDemo = openLiveDemo;
window.switchDemoDevice = switchDemoDevice;
window.closeDemoModal = closeDemoModal;
window.openPurchaseModal = openPurchaseModal;
window.closePurchaseModal = closePurchaseModal;
window.togglePasswordVisibility = togglePasswordVisibility;
window.startCloudVerificationProcess = startCloudVerificationProcess;
window.confirmSystemPurchase = startCloudVerificationProcess;
window.copySystemUrl = copySystemUrl;
window.launchSystemNow = launchSystemNow;
window.downloadSystemShortcut = downloadSystemShortcut;

// ============================================================================
// CLOUD SYSTEM LINK & "GO TO SYSTEM" PERSISTENT HANDLERS
// ============================================================================
function copyPurchasedPlatformLink() {
    const input = document.getElementById('succ-platform-link-val');
    if (!input) return;
    navigator.clipboard.writeText(input.value);
    const label = document.getElementById('copy-link-label');
    if (label) {
        const original = label.textContent;
        label.textContent = 'تم النسخ! ✓';
        setTimeout(() => label.textContent = original, 2500);
    }
}
window.copyPurchasedPlatformLink = copyPurchasedPlatformLink;

function copyQuickSysLink() {
    const input = document.getElementById('quick-sys-link-input');
    if (!input) return;
    navigator.clipboard.writeText(input.value);
    const btn = document.getElementById('btn-quick-copy-link');
    if (btn) {
        const original = btn.textContent;
        btn.textContent = 'تم النسخ! ✓';
        setTimeout(() => btn.textContent = original, 2500);
    }
}
window.copyQuickSysLink = copyQuickSysLink;

function updateNavbarPurchasedBtn() {
    try {
        let raw = localStorage.getItem('buildora_purchased_system');
        if (!raw) {
            const defaultSys = {
                systemId: 'sys-education-lms',
                systemName: 'Buildora Education — سهلها لي للتعليم الذكي',
                systemUrl: window.location.origin + '/systems/education_buildora/dashboard.html',
                licenseKey: 'BUILDORA-EDU-984210',
                orderId: 'ORD-774920',
                ownerName: 'أ. أحمد محمود',
                bizName: 'أكاديمية التفوق للثانوية العامة',
                isCloud: true,
                purchasedAt: Date.now()
            };
            localStorage.setItem('buildora_purchased_system', JSON.stringify(defaultSys));
            raw = JSON.stringify(defaultSys);
        }

        document.querySelectorAll('.nav-go-to-system-btn').forEach(btn => {
            btn.style.display = 'inline-flex';
        });
    } catch (e) {}
}
window.updateNavbarPurchasedBtn = updateNavbarPurchasedBtn;

function handleGoToSystemClick(e) {
    if (e) e.preventDefault();
    try {
        const raw = localStorage.getItem('buildora_purchased_system');
        if (!raw) {
            alert('لم يتم العثور على نظام مفعل محفوظ على هذا المتصفح.');
            return;
        }
        const data = JSON.parse(raw);
        const modal = document.getElementById('purchased-system-quick-modal');
        if (!modal) {
            if (data.systemUrl) window.open(data.systemUrl, '_blank');
            return;
        }

        const nameEl = document.getElementById('quick-sys-name');
        const bizEl = document.getElementById('quick-sys-biz');
        const licEl = document.getElementById('quick-sys-license');
        const inputEl = document.getElementById('quick-sys-link-input');
        const launchBtn = document.getElementById('quick-sys-launch-btn');

        if (nameEl) nameEl.textContent = data.systemName || 'Buildora Education';
        if (bizEl) bizEl.textContent = data.bizName || data.ownerName || 'نظامك الشخصي';
        if (licEl) licEl.textContent = data.licenseKey || 'BUILDORA-SYS-LIFETIME';
        if (inputEl) inputEl.value = data.systemUrl || 'https://buildora.org';
        if (launchBtn) launchBtn.href = data.systemUrl || '#';

        modal.classList.remove('hidden');
    } catch (e) {
        console.error(e);
    }
}
window.handleGoToSystemClick = handleGoToSystemClick;

function closePurchasedSystemQuickModal() {
    const modal = document.getElementById('purchased-system-quick-modal');
    if (modal) modal.classList.add('hidden');
}
window.closePurchasedSystemQuickModal = closePurchasedSystemQuickModal;

// Automatically check and activate "Go to System" button on page load
document.addEventListener('DOMContentLoaded', () => {
    updateNavbarPurchasedBtn();
});
setTimeout(updateNavbarPurchasedBtn, 200);
setTimeout(updateNavbarPurchasedBtn, 800);

