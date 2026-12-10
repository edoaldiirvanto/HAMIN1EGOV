# DATABASE UPDATE — LAMPUNG PROVINCE HIERARCHY

- Menambahkan tabel `provinces` (`id`, `code`, `name`, `is_active`, `created_at`) di atas `regions` (Kabupaten/Kota) → `districts` (Kecamatan) → `villages` (Desa/Kelurahan).
- Menambahkan kolom `is_active` pada `provinces`, `regions`, dan `villages` untuk mendukung aktivasi pilot bertahap di Provinsi Lampung serta ekspansi ke provinsi lain tanpa membangun ulang sistem.
