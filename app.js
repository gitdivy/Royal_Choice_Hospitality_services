(() => {
  const SERVICES = {
    "deep-clean": {
      name: "Full Home Deep Cleaning",
      unitLabel: "Property Size (BHK)",
      unitSub: "Includes kitchen, living room & baths",
      estHours: 4,
      specialists: 3
    },
    "pest-control": {
      name: "Anti-Termite & Pest Control",
      unitLabel: "Property Size (BHK / Floors)",
      unitSub: "CIBRC-approved drill-fill-seal + gel",
      estHours: 2.5,
      specialists: 2
    },
    "carpet-care": {
      name: "Carpet & Sofa Extraction",
      unitLabel: "Carpets / Sofa Units",
      unitSub: "Hot-water extraction + pH-balanced rinse",
      estHours: 2,
      specialists: 2
    },
    "hospitality-turnover": {
      name: "Heritage Hotel / Villa Turnover",
      unitLabel: "Suites / Guest Rooms",
      unitSub: "Linen staging + FSSAI pest log + GST bill",
      estHours: 3.5,
      specialists: 3
    }
  };

  const DIAGNOSTICS = {
    termites: {
      badge: "Structural Protection",
      title: "Subterranean Termite & Wood-Borer Protocol",
      desc: "Mud tubes along skirting, hollow teak doorframes, or fine wood powder near almirahs indicate active infestation. Our technicians perform precision drill-fill-seal barrier treatment with white-cement sealing.",
      time: "2 – 3.5 hrs",
      safety: "Odorless & Safe",
      warranty: "1-Year Included",
      service: "pest-control",
      list: [
        "Moisture & wall skirting inspection",
        "CIBRC-approved termiticide injection",
        "White-cement hole sealing & follow-up"
      ]
    },
    grease: {
      badge: "Hospitality Hygiene",
      title: "Indian Kitchen Degreasing & Hard-Water Scale",
      desc: "Masala oil buildup on chimneys, exhaust fans, and tiles plus Udaipur hard-water mineral scale on bathroom fittings require pH-targeted degreasers—safe for Makrana marble and Kota stone.",
      time: "3.5 – 5 hrs",
      safety: "100% Food-Safe",
      warranty: "Marble-Safe Polish",
      service: "deep-clean",
      list: [
        "Chimney filter, hob & backsplash degrease",
        "Hard-water tap & glass shower descaling",
        "Single-disc scrubbing for stone floors"
      ]
    },
    stains: {
      badge: "Fiber Restoration",
      title: "Carpet Extraction & Monsoon Odor Removal",
      desc: "Dust storms and monsoon humidity trap grime and musty odors inside carpets and dhurries. Hot-water injection-extraction lifts deep soil with 2-hour rapid drying.",
      time: "1.5 – 2.5 hrs",
      safety: "2-Hr Rapid Dry",
      warranty: "Zero Sticky Residue",
      service: "carpet-care",
      list: [
        "High-suction HEPA dry dusting",
        "Spot pre-treatment for tea, coffee & haldi",
        "Hot-water extraction & odor neutralization"
      ]
    },
    allergens: {
      badge: "Allergen & Mite Care",
      title: "Low-Moisture Sofa, Mattress & Curtain Care",
      desc: "Fabric sofas and mattresses trap fine Udaipur dust and dust mites. We test fabric dye stability first, then use foam shampooing and UV-C sanitization safe for velvet, linen, and leatherette.",
      time: "60 – 120 mins",
      safety: "Zero Harsh Solvents",
      warranty: "Fabric-Safe Certified",
      service: "carpet-care",
      list: [
        "Fabric & colorfastness pre-test",
        "UV-C dust-mite & allergen removal",
        "Quick-dry airflow finishing"
      ]
    }
  };

  const SLOTS_12H = [
    "8:00 AM – 10:00 AM",
    "10:30 AM – 12:30 PM",
    "1:30 PM – 3:30 PM",
    "4:00 PM – 6:00 PM"
  ];

  const SLOTS_24H = [
    "08:00 – 10:00",
    "10:30 – 12:30",
    "13:30 – 15:30",
    "16:00 – 18:00"
  ];

  const state = {
    estService: "deep-clean",
    estSize: 2,
    estAddons: new Set(),
    booking: {
      step: 1,
      service: "deep-clean",
      qty: 2,
      dateIndex: 0,
      slotIndex: 0,
      timeFormat: "12h",
      confirmedRef: null
    }
  };

  const heroZip = document.getElementById("heroZip");
  const heroService = document.getElementById("heroService");
  const heroSize = document.getElementById("heroSize");
  const heroSearchPill = document.getElementById("heroSearchPill");

  const estServiceTitle = document.getElementById("estServiceTitle");
  const estDuration = document.getElementById("estDuration");
  const estRoomsSlider = document.getElementById("estRoomsSlider");
  const estRoomsLabel = document.getElementById("estRoomsLabel");
  const estBookBtn = document.getElementById("estBookBtn");

  // ---------- 1. Hero Scope Card ----------
  function renderEstimator() {
    const svc = SERVICES[state.estService];
    const sizeVal = Number(state.estSize);
    const roomLabels = [
      "1 BHK / Studio",
      "2 BHK Apartment",
      "3 BHK Home",
      "4+ BHK / Haveli / Villa",
      "Heritage Hotel / Multi-Suite"
    ];
    estServiceTitle.textContent = svc.name;
    estRoomsLabel.textContent = roomLabels[sizeVal - 1] || `${sizeVal} BHK`;
    estDuration.textContent = `Est. ${svc.estHours} hrs · ${svc.specialists}-Specialist Crew`;
  }

  heroService.addEventListener("change", () => {
    state.estService = heroService.value;
    // ---------- 8. Sticky Header Scroll State ----------
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }, { passive: true });

  renderEstimator();
  });

  heroSize.addEventListener("change", () => {
    state.estSize = Number(heroSize.value);
    estRoomsSlider.value = state.estSize;
    // ---------- 8. Sticky Header Scroll State ----------
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }, { passive: true });

  renderEstimator();
  });

  estRoomsSlider.addEventListener("input", () => {
    state.estSize = Number(estRoomsSlider.value);
    if (state.estSize <= 4) heroSize.value = String(state.estSize);
    // ---------- 8. Sticky Header Scroll State ----------
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }, { passive: true });

  renderEstimator();
  });

  document.querySelectorAll(".chip-toggle").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
      const key = chip.dataset.addon;
      if (chip.classList.contains("active")) state.estAddons.add(key);
      else state.estAddons.delete(key);
    });
  });

  heroSearchPill.addEventListener("submit", (e) => {
    e.preventDefault();
    state.estService = heroService.value;
    state.estSize = Number(heroSize.value);
    openBookingModal(state.estService, state.estSize, Array.from(state.estAddons));
  });

  estBookBtn.addEventListener("click", () => {
    openBookingModal(state.estService, state.estSize, Array.from(state.estAddons));
  });

  // ---------- 2. Services Category Filter ----------
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const cat = btn.dataset.category;
      document.querySelectorAll(".service-card").forEach((card) => {
        card.hidden = !(cat === "all" || card.dataset.cat === cat);
      });
    });
  });

  // ---------- 3. Diagnostic Hub ----------
  let activeDiagService = "pest-control";
  document.querySelectorAll(".diag-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".diag-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const d = DIAGNOSTICS[tab.dataset.diag];
      activeDiagService = d.service;
      document.getElementById("diagBadge").textContent = d.badge;
      document.getElementById("diagTitle").textContent = d.title;
      document.getElementById("diagDesc").textContent = d.desc;
      document.getElementById("diagTime").textContent = d.time;
      document.getElementById("diagSafety").textContent = d.safety;
      document.getElementById("diagWarranty").textContent = d.warranty;
      document.getElementById("diagList").innerHTML = d.list.map((item) => `<li>${item}</li>`).join("");
      const panel = document.getElementById("diagnosticPanel");
      panel.classList.remove("diag-animate");
      void panel.offsetWidth;
      panel.classList.add("diag-animate");
    });
  });

  document.getElementById("diagBookBtn").addEventListener("click", () => {
    openBookingModal(activeDiagService, 2, []);
  });

  // ---------- 4. FAQ Accordion ----------
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.querySelector(".faq-icon").textContent = expanded ? "+" : "−";
      btn.nextElementSibling.hidden = expanded;
    });
  });

  // ---------- 5. Mobile Nav ----------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  mobileMenuBtn.addEventListener("click", () => {
    const open = !mobileNav.hidden;
    mobileNav.hidden = open;
    mobileMenuBtn.setAttribute("aria-expanded", String(!open));
  });
  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- 6. 4-Step Enquiry Modal ----------
  const bookingModal = document.getElementById("bookingModal");
  const bkServiceSelect = document.getElementById("bkServiceSelect");
  const bkQty = document.getElementById("bkQty");
  const bkBackBtn = document.getElementById("bkBackBtn");
  const bkNextBtn = document.getElementById("bkNextBtn");
  const bkErrorMsg = document.getElementById("bkErrorMsg");

  function getNextFourDays() {
    const days = [];
    const now = new Date();
    for (let i = 1; i <= 4; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const label = i === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "short" });
      const dateStr = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      days.push({ label, dateStr, dateObj: d });
    }
    return days;
  }

  function renderScheduleOptions() {
    const days = getNextFourDays();
    const dateContainer = document.getElementById("bkDatePills");
    dateContainer.innerHTML = days
      .map(
        (d, idx) => `
      <button type="button" class="date-pill ${idx === state.booking.dateIndex ? "active" : ""}" data-date-idx="${idx}">
        <strong>${d.label}</strong>
        <small>${d.dateStr}</small>
      </button>`
      )
      .join("");

    dateContainer.querySelectorAll(".date-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.booking.dateIndex = Number(btn.dataset.dateIdx);
        renderScheduleOptions();
      });
    });

    const slots = state.booking.timeFormat === "12h" ? SLOTS_12H : SLOTS_24H;
    const slotContainer = document.getElementById("bkTimeSlots");
    slotContainer.innerHTML = slots
      .map(
        (s, idx) => `
      <button type="button" class="slot-btn ${idx === state.booking.slotIndex ? "active" : ""}" data-slot-idx="${idx}">
        ${s}
      </button>`
      )
      .join("");

    slotContainer.querySelectorAll(".slot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.booking.slotIndex = Number(btn.dataset.slotIdx);
        renderScheduleOptions();
      });
    });
  }

  function getSelectedAddons() {
    const addonItems = [];
    document.querySelectorAll('#bkAddons input[type="checkbox"]').forEach((cb) => {
      if (cb.checked) addonItems.push(cb.dataset.label);
    });
    return addonItems;
  }

  function renderBookingSummary() {
    const svc = SERVICES[state.booking.service];
    const addonItems = getSelectedAddons();

    document.getElementById("bkUnitLabel").textContent = svc.unitLabel;
    document.getElementById("bkUnitSub").textContent = svc.unitSub;
    bkQty.textContent = state.booking.qty;

    document.getElementById("sumServiceName").textContent = svc.name;
    const unitTag = state.booking.service === "deep-clean" || state.booking.service === "pest-control"
      ? `${state.booking.qty} BHK`
      : `${state.booking.qty} Units`;
    document.getElementById("sumQtyText").textContent = unitTag;

    document.getElementById("sumAddonsList").innerHTML = addonItems
      .map((label) => `<div class="sum-line"><span>+ ${label}</span></div>`)
      .join("");
  }

  function renderBookingStep() {
    const step = state.booking.step;
    bkErrorMsg.textContent = "";

    [1, 2, 3, 4].forEach((n) => {
      document.getElementById(`step${n}`).hidden = n !== step;
    });

    document.querySelectorAll("#bookingStepper .step-item").forEach((el) => {
      const n = Number(el.dataset.step);
      el.classList.toggle("active", n === step);
      el.classList.toggle("done", n < step);
    });

    document.getElementById("bkReviewView").hidden = false;
    document.getElementById("bkSuccessView").hidden = true;
    document.getElementById("bookingFooter").hidden = false;

    bkBackBtn.disabled = step === 1;
    bkNextBtn.textContent = step === 4 ? "Submit Enquiry" : "Continue →";

    if (step === 4) {
      const days = getNextFourDays();
      const chosenDay = days[state.booking.dateIndex];
      const slots = state.booking.timeFormat === "12h" ? SLOTS_12H : SLOTS_24H;
      const chosenSlot = slots[state.booking.slotIndex];
      const svc = SERVICES[state.booking.service];
      const addons = getSelectedAddons();

      document.getElementById("bkRecapList").innerHTML = `
        <dt>Service</dt><dd>${svc.name} (${state.booking.qty} ${state.booking.service === "deep-clean" || state.booking.service === "pest-control" ? "BHK" : "Units"})</dd>
        <dt>Add-ons</dt><dd>${addons.length ? addons.join(", ") : "None"}</dd>
        <dt>Preferred</dt><dd>${chosenDay.label}, ${chosenDay.dateStr} &middot; ${chosenSlot} IST</dd>
        <dt>Client</dt><dd>${document.getElementById("bkName").value.trim() || "Guest"} (${document.getElementById("bkPhone").value.trim()})</dd>
        <dt>Address</dt><dd>${document.getElementById("bkAddress").value.trim()}</dd>
        <dt>Access</dt><dd>${document.getElementById("bkAccess").value.trim() || "Standard entry"} (Pets: ${document.getElementById("bkPets").value})</dd>
      `;
    }
  }

  function openBookingModal(serviceKey = "deep-clean", qty = 2, addons = []) {
    state.booking.step = 1;
    state.booking.service = SERVICES[serviceKey] ? serviceKey : "deep-clean";
    state.booking.qty = Math.max(1, Math.min(8, qty));
    bkServiceSelect.value = state.booking.service;

    document.querySelectorAll('#bkAddons input[type="checkbox"]').forEach((cb) => {
      cb.checked = addons.includes(cb.value);
    });

    const addressInput = document.getElementById("bkAddress");
    if (!addressInput.value && heroZip.value.trim()) {
      addressInput.placeholder = `House / Flat No., ${heroZip.value.trim()}, Udaipur`;
    }

    renderScheduleOptions();
    renderBookingSummary();
    renderBookingStep();
    bookingModal.hidden = false;
  }

  function closeBookingModal() {
    bookingModal.hidden = true;
  }

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openBookingModal(btn.dataset.openBooking, 2, []);
    });
  });

  document.getElementById("closeBookingModal").addEventListener("click", closeBookingModal);
  document.getElementById("doneBookingBtn").addEventListener("click", closeBookingModal);

  bkServiceSelect.addEventListener("change", () => {
    state.booking.service = bkServiceSelect.value;
    renderBookingSummary();
  });

  document.getElementById("qtyMinus").addEventListener("click", () => {
    if (state.booking.qty > 1) {
      state.booking.qty--;
      renderBookingSummary();
    }
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    if (state.booking.qty < 10) {
      state.booking.qty++;
      renderBookingSummary();
    }
  });

  document.querySelectorAll('#bkAddons input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", renderBookingSummary);
  });

  document.querySelectorAll(".fmt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fmt-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.booking.timeFormat = btn.dataset.fmt;
      renderScheduleOptions();
    });
  });

  bkBackBtn.addEventListener("click", () => {
    if (state.booking.step > 1) {
      state.booking.step--;
      renderBookingStep();
    }
  });

  bkNextBtn.addEventListener("click", () => {
    if (state.booking.step === 3) {
      const name = document.getElementById("bkName").value.trim();
      const phone = document.getElementById("bkPhone").value.trim();
      const address = document.getElementById("bkAddress").value.trim();
      if (!name || !phone || !address) {
        bkErrorMsg.textContent = "Please fill in your name, mobile number, and Udaipur address.";
        return;
      }
    }

    if (state.booking.step < 4) {
      state.booking.step++;
      renderBookingStep();
      return;
    }

    const ref = `RC-UDR-${Math.floor(1000 + Math.random() * 9000)}`;
    state.booking.confirmedRef = ref;
    const days = getNextFourDays();
    const chosenDay = days[state.booking.dateIndex];
    const slots = state.booking.timeFormat === "12h" ? SLOTS_12H : SLOTS_24H;
    const chosenSlot = slots[state.booking.slotIndex];
    const svc = SERVICES[state.booking.service];

    document.getElementById("bkConfirmCode").textContent = `#${ref}`;
    document.getElementById("bkSuccessDetails").innerHTML = `
      <strong>${svc.name}</strong><br>
      Preferred Slot: ${chosenDay.label}, ${chosenDay.dateStr} &middot; ${chosenSlot} IST<br>
      Address: ${document.getElementById("bkAddress").value.trim()}<br>
      Direct Line: <strong>+91 94132 28840</strong>
    `;

    document.getElementById("bkReviewView").hidden = true;
    document.getElementById("bkSuccessView").hidden = false;
    document.getElementById("bookingFooter").hidden = true;
  });

  document.getElementById("downloadIcsBtn").addEventListener("click", () => {
    const days = getNextFourDays();
    const chosen = days[state.booking.dateIndex].dateObj;
    const pad = (n) => String(n).padStart(2, "0");
    const ymd = `${chosen.getFullYear()}${pad(chosen.getMonth() + 1)}${pad(chosen.getDate())}`;
    const svcName = SERVICES[state.booking.service].name;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Choice Hospitality Services Udaipur//Enquiry//EN",
      "BEGIN:VEVENT",
      `UID:${state.booking.confirmedRef}@royalchoicehospitality.com`,
      `DTSTAMP:${ymd}T090000Z`,
      `DTSTART:${ymd}T090000`,
      `DTEND:${ymd}T110000`,
      `SUMMARY:Royal Choice Udaipur - ${svcName}`,
      `LOCATION:${document.getElementById("bkAddress").value.trim()}`,
      "DESCRIPTION:Royal Choice Hospitality Services Udaipur (+91 94132 28840).",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `royal-choice-${state.booking.confirmedRef || "enquiry"}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // ---------- 7. Royal Care+ Modal ----------
  const paywallModal = document.getElementById("paywallModal");

  function openPaywallModal() {
    paywallModal.hidden = false;
  }

  function closePaywallModal() {
    paywallModal.hidden = true;
  }

  document.querySelectorAll("[data-open-paywall]").forEach((btn) => {
    btn.addEventListener("click", openPaywallModal);
  });

  document.getElementById("closePaywallModal").addEventListener("click", closePaywallModal);

  [bookingModal, paywallModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      bookingModal.hidden = true;
      paywallModal.hidden = true;
    }
  });

  // ---------- 8. Sticky Header Scroll State ----------
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }, { passive: true });

  renderEstimator();
})();
