# TECHNICAL DECISIONS — PHASE 1

1. **Modular Monolith pada Next.js App Router (`/api/v1/*`) vs Rewrite ke NestJS Terpisah:**
   - *Keputusan:* Mempertahankan Next.js + TypeScript sebagai **Modular Monolith** dengan memisahkan domain logic ke `src/server/` (`auth`, `rbac`, `applications`, `regions`, `audit`, `db`) dan mengekspos REST API `/api/v1/*`.
   - *Alasan:* Menghindari rewrite total yang berisiko merusak 19 layar UI yang sudah stabil, sekaligus menjaga batas modul yang bersih sehingga mudah dipindahkan ke container NestJS terpisah jika skala beban Pemda meningkat.
2. **ORM & Database:**
   - *Keputusan:* **PostgreSQL** dengan **Prisma ORM** (`prisma/schema.prisma`).
   - *Alasan:* Type-safety penuh dengan TypeScript, dukungan migrasi deklaratif, transaksi atomik (`$transaction`), dan relasi hierarkis `regions > districts > villages` yang ketat.
3. **Password Hashing:**
   - *Keputusan:* `crypto.scrypt` bawaan Node.js (atau Argon2id jika native binary tersedia di container) dengan salt acak per pengguna dan `timingSafeEqual`.
   - *Alasan:* Zero native-addon build failure di lingkungan serverless/Windows maupun container Linux, tetap memenuhi standar keamanan penyimpanan password modern.
4. **Data Sintetis Pilot:**
   - *Keputusan:* Menggunakan nama wilayah sintetis (`Kabupaten Pilot`, `Kecamatan Pilot Satu`, `Desa Pilot A`, `Desa Pilot B`, `Desa Pilot C`) dan NIK/telepon sintetis untuk seed database.
