/**
 * ==========================================================================
 * Sahlahaly — Centralized Country, Language & Currency Localization System
 * ==========================================================================
 */

const LOCALIZATION_STORAGE_KEYS = {
    COUNTRY: 'buildora_country',
    LANG: 'buildora_lang',
    CURRENCY: 'buildora_currency',
    ADMIN_CONFIG: 'buildora_admin_localization_config',
    DETECTION_DISMISSED: 'buildora_country_detection_dismissed'
};

// Default Master Countries Configuration
const DEFAULT_COUNTRIES = {
    EG: {
        id: 'EG',
        name_en: 'Egypt',
        name_ar: 'مصر',
        flag: '🇪🇬',
        defaultLang: 'ar',
        defaultDir: 'rtl',
        currency: 'EGP',
        symbol_en: 'EGP',
        symbol_ar: 'ج.م',
        rateToEgp: 1,           // 1 EGP = 1 EGP
        baseSystemPrice: 4900,  // Regional base price for 1 System Lifetime
        enabled: true,
        comingSoon: false
    },
    SA: {
        id: 'SA',
        name_en: 'Saudi Arabia',
        name_ar: 'المملكة العربية السعودية',
        flag: '🇸🇦',
        defaultLang: 'ar',
        defaultDir: 'rtl',
        currency: 'SAR',
        symbol_en: 'SAR',
        symbol_ar: 'ر.س',
        rateToEgp: 0.08,        // 4900 EGP -> ~390 SAR
        baseSystemPrice: 390,
        enabled: false,
        comingSoon: true
    },
    AE: {
        id: 'AE',
        name_en: 'United Arab Emirates',
        name_ar: 'الإمارات العربية المتحدة',
        flag: '🇦🇪',
        defaultLang: 'en',
        defaultDir: 'ltr',
        currency: 'AED',
        symbol_en: 'AED',
        symbol_ar: 'د.إ',
        rateToEgp: 0.08,        // 4900 EGP -> ~390 AED
        baseSystemPrice: 390,
        enabled: false,
        comingSoon: true
    },
    KW: {
        id: 'KW',
        name_en: 'Kuwait',
        name_ar: 'الكويت',
        flag: '🇰🇼',
        defaultLang: 'ar',
        defaultDir: 'rtl',
        currency: 'KWD',
        symbol_en: 'KWD',
        symbol_ar: 'د.ك',
        rateToEgp: 0.0065,
        baseSystemPrice: 32,
        enabled: false,
        comingSoon: true
    },
    QA: {
        id: 'QA',
        name_en: 'Qatar',
        name_ar: 'قطر',
        flag: '🇶🇦',
        defaultLang: 'ar',
        defaultDir: 'rtl',
        currency: 'QAR',
        symbol_en: 'QAR',
        symbol_ar: 'ر.ق',
        rateToEgp: 0.08,
        baseSystemPrice: 390,
        enabled: false,
        comingSoon: true
    },
    US: {
        id: 'US',
        name_en: 'United States',
        name_ar: 'الولايات المتحدة',
        flag: '🇺🇸',
        defaultLang: 'en',
        defaultDir: 'ltr',
        currency: 'USD',
        symbol_en: '$',
        symbol_ar: '$',
        rateToEgp: 0.021,
        baseSystemPrice: 105,
        enabled: false,
        comingSoon: true
    },
    GB: {
        id: 'GB',
        name_en: 'United Kingdom',
        name_ar: 'المملكة المتحدة',
        flag: '🇬🇧',
        defaultLang: 'en',
        defaultDir: 'ltr',
        currency: 'GBP',
        symbol_en: '£',
        symbol_ar: '£',
        rateToEgp: 0.016,
        baseSystemPrice: 85,
        enabled: false,
        comingSoon: true
    }
};

class SahlahalyLocalizationManager {
    constructor() {
        this.countries = this.loadAdminConfig();
        this.currentCountry = this.detectInitialCountry();
        this.currentLang = localStorage.getItem(LOCALIZATION_STORAGE_KEYS.LANG) || 'ar';
        this.autoDetectionEnabled = false; // Only Egypt is currently live
    }

    loadAdminConfig() {
        try {
            const saved = localStorage.getItem(LOCALIZATION_STORAGE_KEYS.ADMIN_CONFIG);
            if (saved) {
                const parsed = JSON.parse(saved);
                // Enforce Egypt only active default state
                return { ...DEFAULT_COUNTRIES, ...parsed, EG: { ...DEFAULT_COUNTRIES.EG, enabled: true, comingSoon: false } };
            }
        } catch (e) {
            console.error('Failed to load admin localization config:', e);
        }
        return { ...DEFAULT_COUNTRIES };
    }

    saveAdminConfig(newConfig) {
        this.countries = { ...this.countries, ...newConfig };
        localStorage.setItem(LOCALIZATION_STORAGE_KEYS.ADMIN_CONFIG, JSON.stringify(this.countries));
        this.applyLocalization();
    }

    detectInitialCountry() {
        // Enforce Egypt as the only active country for current release
        return 'EG';
    }

    getCountryConfig(countryCode = this.currentCountry) {
        return this.countries[countryCode] || this.countries['EG'];
    }

    showComingSoonToast(countryName, isAr) {
        let toast = document.getElementById('country-soon-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'country-soon-toast';
            toast.style.cssText = `
                position: fixed;
                bottom: 28px;
                left: 50%;
                transform: translate(-50%, 90px);
                background: #0f172a;
                color: #ffffff;
                padding: 12px 26px;
                border-radius: 999px;
                font-size: 0.88rem;
                font-weight: 700;
                box-shadow: 0 20px 50px rgba(15, 23, 42, 0.4);
                z-index: 9999999;
                display: flex;
                align-items: center;
                gap: 10px;
                border: 1.5px solid rgba(245, 158, 11, 0.5);
                transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
                pointer-events: none;
                font-family: inherit;
                opacity: 0;
            `;
            document.body.appendChild(toast);
        }
        toast.innerHTML = isAr 
            ? `⏳ <span style="color:#fbbf24; font-weight:800;">قريباً جداً:</span> التفعيل في <strong>${countryName}</strong> متاح قريباً! (مصر مفعلة حالياً 🇪🇬)`
            : `⏳ <span style="color:#fbbf24; font-weight:800;">Coming Soon:</span> Launching in <strong>${countryName}</strong> soon! (Egypt is currently active 🇪🇬)`;

        toast.style.opacity = '1';
        toast.style.transform = 'translate(-50%, 0)';
        clearTimeout(this.__toastTimer);
        this.__toastTimer = setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translate(-50%, 90px)';
        }, 3800);
    }

    setCountry(countryCode, manualLang = null) {
        const country = this.countries[countryCode] || DEFAULT_COUNTRIES[countryCode];
        if (!country) return;

        // If country is not Egypt or is marked coming soon, show toast and prevent switching
        if (countryCode !== 'EG' || country.comingSoon || !country.enabled) {
            const isAr = this.currentLang === 'ar';
            const countryName = isAr ? country.name_ar : country.name_en;
            this.showComingSoonToast(countryName, isAr);
            return;
        }

        this.currentCountry = 'EG';
        localStorage.setItem(LOCALIZATION_STORAGE_KEYS.COUNTRY, 'EG');

        const targetLang = manualLang || this.countries['EG'].defaultLang;
        this.currentLang = targetLang;
        localStorage.setItem(LOCALIZATION_STORAGE_KEYS.LANG, targetLang);

        localStorage.setItem(LOCALIZATION_STORAGE_KEYS.CURRENCY, 'EGP');

        this.applyLocalization();
        this.dispatchChangeEvent();
    }

    setLanguageOnly(lang) {
        this.currentLang = lang;
        localStorage.setItem(LOCALIZATION_STORAGE_KEYS.LANG, lang);
        this.applyLocalization();
        this.dispatchChangeEvent();
    }

    formatPrice(baseEgpAmount, countryCode = this.currentCountry, customLang = this.currentLang) {
        const country = this.getCountryConfig(countryCode);
        const isAr = customLang === 'ar';

        let calculatedPrice = country.baseSystemPrice;
        if (baseEgpAmount && baseEgpAmount !== 4900) {
            // Scale proportionally for other custom prices
            const ratio = baseEgpAmount / 4900;
            calculatedPrice = Math.round(country.baseSystemPrice * ratio);
        }

        const symbol = isAr ? country.symbol_ar : country.symbol_en;
        const formattedNum = calculatedPrice.toLocaleString();

        if (isAr) {
            return `${formattedNum} ${symbol}`;
        } else {
            return country.symbol_en === '$' || country.symbol_en === '£' 
                ? `${symbol}${formattedNum}` 
                : `${formattedNum} ${symbol}`;
        }
    }

    applyLocalization() {
        const country = this.getCountryConfig(this.currentCountry);
        const isAr = this.currentLang === 'ar';
        const html = document.documentElement;

        // 1. Set HTML Attributes
        html.setAttribute('lang', this.currentLang);
        html.setAttribute('dir', isAr ? 'rtl' : 'ltr');
        html.setAttribute('data-country', country.id);
        html.setAttribute('data-currency', country.currency);

        // 2. Set Typography
        document.body.style.fontFamily = isAr 
            ? "'Cairo', 'Outfit', sans-serif" 
            : "'Inter', 'Outfit', sans-serif";

        // 3. Update all [data-en] and [data-ar] elements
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

        // 4. Update all placeholders
        document.querySelectorAll('input[data-placeholder-en], textarea[data-placeholder-en]').forEach(inp => {
            const placeholder = inp.getAttribute(isAr ? 'data-placeholder-ar' : 'data-placeholder-en');
            if (placeholder) inp.placeholder = placeholder;
        });

        // 5. Update Dynamic Regional Prices across the platform
        document.querySelectorAll('[data-price-base]').forEach(el => {
            const baseAmount = parseFloat(el.getAttribute('data-price-base')) || 4900;
            el.textContent = this.formatPrice(baseAmount, this.currentCountry, this.currentLang);
        });

        // 6. Update Header Country Selector Trigger Widget
        this.updateHeaderSelectorUI();

        // 7. Update Systems Catalog Grid if present
        if (typeof renderSystemsGrid === 'function' && typeof availableSystems !== 'undefined') {
            const searchInput = document.getElementById('sys-search-input');
            const searchVal = searchInput ? searchInput.value.trim().toLowerCase() : '';
            const activePill = document.querySelector('.sys-pill.active');
            let cat = 'all';
            if (activePill) {
                const onclickAttr = activePill.getAttribute('onclick') || '';
                const match = onclickAttr.match(/filterSystems\('([^']+)'\)/);
                if (match) cat = match[1];
            }
            renderSystemsGrid(cat, searchVal);
        }

        // 8. Update Purchase Modal Total Amount
        const modalTotal = document.getElementById('modal-total-price');
        if (modalTotal) {
            const label = isAr ? 'المبلغ المطلوب:' : 'Total Amount:';
            modalTotal.innerHTML = `<span>${label}</span> <strong style="color:#059669; font-size:1.45rem; font-family:'Outfit',sans-serif;">${this.formatPrice(4900)}</strong>`;
        }

        // 9. Update Purchase Modal Plan Card Price
        const planPrice = document.querySelector('.purchase-modal-dialog [style*="font-family: \'Outfit\'"], #purchase-modal strong[style*="Outfit"]');
        if (planPrice) {
            planPrice.textContent = this.formatPrice(4900);
        }
    }

    getFlagImgHtml(countryCode, isLarge = false) {
        const c = this.getCountryConfig(countryCode);
        const w = isLarge ? 24 : 20;
        const h = isLarge ? 16 : 14;
        const code = (c.id || 'EG').toLowerCase();
        const src = (code === 'qa') ? 'flags/qa.png' : `flags/${code}.svg`;
        const fallback = (code === 'qa') ? 'flags/qa.svg' : `flags/${code}.png`;
        return `<img src="${src}" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src='${fallback}';}" width="${w}" height="${h}" alt="${c.name_en}" class="country-flag-icon" style="width:${w}px !important; height:${h}px !important; max-width:${w}px !important; max-height:${h}px !important; min-width:${w}px !important; min-height:${h}px !important; border-radius:3px !important; object-fit:cover !important; display:inline-block !important; vertical-align:middle !important; flex-shrink:0 !important; box-shadow:0 1px 3px rgba(0,0,0,0.2) !important; border:1px solid rgba(0,0,0,0.08) !important;">`;
    }

    updateHeaderSelectorUI() {
        const country = this.getCountryConfig(this.currentCountry);
        const isAr = this.currentLang === 'ar';
        const countryName = isAr ? country.name_ar : country.name_en;

        const trigger = document.getElementById('country-selector-trigger');
        if (trigger) {
            trigger.innerHTML = `
                <span class="country-flag" style="display:inline-flex; align-items:center;">${this.getFlagImgHtml(this.currentCountry, false)}</span>
                <span class="country-name">${countryName}</span>
                <span class="country-currency-pill">${country.currency}</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="dropdown-arrow"><polyline points="6 9 12 15 18 9"></polyline></svg>
            `;
        }

        // Update active class, coming-soon class & flag images in dropdown list
        document.querySelectorAll('.country-option-item').forEach(item => {
            const cId = item.getAttribute('data-country-id');
            const isEgypt = cId === 'EG';
            item.classList.toggle('active', isEgypt);
            item.classList.toggle('coming-soon', !isEgypt);

            const flagEl = item.querySelector('.country-item-flag');
            if (flagEl && cId) {
                flagEl.innerHTML = this.getFlagImgHtml(cId, true);
            }

            // Ensure right badge is present
            let badgeEl = item.querySelector('.country-badge-soon, .country-badge-active');
            if (!badgeEl) {
                badgeEl = document.createElement('span');
                item.appendChild(badgeEl);
            }
            if (isEgypt) {
                badgeEl.className = 'country-badge-active';
                badgeEl.setAttribute('data-en', 'Active');
                badgeEl.setAttribute('data-ar', 'مفعل الآن');
                badgeEl.textContent = isAr ? 'مفعل الآن' : 'Active';
            } else {
                badgeEl.className = 'country-badge-soon';
                badgeEl.setAttribute('data-en', 'Soon');
                badgeEl.setAttribute('data-ar', 'قريباً');
                badgeEl.textContent = isAr ? 'قريباً' : 'Soon';
            }
        });

        // Update sub-language switcher inside dropdown if present
        const langToggleEn = document.getElementById('dropdown-lang-en');
        const langToggleAr = document.getElementById('dropdown-lang-ar');
        if (langToggleEn && langToggleAr) {
            langToggleEn.classList.toggle('active', !isAr);
            langToggleAr.classList.toggle('active', isAr);
        }
    }

    dispatchChangeEvent() {
        window.dispatchEvent(new CustomEvent('buildora:localizationChange', {
            detail: {
                country: this.getCountryConfig(this.currentCountry),
                lang: this.currentLang,
                currency: this.getCountryConfig(this.currentCountry).currency
            }
        }));
    }

    renderDetectionBanner() {
        // Suppress country detection banner when only Egypt is active
        if (!this.autoDetectionEnabled) return;

        let banner = document.getElementById('country-detection-banner');
        if (!banner) {
            banner = document.createElement('div');
            banner.id = 'country-detection-banner';
            banner.className = 'glass-panel country-detect-bar';
            document.body.appendChild(banner);
        }

        const isAr = this.currentLang === 'ar';
        const flagHtml = this.getFlagImgHtml(detectedCountry.id, false);
        const msg = isAr 
            ? `مرحباً بك! يبدو أنك تزورنا من <strong style="display:inline-flex;align-items:center;gap:6px;">${flagHtml} ${detectedCountry.name_ar}</strong>. هل تود التحويل للأسعار المحلية (${detectedCountry.currency})؟`
            : `Welcome! Looks like you are visiting from <strong style="display:inline-flex;align-items:center;gap:6px;">${flagHtml} ${detectedCountry.name_en}</strong>. Would you like to switch to local pricing (${detectedCountry.currency})?`;

        banner.innerHTML = `
            <div class="detect-inner">
                <span class="detect-msg">${msg}</span>
                <div class="detect-actions">
                    <button type="button" class="btn-detect-switch" onclick="window.buildoraLocale.switchFromBanner('${detectedCountry.id}')">${isAr ? 'نعم، حول الآن' : 'Yes, Switch'}</button>
                    <button type="button" class="btn-detect-dismiss" onclick="window.buildoraLocale.dismissBanner()">${isAr ? 'إبقاء الحالي ✕' : 'Keep Current ✕'}</button>
                </div>
            </div>
        `;
    }

    switchFromBanner(countryCode) {
        this.setCountry(countryCode);
        this.dismissBanner();
    }

    dismissBanner() {
        localStorage.setItem(LOCALIZATION_STORAGE_KEYS.DETECTION_DISMISSED, 'true');
        const banner = document.getElementById('country-detection-banner');
        if (banner) banner.remove();
    }

    renderAdminModal() {
        let modal = document.getElementById('admin-loc-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'admin-loc-modal';
            modal.className = 'admin-loc-modal';
            document.body.appendChild(modal);
        }

        const isAr = this.currentLang === 'ar';
        let countriesHtml = '';

        for (const [id, c] of Object.entries(this.countries)) {
            const flagHtml = this.getFlagImgHtml(c.id, true);
            countriesHtml += `
                <div style="background: #f8fafc; border: 1.5px solid ${c.enabled ? 'rgba(37,99,235,0.3)' : '#e2e8f0'}; border-radius: 14px; padding: 14px 16px; margin-bottom: 12px; display: flex; flex-direction: column; gap: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <span style="display:inline-flex;align-items:center;">${flagHtml}</span>
                            <div>
                                <strong style="font-size: 0.95rem; color: #0f172a;">${isAr ? c.name_ar : c.name_en} (${c.id})</strong>
                                <div style="font-size: 0.74rem; color: #64748b;">Currency: <strong>${c.currency}</strong> (${isAr ? c.symbol_ar : c.symbol_en})</div>
                            </div>
                        </div>
                        <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.82rem; font-weight: 700; color: #334155;">
                            <input type="checkbox" id="admin-enable-${c.id}" ${c.enabled ? 'checked' : ''} style="width: 17px; height: 17px; accent-color: #2563eb; cursor: pointer;">
                            <span>${isAr ? 'مفعلة' : 'Active'}</span>
                        </label>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.8rem;">
                        <div>
                            <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 3px;">${isAr ? 'اللغة الافتراضية' : 'Default Language'}:</label>
                            <select id="admin-lang-${c.id}" style="width: 100%; padding: 6px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #fff; font-family: inherit; font-size: 0.82rem;">
                                <option value="ar" ${c.defaultLang === 'ar' ? 'selected' : ''}>العربية (Arabic - RTL)</option>
                                <option value="en" ${c.defaultLang === 'en' ? 'selected' : ''}>English (LTR)</option>
                            </select>
                        </div>
                        <div>
                            <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 3px;">${isAr ? 'سعر ترخيص النظام' : 'Base System License'}:</label>
                            <input type="number" id="admin-price-${c.id}" value="${c.baseSystemPrice}" style="width: 100%; padding: 6px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #fff; font-family: 'Outfit', sans-serif; font-size: 0.85rem; font-weight: 700;">
                        </div>
                    </div>
                </div>
            `;
        }

        modal.innerHTML = `
            <div class="admin-loc-dialog">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #e2e8f0;">
                    <div>
                        <h3 style="margin: 0; font-size: 1.25rem; font-weight: 900; color: #0f172a; display: flex; align-items: center; gap: 8px;">
                            <span>⚙️</span>
                            <span>${isAr ? 'إعدادات التوطين والعملات الإقليمية' : 'Settings ➔ Localization & Regional Pricing'}</span>
                        </h3>
                        <p style="margin: 4px 0 0 0; font-size: 0.8rem; color: #64748b;">
                            ${isAr ? 'تحكم في الدول المتاحة، العملات، أسعار الصرف، والتسعير الإقليمي.' : 'Manage supported countries, currencies, default languages, and regional prices.'}
                        </p>
                    </div>
                    <button type="button" onclick="window.closeAdminLocalizationModal()" style="background: none; border: none; font-size: 1.4rem; color: #64748b; cursor: pointer; padding: 4px 8px;">✕</button>
                </div>

                <div style="margin-bottom: 16px;">
                    ${countriesHtml}
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px solid #e2e8f0;">
                    <button type="button" onclick="window.resetAdminLocalizationSettings()" style="background: rgba(239, 68, 68, 0.08); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.2); padding: 8px 16px; border-radius: 10px; font-size: 0.84rem; font-weight: 700; cursor: pointer;">
                        ${isAr ? 'إعادة ضبط المصنع' : 'Reset Defaults'}
                    </button>
                    <div style="display: flex; gap: 10px;">
                        <button type="button" onclick="window.closeAdminLocalizationModal()" style="background: #f1f5f9; color: #475569; border: none; padding: 8px 18px; border-radius: 10px; font-size: 0.84rem; font-weight: 700; cursor: pointer;">
                            ${isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button type="button" onclick="window.saveAdminLocalizationSettings()" style="background: linear-gradient(135deg, #2563eb, #06b6d4); color: #fff; border: none; padding: 8px 22px; border-radius: 10px; font-size: 0.88rem; font-weight: 800; cursor: pointer; box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);">
                            ${isAr ? 'حفظ وتطبيق الآن 💾' : 'Save & Apply 💾'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}

// Instantiate global instance
window.buildoraLocale = new SahlahalyLocalizationManager();

// Bridge functions for easy inline HTML calls
window.setCountry = function(cId, lang = null) {
    window.buildoraLocale.setCountry(cId, lang);
};

window.setLanguage = function(lang) {
    window.buildoraLocale.setLanguageOnly(lang);
};

window.toggleCountryDropdown = function(e) {
    if (e) e.stopPropagation();
    const dropdown = document.getElementById('country-dropdown-menu');
    if (dropdown) {
        dropdown.classList.toggle('open');
    }
};

window.closeCountryDropdown = function() {
    const dropdown = document.getElementById('country-dropdown-menu');
    if (dropdown) dropdown.classList.remove('open');
};

window.openAdminLocalizationModal = function() {
    window.closeCountryDropdown();
    window.buildoraLocale.renderAdminModal();
    const modal = document.getElementById('admin-loc-modal');
    if (modal) modal.classList.add('open');
};

window.closeAdminLocalizationModal = function() {
    const modal = document.getElementById('admin-loc-modal');
    if (modal) modal.classList.remove('open');
};

window.saveAdminLocalizationSettings = function() {
    const updated = {};
    for (const [id, c] of Object.entries(window.buildoraLocale.countries)) {
        const enabledEl = document.getElementById(`admin-enable-${id}`);
        const langEl = document.getElementById(`admin-lang-${id}`);
        const priceEl = document.getElementById(`admin-price-${id}`);

        updated[id] = {
            ...c,
            enabled: enabledEl ? enabledEl.checked : c.enabled,
            defaultLang: langEl ? langEl.value : c.defaultLang,
            defaultDir: langEl && langEl.value === 'en' ? 'ltr' : 'rtl',
            baseSystemPrice: priceEl ? parseFloat(priceEl.value) || c.baseSystemPrice : c.baseSystemPrice
        };
    }

    window.buildoraLocale.saveAdminConfig(updated);
    window.closeAdminLocalizationModal();
    alert(window.buildoraLocale.currentLang === 'ar' ? 'تم حفظ وتطبيق إعدادات التوطين بنجاح! ✓' : 'Localization settings saved & applied successfully! ✓');
};

window.resetAdminLocalizationSettings = function() {
    if (confirm(window.buildoraLocale.currentLang === 'ar' ? 'هل أنت متأكد من استعادة الإعدادات الافتراضية؟' : 'Reset all localization settings to defaults?')) {
        localStorage.removeItem(LOCALIZATION_STORAGE_KEYS.ADMIN_CONFIG);
        window.buildoraLocale.countries = { ...DEFAULT_COUNTRIES };
        window.buildoraLocale.applyLocalization();
        window.closeAdminLocalizationModal();
    }
};

document.addEventListener('click', (e) => {
    if (!e.target.closest('.country-selector-wrap')) {
        window.closeCountryDropdown();
    }
});

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    window.buildoraLocale.applyLocalization();
    setTimeout(() => {
        window.buildoraLocale.renderDetectionBanner();
    }, 1500);
});

