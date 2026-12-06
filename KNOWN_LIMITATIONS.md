# KNOWN_LIMITATIONS.md — LacakDesa v2.0

Aplikasi ini adalah **prototipe MVP untuk demonstrasi dan evaluasi UI/UX**. Berikut batasan yang perlu diperhatikan:

1. **Simulasi Integrasi Eksternal:**
   - Status integrasi **Dukcapil / OpenSID** menggunakan flag statis pada data desa (`terhubungDukcapil`), bukan koneksi API nyata.
   - **Notifikasi WhatsApp** dan **OTP (`123456`)** bersifat simulasi di sisi klien dan tidak mengirim pesan melalui WhatsApp Business API.
2. **Autentikasi Simulasi:**
   - Login petugas menggunakan kredensial demo hardcoded (`andi.petugas`) yang disimpan di `localStorage`. Belum menggunakan autentikasi server-side, JWT/session cookie, atau SSO.
3. **Penyimpanan Data:**
   - Data pengajuan, log aktivitas, dan notifikasi disimpan di `localStorage` browser (tidak persisten lintas perangkat dan dibatasi kuota browser).
4. **Belum Layak Produksi:**
   - Tidak boleh digunakan untuk memproses data kependudukan nyata sebelum dilengkapi backend database, enkripsi, autentikasi produksi, dan audit keamanan menyeluruh.
