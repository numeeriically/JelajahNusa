const destinationGuides = {
    bali: {
        name: "Bali",
        province: "Pulau Dewata",
        tag: "Bahari • Budaya",
        readTime: "4 menit baca",
        bestSeason: "Terbaik: Apr – Okt",
        title: "Bali: Panduan Lengkap Menikmati Pantai, Sawah Terasering, dan Budaya Pulau Dewata",
        shortDesc: "Pantai berpasir, sawah terasering, dan budaya yang hangat di Pulau Dewata.",
        featuredImg: "https://images.unsplash.com/photo-1604999333679-b86d54738315?q=80&w=1925&auto=format&fit=crop",
        why: "Bali memadukan pesona alam tropis dengan tradisi lokal yang masih hidup di setiap sudut desa. Dari ombak Uluwatu hingga ketenangan sawah terasering Tegallalang di Ubud, pulau ini cocok untuk pelancong keluarga maupun solo traveler.",
        tip: "Kunjungi Tegallalang atau Pura Tanah Lot lebih pagi sebelum pukul 08.30 WITA untuk suasana yang lebih tenang dan pencahayaan foto terbaik.",
        activities: [
            "Menyaksikan tari Kecak dan matahari terbenam di tebing Uluwatu.",
            "Menyusuri sawah terasering Ubud serta mencicipi kopi lokal.",
            "Snorkeling di perairan jernih Nusa Penida."
        ],
        inlineImg: "https://images.unsplash.com/photo-1541666282672-5f4aad922c63?q=80&w=2070&auto=format&fit=crop",
        inlineCaption: "Panorama hijau dan pura ikonik yang menjadi daya tarik utama wisata budaya Bali.",
        travelTips: "Siapkan pakaian sopan atau kain sarung saat memasuki area pura. Gunakan transportasi lokal berjadwal agar rute antar kawasan selatan dan tengah tetap efisien.",
        facts: [
            ["Lokasi", "Provinsi Bali"],
            ["Durasi Ideal", "4 Hari 3 Malam"],
            ["Aktivitas Utama", "Pantai, Budaya, Kuliner"],
            ["Akses", "Bandara Ngurah Rai (DPS)"]
        ],
        spots: [
            { label: "Tanah Lot", img: "https://images.unsplash.com/photo-1624935851312-845758a99160?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
            { label: "Ubud", img: "https://images.unsplash.com/photo-1643346173514-74a489cedccf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
            { label: "Uluwatu", img: "https://images.unsplash.com/photo-1598751240191-fbe4a9a30e02?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
            { label: "Nusa Penida", img: "https://images.unsplash.com/photo-1541666282672-5f4aad922c63?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
        ]
    },
    "raja-ampat": {
        name: "Raja Ampat",
        province: "Papua Barat",
        tag: "Bahari • Diving",
        readTime: "4 menit baca",
        bestSeason: "Terbaik: Okt – Apr",
        title: "Raja Ampat: Panduan Lengkap Menjelajahi Surga Bawah Laut Papua",
        shortDesc: "Gugusan pulau karang dengan surga menyelam kelas dunia.",
        featuredImg: "https://images.unsplash.com/photo-1703769605297-cc74106244d9?q=80&w=2084&auto=format&fit=crop",
        why: "Terletak di jantung Segitiga Terumbu Karang dunia, Raja Ampat menyimpan lebih dari 75% spesies karang yang dikenal manusia. Gugusan bukit karst Piaynemo dan laguna biru Wayag menawarkan lanskap bahari yang tak tertandingi.",
        tip: "Datang ke puncak Piaynemo sebelum pukul 09.00 WIT untuk cahaya matahari terbaik dan terhindar dari antrean perahu wisata.",
        activities: [
            "Island hopping dan trekking ke puncak bukit karst Piaynemo.",
            "Snorkeling dan diving di perairan Misool serta Mansuar.",
            "Mengunjungi desa wisata Arborek untuk melihat kerajinan lokal."
        ],
        inlineImg: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?q=80&w=2070&auto=format&fit=crop",
        inlineCaption: "Laguna biru kehijauan di antara pulau karst Raja Ampat yang memanjakan mata.",
        travelTips: "Gunakan tabir surya ramah terumbu karang (reef-safe) dan bawa uang tunai secukupnya karena jaringan ATM terbatas di pulau-pulau kecil.",
        facts: [
            ["Lokasi", "Papua Barat Daya"],
            ["Durasi Ideal", "5 Hari 4 Malam"],
            ["Aktivitas Utama", "Diving, Snorkeling, Island Hopping"],
            ["Akses", "Bandara Sorong (SOQ) + Kapal Cepat"]
        ],
        spots: [
            { label: "Piaynemo", img: "https://images.unsplash.com/photo-1703769605297-cc74106244d9?q=80&w=1200&auto=format&fit=crop" },
            { label: "Wayag", img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?q=80&w=1200&auto=format&fit=crop" },
            { label: "Arborek", img: "https://zjglidcehtsqqqhbdxyp.supabase.co/storage/v1/object/public/atourin/images/destination/raja-ampat/desa-arborek-profile1640591970.png?x-image-process=image/resize,p_100,limit_1/imageslim" },
            { label: "Misool", img: "https://images.unsplash.com/photo-1703769605332-79bcf45d1c5c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
        ]
    },
    bromo: {
        name: "Bromo",
        province: "Jawa Timur",
        tag: "Pegunungan • Sunrise",
        readTime: "3 menit baca",
        bestSeason: "Terbaik: Mei – Okt",
        title: "Gunung Bromo: Menyambut Matahari Terbit di Atas Lautan Pasir",
        shortDesc: "Matahari terbit di atas lautan pasir dan kawah yang berkabut.",
        featuredImg: "https://images.unsplash.com/flagged/photo-1557804521-990f076ccb96?q=80&w=1171&auto=format&fit=crop",
        why: "Kawasan Taman Nasional Bromo Tengger Semeru menghadirkan perpaduan kaldera luas, kabut pagi, dan siluet gunung berapi aktif yang dramatis. Pengalaman naik jip 4x4 menuju Penanjakan selalu menjadi momen tak terlupakan.",
        tip: "Suhu dini hari bisa turun hingga 5–10°C; kenakan jaket tebal, sarung tangan, serta masker untuk menahan debu pasir.",
        activities: [
            "Berburu sunrise dari Bukit Penanjakan atau King Kong Hill.",
            "Melintasi Lautan Pasir menuju anak tangga Kawah Bromo.",
            "Menikmati hamparan hijau Bukit Teletubbies dan Padang Savana."
        ],
        inlineImg: "https://images.unsplash.com/photo-1605860632725-fa88d0ce7a07?q=80&w=1074&auto=format&fit=crop",
        inlineCaption: "Kabut pagi menyelimuti kawasan kaldera sebelum cahaya matahari menyinari puncak.",
        travelTips: "Berangkatlah dari penginapan sekitar pukul 03.00 WIB agar mendapat posisi terbaik di titik pandang matahari terbit.",
        facts: [
            ["Lokasi", "Probolinggo / Malang, Jawa Timur"],
            ["Durasi Ideal", "2 Hari 1 Malam"],
            ["Aktivitas Utama", "Sunrise, Jeep Tour, Trekking Kawah"],
            ["Akses", "Surabaya / Malang (Darat)"]
        ],
        spots: [
            { label: "Perjalanan", img: "https://images.unsplash.com/photo-1696884422016-16693dc4f18d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
            { label: "Kawah Bromo", img: "https://images.unsplash.com/photo-1605860632725-fa88d0ce7a07?q=80&w=1200&auto=format&fit=crop" },
            { label: "Pasir Berbisik", img: "https://indonesiajuara.asia/wp-content/uploads/2025/07/Pasir-Berbisik-Bromo-IndonesiaJuara-Trip_11zon_11zon-1024x576.webp" },
            { label: "Savana", img: "https://asset.kompas.com/crops/0mMZ2aWsZjQ9Z3bZC0GoVO4040M=/0x0:1800x1200/1200x800/data/photo/2022/02/03/61fbfc67dc838.jpg" }
        ]
    },
    "labuan-bajo": {
        name: "Labuan Bajo",
        province: "NTT",
        tag: "Bahari • Pelayaran",
        readTime: "4 menit baca",
        bestSeason: "Terbaik: Apr – Nov",
        title: "Labuan Bajo: Gerbang Pulau Komodo, Pelayaran Phinisi, dan Senja Memukau",
        shortDesc: "Pintu gerbang Pulau Komodo, dengan pelayaran dan senja memukau.",
        featuredImg: "https://images.unsplash.com/photo-1619880889144-d6e252999afa?q=80&w=1974&auto=format&fit=crop",
        why: "Labuan Bajo adalah titik awal pelayaran ikonik menuju Taman Nasional Komodo. Perpaduan bukit savana Pulau Padar, pasir merah muda di Pink Beach, dan perairan penuh pari manta menjadikannya destinasi impian.",
        tip: "Pilih pelayaran pagi menuju Pulau Padar dan gunakan sepatu trekking ringan agar pendakian singkat ke puncak bukit lebih aman.",
        activities: [
            "Mendaki puncak Pulau Padar untuk panorama tiga teluk.",
            "Melihat langsung komodo di habitat alaminya bersama ranger.",
            "Bersantai di Pink Beach dan snorkeling di Manta Point."
        ],
        inlineImg: "https://images.unsplash.com/photo-1703769605297-cc74106244d9?q=80&w=2084&auto=format&fit=crop",
        inlineCaption: "Perairan biru jernih dan gugusan pulau savana yang mengelilingi perairan Komodo.",
        travelTips: "Selalu ikuti arahan ranger selama berada di Pulau Komodo atau Pulau Rinca, dan bawa topi serta air minum yang cukup.",
        facts: [
            ["Lokasi", "Manggarai Barat, NTT"],
            ["Durasi Ideal", "3 Hari 2 Malam"],
            ["Aktivitas Utama", "Sailing Phinisi, Trekking, Snorkeling"],
            ["Akses", "Bandara Komodo (LBJ)"]
        ],
        spots: [
            { label: "Pulau Padar", img: "https://images.unsplash.com/photo-1619880889144-d6e252999afa?q=80&w=1200&auto=format&fit=crop" },
            { label: "Pink Beach", img: "https://images.unsplash.com/photo-1643044034131-001b53336bd0?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
            { label: "Pulau Komodo", img: "https://plus.unsplash.com/premium_photo-1661876927592-7ce56910bbda?q=80&w=1563&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
            { label: "Pulau Kelor", img: "https://www.komodoluxury.com/wp-content/uploads/2022/12/Kelor-Island-4.webp" }
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const currentSlug = destinationGuides[params.get("slug")] ? params.get("slug") : "raja-ampat";
const guide = destinationGuides[currentSlug];

document.title = `${guide.name} — JelajahNusa.id`;
document.getElementById("articleBreadcrumbName").textContent = guide.name;
document.getElementById("articleTitle").textContent = guide.title;
document.getElementById("articleLocation").innerHTML = `<i class="fa-solid fa-location-dot text-info me-1"></i> ${guide.province}`;
document.getElementById("articleReadTime").innerHTML = `<i class="fa-regular fa-clock text-info me-1"></i> ${guide.readTime}`;
document.getElementById("articleBestSeason").innerHTML = `<i class="fa-regular fa-calendar text-info me-1"></i> ${guide.bestSeason}`;

const featuredImg = document.getElementById("articleFeaturedImg");
featuredImg.src = guide.featuredImg;
featuredImg.alt = guide.name;

document.getElementById("articleWhy").textContent = guide.why;
document.getElementById("articleTip").textContent = guide.tip;

const activitiesList = document.getElementById("articleActivities");
guide.activities.forEach((item) => {
    const li = document.createElement("li");
    li.className = "mb-2";
    li.textContent = item;
    activitiesList.appendChild(li);
});

const inlineImg = document.getElementById("articleInlineImg");
inlineImg.src = guide.inlineImg;
inlineImg.alt = guide.inlineCaption;
document.getElementById("articleInlineCaption").textContent = guide.inlineCaption;
document.getElementById("articleTravelTips").textContent = guide.travelTips;

const factsList = document.getElementById("articleFacts");
guide.facts.forEach(([label, value]) => {
    const li = document.createElement("li");
    li.className = "d-flex justify-content-between gap-2 border-bottom pb-2";
    li.innerHTML = `<span class="text-secondary">${label}</span><strong class="text-end" style="color: #193652">${value}</strong>`;
    factsList.appendChild(li);
});

document.getElementById("articleCtaHeading").textContent = `Tertarik ke ${guide.name}?`;

const lightboxEl = document.getElementById("articleLightboxModal");
const lightboxImg = document.getElementById("articleLightboxImg");
const lightboxTitle = document.getElementById("articleLightboxTitle");
const lightboxModal = lightboxEl && window.bootstrap ? new bootstrap.Modal(lightboxEl) : null;

const miniGallery = document.getElementById("articleMiniGallery");
guide.spots.forEach((spot) => {
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
      <button type="button" class="bento-item w-100 p-0 border-0 rounded-4 shadow-sm position-relative overflow-hidden text-start" style="aspect-ratio: 4 / 3">
        <img src="${spot.img}" alt="${spot.label}" class="bento-img w-100 h-100 object-fit-cover" />
        <span class="bento-expand-icon rounded-circle d-inline-flex align-items-center justify-content-center">
          <i class="fa-solid fa-up-right-and-down-left-from-center"></i>
        </span>
        <span class="bento-location-badge rounded-pill px-3 py-1 fw-semibold">${spot.label}</span>
      </button>`;
    col.querySelector("button").addEventListener("click", () => {
        if (!lightboxModal) return;
        lightboxImg.src = spot.img;
        lightboxImg.alt = spot.label;
        lightboxTitle.textContent = spot.label;
        lightboxModal.show();
    });
    miniGallery.appendChild(col);
});

const otherGrid = document.getElementById("otherDestinationsGrid");
Object.entries(destinationGuides)
    .filter(([slug]) => slug !== currentSlug)
    .slice(0, 3)
    .forEach(([slug, item]) => {
        const col = document.createElement("div");
        col.className = "col";
        col.innerHTML = `
          <div class="destination-card h-100 d-flex flex-column bg-white rounded-4 shadow-sm border overflow-hidden position-relative">
            <div class="card-destination-img position-relative overflow-hidden">
              <span class="span-category-place position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1 fw-semibold d-inline-flex align-items-center gap-1">
                <i class="fa-solid fa-location-dot text-info"></i> ${item.province}
              </span>
              <img src="${item.featuredImg}" alt="${item.name}" class="w-100 h-100 object-fit-cover" />
            </div>
            <div class="card-destination-info d-flex flex-column flex-grow-1 p-3 p-md-4">
              <span class="destination-meta small fw-semibold mb-1">${item.tag}</span>
              <h3 class="destination-card-title fw-bold mb-2">${item.name}</h3>
              <p class="destination-card-text flex-grow-1 mb-3">${item.shortDesc}</p>
              <a href="destinasi.html?slug=${slug}" class="detail-card-destination stretched-link text-decoration-none fw-semibold mt-auto d-inline-flex align-items-center gap-2">
                Baca selengkapnya <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>`;
        otherGrid.appendChild(col);
    });
