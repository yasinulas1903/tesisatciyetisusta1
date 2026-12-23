document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".header");
    const bar = document.body.appendChild(document.createElement("div"));
    bar.className = "progress";
    const onScroll = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        // Titremeyi önlemek için iki ayrı eşik
        if (scrollY > 90) header?.classList.add("small");
        else if (scrollY < 20) header?.classList.remove("small");
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Ana sayfa fotoğraf geçişi
    const hero = document.querySelector(".hero-photo");
    if (hero) {
        const box = document.createElement("div");
        box.className = "slides";
        ["tech-pipes", "bathroom-modern", "kitchen-modern"].forEach(name => {
            const s = box.appendChild(document.createElement("i"));
            s.style.backgroundImage = `url(assets/images/photos/${name}.jpg)`;
        });
        hero.prepend(box);
        let n = 0;
        box.children[0].classList.add("on");
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setInterval(() => {
                box.children[n].classList.remove("on");
                n = (n + 1) % box.children.length;
                box.children[n].classList.add("on");
            }, 6000);
        }
    }

    // Çalışma adımlarındaki su hattı
    const flow = document.querySelector(".flow ol");
    if (flow) new IntersectionObserver(([e], o) => {
        if (e.isIntersecting) { flow.classList.add("run"); o.disconnect(); }
    }, { threshold: 0.4 }).observe(flow);
});

// Detay sayfalarında hızlı geçiş düğmeleri
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".detail-card");
    if (cards.length < 2) return;
    const nav = document.createElement("nav");
    nav.className = "container jump";
    nav.setAttribute("aria-label", "Sayfa içi başlıklar");
    cards.forEach((card, i) => {
        card.id ||= `konu-${i + 1}`;
        const a = nav.appendChild(document.createElement("a"));
        a.href = `#${card.id}`;
        a.textContent = card.dataset.jump || card.querySelector("h2").textContent.split(/,| ve | & /)[0].trim();
    });
    const grid = cards[0].parentElement;
    grid.parentElement.insertBefore(nav, grid);
});
