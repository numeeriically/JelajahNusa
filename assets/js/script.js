// ============================================================================================ //

    // Calling Elements
const heroBox = document.getElementById('hero-box-img');
const templateCard = document.querySelector('.destination-card-col')
const destinationSection = document.querySelector('.destination-section .card-flex')

const packageSection = document.querySelector('.package-section .card-flex')
const templateCard2 = document.querySelector('.package-card-col')

// ============================================================================================ //

    // General Scripts

const dataAbBox = [
    "https://images.unsplash.com/photo-1541666282672-5f4aad922c63?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1605860632725-fa88d0ce7a07?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
]

// About Bento Gallery & Lightbox Popout
const bentoItems = document.querySelectorAll(".bento-item");
const aboutLightboxEl = document.getElementById("aboutLightboxModal");
const aboutLightboxImg = document.getElementById("aboutLightboxImg");
const aboutLightboxTitle = document.getElementById("aboutLightboxTitle");
const aboutLightboxModal =
    aboutLightboxEl && window.bootstrap
        ? new bootstrap.Modal(aboutLightboxEl)
        : null;

bentoItems.forEach((item) => {
    const idx = Number(item.dataset.bentoIndex);
    const imgSrc = dataAbBox[idx];
    const imgEl = item.querySelector(".bento-img");

    if (imgEl && imgSrc) {
        imgEl.src = imgSrc;
    }

    item.addEventListener("click", () => {
        if (!aboutLightboxModal || !aboutLightboxImg || !imgSrc) return;
        aboutLightboxImg.src = imgSrc;
        aboutLightboxImg.alt = item.dataset.location || "Galeri JelajahNusa";
        if (aboutLightboxTitle) {
            aboutLightboxTitle.textContent =
                item.dataset.location || "Galeri Nusantara";
        }
        aboutLightboxModal.show();
    });
});

if (heroBox) {
    heroBox.src = dataImg[0];
}

    

const dataDstBox = [
    {
        id: 1,
        slug: "bali",
        articleCategory: "Pulau Dewata",
        articleTag: "Bahari • Budaya",
        articleTitle: "Bali",
        articleText: "Pantai berpasir, sawah terasering, dan budaya yang hangat di Pulau Dewata.",
        articleImage: "https://images.unsplash.com/photo-1604999333679-b86d54738315?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },

    {
        id: "2",
        slug: "raja-ampat",
        articleCategory: "Papua Barat",
        articleTag: "Bahari • Diving",
        articleTitle: "Raja Ampat",
        articleText: "Gugusan pulau karang dengan surga menyelam kelas dunia.",
        articleImage: "https://images.unsplash.com/photo-1703769605297-cc74106244d9?q=80&w=2084&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },

    {
        id: "3",
        slug: "bromo",
        articleCategory: "Jawa Timur",
        articleTag: "Pegunungan • Sunrise",
        articleTitle: "Bromo",
        articleText: "Matahari terbit di atas lautan pasir dan kawah yang berkabut.",
        articleImage: "https://images.unsplash.com/flagged/photo-1557804521-990f076ccb96?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },

    {
        id: "4",
        slug: "labuan-bajo",
        articleCategory: "NTT",
        articleTag: "Bahari • Pelayaran",
        articleTitle: "Labuan Bajo",
        articleText: "Pintu gerbang Pulau Komodo, dengan pelayaran dan senja memukau.",
        articleImage: "https://images.unsplash.com/photo-1619880889144-d6e252999afa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
]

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
        articleImage: "https://images.unsplash.com/photo-1604999333679-b86d54738315?q=80&w=1925&auto=format&fit=crop"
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
        articleImage: "assets/images/hero-div-slide-image4.jpg"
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
        articleImage: "assets/images/hero-div-slide-image3.jpg"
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
        articleImage: "assets/images/hero-div-slide-image2.jpg"
    },
    
]

const formatIDR = (price) =>
    Number(price)
        .toLocaleString("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        })
        .replace(/\s+/g, "");

if (destinationSection && templateCard) {
    dataDstBox.forEach(({ slug, articleCategory, articleTag, articleText, articleTitle, articleImage }, index) => {
        const articleCard = index === 0 ? templateCard : templateCard.cloneNode(true);

        const img = articleCard.querySelector(".card-destination-img img");
        if (img && articleImage) {
            img.src = articleImage;
            img.alt = articleTitle;
        }

        const categoryBadge = articleCard.querySelector(".span-category-place");
        if (categoryBadge) {
            categoryBadge.innerHTML = `<i class="fa-solid fa-location-dot text-info"></i> ${articleCategory}`;
        }

        const content = articleCard.querySelector(".card-destination-info");
        if (content) {
            const metaEl = content.querySelector(".destination-meta");
            if (metaEl && articleTag) metaEl.textContent = articleTag;
            content.querySelector(".destination-card-title").textContent = articleTitle;
            content.querySelector(".destination-card-text").textContent = articleText;
            const linkEl = content.querySelector(".detail-card-destination");
            if (linkEl && slug) {
                linkEl.href = `destinasi.html?slug=${slug}`;
            }
        }

        articleCard.setAttribute("data-aos-delay", String(index * 80));

        if (index > 0) destinationSection.appendChild(articleCard);
    });
}

if (packageSection && templateCard2) {
    dataPackBox.forEach(({ articleCategory, articleGenres, articleText, articleTitle, articlePrice, articleRating, isBestSeller, articleImage }, index) => {
        const packageCard = index === 0 ? templateCard2 : templateCard2.cloneNode(true);
        packageCard.dataset.genres = articleGenres.join(",");

        const img = packageCard.querySelector(".card-package-img img");
        if (img && articleImage) {
            img.src = articleImage;
            img.alt = articleTitle;
        }

        const categoryBadge = packageCard.querySelector(".span-category-place");
        if (categoryBadge) {
            categoryBadge.textContent = articleCategory;
        }

        const bestSellerBadge = packageCard.querySelector(".badge-terlaris");
        if (bestSellerBadge) {
            bestSellerBadge.classList.toggle("d-none", !isBestSeller);
        }

        const content = packageCard.querySelector(".card-package-info");
        if (content) {
            content.querySelector(".package-card-title").textContent = articleTitle;
            content.querySelector(".package-card-text").textContent = articleText;
            content.querySelector(".package-card-price").textContent = formatIDR(articlePrice);

            const ratingEl = content.querySelector(".package-rating");
            if (ratingEl && articleRating) {
                ratingEl.innerHTML = `<i class="fa-solid fa-star text-warning me-1"></i>${articleRating}`;
            }

            const detailBtn = content.querySelector(".btn-package-detail");
            if (detailBtn) {
                detailBtn.dataset.paket = articleTitle;
            }
        }

        packageCard.setAttribute("data-aos-delay", String(index * 80));

        if (index > 0) packageSection.appendChild(packageCard);
    });
}

// Package Sorting & Filter Kategori
const sortingButtons = document.querySelectorAll(".sorting-button-packages");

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

// ============================================================================================ //

    // Contact Form Validation & Submission Feedback
const contactForm = document.getElementById("contactForm");
const contactSuccessAlert = document.getElementById("contactSuccessAlert");
const contactSuccessText = document.getElementById("contactSuccessText");
const contactFailAlert = document.getElementById("contactFailAlert");
const contactFailText = document.getElementById("contactFailText");

document.querySelectorAll("[data-alert-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.alertClose);
        if (target) target.classList.add("d-none");
    });
});

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const requiredFields = contactForm.querySelectorAll("[required]");
        const hasEmptyField = Array.from(requiredFields).some(
            (field) => field.value.trim() === ""
        );

        if (!contactForm.checkValidity() || hasEmptyField) {
            event.stopPropagation();
            contactForm.classList.add("was-validated");

            if (contactSuccessAlert) contactSuccessAlert.classList.add("d-none");
            if (contactFailAlert && contactFailText) {
                contactFailText.textContent =
                    "Mohon lengkapi semua kolom yang wajib diisi dengan benar sebelum mengirim pesan.";
                contactFailAlert.classList.remove("d-none");
            }
            return;
        }

        const senderName =
            document.getElementById("contactName")?.value.trim() || "Pelanggan";

        if (contactFailAlert) contactFailAlert.classList.add("d-none");
        if (contactSuccessAlert && contactSuccessText) {
            contactSuccessText.textContent = `Terima kasih, ${senderName}! Pesan Anda telah diterima dan tim kami akan membalas dalam 1x24 jam kerja.`;
            contactSuccessAlert.classList.remove("d-none");
        }

        contactForm.reset();
        contactForm.classList.remove("was-validated");
    });
}

// ============================================================================================ //
// Popout Form Pemesanan, Live Preview, Validasi & Invoice

const allSection = document.querySelector(".all-section");
const formPaymentModal = document.getElementById("formPaymentModal");
const tutupFormBooking = document.getElementById("tutupFormBooking");
const tombolTutupInvoice = document.getElementById("tombolTutupInvoice");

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

// Elemen Panel Kiri (Live Preview & Ringkasan Trip)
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

// Data paket wisata (sinkron dengan dataPackBox di halaman utama)
const fotoDefaultPanel = "assets/images/hero-div-slide-image1.jpg";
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

// Format tanggal lokal YYYY-MM-DD untuk atribut min input date
function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

if (inputBerangkat) {
    inputBerangkat.min = getTodayISO();
}

// Mengubah string "YYYY-MM-DD" atau objek Date menjadi teks "30 November 2026"
function formatTanggal(tanggal) {
    const dateObj =
        typeof tanggal === "string"
            ? new Date(`${tanggal}T00:00:00`)
            : tanggal;
    return dateObj.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

// Ganti foto panel kiri dengan efek fade-in halus
function setFotoPanelKiri(fotoUrl) {
    if (!panelKiriBg) return;
    panelKiriBg.style.backgroundImage = `url("${fotoUrl}")`;
    panelKiriBg.classList.remove("fade-in");
    void panelKiriBg.offsetWidth;
    panelKiriBg.classList.add("fade-in");
}

// Update panel kiri & estimasi harga secara real-time saat memilih paket atau mengisi jumlah peserta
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
        setFotoPanelKiri(fotoDefaultPanel);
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

// Buka & tutup popout form pemesanan
function bukaFormBooking(namaPaket = "") {
    if (!formPaymentModal) return;

    if (namaPaket && inputPaket && dataPaket[namaPaket]) {
        inputPaket.value = namaPaket;
    }

    bagianForm.classList.remove("d-none");
    bagianInvoice.classList.add("d-none");
    pesanError.classList.add("d-none");
    updatePanelKiri("form");

    formPaymentModal.classList.remove("d-none");
    if (allSection) allSection.classList.add("site-blurred");
    document.body.style.overflow = "hidden";
}

function tutupModalBooking() {
    if (!formPaymentModal) return;
    formPaymentModal.classList.add("d-none");
    if (allSection) allSection.classList.remove("site-blurred");
    document.body.style.overflow = "";
}

// Pasang listener ke setiap tombol "Detail Paket"
document.querySelectorAll(".btn-package-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
        bukaFormBooking(btn.dataset.paket || "");
    });
});

if (tutupFormBooking) tutupFormBooking.addEventListener("click", tutupModalBooking);
if (tombolTutupInvoice) tombolTutupInvoice.addEventListener("click", tutupModalBooking);

if (formPaymentModal) {
    formPaymentModal.addEventListener("click", (event) => {
        if (event.target === formPaymentModal) {
            tutupModalBooking();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        formPaymentModal &&
        !formPaymentModal.classList.contains("d-none")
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

// Nomor invoice otomatis (#JN-YYYYMMDD-XX)
let urutanInvoice = 1;
function buatNomorInvoice() {
    const tgl = getTodayISO().replace(/-/g, "");
    const kode = String(urutanInvoice++).padStart(2, "0");
    return `#JN-${tgl}-${kode}`;
}

if (formBooking) {
    formBooking.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = inputNama.value.trim();
        const kontak = inputKontak.value.trim();
        const paket = inputPaket.value;
        const jumlahRaw = inputJumlah.value.trim();
        const jumlah = Number(jumlahRaw);
        const berangkat = inputBerangkat.value;
        const hariIniStr = getTodayISO();

        const daftarError = [];

        if (nama === "") {
            daftarError.push("Nama pemesan wajib diisi!");
        } else if (nama.length < 3) {
            daftarError.push("Nama pemesan minimal 3 karakter!");
        }

        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontak);
        const isPhoneValid = /^[0-9+\-\s()]{8,18}$/.test(kontak);
        if (kontak === "") {
            daftarError.push("No. WhatsApp atau Email wajib diisi!");
        } else if (!isEmailValid && !isPhoneValid) {
            daftarError.push("Masukkan No. WhatsApp (minimal 8 digit) atau Email yang valid!");
        }

        if (paket === "" || !dataPaket[paket]) {
            daftarError.push("Wajib memilih salah satu paket!");
        }

        if (jumlahRaw === "") {
            daftarError.push("Jumlah orang wajib diisi!");
        } else if (!Number.isInteger(jumlah) || jumlah < 1) {
            daftarError.push("Jumlah orang harus bilangan bulat, minimal 1!");
        } else if (jumlah > 20) {
            daftarError.push("Jumlah orang tidak boleh lebih dari 20!");
        }

        const tahunBerangkat = berangkat ? Number(berangkat.split("-")[0]) : 0;
        const tahunMaks = new Date().getFullYear() + 5;
        if (berangkat === "") {
            daftarError.push("Wajib mengisi tanggal berangkat!");
        } else if (berangkat < hariIniStr || tahunBerangkat > tahunMaks) {
            daftarError.push("Tanggal keberangkatan tidak valid!");
        }

        if (daftarError.length > 0) {
            pesanError.innerHTML = daftarError.join("<br>");
            pesanError.classList.remove("d-none");
            return;
        }

        const detail = dataPaket[paket];
        const total = detail.harga * jumlah;

        document.getElementById("outInvoiceNo").textContent = buatNomorInvoice();
        document.getElementById("outTglPesan").textContent = formatTanggal(new Date());
        document.getElementById("outNama").textContent = nama;
        document.getElementById("outKontak").textContent = kontak;
        document.getElementById("outPaket").textContent = paket;
        document.getElementById("outBerangkat").textContent = formatTanggal(berangkat);
        document.getElementById("outDurasi").textContent = detail.durasi;
        document.getElementById("outPeserta").textContent = `${jumlah} orang`;
        document.getElementById("outHarga").textContent = formatIDR(detail.harga);
        document.getElementById("outTotal").textContent = formatIDR(total);

        pesanError.classList.add("d-none");
        bagianForm.classList.add("d-none");
        bagianInvoice.classList.remove("d-none");
        updatePanelKiri("invoice");
    });
}

if (returnButton) {
    returnButton.addEventListener("click", function () {
        bagianForm.classList.remove("d-none");
        bagianInvoice.classList.add("d-none");
        updatePanelKiri("form");
    });
}

// Inisialisasi tampilan awal panel kiri
updatePanelKiri("form");


const heroSearchForm = document.getElementById("heroSearchForm");

if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const selectedDest = document.getElementById("heroDestinasi")?.value || "";
        const selectedDate = document.getElementById("heroTanggal")?.value || "";
        const selectedCount = document.getElementById("heroPeserta")?.value || "";

        if (selectedDest && inputPaket) inputPaket.value = selectedDest;
        if (selectedDate && inputBerangkat) inputBerangkat.value = selectedDate;
        if (selectedCount && inputJumlah) inputJumlah.value = selectedCount;

        const packagesTarget = document.getElementById("packages");
        if (packagesTarget) {
            packagesTarget.scrollIntoView({ behavior: "smooth" });
        }
    });
}

if (window.AOS) {
    AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        once: true,
        offset: 80,
    });
}