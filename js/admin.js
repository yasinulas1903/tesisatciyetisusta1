// Geçici demo şifresi (Canlıda Worker API tarafında doğrulanacak)
const DEMO_PASS = "yetis2026";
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
    const beforePreview = document.getElementById("beforePreview");
    const afterPreview = document.getElementById("afterPreview");
    const saveStatus = document.getElementById("saveStatus");
    const adminJobsList = document.getElementById("adminJobsList");
    const jobCount = document.getElementById("jobCount");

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

    // Giriş işlemi
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const pass = document.getElementById("adminPassword").value;
        if (pass === DEMO_PASS) {
            sessionStorage.setItem(SESSION_KEY, pass);
            loginError.hidden = true;
            checkAuth();
        } else {
            loginError.hidden = false;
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

    // Önizleme gösterimi
    async function handlePreview(inputEl, previewEl) {
        const file = inputEl.files[0];
        if (!file) return;
        const compressed = await compressImage(file, 500, 0.7);
        previewEl.innerHTML = `<img src="${compressed}" alt="Önizleme" />`;
    }

    beforeInput.addEventListener("change", () => handlePreview(beforeInput, beforePreview));
    afterInput.addEventListener("change", () => handlePreview(afterInput, afterPreview));

    // Yeni iş kaydetme
    addJobForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById("saveJobBtn");
        saveBtn.disabled = true;
        saveBtn.textContent = "Fotoğraflar hazırlanıyor...";

        try {
            const beforeFile = beforeInput.files[0];
            const afterFile = afterInput.files[0];

            const beforeBase64 = await compressImage(beforeFile);
            const afterBase64 = await compressImage(afterFile);

            const today = new Date().toLocaleDateString("tr-TR");
            const newJob = {
                id: "job-" + Date.now(),
                title: document.getElementById("jobTitle").value.trim(),
                category: document.getElementById("jobCategory").value,
                location: document.getElementById("jobLocation").value.trim(),
                date: today,
                description: document.getElementById("jobDesc").value.trim(),
                beforeImg: beforeBase64,
                afterImg: afterBase64
            };

            const token = sessionStorage.getItem(SESSION_KEY) || "";
            await saveJob(newJob, token);

            addJobForm.reset();
            beforePreview.textContent = "Fotoğraf seçilmedi";
            afterPreview.textContent = "Fotoğraf seçilmedi";

            saveStatus.textContent = "✅ İş başarıyla yayınlandı! Ana sayfada görüntüleniyor.";
            saveStatus.hidden = false;
            setTimeout(() => { saveStatus.hidden = true; }, 4000);

            await loadAdminJobs();
        } catch (err) {
            alert("Kayıt sırasında bir hata oluştu: " + err.message);
        } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = "✅ İşi Siteye Yayınla";
        }
    });

    // Mevcut işleri listeleme ve silme
    async function loadAdminJobs() {
        const jobs = await getJobs();
        jobCount.textContent = jobs.length;

        adminJobsList.innerHTML = jobs.map(job => `
      <div class="admin-job-item">
        <div>
          <strong>${job.title}</strong>
          <div style="font-size:0.82rem; color:#64748b;">
            ${job.category} • ${job.date} ${job.location ? `• ${job.location}` : ""}
          </div>
        </div>
        <button class="btn btn-danger" data-id="${job.id}">Sil</button>
      </div>
    `).join("");

        adminJobsList.querySelectorAll(".btn-danger").forEach(btn => {
            btn.addEventListener("click", async () => {
                if (!confirm("Bu işi silmek istediğinize emin misiniz?")) return;
                const token = sessionStorage.getItem(SESSION_KEY) || "";
                await deleteJob(btn.dataset.id, token);
                await loadAdminJobs();
            });
        });
    }

    checkAuth();
});