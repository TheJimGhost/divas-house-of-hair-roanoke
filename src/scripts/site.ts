/* ==========================================================================
   Diva's House of Hair — Interactive Salon Experience (TS)
   5524 Williamson Rd #7 (Lamplighter Mall), Roanoke, VA 24012 · (540) 563-4911
   ========================================================================== */

const SALON_PHONE_E164 = "+15405634911";

type DaySchedule = [number, number] | null;

// Verified GBP Hours in minutes from midnight (America/New_York)
const HOURS: Record<number, DaySchedule> = {
  0: null, // Sun: Closed
  1: null, // Mon: Closed
  2: [9 * 60, 19 * 60], // Tue: 9:00 AM – 7:00 PM
  3: [9 * 60, 19 * 60], // Wed: 9:00 AM – 7:00 PM
  4: [9 * 60, 19 * 60], // Thu: 9:00 AM – 7:00 PM
  5: [8 * 60, 19 * 60], // Fri: 8:00 AM – 7:00 PM
  6: [7 * 60, 19 * 60], // Sat: 7:00 AM – 7:00 PM
};

const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function initSite(): void {
  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function findNextOpenLabel(fromDay: number): string {
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = (fromDay + offset) % 7;
      const sched = HOURS[nextDay];
      if (sched) {
        const openStr = formatMinutes(sched[0]);
        if (offset === 1) return `Opens Tomorrow at ${openStr}`;
        return `Opens ${SHORT_DAYS[nextDay]} at ${openStr}`;
      }
    }
    return "Call (540) 563-4911 for Hours";
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const todaySched = HOURS[day];

    let isOpen = false;
    let label = "";

    if (todaySched) {
      const [openMins, closeMins] = todaySched;
      if (mins >= openMins && mins < closeMins) {
        isOpen = true;
        label = `Open Now · Closes ${formatMinutes(closeMins)}`;
      } else if (mins < openMins) {
        isOpen = false;
        label = `Closed · Opens Today at ${formatMinutes(openMins)}`;
      } else {
        isOpen = false;
        label = `Closed · ${findNextOpenLabel(day)}`;
      }
    } else {
      isOpen = false;
      label = `Closed Today · ${findNextOpenLabel(day)}`;
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 32);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Service Category Filtering
  const serviceTabs = document.querySelectorAll<HTMLButtonElement>("[data-service-filter]");
  const serviceCards = document.querySelectorAll<HTMLElement>("#services-grid .service-card");

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.serviceFilter ?? "all";
      serviceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
    if (lbCounter) {
      lbCounter.textContent = `${activeGalleryIndex + 1} / ${items.length}`;
    }
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Appointment Request Modal (SMS / Call)
  const modal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form") as HTMLFormElement | null;
  const formView = document.getElementById("booking-form-view");
  const confirmView = document.getElementById("booking-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("booking-reset-btn");
  const errEl = document.getElementById("booking-error");
  const serviceSelect = document.getElementById("bk-service") as HTMLSelectElement | null;
  const stylistSelect = document.getElementById("bk-stylist") as HTMLSelectElement | null;

  function openBookingModal(preselectedService?: string, preselectedStylist?: string): void {
    if (!modal) return;
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    if (preselectedStylist && stylistSelect) {
      stylistSelect.value = preselectedStylist;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeBookingModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-booking").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
      openBookingModal(btn.dataset.service, btn.dataset.stylist);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeBookingModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const service = String(data.get("service") || "");
    const stylist = String(data.get("stylist") || "");
    const day = String(data.get("day") || "");
    const time = String(data.get("time") || "");
    const name = String(data.get("name") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name) {
      if (errEl) {
        errEl.textContent = "Please enter your name so the salon knows who to schedule.";
      }
      document.getElementById("bk-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const notesPart = notes ? ` Notes: ${notes}.` : "";
    const smsBody = `Hi Diva's House of Hair! This is ${name}. I'd like to request an appointment for: ${service} (Stylist: ${stylist}) — ${day}, ${time}.${notesPart}`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${SALON_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        ["Guest", name],
        ["Service", service],
        ["Stylist Preference", stylist],
        ["Preferred Window", `${day} · ${time}`],
      ];
      if (notes) {
        rows.push(["Hair Notes", notes]);
      }
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeBookingModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
