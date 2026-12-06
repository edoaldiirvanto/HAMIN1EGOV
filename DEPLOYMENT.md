# DEPLOYMENT.md — LacakDesa v2.0

## 1. Repository GitHub
- **URL:** `https://github.com/edoaldiirvanto/HAMIN1EGOV.git`
- **Branch Production:** `main`

### Cara Push Perubahan
```bash
git add .
git commit -m "feat: deskripsi perubahan"
git push origin main
```

## 2. Deployment ke Vercel
1. Login ke [Vercel Dashboard](https://vercel.com) menggunakan akun GitHub `edoaldiirvanto`.
2. Klik **Add New... → Project**, lalu pilih repository **`HAMIN1EGOV`**.
3. Pastikan konfigurasi berikut terdeteksi otomatis:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (otomatis)
   - **Install Command:** `npm install`
4. **Environment Variables:** Tidak ada secret wajib untuk prototipe MVP ini (lihat `.env.example`).
5. Klik **Deploy**.

## 3. Auto Deployment (CI/CD)
- Setiap `git push` ke branch `main` akan otomatis memicu **Production Deployment** di Vercel.
- Setiap Pull Request akan otomatis membuat **Preview Deployment**.

## 4. Troubleshooting
- **Peer dependency conflict saat install:** Jika menggunakan npm versi baru, gunakan `npm install --legacy-peer-deps` pada Install Command di Vercel Project Settings.
- **Data tidak tersinkronisasi antarperangkat:** Prototipe MVP menyimpan data di `localStorage` browser masing-masing pengguna.
