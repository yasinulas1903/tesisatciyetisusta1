// Fotoğrafı 2:3 çerçevede sürükleyip yakınlaştırarak kırpar. Vazgeçilirse null döner.
function cropImage(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onerror = reject;
        img.onload = () => {
            const W = 800, H = 1200;
            const box = document.createElement("div");
            box.className = "crop";
            box.innerHTML = `<strong>Parmağınızla sürükleyin, çubukla yakınlaştırın</strong>
                <canvas width="${W}" height="${H}"></canvas><input type="range" aria-label="Yakınlaştırma">
                <div><button type="button" class="btn btn-outline-light">Vazgeç</button>
                <button type="button" class="btn btn-primary">Bu kareyi kullan</button></div>`;
            document.body.appendChild(box);
            const canvas = box.querySelector("canvas"), ctx = canvas.getContext("2d");
            const range = box.querySelector("input");
            const cover = Math.max(W / img.width, H / img.height);
            const contain = Math.min(W / img.width, H / img.height);
            let scale = cover, x = (W - img.width * scale) / 2, y = (H - img.height * scale) / 2;
            Object.assign(range, { min: contain, max: cover * 4, step: "any", value: cover });

            // Uzaklaştırınca kalan yerler için bulanık arka plan
            const small = document.createElement("canvas");
            small.width = 24; small.height = 36;
            small.getContext("2d").drawImage(img, (24 - img.width * cover / W * 24) / 2, (36 - img.height * cover / H * 36) / 2,
                img.width * cover / W * 24, img.height * cover / H * 36);

            const draw = () => {
                const w = img.width * scale, h = img.height * scale;
                x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, x));
                y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, y));
                ctx.drawImage(small, 0, 0, W, H);
                ctx.drawImage(img, x, y, w, h);
            };
            range.oninput = () => {
                const next = Number(range.value);
                x = W / 2 - (W / 2 - x) * next / scale;
                y = H / 2 - (H / 2 - y) * next / scale;
                scale = next;
                draw();
            };
            let last = null;
            canvas.onpointerdown = e => { last = e; canvas.setPointerCapture(e.pointerId); };
            canvas.onpointerup = canvas.onpointercancel = () => { last = null; };
            canvas.onpointermove = e => {
                if (!last) return;
                const k = W / canvas.clientWidth;
                x += (e.clientX - last.clientX) * k;
                y += (e.clientY - last.clientY) * k;
                last = e;
                draw();
            };
            const close = result => { box.remove(); URL.revokeObjectURL(url); resolve(result); };
            const [cancel, ok] = box.querySelectorAll("button");
            cancel.onclick = () => close(null);
            ok.onclick = () => close(canvas.toDataURL("image/jpeg", 0.8));
            draw();
        };
        img.src = url;
    });
}
