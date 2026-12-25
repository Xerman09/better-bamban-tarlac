'use strict';

/**
 * BetterBamban Global Search Index (Ctrl+K / Cmd+K)
 * Indexes all 15 official barangays (PSA 2020/2024 + COMELEC 2025), 2025-2028 officials,
 * verified DepEd SDO Tarlac schools, frontline offices, verified landmarks, and hotlines.
 * Strictly Municipality of Bamban, Tarlac (ZIP 2317, PSGC 0306902000).
 */
(function initGlobalSearch() {
  const SEARCH_INDEX = [
    // 15 Official Barangays (PSA 2020 = 78,260 | PSA 2024 = 81,012 | COMELEC 2025 = 47,867)
    { title: 'Barangay Anupul', meta: 'Pop 21,415 (2024) · 21,794 (2020) · 12,388 voters · Largest; Municipal Hall & TARELCO II Sub-Office', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Anupul' },
    { title: 'Barangay Banaba', meta: 'Pop 1,156 (2024) · 1,115 (2020) · 3,893 voters · Urbanizing; near Bamban Bridge', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Banaba' },
    { title: 'Barangay Bangcu', meta: 'Pop 895 (2024) · 266 (2020) · 1,529 voters · Rural; eastern border with Concepcion', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Bangcu' },
    { title: 'Barangay Culubasa', meta: 'Pop 697 (2024) · 434 (2020) · 863 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Culubasa' },
    { title: 'Barangay Dela Cruz', meta: 'Pop 2,462 (2024) · 2,381 (2020) · 2,508 voters · Bamban Central School & San Roque NHS', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Dela Cruz' },
    { title: 'Barangay La Paz', meta: 'Pop 1,424 (2024) · 1,349 (2020) · 1,719 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'La Paz' },
    { title: 'Barangay Lourdes', meta: 'Pop 7,238 (2024) · 6,671 (2020) · 5,332 voters · 4th largest; WWII Museum & Grotto', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Lourdes' },
    { title: 'Barangay Malonzo', meta: 'Pop 34 (2024) · 40 (2020) · 1,166 voters · Smallest barangay (eastern sector)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Malonzo' },
    { title: 'Barangay San Nicolas (Poblacion)', meta: 'Pop 20,142 (2024) · 19,777 (2020) · 6,666 voters · 2nd largest; Santo Niño Parish & Dapdap HS', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Nicolas (Poblacion)' },
    { title: 'Barangay San Pedro', meta: 'Pop 623 (2024) · 480 (2020) · 1,604 voters · Urban; along Sacobia–Bamban River', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Pedro' },
    { title: 'Barangay San Rafael', meta: 'Pop 3,115 (2024) · 2,906 (2020) · 1,296 voters · Urban', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Rafael' },
    { title: 'Barangay San Roque', meta: 'Pop 12,190 (2024) · 11,986 (2020) · 2,932 voters · 3rd largest; Urban', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Roque' },
    { title: 'Barangay San Vicente', meta: 'Pop 4,152 (2024) · 3,772 (2020) · 1,738 voters · Upland; Zambales foothills & Bangot River', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Vicente' },
    { title: 'Barangay Santo Niño', meta: 'Pop 2,322 (2024) · 2,419 (2020) · 2,284 voters · Rural / Upland', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Santo Niño' },
    { title: 'Barangay Virgen de los Remedios (Pacalcal)', meta: 'Pop 3,147 (2024) · 2,870 (2020) · 1,949 voters · Urban (statutorily Barangay de los Remedios, RA 6829)', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Virgen de los Remedios (Pacalcal)' },

    // 2025-2028 Elected Officials (COMELEC May 12, 2025 — 60/60 Precincts)
    { title: 'Hon. Jose "Joey" Mallari Salting Jr.', meta: 'Municipal Mayor (2025–2028) · NPC · 23,920 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Leonardo "Ding" C. Anunciacion', meta: 'Municipal Vice Mayor (2025–2028) · IND · 17,372 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Noel "Bong" N. Rivera', meta: 'Representative, 3rd Legislative District of Tarlac · NPC · 27,972 votes in Bamban', category: 'Official', href: '#about-bamban' },
    { title: 'Hon. Levy M. Tadeo', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 17,179 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Mary Andrei S. Lacsamana', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 16,929 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Semel S. Manipon', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 16,108 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Rainier Q. Rivera', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 15,830 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Jayson S. Galang', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 14,726 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Marino Rafael "Bap" M. Morales III', meta: 'Sangguniang Bayan Member (2025–2028) · PFP · 14,652 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Alvin Dale "Boybao" M. Sibal', meta: 'Sangguniang Bayan Member (2025–2028) · IND · 12,130 votes', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Robin S. Mangiliman', meta: 'Sangguniang Bayan Member (2025–2028) · NPC · 11,927 votes', category: 'Official', href: '#leadership-section' },

    // Verified DepEd SDO Tarlac Schools
    { title: 'Bamban Central School', meta: 'DepEd ID 106312 · Brgy. Dela Cruz, Bamban, Tarlac (1,385 learners)', category: 'School', href: '#gis-directory' },
    { title: 'San Roque National High School', meta: 'DepEd ID 300990 · Brgy. Dela Cruz, Bamban, Tarlac (3,890 learners)', category: 'School', href: '#gis-directory' },
    { title: 'Dapdap High School', meta: 'DepEd ID 300962 · Brgy. San Nicolas (Poblacion), Bamban (3,176 learners)', category: 'School', href: '#gis-directory' },
    { title: 'San Nicolas Elementary School', meta: 'DepEd ID 106323 · Brgy. San Nicolas (Poblacion), Bamban (422 learners)', category: 'School', href: '#gis-directory' },
    { title: 'Mother Theresa Colegio De Tarlac, Inc.', meta: 'DepEd ID 410944 (Private HS) · Brgy. San Nicolas (Poblacion), Bamban', category: 'School', href: '#gis-directory' },
    { title: 'Anupul Elementary School', meta: 'DepEd ID 106310 · Brgy. Anupul, Bamban, Tarlac (512 learners)', category: 'School', href: '#gis-directory' },
    { title: 'San Pedro Elementary School', meta: 'DepEd ID 106324 · Brgy. San Pedro, Bamban, Tarlac', category: 'School', href: '#gis-directory' },
    { title: 'Lourdes Elementary School (Dapdap)', meta: 'DepEd ID 106317 · Brgy. Lourdes, Bamban, Tarlac (418 learners)', category: 'School', href: '#gis-directory' },
    { title: 'Lourdes Elementary School – Park', meta: 'DepEd ID 106318 · Brgy. Lourdes, Bamban, Tarlac (699 learners)', category: 'School', href: '#gis-directory' },

    // Frontline Offices & Services
    { title: 'Civil Registry (LCRO)', meta: 'Online LCR via elgu-bamban-tarlac.e.gov.ph · Municipal Hall (045) 925-0050', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Business Permits & Licensing (eBPLS / BPLO)', meta: 'Online BPLS via elgu-bamban-tarlac.e.gov.ph · Municipal Hall, Brgy. Anupul', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'RPT / Treasury & Cedula (MTO / Budget)', meta: 'Treasury & Budget (045) 628-1134 · Online CTC via eLGU · LandBank eServices', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Bamban Rural Health Unit (MHO / RHU)', meta: 'Health hotline 0920-286-8880 · Primary care & immunization', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Social Services (MSWDO)', meta: 'Municipal Hall, Brgy. Anupul · (045) 925-0050 · Welfare & solo-parent support', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'MDRRMO Bamban Disaster Readiness', meta: 'Engr. Reymart B. Macapagal · 0933-819-9485 · 24/7 Emergency Response', category: 'Service', href: '#municipal-services-gateway' },

    // Transparency & Infrastructure
    { title: 'COA / BLGF CY 2024 Fiscal Transparency', meta: 'Revenue ₱355.69M · Expenses ₱294.43M · 1st Class Municipality', category: 'Transparency', href: '#transparency-dashboard' },
    { title: 'DPWH Tarlac 2nd DEO Contracts Map', meta: '26CK0023, 26CK0068, 26CK0035, 27CK0016, 23Z00013, 23Z00015 (Bamban)', category: 'Transparency', href: '#transparency-dashboard' },
    { title: 'COA Annual Audit Reports & PhilGEPS', meta: 'Official coa.gov.ph & notices.philgeps.gov.ph records for Bamban, Tarlac', category: 'Transparency', href: '#transparency-dashboard' },

    // Verified Landmarks
    { title: 'Santo Niño Parish Church', meta: 'Rizal Ave., Brgy. San Nicolas (Poblacion) · Diocese of Tarlac · Founded 1812', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Bamban Municipal Hall & Civic Complex', meta: 'MacArthur Highway, Brgy. Anupul · Civic center of Bamban', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Bamban WWII Museum (Museum of History)', meta: 'Rizal Ave., Brgy. Lourdes · bambanmuseum.org · WWII & Aeta Squadron 30', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Grotto of Our Lady of Lourdes', meta: 'Brgy. Lourdes, Bamban · Pilgrimage & hilltop heritage site', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Bamban Bridge (Parua / Sacobia–Bamban River)', meta: 'MacArthur Highway · Site of the Feb. 25, 1986 Bamban Barricade', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Bamban WWII Caves & Tunnels', meta: 'Bamban Hills, Brgy. Lourdes · Municipal historical heritage zone', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Goshen Resort and Hotel', meta: 'Brgy. Lourdes, Bamban · Featured on official LGU Bamban portal', category: 'Landmark', href: '#landmarks-section' },

    // Hotlines & Utilities
    { title: 'PNP Bamban Police Station', meta: '0921-946-5239 / 0998-598-5479 · 24/7 Police Assistance', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'BFP Bamban Fire Station', meta: '0943-137-6354 · Fire Suppression & Rescue', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'MDRRMO Bamban & Tarlac PDRRMO', meta: 'MDRRMO 0933-819-9485 · Tarlac PDRRMO 0908-887-2339', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'Balibago Waterworks System (Bamban Branch)', meta: '0933-522-3246 / 0925-441-1629 · MR3H–Bamban: 0917-655-4109 · Water utility service', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'TARELCO II Electric Cooperative', meta: '(045) 923-1000 / 0917-800-1000 / 0919-056-1000 · Bamban Sub-Office, Brgy. Anupul', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'Bamban RHU & Tarlac Provincial Hospital', meta: 'RHU 0920-286-8880 · Tarlac Provincial Hospital (045) 491-8970', category: 'Hotline', href: '#emergency-hotlines-directory' },
  ];

  const overlay = document.getElementById('global-search-modal');
  const input = document.getElementById('global-search-input');
  const resultsList = document.getElementById('global-search-results');
  const closeBtn = document.getElementById('global-search-close');
  const openBtn = document.getElementById('open-global-search');

  if (!overlay || !input || !resultsList) return;

  function renderResults(query) {
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        ).slice(0, 12)
      : SEARCH_INDEX.slice(0, 8);

    resultsList.textContent = '';

    if (matches.length === 0) {
      const li = document.createElement('li');
      li.style.padding = '1rem';
      li.style.color = '#475569';
      li.textContent = `No verified Bamban, Tarlac entries matched "${query}".`;
      resultsList.appendChild(li);
      return;
    }

    for (const item of matches) {
      const li = document.createElement('li');
      li.className = 'search-result-item';
      const a = document.createElement('a');
      a.href = item.href;

      const textWrap = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      strong.style.display = 'block';
      const small = document.createElement('small');
      small.textContent = item.meta;
      small.style.color = '#475569';
      textWrap.appendChild(strong);
      textWrap.appendChild(small);

      const cat = document.createElement('span');
      cat.className = 'search-result-cat';
      cat.textContent = item.category;

      a.appendChild(textWrap);
      a.appendChild(cat);
      a.addEventListener('click', () => {
        closeModal();
        if (item.brgy && typeof window.selectBambanBarangay === 'function') {
          window.selectBambanBarangay(item.brgy);
        }
      });

      li.appendChild(a);
      resultsList.appendChild(li);
    }
  }

  function openModal(initialQuery) {
    overlay.hidden = false;
    if (typeof initialQuery === 'string') input.value = initialQuery;
    renderResults(input.value);
    setTimeout(() => input.focus(), 10);
  }

  function closeModal() {
    overlay.hidden = true;
  }

  window.openBetterBambanSearch = openModal;

  if (openBtn) {
    openBtn.addEventListener('click', () => openModal(''));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  input.addEventListener('input', () => renderResults(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.hidden) openModal('');
      else closeModal();
    } else if (e.key === 'Escape' && !overlay.hidden) {
      closeModal();
    }
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
