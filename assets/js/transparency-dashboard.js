'use strict';

/**
 * BetterBamban Transparency Dashboard
 * Handles COA/BLGF Fiscal Summary / PhilGEPS / DPWH Tarlac 2nd DEO 2-Pane Leaflet Explorer / COA Tabs.
 * Guardrail G1: Strictly verified DPWH Tarlac 2nd DEO & Flood Control Contract IDs explicitly naming Bamban, Tarlac.
 */
(function initTransparencyDashboard() {
  const tabButtons = document.querySelectorAll('[data-trans-tab]');
  const tabPanels = document.querySelectorAll('[data-trans-panel]');
  const dpwhListEl = document.getElementById('dpwh-project-list');
  const dpwhMapEl = document.getElementById('dpwh-leaflet-map');

  const DPWH_PROJECTS = [
    {
      id: '26CK0023',
      title: 'Construction of By-pass and Diversion Roads along Bamban–Mabalacat Alternate Road, Phase 1, Bamban, Tarlac',
      office: 'DPWH Tarlac 2nd District Engineering Office',
      category: 'Bypass / Diversion Road',
      coords: [15.2655, 120.5665],
      route: [
        [15.2685, 120.5675],
        [15.2655, 120.5665],
        [15.2610, 120.5645],
      ],
      notes: 'Awarded July 16, 2026 · Contractor: Orani Construction & Supply Corp. · Contract Cost: ₱91,807,432.22 · Duration: 168 CD. Source: dpwh.gov.ph.',
    },
    {
      id: '26CK0068',
      title: 'Rehabilitation of Road, Barangay Virgen delos Remedios to Barangay La Paz, Bamban, Tarlac',
      office: 'DPWH Tarlac 2nd District Engineering Office',
      category: 'Barangay Road Rehabilitation',
      coords: [15.2855, 120.5840],
      route: [
        [15.2810, 120.5765],
        [15.2855, 120.5840],
        [15.2915, 120.5935],
      ],
      notes: 'Notice to Proceed issued 2026 · Contractor: Builders Exponent Empire Corp. · Contract Cost: ₱69,849,420.99 · Duration: 100 CD. Source: dpwh.gov.ph.',
    },
    {
      id: '26CK0035',
      title: 'Construction of Road, Barangay Bangcu, Bamban, Tarlac, Sta. 0+000.00 – Sta. 0+400.00',
      office: 'DPWH Tarlac 2nd District Engineering Office',
      category: 'Barangay Road Construction',
      coords: [15.2920, 120.6085],
      route: [
        [15.2905, 120.6050],
        [15.2920, 120.6085],
        [15.2935, 120.6120],
      ],
      notes: 'Awarded July 16, 2026 · Contractor: Slampjam Construction · Contract Cost: ₱4,489,588.86 · Duration: 27 CD. Source: dpwh.gov.ph.',
    },
    {
      id: '27CK0016',
      title: 'Rehabilitation of Road at Barangay Sto. Niño, Bamban, Tarlac',
      office: 'DPWH Tarlac 2nd District Engineering Office',
      category: 'Procurement / Bidding',
      coords: [15.2845, 120.5380],
      notes: 'Brgy. Santo Niño, Bamban, Tarlac · Procurement / Bidding stage (Supplemental Bulletin 78-A S. 2026; bid opening Dec. 22, 2026). Source: dpwh.gov.ph.',
    },
    {
      id: '23Z00013',
      title: 'Construction of Slope Protection along Sacobia–Bamban River, Barangay San Pedro, Bamban, Tarlac',
      office: 'DPWH UPMO – Flood Control Management Cluster (UPMO-FCMC)',
      category: 'Flood Control / Slope Protection',
      coords: [15.2680, 120.5785],
      route: [
        [15.2665, 120.5735],
        [15.2680, 120.5785],
        [15.2700, 120.5840],
      ],
      notes: 'Brgy. San Pedro, Bamban, Tarlac · Notice to Proceed issued Sept. 27, 2023. Source: dpwh.gov.ph.',
    },
    {
      id: '23Z00015',
      title: 'Flood Control Works – Diking Sacobia–Bamban River, Bamban, Tarlac',
      office: 'DPWH UPMO – Flood Control Management Cluster (UPMO-FCMC)',
      category: 'Flood Control / River Diking',
      coords: [15.2655, 120.5700],
      route: [
        [15.2635, 120.5635],
        [15.2655, 120.5700],
        [15.2665, 120.5765],
      ],
      notes: 'Sacobia–Bamban River Corridor, Bamban, Tarlac · Notice to Proceed issued Sept. 27, 2023. Source: dpwh.gov.ph.',
    },
  ];

  let dpwhMap = null;
  const markers = new Map();

  function initDpwhMap() {
    if (!dpwhMapEl || typeof window.L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(() => dpwhMap.invalidateSize(), 60);
      return;
    }

    dpwhMap = window.L.map(dpwhMapEl, {
      center: [15.2742, 120.5669],
      zoom: 12,
      scrollWheelZoom: false,
    });

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(dpwhMap);

    DPWH_PROJECTS.forEach((proj) => {
      if (proj.route) {
        window.L.polyline(proj.route, {
          color: '#0032a0',
          weight: 4,
          opacity: 0.85,
        }).addTo(dpwhMap);
      }

      const marker = window.L.circleMarker(proj.coords, {
        radius: 8,
        fillColor: '#f2c91d',
        color: '#002370',
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(dpwhMap);

      const popupEl = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = proj.title;
      const meta = document.createElement('div');
      meta.style.fontSize = '0.82rem';
      meta.style.marginTop = '4px';
      meta.textContent = `Contract ID: ${proj.id} · ${proj.office}`;
      const desc = document.createElement('p');
      desc.style.fontSize = '0.8rem';
      desc.style.margin = '6px 0 0';
      desc.textContent = proj.notes;
      popupEl.appendChild(strong);
      popupEl.appendChild(meta);
      popupEl.appendChild(desc);

      marker.bindPopup(popupEl);
      markers.set(proj.id, marker);
    });

    setTimeout(() => dpwhMap.invalidateSize(), 120);
  }

  function renderDpwhList() {
    if (!dpwhListEl) return;
    dpwhListEl.textContent = '';

    DPWH_PROJECTS.forEach((proj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'project-item' + (idx === 0 ? ' active' : '');

      const code = document.createElement('span');
      code.className = 'search-result-cat';
      code.textContent = proj.id;

      const title = document.createElement('strong');
      title.style.display = 'block';
      title.style.marginTop = '0.35rem';
      title.textContent = proj.title;

      const note = document.createElement('small');
      note.style.display = 'block';
      note.style.color = '#475569';
      note.style.marginTop = '0.25rem';
      note.textContent = `${proj.category} · ${proj.office}`;

      btn.appendChild(code);
      btn.appendChild(title);
      btn.appendChild(note);

      btn.addEventListener('click', () => {
        dpwhListEl.querySelectorAll('.project-item').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        if (dpwhMap) {
          dpwhMap.setView(proj.coords, 14, { animate: true });
          const m = markers.get(proj.id);
          if (m) m.openPopup();
        }
      });

      dpwhListEl.appendChild(btn);
    });
  }

  renderDpwhList();

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-trans-tab');
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const show = panel.getAttribute('data-trans-panel') === target;
        panel.hidden = !show;
      });
      if (target === 'dpwh') {
        initDpwhMap();
      }
    });
  });
})();
