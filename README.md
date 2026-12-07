<p align="center">
  <img src="assets/logo-horizontal.png" alt="Bua’na Coffee" width="280">
</p>

<h1 align="center">Bua’na Coffee</h1>

<p align="center">Arabica Kalosi dari Enrekang, Sulawesi Selatan.</p>

<p align="center"><a href="https://buanacoffe.vercel.app">buanacoffe.vercel.app</a></p>

## Tentang Bua’na Coffee

Bua’na Coffee adalah usaha kopi yang didirikan oleh Ijul dan Ulung. Produk utamanya adalah Arabica Kalosi dari Kabupaten Enrekang, Sulawesi Selatan, yang tumbuh di ketinggian 1.200 sampai 1.500 mdpl di kaki Gunung Latimojong.

Kopi ini tumbuh lambat di udara dingin dan berkabut. Cherry dipetik satu per satu saat matang penuh, diproses *washed*, lalu disangrai *medium*. Rasa buahnya tetap hidup di cangkir, dengan keasaman ringan dan tekstur yang rapat.

Produk dijual dalam kemasan 250 gram, tersedia dalam bentuk biji utuh atau digiling sesuai pesanan. Tingkat gilingan dapat ditulis di catatan: halus untuk tubruk, medium untuk V60, kasar untuk French press.

Bagi Bua’na Coffee, kopi yang baik tidak harus rumit. Yang penting adalah asal yang jelas, proses yang teliti, dan penyajian yang bisa diulang di rumah.

## Tentang landing page

Landing page ini adalah rumah digital Bua’na Coffee. Satu tautan yang dapat dipasang di bio Instagram, materi iklan, atau percakapan WhatsApp, dengan informasi yang utuh tentang produk, asal kopi, cara seduh, dan pemesanan.

Halaman ini sengaja dibuat ringan. Tidak ada *framework* maupun *build step*, hanya HTML, CSS, dan JavaScript. Semua aset disimpan di folder `assets/`, sehingga halaman mudah dirawat dan cepat dimuat.

Halaman juga menyesuaikan diri dengan layar ponsel, tablet, dan komputer. Bagian yang sama tetap terbaca, baik dibuka dari tautan Instagram maupun dari peramban desktop.

## Isi halaman

| Bagian | Isi |
|---|---|
| Hero | Nama produk, asal, ketinggian, harga, dan tombol pesan |
| Produk | Spesifikasi Arabica Kalosi 250 gram |
| Cerita | Ketinggian, petik selektif, dan sangrai *medium* |
| Cara seduh | Resep V60 dalam tiga langkah, plus alternatif tubruk |
| Pemesanan | Formulir varian, jumlah, data penerima, dan total otomatis |
| Footer | Kontak, Instagram, kebijakan privasi, dan tautan kembali ke atas |

## Alur pemesanan

1. Pilih varian, biji utuh atau digiling, lalu tentukan jumlah.
2. Isi nama, nomor WhatsApp, alamat pengiriman, dan catatan bila perlu.
3. Kirim formulir. Pesan WhatsApp terbentuk otomatis berisi rincian pesanan dan total harga.

Tidak ada pembayaran di halaman ini. Stok, ongkos kirim, dan metode pembayaran dikonfirmasi lewat WhatsApp.

## Struktur berkas

```
index.html      halaman utama
privacy.html    kebijakan privasi
styles.css      seluruh gaya
script.js       konfigurasi, formulir, menu, animasi
assets/         logo, foto produk, still video, favicon, gambar pratinjau
robots.txt      aturan perayapan mesin pencari
sitemap.xml     peta alamat halaman
vercel.json     pengaturan clean URLs
```

## Menjalankan lokal

```bash
python -m http.server 5173
```

Lalu buka `http://127.0.0.1:5173`.

## Mengubah nomor WhatsApp dan harga

Buka `script.js`, lalu ubah objek `SITE` di bagian paling atas.

```js
const SITE = {
  whatsapp: "62895412160108", // format internasional, tanpa plus dan tanpa spasi
  price: 95000,
  maxQty: 20,
  product: "Arabica Kalosi 250 g"
};
```

Harga di hero (`index.html`, `#heroPrice`) dan pada data *schema.org* masih ditulis manual. Jika harga berubah, sesuaikan juga kedua tempat tersebut.

## Catatan

- Harga Rp 95.000 masih berupa asumsi, bukan harga resmi.
- Akun Instagram masih `@buanacoffee.id`.
- Alamat di footer masih umum, yaitu Enrekang, Sulawesi Selatan.
- Jam respons, metode pembayaran, dan jasa pengiriman perlu dikonfirmasi pemilik usaha.
- Kebijakan privasi belum ditinjau pemilik usaha.
- *Font* judul memakai Montserrat karena Lovelo belum tersedia dalam format web.

## Deploy

Vercel dengan *framework preset* **Other**, tanpa *build command*, dan *output directory* `.`. Berkas `vercel.json` mengaktifkan *clean URLs*.
