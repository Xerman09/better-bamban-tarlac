'use strict';

/**
 * BetterBamban EN / FIL / KAP Language Switcher
 * Supports English (en), Filipino (fil), and Kapampangan (kap) — primary native language of southern Tarlac.
 */
(function initTranslations() {
  const translations = {
    en: {
      'nav-about': 'About',
      'nav-services': 'Services',
      'nav-transparency': 'Transparency',
      'nav-barangays': 'Barangays',
      'nav-gis': 'GIS Map',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Municipality of Bamban, Tarlac · Region III · ZIP 2317',
      'hero-welcome': 'Welcome to Bamban, Tarlac',
      'hero-subtitle': 'Southern gateway of Tarlac along MacArthur Highway and the foothills of the Zambales Range — explore verified citizen services, 15-barangay open data, COA/BLGF transparency, and live hotlines for Bambanenses.',
      'hero-cta-services': 'Explore Services',
      'hero-cta-transparency': 'Public Transparency',
      'mayors-kicker': 'Civic Heritage',
      'mayors-title': 'Historical Mayors of Bamban, Tarlac',
      'mayors-lead': 'Chronological record of verified municipal chief executives with exact official service dates through the 2025–2028 administration.',
      'history-kicker': 'Local Heritage',
      'history-title': 'Brief History of Bamban, Tarlac',
      'history-lead': 'From the June 6, 1710 mission settlement along the bamban-lined foothills to a 1st Class Municipality in Central Luzon.',
    },
    fil: {
      'nav-about': 'Tungkol',
      'nav-services': 'Serbisyo',
      'nav-transparency': 'Transparensiya',
      'nav-barangays': 'Mga Barangay',
      'nav-gis': 'Mapa (GIS)',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Bayan ng Bamban, Tarlac · Rehiyon III · ZIP 2317',
      'hero-welcome': 'Maligayang Pagdating sa Bamban, Tarlac',
      'hero-subtitle': 'Timog na pintuan ng Tarlac sa kahabaan ng MacArthur Highway at paanan ng Kabundukang Zambales — tuklasin ang mga beripikadong serbisyo, datos ng 15 barangay, ulat-pananalapi ng COA/BLGF, at mga hotline para sa mga Bambanense.',
      'hero-cta-services': 'Mga Serbisyo',
      'hero-cta-transparency': 'Transparensiya',
      'mayors-kicker': 'Kasaysayang Sibiko',
      'mayors-title': 'Mga Naging Alkalde ng Bamban, Tarlac',
      'mayors-lead': 'Kronolohikal na tala ng mga beripikadong Punong Bayan na may eksaktong opisyal na taon ng panunungkulan hanggang 2025–2028.',
      'history-kicker': 'Pamanang Lokal',
      'history-title': 'Maikling Kasaysayan ng Bamban, Tarlac',
      'history-lead': 'Mula sa pagkakatatag noong Hunyo 6, 1710 sa paanan ng mga burol hanggang maging 1st Class na Bayan sa Gitnang Luzon.',
    },
    kap: {
      'nav-about': 'Tungkul',
      'nav-services': 'Serbisyu',
      'nav-transparency': 'Transparensya',
      'nav-barangays': 'Ding Barangay',
      'nav-gis': 'Mapa (GIS)',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Balen ning Bamban, Tarlac · Rehiyun III · ZIP 2317',
      'hero-welcome': 'Malaus ko pu king Bamban, Tarlac',
      'hero-subtitle': 'Ing mauling pasbul ning Tarlac king MacArthur Highway ampo king bitis ning Zambales Range — lawan la ding beripikadung serbisyu, impormasyun da ring 15 barangay, COA/BLGF transparensya, at hotline para karing Bambanense.',
      'hero-cta-services': 'Lawan ding Serbisyu',
      'hero-cta-transparency': 'Transparensya ning Balen',
      'mayors-kicker': 'Amlat ning Balen',
      'mayors-title': 'Ding Meging Mayor ning Bamban, Tarlac',
      'mayors-lead': 'Kronolohikal a listaan da ring beripikadung Punung Balen a maki eksaktung opisyal a petsa ning pamanungkulan angga 2025–2028.',
      'history-kicker': 'Pamana ning Balen',
      'history-title': 'Makuyad a Amlat ning Bamban, Tarlac',
      'history-lead': 'Manibat king pangatatag inyang Hunyo 6, 1710 angga king meging 1st Class a Balen king Kalibudtang Luzon.',
    },
  };

  const phraseTranslations = {
    fil: {
      'June 30, 2025 – Present': 'Hunyo 30, 2025 – Kasalukuyan',
      '1700–1710 (Founding & Mission Settlement)': '1700–1710 (Pagkakatatag at Misyon)',
      '1812 & 1837 (Parish & Transfer to Tarlac)': '1812 at 1837 (Parokya at Paglipat sa Tarlac)',
      '1896–1899 (Philippine Revolution)': '1896–1899 (Rebolusyong Pilipino)',
      '1941–1945 (WWII & Aeta Squadron 30)': '1941–1945 (WWII at Aeta Squadron 30)',
      'Feb. 25, 1986 (The Bamban Barricade)': 'Peb. 25, 1986 (Ang Barikada sa Bamban)',
      '1991 (Mount Pinatubo Eruption & Resettlement)': '1991 (Pagputok ng Bulkang Pinatubo at Resettlement)',
      '2024–2026 (1st Class Reclassification & Civic Renewal)': '2024–2026 (Pagtaas sa 1st Class at Bagong Panahon)',
    },
    kap: {
      'June 30, 2025 – Present': 'Hunyo 30, 2025 – Ngeni',
      '1700–1710 (Founding & Mission Settlement)': '1700–1710 (Pangatatag ning Balen)',
      '1812 & 1837 (Parish & Transfer to Tarlac)': '1812 at 1837 (Parokya at Pamanlipat king Tarlac)',
      '1896–1899 (Philippine Revolution)': '1896–1899 (Rebolusyon ning Pilipinas)',
      '1941–1945 (WWII & Aeta Squadron 30)': '1941–1945 (WWII at Aeta Squadron 30)',
      'Feb. 25, 1986 (The Bamban Barricade)': 'Peb. 25, 1986 (Ing Barikada king Bamban)',
      '1991 (Mount Pinatubo Eruption & Resettlement)': '1991 (Pamamakbung ning Pinatubo at Resettlement)',
      '2024–2026 (1st Class Reclassification & Civic Renewal)': '2024–2026 (1st Class a Balen at Bayung Pag-asa)',
    },
  };

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang === 'en' ? 'en' : lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-phrase]').forEach((el) => {
      const base = el.getAttribute('data-i18n-phrase');
      if (lang === 'en') {
        el.textContent = base;
      } else {
        const mapped = phraseTranslations[lang] && phraseTranslations[lang][base];
        el.textContent = mapped || base;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('bb_lang', lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang') || 'en');
    });
  });

  let saved = 'en';
  try {
    saved = localStorage.getItem('bb_lang') || 'en';
  } catch (_) {
    saved = 'en';
  }
  if (!translations[saved]) saved = 'en';
  applyLanguage(saved);

  window.setBetterBambanLang = applyLanguage;
})();
