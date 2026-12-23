const SESSION_KEY = "yetis_usta_auth";

document.addEventListener("DOMContentLoaded", () => {
    const loginSection = document.getElementById("loginSection");
    const dashboardSection = document.getElementById("dashboardSection");
    const loginForm = document.getElementById("loginForm");
    const loginError = document.getElementById("loginError");
    const logoutBtn = document.getElementById("logoutBtn");

    const addJobForm = document.getElementById("addJobForm");
    const beforeInput = document.getElementById("beforeImage");
    const afterInput = document.getElementById("afterImage");
    const singleImageInput = document.getElementById("singleImage"); // Opsiyonel checkbox varsa
    const beforeLabelInput = document.getElementById("beforeLabel"); // Opsiyonel input varsa
    const afterLabelInput = document.getElementById("afterLabel"); // Opsiyonel input varsa
    const beforePreview = document.getElementById("beforePreview");
    const afterPreview = document.getElementById("afterPreview");
    const saveStatus = document.getElementById("saveStatus");
    const adminJobsList = document.getElementById("adminJobsList");
    const jobCount = document.getElementById("jobCount");

    function escapeHtml(str = "") {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function getAuthEndpoint() {
        if (typeof API_ENDPOINT === "undefined" || !API_ENDPOINT) {
            return "";
        }
        return API_ENDPOINT.replace(/\/api\/jobs\/?$/, "/api/auth");
    }

    async function verifyAdminPassword(pass) {
        const authUrl = getAuthEndpoint();
        if (!authUrl) {
            throw new Error("API_ENDPOINT tanımlı değil.");
        }

        const res = await fetch(authUrl, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${pass}`,
                "Content-Type": "application/json"
            }
        });

        if (res.status === 401) {
            return false;
        }
        if (!res.ok) {
            throw new Error(`Sunucu doğrulama hatası (${res.status})`);
        }
        return true;
    }

    function checkAuth() {
        const token = sessionStorage.getItem(SESSION_KEY);
        if (token) {
            loginSection.hidden = true;
            dashboardSection.hidden = false;
            loadAdminJobs();
        } else {
            loginSection.hidden = false;
            dashboardSection.hidden = true;
        }
    }

    // Giriş işlemi (Worker /api/auth üzerinden ADMIN_PASS ile doğrulanır)
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const passwordInput = document.getElementById("adminPassword");
        const submitBtn = loginForm.querySelector("button[type='submit']");
        const pass = (passwordInput?.value || "").trim();

        if (!pass) {
            loginError.textContent = "Lütfen şifre girin.";
            loginError.hidden = false;
            return;
        }

        if (submitBtn) submitBtn.disabled = true;
        loginError.hidden = true;

        try {
            const isValid = await verifyAdminPassword(pass);
            if (!isValid) {
                sessionStorage.removeItem(SESSION_KEY);
                loginError.textContent = "Şifre hatalı. Tekrar deneyin.";
                loginError.hidden = false;
                return;
            }

            sessionStorage.setItem(SESSION_KEY, pass);
            if (passwordInput) passwordInput.value = "";
            checkAuth();
        } catch (err) {
            loginError.textContent = "Doğrulama yapılamadı: " + err.message;
            loginError.hidden = false;
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });

    // Çıkış işlemi
    logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem(SESSION_KEY);
        checkAuth();
    });

    // Telefondan seçilen büyük fotoğrafları otomatik küçültüp Base64'e çevirir
    function compressImage(file, maxWidth = 800, quality = 0.78) {
        return new Promise((resolve, reject) => {
            if (!file) {
                resolve("");
                return;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement("canvas");
                    let width = img.width;
                    let height = img.height;

                    if (width > maxWidth) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL("image/jpeg", quality));
                };
                img.onerror = reject;
                img.src = event.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // Seçilen fotoğraf kırpma ekranında ayarlanır
    const cropped = {};
    async function handlePreview(inputEl, previewEl) {
        const file = inputEl?.files?.[0];
        delete cropped[inputEl.id];
        previewEl.textContent = "Fotoğraf seçilmedi";
        if (!file) return;
        const result = await cropImage(file).catch(() => { alert("Bu fotoğraf açılamadı."); return null; });
        if (!result) { inputEl.value = ""; return; }
        cropped[inputEl.id] = result;
        previewEl.innerHTML = `<img src="${result}" alt="Önizleme" />`;
    }

    beforeInput?.addEventListener("change", () => handlePreview(beforeInput, beforePreview));
    afterInput?.addEventListener("change", () => handlePreview(afterInput, afterPreview));

    // API'deki (KV) mevcut işleri tek başına çekmek için yardımcı
    async function getRemoteJobs() {
        if (typeof API_ENDPOINT === "undefined" || !API_ENDPOINT) {
            return [];
        }
        try {
            const res = await fetch(API_ENDPOINT, { cache: "no-store" });
            if (!res.ok) return [];
            const data = await res.json();
            return Array.isArray(data) ? data : [];
        } catch (_) {
            return [];
        }
    }

    // Yeni iş kaydetme
    addJobForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById("saveJobBtn");
        saveBtn.disabled = true;
        saveBtn.textContent = "Fotoğraflar hazırlanıyor...";

        try {
            const beforeFile = beforeInput?.files?.[0];
            const afterFile = afterInput?.files?.[0];

            if (!beforeFile) {
                throw new Error("Lütfen en az bir fotoğraf seçin.");
            }

            const singleImage = Boolean(singleImageInput?.checked) || !afterFile;
            const beforeLabel = (beforeLabelInput?.value || (singleImage ? "UYGULAMA" : "ÖNCESİ")).trim();
            const afterLabel = (afterLabelInput?.value || "SONRASI").trim();

            const beforeBase64 = cropped[beforeInput.id] || await compressImage(beforeFile);
            const afterBase64 = singleImage ? beforeBase64 : cropped[afterInput.id] || await compressImage(afterFile);

            const title = document.getElementById("jobTitle").value.trim();
            const category = document.getElementById("jobCategory").value;
            const location = document.getElementById("jobLocation").value.trim() || "İstanbul Anadolu Yakası";
            const description = document.getElementById("jobDesc").value.trim();
            const today = new Date().toLocaleDateString("tr-TR");

            const photos = [
                { src: beforeBase64, caption: `${title} — ${beforeLabel}` }
            ];
            if (!singleImage && afterBase64) {
                photos.push({ src: afterBase64, caption: `${title} — ${afterLabel}` });
            }

            const newJob = {
                id: "job-" + Date.now(),
                title,
                category,
                location,
                date: today,
                description,
                beforeImg: beforeBase64,
                afterImg: afterBase64,
                beforeLabel,
                afterLabel,
                singleImage,
                photos
            };

            const token = sessionStorage.getItem(SESSION_KEY) || "";
            await saveJob(newJob, token);

            addJobForm.reset();
            delete cropped[beforeInput.id];
            delete cropped[afterInput.id];
            if (beforePreview) beforePreview.textContent = "Fotoğraf seçilmedi";
            if (afterPreview) afterPreview.textContent = "Fotoğraf seçilmedi";

            saveStatus.textContent = "✅ İş başarıyla yayınlandı! Uygulamalar sayfasında görüntüleniyor.";
            saveStatus.hidden = false;
            setTimeout(() => { saveStatus.hidden = true; }, 4000);

            await loadAdminJobs();
        } catch (err) {
            const msg = String(err?.message || "");
            if (msg.includes("401") || msg.toLowerCase().includes("yetkisiz")) {
                sessionStorage.removeItem(SESSION_KEY);
                loginError.textContent = "Admin şifresi hatalı veya oturum süresi doldu. Tekrar giriş yapın.";
                loginError.hidden = false;
                checkAuth();
            }
            alert("Kayıt sırasında bir hata oluştu: " + err.message);
        } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = "✅ İşi Siteye Yayınla";
        }
    });

    // Mevcut işleri listeleme ve silme
    async function loadAdminJobs() {
        const remoteJobs = await getRemoteJobs();
        const defaultJobs = typeof DEFAULT_JOBS !== "undefined" ? DEFAULT_JOBS : [];
        const defaultIds = new Set(defaultJobs.map(j => j.id));

        const allJobs = typeof getJobs === "function" ? await getJobs() : [...remoteJobs, ...defaultJobs];
        jobCount.textContent = allJobs.length;

        const remoteIdSet = new Set(remoteJobs.map(j => j.id));

        adminJobsList.innerHTML = allJobs.map(job => {
            const canDelete = remoteIdSet.has(job.id) || (!defaultIds.has(job.id) && !API_ENDPOINT);
            return `
      <div class="admin-job-item">
        <div>
          <strong>${escapeHtml(job.title)}</strong>
          <div style="font-size:0.82rem; color:#64748b;">
            ${escapeHtml(job.category)} • ${escapeHtml(job.date)} ${job.location ? `• ${escapeHtml(job.location)}` : ""}
          </div>
        </div>
        ${canDelete
                    ? `<button class="btn btn-danger" data-id="${escapeHtml(job.id)}">Sil</button>`
                    : `<span style="font-size:0.78rem; color:#64748b; font-weight:600;">Sabit</span>`
                }
      </div>
    `;
        }).join("");

        adminJobsList.querySelectorAll(".btn-danger").forEach(btn => {
            btn.addEventListener("click", async () => {
                if (!confirm("Bu işi silmek istediğinize emin misiniz?")) return;
                const token = sessionStorage.getItem(SESSION_KEY) || "";
                try {
                    await deleteJob(btn.dataset.id, token);
                    await loadAdminJobs();
                } catch (err) {
                    alert("Silme hatası: " + err.message);
                }
            });
        });
    }

    checkAuth();
});