document.addEventListener("DOMContentLoaded", async () => {
    const jobsGrid = document.getElementById("jobsGrid");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const reviewsGrid = document.getElementById("reviewsGrid");

    // Önce / Sonra kartlarını render et
    if (jobsGrid) {
        const allJobs = await getJobs();
        const limit = jobsGrid.dataset.limit ? parseInt(jobsGrid.dataset.limit, 10) : null;

        function renderJobs(category = "all") {
            let filtered = category === "all"
                ? allJobs
                : allJobs.filter(job => job.category === category);

            if (limit && category === "all") {
                filtered = filtered.slice(0, limit);
            }

            if (filtered.length === 0) {
                jobsGrid.innerHTML = `<p style="text-align:center; color:#64748b; grid-column:1/-1;">Bu kategoride henüz iş eklenmemiş.</p>`;
                return;
            }

            jobsGrid.innerHTML = filtered.map(job => {
                const beforeLabel = job.beforeLabel || "ÖNCESİ";
                const afterLabel = job.afterLabel || "SONRASI";
                const photoCount = Array.isArray(job.photos) ? job.photos.length : 0;
                const mediaHtml = job.singleImage
                    ? `
                        <div class="ba-images ba-images--single"${photoCount > 0 ? ` data-gallery="${job.id}"` : ""}>
                          <div class="ba-item">
                            <span class="ba-badge ba-after">${beforeLabel}</span>
                            <img src="${job.beforeImg}" alt="${job.title}" loading="lazy" />
                          </div>
                        </div>
                      `
                    : `
                        <div class="ba-images"${photoCount > 0 ? ` data-gallery="${job.id}"` : ""}>
                          <div class="ba-item">
                            <span class="ba-badge ba-before">${beforeLabel}</span>
                            <img src="${job.beforeImg}" alt="${job.title} öncesi" loading="lazy" />
                          </div>
                          <div class="ba-item">
                            <span class="ba-badge ba-after">${afterLabel}</span>
                            <img src="${job.afterImg}" alt="${job.title} sonrası" loading="lazy" />
                          </div>
                        </div>
                      `;

                return `
                  <article class="job-card">
                    ${mediaHtml}
                    <div class="job-body">
                      <div class="job-meta">
                        <span class="job-cat">${job.category}</span>
                        <span class="job-loc">${job.location ? `<svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${job.location} • ` : ""}${job.date}</span>
                      </div>
                      <h3>${job.title}</h3>
                      <p>${job.description}</p>
                      ${photoCount > 0 ? `
                        <div class="job-card-actions">
                          <button type="button" class="fault-link job-gallery-btn" data-gallery="${job.id}">
                            ${photoCount > 2 ? `Tüm Fotoğrafları Gör (${photoCount} Fotoğraf) →` : `Fotoğrafları İncele (${photoCount}) →`}
                          </button>
                        </div>
                      ` : ""}
                    </div>
                  </article>
                `;
            }).join("");
        }

        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderJobs(btn.dataset.filter);
            });
        });

        renderJobs();
    }

    // Google yorum kartlarını render et
    if (reviewsGrid && typeof GOOGLE_REVIEWS !== "undefined") {
        const starSvg = `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z"/></svg>`;

        reviewsGrid.innerHTML = GOOGLE_REVIEWS.map(review => `
          <article class="review-card">
            <div class="review-head">
              <div class="review-author">
                <span class="review-avatar" aria-hidden="true">${review.author.charAt(0)}</span>
                <div>
                  <strong>${review.author}</strong>
                  <small>${review.region ? `${review.region} • ${review.date}` : `Google Yorumu • ${review.date}`}</small>
                </div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Google">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
              </svg>
            </div>
            <div class="google-stars" aria-label="${review.rating} yıldız">
              ${starSvg.repeat(review.rating)}
            </div>
            <p class="review-text">“${review.text}”</p>
          </article>
        `).join("");
    }
});
