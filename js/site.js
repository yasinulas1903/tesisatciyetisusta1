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
});
