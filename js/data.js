// Canlıda Cloudflare Worker bağladığında buraya Worker URL'ini yazacaksın (Örn: "https://api.yasinulas.com/api/jobs")
const API_ENDPOINT = "";
const STORAGE_KEY = "yetis_usta_jobs_v3";
const LEGACY_KEYS = ["yetis_usta_jobs_v2", "yetis_usta_jobs_v1"];

const GOOGLE_BUSINESS_URL = "https://share.google/ei0J75fByDOobGHvA";
const PHONE_TEL = "+905317740014";
const WHATSAPP_NUMBER = "905317740014";

// Site ilk açıldığında boş görünmemesi için örnek önce/sonra kayıtları
const DEFAULT_JOBS = [
    {
        id: "job-1",
        title: "Banyo Tesisatı Kaçak Onarımı & Armatür Montajı",
        category: "Su Kaçağı",
        location: "Ümraniye / Çakmak",
        date: "14.12.2026",
        description: "Duvar içi sızıntı yapan eski vana ve bağlantı noktası tespit edilerek yenilendi, ardından yeni banyo bataryası ve vitrifiye montajı tamamlandı.",
        beforeImg: "assets/images/photos/exposed-pipes.jpg",
        afterImg: "assets/images/photos/bathroom-modern.jpg"
    },
    {
        id: "job-2",
        title: "Mutfak Evye, Vana Değişimi ve Batarya Yenileme",
        category: "Tamir & Montaj",
        location: "Çekmeköy / Taşdelen",
        date: "11.12.2026",
        description: "Mutfak tezgah altı eski ara musluk ve bağlantılar yenilendi, yeni krom mutfak bataryası sızdırmazlık testiyle teslim edildi.",
        beforeImg: "assets/images/photos/kitchen-sink.jpg",
        afterImg: "assets/images/photos/kitchen-modern.jpg"
    },
    {
        id: "job-3",
        title: "Duş Bataryası & Termostatik Armatür Değişimi",
        category: "Tamir & Montaj",
        location: "Kartal / Yakacık",
        date: "08.12.2026",
        description: "Su kaçıran eski duş bataryası sökülerek eksantrik bağlantıları ayarlandı, yeni krom termostatik duş bataryası monte edildi.",
        beforeImg: "assets/images/photos/pipes-gauge.jpg",
        afterImg: "assets/images/photos/faucet-shower.jpg"
    },
    {
        id: "job-4",
        title: "Kombi & Tesisat Basınç Kontrolü ve Petek Bakımı",
        category: "Petek & Kombi",
        location: "Pendik / Kurtköy",
        date: "05.12.2026",
        description: "Isınmayan petekler ve basınç düşmesi şikayeti üzerine ana hat bağlantıları kontrol edildi, vana değişimi ve tesisat bakımı yapıldı.",
        beforeImg: "assets/images/photos/pressure-gauge.jpg",
        afterImg: "assets/images/photos/tech-pipes.jpg"
    }
];

// Google Haritalar yorum vitrini (js/data.js üzerinden kolayca güncellenebilir)
const GOOGLE_REVIEWS = [
    {
        author: "Mehmet K.",
        region: "Ümraniye",
        date: "Örnek Müşteri Yorumu",
        rating: 5,
        text: "Banyodaki su kaçağını kısa sürede bulup kırmadan çözdü. Hem işçiliği temiz hem de söylediği saatte geldi, gönül rahatlığıyla tavsiye ederim."
    },
    {
        author: "Ayşe T.",
        region: "Çekmeköy / Taşdelen",
        date: "Örnek Müşteri Yorumu",
        rating: 5,
        text: "Mutfak bataryası ve klozet iç takımı değişimi için çağırdık. Çok özenli çalıştı, etrafı tertemiz bırakıp uygun fiyat verdi."
    },
    {
        author: "Hakan Y.",
        region: "Pendik / Kurtköy",
        date: "Örnek Müşteri Yorumu",
        rating: 5,
        text: "Petek temizliği ve vana değişimi yaptırdık. Evimiz eskisinden çok daha iyi ısınıyor, işinin ehli bir usta."
    }
];

async function getJobs() {
    if (API_ENDPOINT) {
        try {
            const res = await fetch(API_ENDPOINT);
            if (res.ok) return await res.json();
        } catch (err) {
            console.error("API bağlantı hatası, yerel veriye dönülüyor:", err);
        }
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
        for (const legacyKey of LEGACY_KEYS) {
            const legacyRaw = localStorage.getItem(legacyKey);
            if (!legacyRaw) continue;
            try {
                const customJobs = JSON.parse(legacyRaw).filter(
                    item => typeof item.beforeImg === "string" && item.beforeImg.startsWith("data:")
                );
                if (customJobs.length > 0) {
                    const merged = [...customJobs, ...DEFAULT_JOBS];
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
                    return merged;
                }
            } catch (_) { /* ignore malformed legacy data */ }
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_JOBS));
        return DEFAULT_JOBS;
    }
    return JSON.parse(saved);
}

async function saveJob(newJob, adminToken = "") {
    if (API_ENDPOINT) {
        const res = await fetch(API_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${adminToken}`
            },
            body: JSON.stringify(newJob)
        });
        if (!res.ok) throw new Error("Sunucuya kaydedilemedi.");
        return await res.json();
    }

    const jobs = await getJobs();
    jobs.unshift(newJob);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
    return newJob;
}

async function deleteJob(jobId, adminToken = "") {
    if (API_ENDPOINT) {
        const res = await fetch(`${API_ENDPOINT}/${jobId}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${adminToken}` }
        });
        if (!res.ok) throw new Error("Silme işlemi başarısız.");
        return;
    }

    const jobs = await getJobs();
    const filtered = jobs.filter(item => item.id !== jobId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
