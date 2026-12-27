/* ==========================================================================
   HOTEL GREEN NEST, JHARSUGUDA — Site JavaScript
   ==========================================================================
   Quick Edit Guide:
   - Update HOTEL_WHATSAPP_NUMBER below (digits only, with 91 country code)
     so booking inquiries open the right WhatsApp chat.
   - Update HOTEL_EMAIL below for email booking drafts.
   ========================================================================== */

const HOTEL_CONFIG = {
  whatsappNumber: "916645271000", // Replace with your hotel's WhatsApp number
  email: "reservations@hotelgreennestjharsuguda.in",
  name: "Hotel Green Nest, Jharsuguda"
};

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Current Year in Footer ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 2. Sticky Header Border on Scroll ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ---------- 3. Mobile Menu Toggle ---------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 4. Gallery Category Filter ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryItems.forEach((item) => {
          const matches = category === "all" || item.dataset.category === category;
          item.classList.toggle("hidden", !matches);
        });
      });
    });
  }

  /* ---------- 5. Gallery Lightbox Viewer ---------- */
  const lightbox = document.getElementById("lightbox");
  if (lightbox && galleryItems.length) {
    const lightboxImg = lightbox.querySelector("img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    };

    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        const title = item.querySelector("figcaption strong")?.textContent || img.alt;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = title;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  /* ---------- 6. Pre-select Room Type from URL Query (?room=...) ---------- */
  const roomSelect = document.getElementById("roomType");
  if (roomSelect) {
    const params = new URLSearchParams(window.location.search);
    const chosen = params.get("room");
    if (chosen) {
      Array.from(roomSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === chosen.toLowerCase()) {
          roomSelect.value = opt.value;
        }
      });
    }
  }

  /* ---------- 7. Booking / Inquiry Form Default Dates ---------- */
  const checkInInput = document.getElementById("checkIn");
  const checkOutInput = document.getElementById("checkOut");
  if (checkInInput && checkOutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const fmt = (d) => d.toISOString().split("T")[0];

    checkInInput.min = fmt(today);
    checkOutInput.min = fmt(tomorrow);
    if (!checkInInput.value) checkInInput.value = fmt(today);
    if (!checkOutInput.value) checkOutInput.value = fmt(tomorrow);

    checkInInput.addEventListener("change", () => {
      const next = new Date(checkInInput.value);
      next.setDate(next.getDate() + 1);
      const minOut = fmt(next);
      checkOutInput.min = minOut;
      if (checkOutInput.value < minOut) {
        checkOutInput.value = minOut;
      }
    });
  }

  /* ---------- 8. Booking Form Confirmation + WhatsApp / Email Handoff ---------- */
  const bookingForm = document.getElementById("bookingForm");
  const formStatus = document.getElementById("formStatus");

  if (bookingForm && formStatus) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(bookingForm);
      const name = (data.get("fullName") || "").trim();
      const phone = (data.get("phone") || "").trim();
      const room = data.get("roomType") || "Deluxe Room";
      const guests = data.get("guests") || "2 Adults";
      const checkIn = data.get("checkIn") || "";
      const checkOut = data.get("checkOut") || "";
      const request = (data.get("notes") || "").trim();

      const messageLines = [
        `Hello ${HOTEL_CONFIG.name}, I would like to request a room booking:`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Room Type: ${room}`,
        `Guests: ${guests}`,
        `Check-in: ${checkIn}`,
        `Check-out: ${checkOut}`
      ];
      if (request) messageLines.push(`Notes: ${request}`);

      const plainMessage = messageLines.join("\n");
      const whatsappUrl = `https://wa.me/${HOTEL_CONFIG.whatsappNumber}?text=${encodeURIComponent(plainMessage)}`;
      const mailtoUrl = `mailto:${HOTEL_CONFIG.email}?subject=${encodeURIComponent(`Room Inquiry - ${room} (${checkIn})`)}&body=${encodeURIComponent(plainMessage)}`;

      formStatus.innerHTML = `
        <strong>Thank you, ${escapeHtml(name)}.</strong> Your inquiry for a <strong>${escapeHtml(room)}</strong>
        (${escapeHtml(checkIn)} to ${escapeHtml(checkOut)}) is ready to send directly to our front desk.
        <div class="form-status-actions">
          <a class="btn btn-primary btn-sm" href="${whatsappUrl}" target="_blank" rel="noopener">Send via WhatsApp</a>
          <a class="btn btn-outline btn-sm" href="${mailtoUrl}">Send via Email</a>
        </div>
      `;
      formStatus.classList.add("show");
      formStatus.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
});

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
