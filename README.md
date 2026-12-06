# SGRAPHIX — Design Progress System

Website awal untuk memantau progres desain.

## Fitur versi awal
- Customer mencari status pesanan menggunakan kode order.
- Admin dapat menambah, mengedit, dan menghapus order.
- Status: Antrean, Proses Desain, Revisi, ACC, Selesai.
- Kolom catatan dan tautan preview desain.
- Tampilan responsif untuk HP dan desktop.

## Demo lokal
Buka `index.html` di browser. Password demo admin: `SGRAPHIX2027` (ubah di `app.js`).

## Catatan keamanan penting
Versi awal ini menggunakan localStorage dan password di sisi browser. Ini hanya untuk prototipe/demo. Data hanya tersimpan pada browser/perangkat yang membuatnya, dan proteksi admin dapat dilewati oleh pengguna yang memahami kode. **Jangan gunakan untuk data pelanggan sungguhan atau mengumumkan website publik sebagai sistem aman.**

Sebelum produksi, integrasikan:
1. Firebase Authentication atau Supabase Auth untuk login admin.
2. Database Firestore/Supabase dengan aturan akses server-side.
3. Storage privat untuk preview desain, dengan akses baca customer yang dibatasi.
4. Customer hanya dapat membaca order melalui kode/tautan akses yang aman; tidak boleh membaca daftar order lain.

## Deploy
Aktifkan GitHub Pages pada Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
