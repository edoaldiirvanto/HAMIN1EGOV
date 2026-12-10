# DATA DICTIONARY — LACAKDESA PEMDA EDITION

| Tabel | Kolom Kunci | Tipe | Keterangan |
| :--- | :--- | :--- | :--- |
| `regions` | `id`, `code`, `name` | UUID, String | Identitas Pemda tingkat Kabupaten/Kota. |
| `districts` | `id`, `region_id`, `code`, `name` | UUID, FK | Kecamatan di bawah `regions`. |
| `villages` | `id`, `district_id`, `dukcapil_connected` | UUID, FK, Boolean | Desa di bawah `districts`. |
| `citizens` | `nik_hmac`, `nik_encrypted`, `nik_masked` | String | NIK tidak disimpan plaintext; pencarian via HMAC. |
| `applications` | `tracking_number`, `status`, `origin_village_id` | String, UUID | Nomor unik `LD-YYYYMMDD-XXXX`, terikat desa & kecamatan. |
| `status_history` | `application_id`, `from_status`, `to_status` | UUID, String | Dicatat atomik bersama perubahan status. |
| `audit_logs` | `actor_id`, `action`, `entity_type`, `entity_id` | UUID, String | Jejak audit seluruh aksi sensitif tanpa NIK plaintext. |
