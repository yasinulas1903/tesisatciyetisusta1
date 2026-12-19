function escapeHtml(str = "") {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const quickContactForm = document.getElementById("quickContactForm");

    // Mobil menü aç/kapat
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => mainNav.classList.remove("open"));
        });
    }

    // Sayfa kaydırma animasyonları (IntersectionObserver)
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (revealEls.length > 0 && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add("revealed");
                }, Number(delay));
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("revealed"));
    }

    // Sayı sayacı animasyonu
    const counterEls = document.querySelectorAll("[data-counter]");
    if (counterEls.length > 0 && "IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.counter, 10);
                const suffix = el.dataset.suffix || "";
                if (isNaN(target)) return;

                let current = 0;
                const step = Math.max(1, Math.ceil(target / 24));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        el.textContent = current + suffix;
                    }
                }, 28);
                counterObserver.unobserve(el);
            });
        }, { threshold: 0.4 });

        counterEls.forEach(el => counterObserver.observe(el));
    }

    // SSS Akordeon
    document.querySelectorAll(".faq-item").forEach(item => {
        const btn = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (!btn || !answer) return;

        btn.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");
            document.querySelectorAll(".faq-item.open").forEach(openItem => {
                openItem.classList.remove("open");
                const openAns = openItem.querySelector(".faq-answer");
                if (openAns) openAns.style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add("open");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // Hızlı WhatsApp servis formu
    if (quickContactForm) {
        quickContactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("customerName").value.trim();
            const service = document.getElementById("serviceType").value;
            const district = document.getElementById("district").value.trim();

            const phone = typeof WHATSAPP_NUMBER !== "undefined" ? WHATSAPP_NUMBER : "905317740014";
            const message = `Merhaba Yetiş Usta, ben ${name}.\nHizmet: ${service}\nKonum: ${district}\nMüsaitlik ve bilgi alabilir miyim?`;
            const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            window.open(waUrl, "_blank", "noopener");
        });
    }

    // Paylaşılan Fotoğraf Galerisi Penceresi (Hizmetler, Arıza Rehberi, Uygulamalar)
    if (typeof DEFAULT_JOBS !== "undefined" || typeof getJobs === "function") {
        let modal = null;

        function ensureModal() {
            if (modal) return modal;
            modal = document.createElement("div");
            modal.className = "gallery-modal";
            modal.setAttribute("role", "dialog");
            modal.setAttribute("aria-modal", "true");
            modal.setAttribute("aria-labelledby", "galleryModalTitle");
            modal.hidden = true;
            modal.innerHTML = `
                <div class="gallery-modal-backdrop" data-close="true"></div>
                <div class="gallery-modal-dialog">
                    <div class="gallery-modal-header">
                        <div>
                            <span class="gallery-modal-badge" id="galleryModalCount"></span>
                            <h2 id="galleryModalTitle"></h2>
                        </div>
                        <button type="button" class="gallery-modal-close" aria-label="Pencereyi Kapat" data-close="true">×</button>
                    </div>
                    <div class="gallery-modal-body">
                        <p class="gallery-modal-desc" id="galleryModalDesc"></p>
                        <div class="gallery-modal-grid" id="galleryModalGrid"></div>
                    </div>
                    <div class="gallery-modal-footer">
                        <a href="tel:+905317740014" class="btn btn-primary btn-sm">Hemen Ara: 0531 774 00 14</a>
                        <a id="galleryModalWa" href="https://wa.me/905317740014" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp'tan Bilgi Al</a>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            modal.addEventListener("click", (e) => {
                if (e.target.closest("[data-close='true']")) {
                    closeModal();
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && modal && !modal.hidden) {
                    closeModal();
                }
            });

            return modal;
        }

        function closeModal() {
            if (!modal) return;
            modal.hidden = true;
            document.body.classList.remove("modal-open");
        }

        async function openGallery(idsCsv, customTitle = "", customDesc = "") {
            const ids = idsCsv.split(",").map(s => s.trim()).filter(Boolean);
            if (!ids.length) return;

            const fallbackDefaults = typeof DEFAULT_JOBS !== "undefined" ? DEFAULT_JOBS : [];
            const jobs = Array.isArray(window.__ALL_JOBS__) && window.__ALL_JOBS__.length
                ? window.__ALL_JOBS__
                : (typeof getJobs === "function" ? await getJobs() : fallbackDefaults);

            const matched = ids
                .map(id => jobs.find(j => j.id === id) || fallbackDefaults.find(j => j.id === id))
                .filter(Boolean);

            if (!matched.length) return;

            const photos = [];
            matched.forEach(job => {
                if (Array.isArray(job.photos) && job.photos.length) {
                    job.photos.forEach(p => photos.push({
                        src: p.src || job.beforeImg || job.afterImg,
                        caption: p.caption || job.title,
                        group: job.title
                    }));
                } else {
                    if (job.beforeImg) photos.push({ src: job.beforeImg, caption: `${job.title} — Öncesi`, group: job.title });
                    if (!job.singleImage && job.afterImg && job.afterImg !== job.beforeImg) {
                        photos.push({ src: job.afterImg, caption: `${job.title} — Sonrası`, group: job.title });
                    }
                }
            });

            const m = ensureModal();
            const titleText = customTitle || matched[0].title;
            const descText = customDesc || matched.map(j => j.description).join(" ");

            m.querySelector("#galleryModalTitle").textContent = titleText;
            m.querySelector("#galleryModalCount").textContent = `${photos.length} Gerçek Uygulama Fotoğrafı`;
            m.querySelector("#galleryModalDesc").textContent = descText;

            const waNumber = typeof WHATSAPP_NUMBER !== "undefined" ? WHATSAPP_NUMBER : "905317740014";
            m.querySelector("#galleryModalWa").href = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Merhaba Yetiş Usta, "${titleText}" uygulaması hakkında bilgi almak istiyorum.`)}`;

            m.querySelector("#galleryModalGrid").innerHTML = photos.map((item, idx) => `
                <figure class="gallery-modal-item">
                    <div class="gallery-modal-img-wrap">
                        <span class="gallery-modal-num">${idx + 1} / ${photos.length}</span>
                        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(titleText)} - Fotoğraf ${idx + 1}" loading="lazy" />
                    </div>
                    <figcaption class="gallery-modal-caption">
                        ${matched.length > 1 ? `<strong>${escapeHtml(item.group)}</strong>` : ""}
                        <p>${escapeHtml(item.caption)}</p>
                    </figcaption>
                </figure>
            `).join("");

            m.hidden = false;
            document.body.classList.add("modal-open");
            m.querySelector(".gallery-modal-body").scrollTop = 0;
        }

        document.addEventListener("click", (e) => {
            const trigger = e.target.closest("[data-gallery]");
            if (!trigger) return;

            const card = trigger.closest(".detail-card");
            const customTitle = card ? card.querySelector("h2")?.textContent.trim() : "";
            const customDesc = card ? card.querySelector("p")?.textContent.trim() : "";
            openGallery(trigger.dataset.gallery, customTitle, customDesc);
        });
    }
});