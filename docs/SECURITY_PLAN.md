# SECURITY PLAN — LACAKDESA PEMDA EDITION

Mengacu pada **OWASP ASVS** sebagai baseline teknis:
1. **Password Hashing:** `crypto.scrypt` dengan salt acak 16-byte per pengguna dan `timingSafeEqual`.
2. **Session & CSRF:** Signed HTTP-only cookie (`lacakdesa_session`) dengan `SameSite=Lax`, `Secure` di production, dan masa berlaku 8 jam.
3. **Rate Limiting:** Endpoint `POST /api/v1/auth/login` dibatasi maksimal 5 percobaan per menit per IP/username.
4. **Data Penduduk (NIK):** Tidak pernah disimpan plaintext pada database target; pencarian menggunakan `HMAC-SHA256` (`nik_hmac`), dan response API hanya mengembalikan `nikMasked`.
5. **Isolasi Wilayah:** Setiap endpoint `/api/v1/*` wajib memverifikasi `hasPermission()` dan `canAccessApplication()` di sisi server untuk mencegah IDOR/BOLA lintas desa maupun lintas kecamatan.
