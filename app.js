(function () {
  "use strict";

  const STORAGE_KEY = "transcheck_selected_country_v1";

  const COUNTRIES = [
    {
      id: "us",
      code: "US",
      name: "United States",
      region: "North America",
      language: "English",
      authority: "USCIS / Consulates / Universities",
      translationType: "Certified Translation",
      badgeClass: "pill-blue",
      notarisation: "Rarely required (check state courts)",
      apostille: "Depends on receiving agency",
      delivery: "Signed PDF or printed copy",
      turnaround: "1–3 business days",
      overview: "Any document submitted to USCIS or most US universities in a language other than English must include a complete English translation accompanied by a signed certification statement confirming accuracy.",
      legal: [
        "Include a signed Certificate of Translation Accuracy with translator name, signature, and date.",
        "The translator must state they are competent to translate from the source language into English.",
        "Notarisation is generally not required for USCIS, though some banks or courts may request it.",
        "Check whether your state office requires an Apostille on foreign vital records."
      ],
      documents: [
        "Birth & marriage certificates",
        "Academic transcripts & diplomas",
        "Police clearance certificates",
        "Court orders, divorce decrees & financial records"
      ],
      tips: [
        "Spell all names exactly as shown in the applicant's passport.",
        "Include a copy of the original foreign-language document behind the translation.",
        "Translate stamps, seals, and reverse-side notes completely."
      ],
      note: "USCIS does not allow self-certification by an applicant for their own official documents."
    },
    {
      id: "uk",
      code: "UK",
      name: "United Kingdom",
      region: "Europe",
      language: "English (or Welsh)",
      authority: "UKVI / Home Office / NARIC",
      translationType: "Certified Translation",
      badgeClass: "pill-blue",
      notarisation: "Only if specifically requested",
      apostille: "Rarely required for UKVI",
      delivery: "Signed PDF (online upload)",
      turnaround: "1–2 business days",
      overview: "UK Visas and Immigration (UKVI) requires a full English or Welsh translation that can be independently verified by the Home Office.",
      legal: [
        "Must confirm the translation is a true and accurate translation of the original document.",
        "Must include the date of translation and full name and signature of the translator or translation company.",
        "Must include valid contact details for independent Home Office verification.",
        "No Apostille is usually required for standard UKVI online visa submissions."
      ],
      documents: [
        "Marriage & civil partnership certificates",
        "Bank statements & employment letters",
        "Academic degrees & transcripts",
        "Identity & civil registration records"
      ],
      tips: [
        "Scan original documents clearly in colour before submitting for translation.",
        "Use clear, unambiguous dates (e.g., 14 March 2026).",
        "Upload both the original file and the certified translation together."
      ],
      note: "Make sure the translation company's phone number or email on the certificate is active for UKVI checks."
    },
    {
      id: "ca",
      code: "CA",
      name: "Canada",
      region: "North America",
      language: "English or French",
      authority: "IRCC / Provincial Offices",
      translationType: "Certified Translation",
      badgeClass: "pill-blue",
      notarisation: "Required if translator is not certified",
      apostille: "Apostille accepted since Jan 2024",
      delivery: "Digital PDF for IRCC portals",
      turnaround: "2–3 business days",
      overview: "Immigration, Refugees and Citizenship Canada (IRCC) requires documents not in English or French to be accompanied by a certified translation and a photocopy of the original.",
      legal: [
        "Use a translator accredited by a Canadian provincial/territorial association when possible.",
        "If not certified by an accredited Canadian translator, attach an affidavit sworn before a notary/commissioner.",
        "Applicants and their family members may not translate their own documents.",
        "Include a certified true copy of the original document when requested."
      ],
      documents: [
        "Birth, marriage & adoption certificates",
        "Academic credentials & transcripts",
        "Police certificates & work references",
        "Financial proof & property deeds"
      ],
      tips: [
        "Choose either English or French consistently across all translated attachments.",
        "Double-check passport transliteration for middle and family names.",
        "Confirm whether provincial licensing boards ask for a Canadian ATIO/STIBC member."
      ],
      note: "An affidavit is not required if the translation is completed by a certified Canadian translator."
    },
    {
      id: "au",
      code: "AU",
      name: "Australia",
      region: "Asia-Pacific",
      language: "English",
      authority: "Dept. of Home Affairs / DFAT",
      translationType: "NAATI Certified Translation",
      badgeClass: "pill-emerald",
      notarisation: "Not usually required",
      apostille: "Depends on destination office",
      delivery: "NAATI-stamped PDF",
      turnaround: "1–3 business days",
      overview: "For submissions inside Australia, authorities typically require translations completed by a NAATI-accredited translator displaying their official stamp and signature.",
      legal: [
        "Translations produced in Australia should carry a valid NAATI translator stamp.",
        "Overseas translations must include the translator's full name, address, phone number, and qualifications.",
        "Digital NAATI stamps are widely accepted for ImmiAccount uploads.",
        "Original documents are normally scanned rather than mailed."
      ],
      documents: [
        "Driver licences & identity cards",
        "Birth & marriage certificates",
        "Degree certificates & transcripts",
        "Employment & tax records"
      ],
      tips: [
        "Confirm whether you are applying inside or outside Australia before choosing the translator.",
        "Attach colour scans of the original alongside the stamped English version.",
        "Keep reference numbers and dates formatted consistently."
      ],
      note: "Driver licence translations for temporary visitors in some states must specifically be NAATI-certified."
    },
    {
      id: "de",
      code: "DE",
      name: "Germany",
      region: "Europe",
      language: "German",
      authority: "Standesamt / Ausländerbehörde / Embassies",
      translationType: "Sworn Translation",
      badgeClass: "pill-teal",
      notarisation: "Covered by sworn translator seal",
      apostille: "Often required on originals",
      delivery: "Hard copy with wet-ink stamp",
      turnaround: "3–5 business days",
      overview: "German civil-law authorities commonly require sworn (beglaubigte) translations produced by a court-appointed translator registered in Germany.",
      legal: [
        "Only officially sworn/publicly appointed translators (ermächtigte Übersetzer) can issue sworn seals.",
        "Original foreign civil records often require an Apostille or embassy legalisation first.",
        "Standard certified translations from outside Germany may be rejected by local offices.",
        "Hard copies stamped and bound by the translator are frequently requested."
      ],
      documents: [
        "Birth & marriage certificates",
        "University admission records",
        "Divorce decrees & legal judgments",
        "Police clearance & residency documents"
      ],
      tips: [
        "Check with your local Standesamt or embassy whether an Apostille is needed before translating.",
        "Leave extra time for postal delivery of wet-ink sworn translations.",
        "Include the Apostille page itself in the translation request."
      ],
      note: "Always translate the original document together with its Apostille or legalisation stamp."
    },
    {
      id: "fr",
      code: "FR",
      name: "France",
      region: "Europe",
      language: "French",
      authority: "Préfecture / Mairie / OFII",
      translationType: "Sworn Translation",
      badgeClass: "pill-teal",
      notarisation: "Not needed with sworn stamp",
      apostille: "Often required on civil records",
      delivery: "Stamped PDF or mailed original",
      turnaround: "3–5 business days",
      overview: "French administrative offices generally ask for a sworn translation (traduction assermentée) performed by an expert translator registered with a French Court of Appeal.",
      legal: [
        "Translator must be listed on a Cour d'Appel official roster.",
        "The sworn translator stamps and signs both the original copy and the French translation.",
        "Civil status certificates may require an Apostille or consular legalisation.",
        "Check with the specific Mairie or Préfecture on whether copies of translations are accepted."
      ],
      documents: [
        "Birth & marriage certificates",
        "Nationality & residency documents",
        "Academic diplomas & transcripts",
        "Court orders & medical certificates"
      ],
      tips: [
        "Verify document age limits (some French offices ask for certificates issued within 3–6 months).",
        "Keep both the original and sworn translation stapled/bound as delivered.",
        "Order well ahead of Préfecture appointment dates."
      ],
      note: "Many French municipalities ask for newly issued civil certificates before translating."
    },
    {
      id: "es",
      code: "ES",
      name: "Spain",
      region: "Europe",
      language: "Spanish (Castilian)",
      authority: "Extranjería / Consulates / Courts",
      translationType: "Sworn Translation (Jurada)",
      badgeClass: "pill-teal",
      notarisation: "Covered by sworn seal",
      apostille: "Frequently required",
      delivery: "Digitally signed or hard copy",
      turnaround: "3–5 business days",
      overview: "Spanish immigration, consular, and university authorities usually require a Traducción Jurada issued by a sworn translator appointed by Spain's Ministry of Foreign Affairs.",
      legal: [
        "Must be sealed and signed by a Traductor-Intérprete Jurado authorised by MAEC.",
        "Qualified electronic signatures on digital sworn translations are widely accepted.",
        "Hague Apostille is commonly required on foreign birth, marriage, and police records.",
        "Apostille stamps must also be included in the translation."
      ],
      documents: [
        "Background / police clearance checks",
        "Birth & marriage certificates",
        "Medical certificates for visas",
        "University degrees & bank statements"
      ],
      tips: [
        "Obtain the Hague Apostille before submitting the document for sworn translation.",
        "Ask your Spanish consulate if electronic sworn signatures are accepted.",
        "Verify exact Spanish formatting for dates and names."
      ],
      note: "Official criminal record checks typically have short validity windows (often 90 days)."
    },
    {
      id: "ae",
      code: "AE",
      name: "United Arab Emirates",
      region: "Middle East",
      language: "Arabic (or English)",
      authority: "MOFA / MOJ / Courts",
      translationType: "Legal (MOJ) Translation",
      badgeClass: "pill-amber",
      notarisation: "MOJ stamp + attestation chain",
      apostille: "Embassy attestation (non-Hague)",
      delivery: "Stamped hard copy / legal PDF",
      turnaround: "2–4 business days",
      overview: "Government and legal filings in the UAE normally require Arabic legal translation completed by a translator licensed by the UAE Ministry of Justice (MOJ).",
      legal: [
        "Translations into Arabic must carry an official UAE MOJ-licensed translator stamp.",
        "The UAE is not a Hague Apostille member; documents usually need home-country and embassy attestation.",
        "MOFA attestation inside the UAE is commonly the final verification step.",
        "Some free-zone authorities accept English certified translations for internal filings."
      ],
      documents: [
        "Marriage & birth certificates",
        "Degree certificates for work visas",
        "Powers of attorney & commercial contracts",
        "Court & company registration papers"
      ],
      tips: [
        "Confirm whether your authority accepts English or strictly requires Arabic.",
        "Complete embassy attestation on the original document before MOJ translation.",
        "Double-check transliteration of Arabic names against your Emirates ID or passport."
      ],
      note: "Attestation requirements differ between mainland courts and UAE free zones."
    },
    {
      id: "jp",
      code: "JP",
      name: "Japan",
      region: "Asia-Pacific",
      language: "Japanese",
      authority: "ISA / Municipal Offices / Embassies",
      translationType: "Certified Translation",
      badgeClass: "pill-emerald",
      notarisation: "Occasionally requested by courts",
      apostille: "Required for select civil/legal filings",
      delivery: "Printed copy or signed PDF",
      turnaround: "2–4 business days",
      overview: "Japanese immigration and municipal offices require Japanese translations of foreign supporting documents, including the translator's name, date, and signature or seal.",
      legal: [
        "Include translator's full name, date of translation, and signed accuracy note.",
        "Municipal city halls may ask for simple Japanese translations on family registry filings.",
        "Apostille or consular legalisation may apply to marriage or corporate documents.",
        "Katakana spellings of foreign names should stay consistent across every form."
      ],
      documents: [
        "Marriage & birth certificates",
        "Degree diplomas & transcripts",
        "Employment verification letters",
        "Corporate registry & visa records"
      ],
      tips: [
        "Use consistent katakana and romaji spellings matching your passport/residence card.",
        "Keep page order identical to the original document for immigration officers.",
        "Check whether your local city hall has a specific template for marriage translations."
      ],
      note: "Local ward offices (kuyakusho) may apply slightly different rules for civil filings."
    }
  ];

  const REGIONS = ["All Regions", "North America", "Europe", "Asia-Pacific", "Middle East"];
  const SUB_TABS = [
    { id: "overview", label: "Overview" },
    { id: "legal", label: "Certification & Legal" },
    { id: "documents", label: "Common Documents" },
    { id: "tips", label: "Submission Tips" }
  ];

  const state = {
    selectedId: loadSelectedId(),
    region: "All Regions",
    search: "",
    subTab: "overview"
  };

  const els = {
    countryDropdown: document.getElementById("countryDropdown"),
    countrySearch: document.getElementById("countrySearch"),
    regionTabs: document.getElementById("regionTabs"),
    resultCount: document.getElementById("resultCount"),
    countryGrid: document.getElementById("countryGrid"),
    detailPanel: document.getElementById("detailPanel"),
    printBtn: document.getElementById("printBtn")
  };

  function loadSelectedId() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && COUNTRIES.some((c) => c.id === saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    return COUNTRIES[0].id;
  }

  function saveSelectedId(id) {
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFilteredCountries() {
    const q = state.search.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      const matchesRegion = state.region === "All Regions" || c.region === state.region;
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.language.toLowerCase().includes(q) ||
        c.authority.toLowerCase().includes(q) ||
        c.translationType.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }

  function renderDropdown() {
    els.countryDropdown.innerHTML = COUNTRIES.map(
      (c) => `<option value="${escapeHtml(c.id)}" ${c.id === state.selectedId ? "selected" : ""}>${escapeHtml(c.name)} (${escapeHtml(c.code)})</option>`
    ).join("");
  }

  function renderRegionTabs() {
    els.regionTabs.innerHTML = REGIONS.map(
      (r) => `<button type="button" class="region-tab ${state.region === r ? "active" : ""}" role="tab" aria-selected="${state.region === r}" data-region="${escapeHtml(r)}">${escapeHtml(r)}</button>`
    ).join("");
  }

  function renderGrid() {
    const list = getFilteredCountries();
    els.resultCount.textContent = list.length === 1 ? "1 country" : `${list.length} countries`;

    if (!list.length) {
      els.countryGrid.innerHTML = `<div class="empty-state">No destination countries match your filter. Try clearing the search or choosing "All Regions".</div>`;
      return;
    }

    els.countryGrid.innerHTML = list
      .map(
        (c) => `
      <button type="button" class="country-card ${c.id === state.selectedId ? "active" : ""}" data-country-id="${escapeHtml(c.id)}">
        <span class="code-badge">${escapeHtml(c.code)}</span>
        <span class="country-card-info">
          <strong>${escapeHtml(c.name)}</strong>
          <span>${escapeHtml(c.language)} • ${escapeHtml(c.translationType)}</span>
        </span>
      </button>`
      )
      .join("");
  }

  function renderDetailBody(country) {
    if (state.subTab === "legal") {
      return `
        <div class="detail-list-card">
          <h3>Certification, Notarisation &amp; Legalisation</h3>
          <ul>${country.legal.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>`;
    }

    if (state.subTab === "documents") {
      return `
        <div class="detail-list-card">
          <h3>Common Documents Requiring Translation</h3>
          <ul>${country.documents.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>`;
    }

    if (state.subTab === "tips") {
      return `
        <div class="detail-list-card">
          <h3>Formatting &amp; Submission Tips</h3>
          <ul>${country.tips.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>`;
    }

    return `
      <div class="info-grid">
        <div class="info-box">
          <span>Accepted Language</span>
          <strong>${escapeHtml(country.language)}</strong>
        </div>
        <div class="info-box">
          <span>Translation Type</span>
          <strong>${escapeHtml(country.translationType)}</strong>
        </div>
        <div class="info-box">
          <span>Notarisation</span>
          <strong>${escapeHtml(country.notarisation)}</strong>
        </div>
        <div class="info-box">
          <span>Typical Turnaround</span>
          <strong>${escapeHtml(country.turnaround)}</strong>
        </div>
      </div>
      <div class="detail-list-card">
        <h3>Overview for ${escapeHtml(country.name)}</h3>
        <p style="margin: 0; font-size: 14px; color: #475569;">${escapeHtml(country.overview)}</p>
      </div>`;
  }

  function renderDetail() {
    const country = COUNTRIES.find((c) => c.id === state.selectedId) || COUNTRIES[0];
    els.detailPanel.innerHTML = `
      <div class="detail-header">
        <div class="detail-title-group">
          <div class="detail-code-lg">${escapeHtml(country.code)}</div>
          <div>
            <span class="pill ${escapeHtml(country.badgeClass)}">${escapeHtml(country.translationType)}</span>
            <h2>${escapeHtml(country.name)}</h2>
            <p>${escapeHtml(country.region)} • Key Authorities: ${escapeHtml(country.authority)}</p>
          </div>
        </div>
        <div style="font-size: 13px; color: #64748b; text-align: right;">
          <div><strong>Apostille:</strong> ${escapeHtml(country.apostille)}</div>
          <div><strong>Delivery:</strong> ${escapeHtml(country.delivery)}</div>
        </div>
      </div>

      <div class="sub-tabs" role="tablist" aria-label="Country information sections">
        ${SUB_TABS.map(
          (tab) => `<button type="button" class="sub-tab ${state.subTab === tab.id ? "active" : ""}" role="tab" aria-selected="${state.subTab === tab.id}" data-sub-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`
        ).join("")}
      </div>

      ${renderDetailBody(country)}

      <div class="tip-banner">
        <strong>Important Note:</strong> ${escapeHtml(country.note)}
      </div>
    `;
  }

  function selectCountry(id, scrollToDetails) {
    state.selectedId = id;
    saveSelectedId(id);
    els.countryDropdown.value = id;
    renderGrid();
    renderDetail();
    if (scrollToDetails) {
      els.detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function bindEvents() {
    els.countryDropdown.addEventListener("change", () => {
      selectCountry(els.countryDropdown.value, true);
    });

    els.countrySearch.addEventListener("input", () => {
      state.search = els.countrySearch.value;
      renderGrid();
    });

    els.regionTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-region]");
      if (!btn) return;
      state.region = btn.dataset.region;
      renderRegionTabs();
      renderGrid();
    });

    els.countryGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-country-id]");
      if (!btn) return;
      selectCountry(btn.dataset.countryId, true);
    });

    els.detailPanel.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-sub-tab]");
      if (!tab) return;
      state.subTab = tab.dataset.subTab;
      renderDetail();
    });

    els.printBtn.addEventListener("click", () => window.print());
  }

  renderDropdown();
  renderRegionTabs();
  renderGrid();
  renderDetail();
  bindEvents();
})();
