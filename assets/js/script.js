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
        articleTitle: "Bali Escape",
        articleText: "Ubud, Uluwatu, dan sunset di Tanah Lot.",
        articlePrice: "2450000",
        articleRating: "4.9",
        isBestSeller: true,
        articleImage: "assets/images/hero-div-slide-image1.jpg"
    },
    {
        id: "2",
        articleCategory: "2 Hari 1 Malam",
        articleTitle: "Bromo Sunrise Trip",
        articleText: "Penanjakan, lautan pasir, dan Savana.",
        articlePrice: "1350000",
        articleRating: "4.8",
        isBestSeller: false,
        articleImage: "assets/images/hero-div-slide-image2.jpg"
    },
    {
        id: "3",
        articleCategory: "5 Hari 4 Malam",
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
        articleTitle: "Labuan Bajo Explorer",
        articleText: "Pulau Padar, Komodo, dan Pink Beach.",
        articlePrice: "3950000",
        articleRating: "4.8",
        isBestSeller: false,
        articleImage: "assets/images/hero-div-slide-image4.jpg"
    }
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

        if (index > 0) destinationSection.appendChild(articleCard);
    });
}

if (packageSection && templateCard2) {
    dataPackBox.forEach(({ articleCategory, articleText, articleTitle, articlePrice, articleRating, isBestSeller, articleImage }, index) => {
        const packageCard = index === 0 ? templateCard2 : templateCard2.cloneNode(true);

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
        }

        if (index > 0) packageSection.appendChild(packageCard);
    });
}

// Package Sorting Button Active Indicator
const sortingButtons = document.querySelectorAll(".sorting-button-packages");

sortingButtons.forEach((button) => {
    button.addEventListener("click", () => {
        sortingButtons.forEach((btn) => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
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

// Making function for detail packet

const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");
const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");

// Data paket wisata!
const dataPaket = {
    "Bali Escape" : { durasi : "3 Hari 2 Malam", malam: 2, harga: 2450000},
    "Bromo Sunrise Trip" : { durasi : "2 Hari 1 Malam", malam: 1, harga: 1350000},
    "Raja Ampat Discovery" : { durasi : "4 Hari 3 Malam", malam: 3, harga: 5750000},
    "Labuan Bajo Explorer" : { durasi : "3 Hari 2 Malam", malam: 2, harga: 3500000},
}


// Mengubah tanggal (objek Date) menjadi teks "20 November 2026"
function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

formBooking.addEventListener("submit", function(event){
    // Mencegah halaman reload.
    event.preventDefault();

    const nama = inputNama.value;
    const paket = inputPaket.value;
    const jumlah = Number(inputJumlah.value);
    const berangkat = inputBerangkat.value;
    const tglBerangkat = new Date(berangkat);
    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);
    const daftarError = [];
    // Tidak boleh kosong, min 3 karakter
    if (nama === "") {
        daftarError.push("Nama pemesan wajib diisi!")
    } else if (nama.length < 3){
        daftarError.push("Nama pemesan minimal 3!")
    } else pesanError.classList.add("d-none");

    // push: digunakan untuk menambahkan data ke dalam array

    // 2. paket tidak boleh kosong
    if (paket === "") {
        daftarError.push("Wajib memilih salah satu paket!")
    } else pesanError.classList.add("d-none");

    // 3. jumlah orang tidak boleh kosong
    if (inputJumlah.value === "") {
        daftarError.push("Jumlah orang wajib diisi.")
    } else if (jumlah < 1) {
        daftarError.push("Jumlah orang harus bilangan bulat, minimal 1!")
    } else if (jumlah > 20 ) {
        daftarError.push("Jumlah orang tidak boleh lebih dari 20.")
    } else pesanError.classList.add("d-none")

    if (berangkat === "") {
        daftarError.push("Wajib mengisi jadwal berangkat!")
    } else if (tglBerangkat < hariIni) {
        daftarError.push("Jadwal keberangkatan tidak valid.")
    }

    // jumlah orang < 1 ; jumlah orang minimal 1
    // jumlah orang > 20 ; jumlah orang maksimal 20

    // error di-tampilkan
    if(daftarError.length > 0){
        pesanError.innerHTML = daftarError.join("<br>");
        pesanError.classList.remove("d-none");
        return; //berhenti disini, dan invoicek ditampilkan
    }

    const detail = dataPaket[paket];
    const total = detail.harga * jumlah;
    document.getElementById("outNama").textContent = nama;
    document.getElementById("outPaket").textContent = paket;
    document.getElementById("outBerangkat").textContent = formatTanggal(tglBerangkat);
    document.getElementById("outDurasi").textContent = detail.durasi;
    document.getElementById("outPeserta").textContent = jumlah;
    document.getElementById("outHarga").textContent = formatIDR(detail.harga);
    document.getElementById("outTotal").textContent = formatIDR(total);
    bagianForm.classList.add("d-none");
    pesanError.classList.add("d-none");
    bagianInvoice.classList.remove("d-none");
});

const returnButton = document.getElementById("tombolKembali");

returnButton.addEventListener("click", function () {
    bagianForm.classList.remove("d-none");
    bagianInvoice.classList.add("d-none");
});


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