// ============================================================================
// JelajahNusa.id - Main Landing Page Scripts
// ============================================================================

// --- Data ---

const dataAbBox = [
  "https://images.unsplash.com/photo-1541666282672-5f4aad922c63?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1605860632725-fa88d0ce7a07?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
];

const dataDstBox = [
  {
    id: 1,
    slug: "bali",
    articleCategory: "Pulau Dewata",
    articleTag: "Bahari • Budaya",
    articleTitle: "Bali",
    articleText:
      "Pantai berpasir, sawah terasering, dan budaya yang hangat di Pulau Dewata.",
    articleImage:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "2",
    slug: "raja-ampat",
    articleCategory: "Papua Barat",
    articleTag: "Bahari • Diving",
    articleTitle: "Raja Ampat",
    articleText: "Gugusan pulau karang dengan surga menyelam kelas dunia.",
    articleImage:
      "https://images.unsplash.com/photo-1703769605297-cc74106244d9?q=80&w=2084&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "3",
    slug: "bromo",
    articleCategory: "Jawa Timur",
    articleTag: "Pegunungan • Sunrise",
    articleTitle: "Bromo",
    articleText:
      "Matahari terbit di atas lautan pasir dan kawah yang berkabut.",
    articleImage:
      "https://images.unsplash.com/flagged/photo-1557804521-990f076ccb96?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "4",
    slug: "labuan-bajo",
    articleCategory: "NTT",
    articleTag: "Bahari • Pelayaran",
    articleTitle: "Labuan Bajo",
    articleText:
      "Pintu gerbang Pulau Komodo, dengan pelayaran dan senja memukau.",
    articleImage:
      "https://images.unsplash.com/photo-1619880889144-d6e252999afa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

const dataPackBox = [
  {
    id: "1",
    articleCategory: "4 Hari 3 Malam",
    articleGenres: ["pantai", "lainnya"],
    articleTitle: "Bali Escape",
    articleText: "Ubud, Uluwatu, dan sunset di Tanah Lot.",
    articlePrice: "2450000",
    articleRating: "4.9",
    isBestSeller: true,
    articleImage:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?q=80&w=1925&auto=format&fit=crop",
  },
  {
    id: "2",
    articleCategory: "2 Hari 1 Malam",
    articleGenres: ["gunung", "sabana"],
    articleTitle: "Bromo Sunrise Trip",
    articleText: "Penanjakan, lautan pasir, dan Savana.",
    articlePrice: "1350000",
    articleRating: "4.8",
    isBestSeller: false,
    articleImage: "assets/images/hero-div-slide-image4.jpg",
  },
  {
    id: "3",
    articleCategory: "5 Hari 4 Malam",
    articleGenres: ["pantai"],
    articleTitle: "Raja Ampat Discovery",
    articleText: "Island hopping, snorkeling, dan Wayag.",
    articlePrice: "5750000",
    articleRating: "4.9",
    isBestSeller: false,
    articleImage: "assets/images/hero-div-slide-image3.jpg",
  },
  {
    id: "4",
    articleCategory: "3 Hari 2 Malam",
    articleGenres: ["pantai", "sabana"],
    articleTitle: "Labuan Bajo Explorer",
    articleText: "Pulau Padar, Komodo, dan Pink Beach.",
    articlePrice: "3950000",
    articleRating: "4.8",
    isBestSeller: false,
    articleImage: "assets/images/hero-div-slide-image2.jpg",
  },
];

const FOTO_DEFAULT_PANEL = "assets/images/hero-div-slide-image1.jpg";

const dataPaket = {
  "Bali Escape": {
    durasi: "4 Hari 3 Malam",
    harga: 2450000,
    deskripsi: "Ubud, Uluwatu, dan sunset di Tanah Lot.",
    foto: "assets/images/hero-div-slide-image1.jpg",
  },
  "Bromo Sunrise Trip": {
    durasi: "2 Hari 1 Malam",
    harga: 1350000,
    deskripsi: "Penanjakan, lautan pasir, dan Savana.",
    foto: "assets/images/hero-div-slide-image2.jpg",
  },
  "Raja Ampat Discovery": {
    durasi: "5 Hari 4 Malam",
    harga: 5750000,
    deskripsi: "Island hopping, snorkeling, dan Wayag.",
    foto: "assets/images/hero-div-slide-image3.jpg",
  },
  "Labuan Bajo Explorer": {
    durasi: "3 Hari 2 Malam",
    harga: 3950000,
    deskripsi: "Pulau Padar, Komodo, dan Pink Beach.",
    foto: "assets/images/hero-div-slide-image4.jpg",
  },
};

// --- Shared Formatters ---

/** Format numeric or string price into "RpX.XXX.XXX". */
function formatIDR(price) {
  return Number(price)
    .toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
    .replace(/\s+/g, "");
}

/** Return today's local date as "YYYY-MM-DD". */
function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Format "YYYY-MM-DD" or Date object into "30 November 2026". */
function formatTanggal(tanggal) {
  const dateObj =
    typeof tanggal === "string" ? new Date(`${tanggal}T00:00:00`) : tanggal;

  return dateObj.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// --- Section 1: About Bento Gallery & Lightbox ---

function initAboutGallery() {
  const bentoItems = document.querySelectorAll(".bento-item");
  const lightboxEl = document.getElementById("aboutLightboxModal");
  const lightboxImg = document.getElementById("aboutLightboxImg");
  const lightboxTitle = document.getElementById("aboutLightboxTitle");
  const lightboxModal =
    lightboxEl && window.bootstrap ? new bootstrap.Modal(lightboxEl) : null;

  bentoItems.forEach((item) => {
    const index = Number(item.dataset.bentoIndex);
    const imgSrc = dataAbBox[index];
    const imgEl = item.querySelector(".bento-img");

    if (imgEl && imgSrc) {
      imgEl.src = imgSrc;
    }

    item.addEventListener("click", () => {
      if (!lightboxModal || !lightboxImg || !imgSrc) return;
      lightboxImg.src = imgSrc;
      lightboxImg.alt = item.dataset.location || "Galeri JelajahNusa";
      if (lightboxTitle) {
        lightboxTitle.textContent = item.dataset.location || "Galeri Nusantara";
      }
      lightboxModal.show();
    });
  });
}

// --- Section 2: Destination Cards ---

function initDestinationCards() {
  const container = document.querySelector(".destination-section .card-flex");
  const template = document.querySelector(".destination-card-col");
  if (!container || !template) return;

  dataDstBox.forEach((item, index) => {
    const card = index === 0 ? template : template.cloneNode(true);
    const img = card.querySelector(".card-destination-img img");
    const badge = card.querySelector(".span-category-place");
    const info = card.querySelector(".card-destination-info");

    if (img && item.articleImage) {
      img.src = item.articleImage;
      img.alt = item.articleTitle;
    }

    if (badge) {
      badge.innerHTML = `<i class="fa-solid fa-location-dot text-info"></i> ${item.articleCategory}`;
    }

    if (info) {
      const metaEl = info.querySelector(".destination-meta");
      const linkEl = info.querySelector(".detail-card-destination");

      if (metaEl && item.articleTag) metaEl.textContent = item.articleTag;
      info.querySelector(".destination-card-title").textContent =
        item.articleTitle;
      info.querySelector(".destination-card-text").textContent =
        item.articleText;
      if (linkEl && item.slug) linkEl.href = `destinasi.html?slug=${item.slug}`;
    }

    card.setAttribute("data-aos-delay", String(index * 80));
    if (index > 0) container.appendChild(card);
  });
}

// --- Section 3: Package Cards & Category Filter ---

function initPackageCards() {
  const container = document.querySelector(".package-section .card-flex");
  const template = document.querySelector(".package-card-col");
  if (!container || !template) return;

  dataPackBox.forEach((item, index) => {
    const card = index === 0 ? template : template.cloneNode(true);
    card.dataset.genres = item.articleGenres.join(",");

    const img = card.querySelector(".card-package-img img");
    const badge = card.querySelector(".span-category-place");
    const bestSellerBadge = card.querySelector(".badge-terlaris");
    const info = card.querySelector(".card-package-info");

    if (img && item.articleImage) {
      img.src = item.articleImage;
      img.alt = item.articleTitle;
    }

    if (badge) {
      badge.textContent = item.articleCategory;
    }

    if (bestSellerBadge) {
      bestSellerBadge.classList.toggle("d-none", !item.isBestSeller);
    }

    if (info) {
      const ratingEl = info.querySelector(".package-rating");
      const detailBtn = info.querySelector(".btn-package-detail");

      info.querySelector(".package-card-title").textContent = item.articleTitle;
      info.querySelector(".package-card-text").textContent = item.articleText;
      info.querySelector(".package-card-price").textContent = formatIDR(
        item.articlePrice,
      );

      if (ratingEl && item.articleRating) {
        ratingEl.innerHTML = `<i class="fa-solid fa-star text-warning me-1"></i>${item.articleRating}`;
      }

      if (detailBtn) {
        detailBtn.dataset.paket = item.articleTitle;
      }
    }

    card.setAttribute("data-aos-delay", String(index * 80));
    if (index > 0) container.appendChild(card);
  });
}

function filterPackages(selectedFilter) {
  const cards = document.querySelectorAll(".package-card-col");

  cards.forEach((card) => {
    const genres = (card.dataset.genres || "").split(",");
    const matches = selectedFilter === "all" || genres.includes(selectedFilter);

    card.classList.toggle("d-none", !matches);
    if (matches) {
      card.classList.add("aos-animate");
    }
  });

  if (window.AOS) {
    AOS.refresh();
  }
}

function initPackageFilters() {
  const sortingButtons = document.querySelectorAll(".sorting-button-packages");

  sortingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      sortingButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      filterPackages(button.dataset.filter || "all");
    });
  });
}

// --- Section 4: Contact Form Validation & Alerts ---

function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const successAlert = document.getElementById("contactSuccessAlert");
  const successText = document.getElementById("contactSuccessText");
  const failAlert = document.getElementById("contactFailAlert");
  const failText = document.getElementById("contactFailText");

  document.querySelectorAll("[data-alert-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.alertClose);
      if (target) target.classList.add("d-none");
    });
  });

  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const requiredFields = contactForm.querySelectorAll("[required]");
    const hasEmptyField = Array.from(requiredFields).some(
      (field) => field.value.trim() === "",
    );

    if (!contactForm.checkValidity() || hasEmptyField) {
      event.stopPropagation();
      contactForm.classList.add("was-validated");

      if (successAlert) successAlert.classList.add("d-none");
      if (failAlert && failText) {
        failText.textContent =
          "Mohon lengkapi semua kolom yang wajib diisi dengan benar sebelum mengirim pesan.";
        failAlert.classList.remove("d-none");
      }
      return;
    }

    const senderName =
      document.getElementById("contactName")?.value.trim() || "Pelanggan";

    if (failAlert) failAlert.classList.add("d-none");
    if (successAlert && successText) {
      successText.textContent = `Terima kasih, ${senderName}! Pesan Anda telah diterima dan tim kami akan membalas dalam 1x24 jam kerja.`;
      successAlert.classList.remove("d-none");
    }

    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });
}

// --- Section 5: Booking Popout Modal, Live Preview & Invoice ---

function initBookingModal() {
  const allSection = document.querySelector(".all-section");
  const modal = document.getElementById("formPaymentModal");
  const closeBtn = document.getElementById("tutupFormBooking");
  const closeInvoiceBtn = document.getElementById("tombolTutupInvoice");

  const inputNama = document.getElementById("nama");
  const inputKontak = document.getElementById("kontak");
  const inputPaket = document.getElementById("paket");
  const inputJumlah = document.getElementById("jumlah");
  const inputBerangkat = document.getElementById("berangkat");

  const bagianForm = document.getElementById("bagianForm");
  const formBooking = document.getElementById("formBooking");
  const bagianInvoice = document.getElementById("bagianInvoice");
  const pesanError = document.getElementById("pesanError");
  const returnButton = document.getElementById("tombolKembali");

  const panelKiriBg = document.getElementById("panelKiriBg");
  const panelAwal = document.getElementById("panelAwal");
  const panelPreview = document.getElementById("panelPreview");
  const panelInvoice = document.getElementById("panelInvoice");
  const previewDurasi = document.getElementById("previewDurasi");
  const previewJudul = document.getElementById("previewJudul");
  const previewDeskripsi = document.getElementById("previewDeskripsi");
  const previewRincian = document.getElementById("previewRincian");
  const previewTotal = document.getElementById("previewTotal");
  const invoicePreviewJudul = document.getElementById("invoicePreviewJudul");

  let urutanInvoice = 1;

  if (inputBerangkat) {
    inputBerangkat.min = getTodayISO();
  }

  function setFotoPanelKiri(fotoUrl) {
    if (!panelKiriBg) return;
    panelKiriBg.style.backgroundImage = `url("${fotoUrl}")`;
    panelKiriBg.classList.remove("fade-in");
    void panelKiriBg.offsetWidth;
    panelKiriBg.classList.add("fade-in");
  }

  function updatePanelKiri(mode = "form") {
    const paketDipilih = inputPaket ? inputPaket.value : "";
    const detail = dataPaket[paketDipilih];

    if (mode === "invoice" && detail) {
      setFotoPanelKiri(detail.foto);
      panelAwal.classList.add("d-none");
      panelPreview.classList.add("d-none");
      panelInvoice.classList.remove("d-none");
      if (invoicePreviewJudul) {
        invoicePreviewJudul.textContent = `${paketDipilih} (${detail.durasi})`;
      }
      return;
    }

    panelInvoice.classList.add("d-none");

    if (!detail) {
      setFotoPanelKiri(FOTO_DEFAULT_PANEL);
      panelAwal.classList.remove("d-none");
      panelPreview.classList.add("d-none");
      return;
    }

    setFotoPanelKiri(detail.foto);
    panelAwal.classList.add("d-none");
    panelPreview.classList.remove("d-none");

    previewDurasi.textContent = detail.durasi;
    previewJudul.textContent = paketDipilih;
    previewDeskripsi.textContent = detail.deskripsi;

    const jumlahOrang = Math.max(1, Number(inputJumlah?.value) || 1);
    previewRincian.textContent = `${jumlahOrang} orang × ${formatIDR(detail.harga)}`;
    previewTotal.textContent = formatIDR(detail.harga * jumlahOrang);
  }

  function bukaFormBooking(namaPaket = "") {
    if (!modal) return;

    if (namaPaket && inputPaket && dataPaket[namaPaket]) {
      inputPaket.value = namaPaket;
    }

    bagianForm.classList.remove("d-none");
    bagianInvoice.classList.add("d-none");
    pesanError.classList.add("d-none");
    updatePanelKiri("form");

    modal.classList.remove("d-none");
    if (allSection) allSection.classList.add("site-blurred");
    document.body.style.overflow = "hidden";
  }

  function tutupModalBooking() {
    if (!modal) return;
    modal.classList.add("d-none");
    if (allSection) allSection.classList.remove("site-blurred");
    document.body.style.overflow = "";
  }

  function buatNomorInvoice() {
    const tgl = getTodayISO().replace(/-/g, "");
    const kode = String(urutanInvoice++).padStart(2, "0");
    return `#JN-${tgl}-${kode}`;
  }

  function validateBookingInput() {
    const nama = inputNama.value.trim();
    const kontak = inputKontak.value.trim();
    const paket = inputPaket.value;
    const jumlahRaw = inputJumlah.value.trim();
    const jumlah = Number(jumlahRaw);
    const berangkat = inputBerangkat.value;
    const hariIniStr = getTodayISO();
    const errors = [];

    if (nama === "") {
      errors.push("Nama pemesan wajib diisi!");
    } else if (nama.length < 3) {
      errors.push("Nama pemesan minimal 3 karakter!");
    }

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontak);
    const isPhoneValid = /^[0-9+\-\s()]{8,18}$/.test(kontak);
    if (kontak === "") {
      errors.push("No. WhatsApp atau Email wajib diisi!");
    } else if (!isEmailValid && !isPhoneValid) {
      errors.push(
        "Masukkan No. WhatsApp (minimal 8 digit) atau Email yang valid!",
      );
    }

    if (paket === "" || !dataPaket[paket]) {
      errors.push("Wajib memilih salah satu paket!");
    }

    if (jumlahRaw === "") {
      errors.push("Jumlah orang wajib diisi!");
    } else if (!Number.isInteger(jumlah) || jumlah < 1) {
      errors.push("Jumlah orang harus bilangan bulat, minimal 1!");
    } else if (jumlah > 20) {
      errors.push("Jumlah orang tidak boleh lebih dari 20!");
    }

    const tahunBerangkat = berangkat ? Number(berangkat.split("-")[0]) : 0;
    const tahunMaks = new Date().getFullYear() + 5;
    if (berangkat === "") {
      errors.push("Wajib mengisi tanggal berangkat!");
    } else if (berangkat < hariIniStr || tahunBerangkat > tahunMaks) {
      errors.push("Tanggal keberangkatan tidak valid!");
    }

    return { errors, data: { nama, kontak, paket, jumlah, berangkat } };
  }

  function renderInvoice({ nama, kontak, paket, jumlah, berangkat }) {
    const detail = dataPaket[paket];
    const total = detail.harga * jumlah;

    document.getElementById("outInvoiceNo").textContent = buatNomorInvoice();
    document.getElementById("outTglPesan").textContent = formatTanggal(
      new Date(),
    );
    document.getElementById("outNama").textContent = nama;
    document.getElementById("outKontak").textContent = kontak;
    document.getElementById("outPaket").textContent = paket;
    document.getElementById("outBerangkat").textContent =
      formatTanggal(berangkat);
    document.getElementById("outDurasi").textContent = detail.durasi;
    document.getElementById("outPeserta").textContent = `${jumlah} orang`;
    document.getElementById("outHarga").textContent = formatIDR(detail.harga);
    document.getElementById("outTotal").textContent = formatIDR(total);

    pesanError.classList.add("d-none");
    bagianForm.classList.add("d-none");
    bagianInvoice.classList.remove("d-none");
    updatePanelKiri("invoice");
  }

  document.querySelectorAll(".btn-package-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      bukaFormBooking(btn.dataset.paket || "");
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", tutupModalBooking);
  if (closeInvoiceBtn)
    closeInvoiceBtn.addEventListener("click", tutupModalBooking);

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) tutupModalBooking();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      modal &&
      !modal.classList.contains("d-none")
    ) {
      tutupModalBooking();
    }
  });

  if (inputPaket) {
    inputPaket.addEventListener("change", () => updatePanelKiri("form"));
  }
  if (inputJumlah) {
    inputJumlah.addEventListener("input", () => updatePanelKiri("form"));
  }

  if (formBooking) {
    formBooking.addEventListener("submit", (event) => {
      event.preventDefault();
      const { errors, data } = validateBookingInput();

      if (errors.length > 0) {
        pesanError.innerHTML = errors.join("<br>");
        pesanError.classList.remove("d-none");
        return;
      }

      renderInvoice(data);
    });
  }

  if (returnButton) {
    returnButton.addEventListener("click", () => {
      bagianForm.classList.remove("d-none");
      bagianInvoice.classList.add("d-none");
      updatePanelKiri("form");
    });
  }

  updatePanelKiri("form");

  // Optional Hero Quick Search prefill
  const heroSearchForm = document.getElementById("heroSearchForm");
  if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedDest =
        document.getElementById("heroDestinasi")?.value || "";
      const selectedDate = document.getElementById("heroTanggal")?.value || "";
      const selectedCount = document.getElementById("heroPeserta")?.value || "";

      if (selectedDest && inputPaket) inputPaket.value = selectedDest;
      if (selectedDate && inputBerangkat) inputBerangkat.value = selectedDate;
      if (selectedCount && inputJumlah) inputJumlah.value = selectedCount;

      document
        .getElementById("packages")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }
}

// --- Section 6: Animate on Scroll (AOS) ---

function initAOS() {
  if (!window.AOS) return;

  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
  });
}

// --- Section 7: Back to Top Button ---

function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTopBtn");
  const aboutSection = document.getElementById("about-section");
  if (!backToTopBtn || !aboutSection) return;

  const updateVisibility = () => {
    const aboutRect = aboutSection.getBoundingClientRect();
    const hasEnteredAbout = aboutRect.top <= window.innerHeight * 0.6;

    backToTopBtn.classList.toggle("show", hasEnteredAbout);
    backToTopBtn.setAttribute("aria-hidden", String(!hasEnteredAbout));
    backToTopBtn.tabIndex = hasEnteredAbout ? 0 : -1;
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("resize", updateVisibility, { passive: true });
  updateVisibility();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// --- Bootstrap Application ---

initAboutGallery();
initDestinationCards();
initPackageCards();
initPackageFilters();
initContactForm();
initBookingModal();
initAOS();
initBackToTop();
