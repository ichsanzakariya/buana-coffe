# Bua’na Coffee — landing page

Halaman statis untuk Bua’na Coffee: Arabica Kalosi dari Enrekang, dengan alur
pemesanan lewat WhatsApp.

- Tanpa framework, tanpa build step.
- Semua aset ada di `assets/`.
- Nomor WhatsApp dan harga diatur di satu tempat: `script.js`.

## Menjalankan lokal

```bash
python -m http.server 5173
```

Lalu buka `http://127.0.0.1:5173`.

## Mengubah nomor WhatsApp dan harga

Buka `script.js`, ubah objek `SITE` di baris paling atas:

```js
const SITE = {
  whatsapp: "62895412160108", // format internasional, tanpa plus dan tanpa spasi
  price: 95000,
  maxQty: 20,
  product: "Arabica Kalosi 250 g"
};
```

Harga di hero (`index.html`, `#heroPrice`) dan di schema.org masih ditulis
manual. Kalau harga berubah, ganti juga dua tempat itu.

## Struktur

```
index.html      halaman utama
privacy.html    kebijakan privasi
styles.css      seluruh gaya
script.js       konfigurasi, form pesanan, menu, animasi
assets/         logo, foto produk, still video, favicon, OG image
```

## Aset

| File | Sumber |
|---|---|
| `logo-horizontal.png` | crop lockup horizontal dari brand guideline halaman 5, diwarnai ulang ke `#A40000` |
| `logo-horizontal-cream.png` | versi cream untuk latar gelap |
| `hero-pouch.png` | mockup 3D `Premium Bua’na Coffee Pouch Mockup.png` |
| `product-pouch.png` | pouch depan `Bua’na Sulawesi Coffee Pouch.png` |
| `story-*.jpg`, `brew-pour.jpg` | still dari `video-2/buana-3478-35s-v13-2560p.mp4` |
| `og-image.jpg` | komposit 1200 x 630 untuk preview share |
| `favicon-64.png`, `apple-touch-icon.png` | monogram AB |

## Yang masih perlu diganti sebelum dipakai serius

- Harga `Rp 95.000` adalah asumsi, bukan harga resmi.
- Instagram masih `@buanacoffee.id`.
- Alamat di footer masih umum (Enrekang, Sulawesi Selatan).
- Kebijakan privasi belum ditinjau pemilik usaha.
- Font headline memakai Montserrat karena Lovelo belum tersedia dalam format web.

## Deploy

Vercel, framework preset **Other**, tanpa build command, output directory `.`.
File `vercel.json` mengaktifkan clean URLs.
