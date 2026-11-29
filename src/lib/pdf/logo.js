import { asset } from '@/lib/asset';

let cache = null;

/** Recorta as margens transparentes/brancas do logo para caber bem na ficha. */
function recortarMargens(img) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (!w || !h) return null;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = 0, maxY = 0, achou = false;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const vazio = d[i + 3] < 20 || (d[i] > 246 && d[i + 1] > 246 && d[i + 2] > 246);
            if (!vazio) {
                achou = true;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
            }
        }
    }
    const pad = 4;
    const cx = achou ? Math.max(0, minX - pad) : 0;
    const cy = achou ? Math.max(0, minY - pad) : 0;
    const cw = achou ? Math.min(w - cx, maxX - minX + pad * 2) : w;
    const ch = achou ? Math.min(h - cy, maxY - minY + pad * 2) : h;
    const out = document.createElement('canvas');
    out.width = cw;
    out.height = ch;
    out.getContext('2d').drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
    return { dataUrl: out.toDataURL('image/png'), width: cw, height: ch };
}

export function obterLogoRecortada() {
    if (!cache) {
        cache = new Promise(resolve => {
            const img = new Image();
            img.onload = () => resolve(recortarMargens(img));
            img.onerror = () => resolve(null);
            img.src = asset('/img/logo_pdf.webp');
        });
    }
    return cache;
}
