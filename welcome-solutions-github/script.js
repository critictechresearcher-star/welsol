/* ==========================================================================
   Welcome Solutions — Interactive Multi-Page Controller, Filters,
   EMI & 5-Year Land Appreciation Estimator, Growth Corridors & WhatsApp Flow
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919600032372';

  /* ==================== CURATED CHENNAI PLOT DATASET ==================== */
  const PROPERTIES = [
    {
      id: 'kolathur-greens',
      title: 'Emerald Enclave Plots',
      location: 'Kolathur – Retteri Junction, North Chennai',
      category: 'Residential Plots',
      budgetBand: '25-50',
      priceLabel: '₹42 Lakhs onwards',
      sizeRange: '1,000 – 1,500 Sq.Ft',
      approval: 'CMDA Approved',
      roadWidth: '30 Ft Blacktop',
      loanSupport: 'Up to 80% Bank Loan',
      facing: 'East & North Facing',
      summary: 'Ready-to-build residential house sites minutes from Kolathur main conveniences, reputed schools, and Madhavaram Metro Phase II corridor.',
      highlights: ['Sweet Potable Groundwater', 'EB & Avenue Trees', 'Clear Patta & Title', 'Immediate Registration'],
      layoutSeed: 1
    },
    {
      id: 'madhavaram-crest',
      title: 'Grand Avenue Villa Plots',
      location: 'Madhavaram – Outer Ring Link, North Chennai',
      category: 'Premium Land',
      budgetBand: 'above-50',
      priceLabel: '₹58 Lakhs onwards',
      sizeRange: '1,200 – 2,400 Sq.Ft',
      approval: 'CMDA & RERA Ready',
      roadWidth: '40 Ft & 30 Ft Roads',
      loanSupport: 'Leading Bank Tie-ups',
      facing: 'All Prime Facings',
      summary: 'Premium residential plots positioned along the fast-appreciating Madhavaram corridor with seamless connectivity to Anna Nagar and Perambur.',
      highlights: ['Gated Compound Wall', 'Street Lighting', 'High Resale Demand', 'Free Guided Site Visit'],
      layoutSeed: 2
    },
    {
      id: 'redhills-vista',
      title: 'Horizon Growth Layout',
      location: 'Red Hills – Puzhal Belt, North Chennai',
      category: 'Affordable',
      budgetBand: 'under-25',
      priceLabel: '₹18.5 Lakhs onwards',
      sizeRange: '800 – 1,200 Sq.Ft',
      approval: 'DTCP Approved',
      roadWidth: '30 Ft & 24 Ft Roads',
      loanSupport: 'Up to 75% Bank Loan',
      facing: 'North, East & Corner',
      summary: 'Budget-friendly residential and starter investment plots crafted for families looking for peaceful living and steady North Chennai value growth.',
      highlights: ['Affordable Entry Pricing', 'Clear Parent Documents', 'Near Outer Ring Road', '24x7 Bus Connectivity'],
      layoutSeed: 3
    },
    {
      id: 'avadi-orchard',
      title: 'Orchard Residency Plots',
      location: 'Avadi – Thirumullaivoyal, West Chennai',
      category: 'Residential Plots',
      budgetBand: '25-50',
      priceLabel: '₹34 Lakhs onwards',
      sizeRange: '950 – 1,450 Sq.Ft',
      approval: 'CMDA Approved',
      roadWidth: '30 Ft Concrete Road',
      loanSupport: 'Up to 80% Bank Loan',
      facing: 'East & South Facing',
      summary: 'Well-planned house sites surrounded by established residential homes, railway connectivity, and IT corridor access toward Ambattur.',
      highlights: ['Ready-to-Construct', 'Surrounded by Houses', 'Suburban Rail Access', 'Transparent Pricing'],
      layoutSeed: 4
    },
    {
      id: 'poonamallee-prime',
      title: 'Westgate Investment Park',
      location: 'Poonamallee – Thirumazhisai, West Chennai',
      category: 'Investment',
      budgetBand: '25-50',
      priceLabel: '₹29 Lakhs onwards',
      sizeRange: '1,000 – 1,800 Sq.Ft',
      approval: 'DTCP & RERA Ready',
      roadWidth: '33 Ft Blacktop',
      loanSupport: 'Plot Loan Assistance',
      facing: 'Corner & Avenue Plots',
      summary: 'High-growth investment plots anchored by Chennai Metro Phase II expansion, Bengaluru Expressway access, and the Thirumazhisai Satellite Township.',
      highlights: ['Metro Phase II Upside', 'Expressway Proximity', 'Ideal 3–5 Year Hold', 'Zero Hidden Charges'],
      layoutSeed: 5
    },
    {
      id: 'tambaram-crown',
      title: 'Southern Crest Land Parcels',
      location: 'Tambaram – Guduvanchery, South Chennai',
      category: 'Investment',
      budgetBand: 'under-25',
      priceLabel: '₹22.5 Lakhs onwards',
      sizeRange: '900 – 1,350 Sq.Ft',
      approval: 'DTCP Approved',
      roadWidth: '30 Ft Blacktop',
      loanSupport: 'Up to 80% Bank Loan',
      facing: 'North & East Facing',
      summary: 'Strategically located South Chennai plots near GST Road, Kilambakkam Bus Terminus, and OMR-Oragadam industrial link roads.',
      highlights: ['Near Kilambakkam Hub', 'Fast-Appreciating Belt', 'Clear Legal Opinion', 'Free Pickup Site Visit'],
      layoutSeed: 6
    }
  ];

  /* ==================== CHENNAI GROWTH CORRIDORS DATA ==================== */
  const CORRIDORS = {
    north: {
      title: 'North Chennai Growth Corridor',
      subtitle: 'Kolathur • Madhavaram • Red Hills • Ponneri',
      description: 'Driven by Metro Phase II (Madhavaram Milk Colony hub), Outer Ring Road connectivity, and rapid residential expansion around Kolathur, North Chennai offers strong liveability paired with accessible land pricing.',
      microMarkets: ['Kolathur', 'Madhavaram', 'Red Hills', 'Puzhal', 'Ponneri Smart City'],
      drivers: [
        'Chennai Metro Phase II Corridor 3 & 5 interchange at Madhavaram',
        'Direct connectivity to Anna Nagar, Perambur & Outer Ring Road',
        'High end-user demand for independent residential house sites'
      ],
      entryRange: '₹18L – ₹65L+',
      outlook: '10% – 13% Est. Annual Growth'
    },
    west: {
      title: 'West Chennai Growth Corridor',
      subtitle: 'Avadi • Poonamallee • Thirumazhisai • Sriperumbudur',
      description: 'Anchored by industrial corridors, Ambattur IT parks, and the upcoming Chennai–Bengaluru Expressway, West Chennai balances ready-to-build family neighbourhoods with high-potential investment plots.',
      microMarkets: ['Avadi', 'Poonamallee', 'Thirumazhisai', 'Ambattur Belt', 'Sriperumbudur'],
      drivers: [
        'Metro Phase II Corridor 4 link to Poonamallee Bypass',
        'Thirumazhisai Satellite Township & Logistics expansion',
        'Strong employment base across Ambattur & Sriperumbudur'
      ],
      entryRange: '₹22L – ₹55L+',
      outlook: '11% – 14% Est. Annual Growth'
    },
    south: {
      title: 'South Chennai Growth Corridor',
      subtitle: 'Tambaram • Guduvanchery • OMR • Oragadam',
      description: 'Powered by the Kilambakkam Moffusil Bus Terminus, GST Road, IT parks along OMR, and the Oragadam manufacturing hub, South Chennai remains a flagship choice for long-term land investors.',
      microMarkets: ['Tambaram', 'Guduvanchery', 'Kilambakkam', 'Oragadam', 'OMR Extension'],
      drivers: [
        'Kilambakkam Transit Hub boosting residential demand across GST Road',
        'Dual access to OMR IT Corridor and Oragadam auto-industrial belt',
        'Established universities, hospitals, and suburban rail stations'
      ],
      entryRange: '₹20L – ₹60L+',
      outlook: '10% – 13% Est. Annual Growth'
    }
  };

  /* ==================== HELPERS ==================== */
  function formatINR(amount) {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function generatePlotSvg(seed) {
    const highlightIndex = (seed % 4) + 1;
    return `
      <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="g-${seed}" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#C8A25A" stroke-opacity="0.14" stroke-width="0.6" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill="url(#g-${seed})" />
        <rect x="20" y="34" width="320" height="134" rx="2" stroke="#C8A25A" stroke-opacity="0.55" stroke-width="1.2" />
        <line x1="20" y1="101" x2="340" y2="101" stroke="#F6F3EC" stroke-opacity="0.2" stroke-width="14" />
        <line x1="20" y1="101" x2="340" y2="101" stroke="#C8A25A" stroke-opacity="0.65" stroke-dasharray="6 5" />
        <rect x="34" y="46" width="88" height="40" stroke="#DEC082" stroke-width="1" fill="${highlightIndex === 1 ? 'rgba(200,162,90,0.24)' : 'rgba(19,56,42,0.75)'}" />
        <rect x="136" y="46" width="88" height="40" stroke="#DEC082" stroke-width="1" fill="${highlightIndex === 2 ? 'rgba(200,162,90,0.24)' : 'rgba(19,56,42,0.75)'}" />
        <rect x="238" y="46" width="88" height="40" stroke="#DEC082" stroke-width="1" fill="rgba(19,56,42,0.75)" />
        <rect x="34" y="116" width="136" height="40" stroke="#DEC082" stroke-width="1" fill="${highlightIndex === 3 ? 'rgba(200,162,90,0.24)' : 'rgba(19,56,42,0.75)'}" />
        <rect x="186" y="116" width="140" height="40" stroke="#DEC082" stroke-width="1" fill="${highlightIndex === 4 ? 'rgba(200,162,90,0.24)' : 'rgba(19,56,42,0.75)'}" />
        <text x="180" y="104" text-anchor="middle" fill="#F6F3EC" font-size="7.5" letter-spacing="2" font-family="Plus Jakarta Sans">AVENUE ROAD</text>
      </svg>
    `;
  }

  /* ==================== RENDER PROPERTIES ==================== */
  function createPropertyCard(prop) {
    const waText = `Hello Welcome Solutions, I am interested in "${prop.title}" (${prop.location}, ${prop.priceLabel}). Please share layout details and Free Site Visit availability.`;
    return `
      <article class="property-card reveal-item">
        <div class="property-visual">
          <span class="property-tag">${prop.category}</span>
          <span class="property-approval">${prop.approval}</span>
          ${generatePlotSvg(prop.layoutSeed)}
        </div>
        <div class="property-body">
          <div class="property-location">${prop.location}</div>
          <h3 class="property-title">${prop.title}</h3>
          <div class="property-price">${prop.priceLabel}</div>
          <div class="property-specs">
            <div><span>Plot Sizes</span><strong>${prop.sizeRange}</strong></div>
            <div><span>Loan Support</span><strong>${prop.loanSupport}</strong></div>
          </div>
          <div class="property-actions">
            <button class="btn btn-outline-dark btn-sm" data-dossier="${prop.id}">View Details</button>
            <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Enquire</a>
          </div>
        </div>
      </article>
    `;
  }

  let activeCategory = 'all';
  let activeBudget = 'all';

  function renderProperties() {
    const homeGrid = document.getElementById('homeFeaturedGrid');
    if (homeGrid && !homeGrid.dataset.rendered) {
      homeGrid.innerHTML = PROPERTIES.slice(0, 3).map(createPropertyCard).join('');
      homeGrid.dataset.rendered = 'true';
    }

    const propGrid = document.getElementById('propertiesGrid');
    const countLabel = document.getElementById('propertyCountLabel');
    if (!propGrid) return;

    const filtered = PROPERTIES.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchBudget = activeBudget === 'all' || item.budgetBand === activeBudget;
      return matchCat && matchBudget;
    });

    if (filtered.length === 0) {
      propGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; background: var(--ivory); border: 1px solid var(--border-light); border-radius: var(--radius-md);">
          <h3 style="font-family: var(--font-display); font-size: 1.7rem; margin: 0 0 0.5rem; color: var(--emerald-900);">No exact match in this filter combination</h3>
          <p style="color: var(--ink-muted); margin: 0 0 1.2rem;">We have off-market plots across Chennai tailored to custom budgets. Talk to us directly for fresh inventory.</p>
          <a href="${buildWhatsAppUrl('Hello Welcome Solutions, I am looking for a custom plot option in Chennai. Please share available sites.')}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Ask on WhatsApp</a>
        </div>
      `;
    } else {
      propGrid.innerHTML = filtered.map(createPropertyCard).join('');
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} curated ${filtered.length === 1 ? 'property' : 'properties'}`;
    }

    observeReveals();
  }

  /* ==================== PROPERTY DOSSIER MODAL ==================== */
  const modal = document.getElementById('propertyModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  function openDossier(propId) {
    const prop = PROPERTIES.find((p) => p.id === propId);
    if (!prop || !modal || !modalContent) return;

    const waText = `Hello Welcome Solutions, I viewed the dossier for "${prop.title}" (${prop.location}, ${prop.priceLabel}). I would like to book a Free Site Visit.`;

    modalContent.innerHTML = `
      <div class="dossier-head">
        <div class="property-location">${prop.location}</div>
        <h2 id="modalTitle" class="section-title" style="font-size: 2.1rem;">${prop.title}</h2>
        <div class="property-price" style="margin-top: 0.35rem;">${prop.priceLabel} &bull; ${prop.approval}</div>
      </div>
      <div class="arch-blueprint" style="margin-bottom: 1.15rem;">
        ${generatePlotSvg(prop.layoutSeed + 10)}
      </div>
      <p style="color: var(--ink-muted); margin: 0 0 1rem;">${prop.summary}</p>
      <div class="dossier-grid">
        <div class="dossier-box"><span>Plot Dimensions</span><strong>${prop.sizeRange}</strong></div>
        <div class="dossier-box"><span>Road Access</span><strong>${prop.roadWidth}</strong></div>
        <div class="dossier-box"><span>Facing Options</span><strong>${prop.facing}</strong></div>
      </div>
      <div class="dossier-amenities">
        ${prop.highlights.map((h) => `<span>&#10003; ${h}</span>`).join('')}
      </div>
      <div class="dossier-actions">
        <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Book Free Site Visit on WhatsApp</a>
        <a href="tel:+919600032372" class="btn btn-outline-dark">Call +91 96000 32372</a>
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDossier() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeDossier);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDossier();
    });
  }

  /* ==================== CHENNAI CORRIDORS EXPLORER ==================== */
  function renderCorridor(key) {
    const data = CORRIDORS[key] || CORRIDORS.north;
    const panel = document.getElementById('corridorPanel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="corridor-layout">
        <div>
          <span class="property-location">${data.subtitle}</span>
          <h3 class="section-title" style="font-size: 2rem; margin-bottom: 0.75rem;">${data.title}</h3>
          <p style="color: var(--ink-muted); margin: 0;">${data.description}</p>
          <div class="corridor-pills">
            ${data.microMarkets.map((m) => `<span>${m}</span>`).join('')}
          </div>
          <ul class="promise-list" style="color: var(--ink); margin-bottom: 1.25rem;">
            ${data.drivers.map((d) => `<li>${d}</li>`).join('')}
          </ul>
          <a href="${buildWhatsAppUrl('Hello Welcome Solutions, please share available plots in ' + data.title + '.')}" target="_blank" rel="noopener noreferrer" class="btn btn-emerald">Request ${data.title.split(' ')[0]} Chennai Plots</a>
        </div>
        <div class="corridor-stats">
          <div class="corridor-stat-box">
            <span>Typical Plot Range</span>
            <strong>${data.entryRange}</strong>
          </div>
          <div class="corridor-stat-box">
            <span>5-Year Growth Outlook</span>
            <strong>${data.outlook}</strong>
          </div>
          <div class="corridor-stat-box" style="grid-column: 1 / -1;">
            <span>Welcome Solutions Advantage</span>
            <strong>Free Site Visit + Bank Loan Support</strong>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== PLOT LOAN EMI & APPRECIATION ESTIMATOR ==================== */
  function updateCalculator() {
    const priceEl = document.getElementById('calcPrice');
    if (!priceEl) return;

    const price = Number(priceEl.value);
    const downPct = Number(document.getElementById('calcDown').value);
    const rate = Number(document.getElementById('calcRate').value);
    const tenureYears = Number(document.getElementById('calcTenure').value);
    const growthPct = Number(document.getElementById('calcGrowth').value);

    const downAmt = price * (downPct / 100);
    const principal = Math.max(0, price - downAmt);
    const monthlyRate = rate / 12 / 100;
    const months = tenureYears * 12;

    let emi = 0;
    if (monthlyRate > 0 && months > 0) {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    } else if (months > 0) {
      emi = principal / months;
    }

    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - principal);
    const futureVal = price * Math.pow(1 + growthPct / 100, 5);
    const valueGain = futureVal - price;

    const principalPct = totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;
    const interestPct = 100 - principalPct;

    document.getElementById('outPrice').textContent = formatINR(price);
    document.getElementById('outDown').textContent = `${downPct}% (${formatINR(downAmt)})`;
    document.getElementById('outRate').textContent = `${rate.toFixed(2)}%`;
    document.getElementById('outTenure').textContent = `${tenureYears} Years`;
    document.getElementById('outGrowth').textContent = `${growthPct}% / yr`;

    document.getElementById('resEmi').textContent = formatINR(emi);
    document.getElementById('resLoanAmt').textContent = `Loan Amount: ${formatINR(principal)}`;
    document.getElementById('resInterest').textContent = formatINR(totalInterest);
    document.getElementById('resFutureVal').textContent = formatINR(futureVal);
    document.getElementById('resGain').textContent = `+${formatINR(valueGain)}`;
    document.getElementById('resTotalPay').textContent = formatINR(totalPayable);
    document.getElementById('resSplitText').textContent = `${principalPct}% Principal / ${interestPct}% Interest`;
    document.getElementById('barPrincipal').style.width = `${principalPct}%`;
    document.getElementById('barInterest').style.width = `${interestPct}%`;

    const waBtn = document.getElementById('calcWhatsappBtn');
    if (waBtn) {
      waBtn.onclick = () => {
        const msg = `Hello Welcome Solutions, I used your Plot Loan EMI Calculator:\n• Plot Budget: ${formatINR(price)}\n• Down Payment: ${downPct}% (${formatINR(downAmt)})\n• Loan Amount: ${formatINR(principal)}\n• Est. EMI (${tenureYears} yrs @ ${rate}%): ${formatINR(emi)}/mo\nPlease guide me on eligible Chennai plots and bank loan assistance.`;
        window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      };
    }
  }

  /* ==================== MULTI-PAGE ROUTER WITH ARCHITECTURAL VEIL ==================== */
  let currentPage = 'home';
  let isTransitioning = false;
  const VALID_PAGES = ['home', 'properties', 'services', 'about', 'contact'];

  function setActiveNav(pageId) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      if (el.classList.contains('nav-link') || el.classList.contains('mobile-link')) {
        el.classList.toggle('is-active', el.dataset.nav === pageId);
      }
    });
  }

  function showPageImmediate(pageId) {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    document.querySelectorAll('.page-section').forEach((sec) => {
      sec.classList.toggle('is-active', sec.dataset.page === target);
    });
    currentPage = target;
    setActiveNav(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
    observeReveals(true);
  }

  function navigateTo(pageId, pushHash = true) {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    closeMobileDrawer();
    if (target === currentPage || isTransitioning) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    isTransitioning = true;
    const veil = document.getElementById('pageVeil');

    if (veil) {
      veil.classList.remove('is-leaving');
      veil.classList.add('is-entering');

      setTimeout(() => {
        showPageImmediate(target);
        if (pushHash && window.location.hash !== `#${target}`) {
          history.pushState(null, '', `#${target}`);
        }
        veil.classList.remove('is-entering');
        veil.classList.add('is-leaving');

        setTimeout(() => {
          veil.classList.remove('is-leaving');
          isTransitioning = false;
        }, 540);
      }, 460);
    } else {
      showPageImmediate(target);
      isTransitioning = false;
    }
  }

  /* ==================== SCROLL REVEALS ==================== */
  let revealObserver = null;

  function observeReveals(resetActive = false) {
    const activeSection = document.querySelector('.page-section.is-active');
    if (!activeSection) return;

    const items = activeSection.querySelectorAll('.reveal-item');
    if (resetActive) {
      items.forEach((el) => el.classList.remove('is-visible'));
    }

    if (revealObserver) revealObserver.disconnect();

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      items.forEach((el) => revealObserver.observe(el));
    } else {
      items.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ==================== MOBILE DRAWER ==================== */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle) menuToggle.addEventListener('click', openMobileDrawer);
  if (menuClose) menuClose.addEventListener('click', closeMobileDrawer);
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeMobileDrawer();
    });
  }

  /* ==================== SITE VISIT FORM VALIDATION & WHATSAPP ==================== */
  const visitForm = document.getElementById('siteVisitForm');
  if (visitForm) {
    visitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = document.getElementById('formFeedback');
      const name = document.getElementById('vName').value.trim();
      const phone = document.getElementById('vPhone').value.replace(/\D/g, '');
      const corridor = document.getElementById('vCorridor').value;
      const budget = document.getElementById('vBudget').value;
      const purpose = document.getElementById('vPurpose').value;
      const date = document.getElementById('vDate').value || 'Flexible / This Weekend';
      const notes = document.getElementById('vNotes').value.trim();

      if (name.length < 2) {
        feedback.textContent = 'Please enter your full name.';
        feedback.className = 'form-feedback is-error';
        return;
      }
      if (phone.length < 10) {
        feedback.textContent = 'Please enter a valid 10-digit mobile / WhatsApp number.';
        feedback.className = 'form-feedback is-error';
        return;
      }

      const msg = [
        'Hello Welcome Solutions, I would like to book a Free Site Visit:',
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        `• Preferred Corridor: ${corridor}`,
        `• Budget Range: ${budget}`,
        `• Purpose: ${purpose}`,
        `• Preferred Visit Date: ${date}`,
        notes ? `• Notes: ${notes}` : ''
      ].filter(Boolean).join('\n');

      feedback.textContent = 'Opening WhatsApp with your Free Site Visit request...';
      feedback.className = 'form-feedback is-success';

      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    });
  }

  /* ==================== GLOBAL DELEGATED EVENTS ==================== */
  document.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('[data-nav]');
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.dataset.nav);
      return;
    }

    const dossierTrigger = e.target.closest('[data-dossier]');
    if (dossierTrigger) {
      openDossier(dossierTrigger.dataset.dossier);
      return;
    }

    const filterPill = e.target.closest('.filter-pill');
    if (filterPill) {
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      filterPill.classList.add('is-active');
      activeCategory = filterPill.dataset.category;
      renderProperties();
      return;
    }

    const corridorTab = e.target.closest('.corridor-tab');
    if (corridorTab) {
      document.querySelectorAll('.corridor-tab').forEach((t) => t.classList.remove('is-active'));
      corridorTab.classList.add('is-active');
      renderCorridor(corridorTab.dataset.corridor);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDossier();
      closeMobileDrawer();
    }
  });

  const budgetSelect = document.getElementById('budgetFilter');
  if (budgetSelect) {
    budgetSelect.addEventListener('change', (e) => {
      activeBudget = e.target.value;
      renderProperties();
    });
  }

  ['calcPrice', 'calcDown', 'calcRate', 'calcTenure', 'calcGrowth'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateCalculator);
  });

  window.addEventListener('scroll', () => {
    const header = document.getElementById('siteHeader');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (VALID_PAGES.includes(hash) && hash !== currentPage) {
      navigateTo(hash, false);
    }
  });

  /* ==================== INIT ==================== */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const dateInput = document.getElementById('vDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  renderProperties();
  renderCorridor('north');
  updateCalculator();

  const initialHash = window.location.hash.replace('#', '') || 'home';
  showPageImmediate(VALID_PAGES.includes(initialHash) ? initialHash : 'home');
})();
