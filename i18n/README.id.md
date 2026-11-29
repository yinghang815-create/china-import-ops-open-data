# Data Terbuka Operasi Impor China & Templat Kontrak Pertahanan Dwibahasa

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [**Bahasa Indonesia**](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![Workbench Importir](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=id)
[![Distribusi Merek Terverifikasi](https://img.shields.io/badge/Distribusi_B2B-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/id/for-distributors/)
[![Lisensi Data: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![Kode & Templat: MIT](https://img.shields.io/badge/Kode_%26_Templat-MIT-10b981?style=flat-square)](../LICENSE)
[![Pembaruan Terakhir](https://img.shields.io/badge/Diperbarui-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

Kumpulan data publik yang dikutip dan dapat dibaca mesin (`JSON` / `CSV` / `Markdown`) beserta **templat pertahanan kontrak dwibahasa Inggris–Mandarin (`EN/ZH`) siap salin-tempel** untuk importir B2B, distributor regional di Indonesia dan Asia Tenggara, analis kepabeanan, serta pengembang perangkat lunak rantai pasok yang mengimpor dari Tiongkok daratan.

Dikelola oleh **ChinaBrandPath**:
- **[tools.chinabrandpath.com/?lang=id](https://tools.chinabrandpath.com/?lang=id)** — Workbench importir gratis, tanpa login, dan berjalan 100% lokal di browser Anda (kalkulasi **Landed Cost** multi-SKU, verifikasi kode USCC 18 digit Tiongkok, penjadwalan mundur libur Tahun Baru Imlek / CNY, audit biaya pelabuhan LCL, rencana sampling ISO 2859-1 AQL, dan penyelamatan sengketa pemasok).
- **[chinabrandpath.com/id/for-distributors/](https://chinabrandpath.com/id/for-distributors/)** — Platform distribusi merek UKM China terverifikasi yang didukung langsung oleh **Tim Lapangan China** (verifikasi fisik pabrik, konsolidasi sampel multi-merek, inspeksi kualitas AQL pra-pengapalan, serta pengiriman FOB/CIF/DDP yang transparan).

---

## Akses Cepat: Kalkulator Lokal di Browser (Bahasa Indonesia)

[![Kalkulator Landed Cost](https://img.shields.io/badge/Kalkulator-Multi--SKU_Landed_Cost-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=id)
[![Perencana Libur Pabrik CNY 2027](https://img.shields.io/badge/Perencana-Tutup_Pabrik_CNY_2027-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=id)
[![Verifikator USCC 18 Digit](https://img.shields.io/badge/Verifikator-USCC_China_18_Digit-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=id)
[![Simulator Penghapusan Section 321 AS](https://img.shields.io/badge/Skenario-Penghapusan_Section_321_AS-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=id)
[![Kalkulator Meksiko 16% IVA Pedimento](https://img.shields.io/badge/Skenario-Meksiko_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=id)
[![Merek China Terverifikasi](https://img.shields.io/badge/Distribusi-Merek_UKM_China_Terverifikasi-1e293b?style=for-the-badge)](https://chinabrandpath.com/id/distributor-opportunities/)

---

## 1. Indeks Dataset Terbuka (`../datasets/`)

Seluruh dataset terstruktur dirilis di bawah lisensi **CC-BY-4.0** dan divalidasi otomatis melalui `npm run verify` tanpa dependensi eksternal.

| Domain Dataset | File Mesin | Panduan Lengkap (Markdown) | Cakupan Utama & Sorotan |
| :--- | :--- | :--- | :--- |
| **Jadwal Tutup Pabrik China & Cutoff Pelabuhan (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [Tabel & Buffer Pelabuhan](../datasets/china-factory-holidays-2025-2028.md) | 14 jendela penghentian produksi pabrik (`cny-2025` s/d `cny-2028-est`), libur resmi pemerintah vs. **penghentian riil lantai pabrik 27 hari**, **cutoff pengiriman aman CNY 2027 (`2027-01-19`)**, dan buffer FCL/LCL per klaster pelabuhan. |
| **Prefiks USCC 18 Digit China & Tolok Ukur Produsen 2026** | [CSV (54 Sentra)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [Panduan Verifikasi GB 32100-2015](../datasets/china-uscc-verification-guide.md) | Algoritma digit pemeriksa `MOD 31` (**GB 32100-2015**), 54 prefiks kawasan manufaktur `91XXXXXX` (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`), serta **studi empiris 2026 atas 1.190 merek ekspor China** (`81,0%` pabrik langsung vs. `19,0%` merek OEM asset-light). |
| **Tarif Bea Masuk, Pengkreditan PPN/VAT & De Minimis di 10 Pasar (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [Matriks 10 Pasar & Rumus](../datasets/tariff-de-minimis-10-markets-2026.md) | Dasar nilai pabean (`FOB` vs. `CIF`) di `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`, pengkreditan Pajak Masukan B2B (`PPN` efektif 11% via `CEISA PIB` vs. risiko borongan di Indonesia), **penghapusan Section 321 ($800) AS**, dan **aturan Meksiko `16% IVA` `Pedimento` `RFC`**. |

---

## 2. Templat Pertahanan Impor China Dwibahasa `EN/ZH` (`../templates/`)

Adendum kontrak, klausul Purchase Order (PO), dan SOP darurat berlisensi **MIT** dalam **bahasa Inggris dan Mandarin Sederhana**. Penegakan hukum di Pengadilan Rakyat Tiongkok maupun eksekusi langsung di lantai produksi menuntut teks hukum Mandarin yang mencantumkan **USCC 18 digit** dan dibubuhi **stempel merah resmi perusahaan (`Gongzhang`)**:

| # | Templat Dwibahasa (`EN/ZH`) | Jebakan Operasional yang Dicegah | Alat Workbench Terkait (`?lang=id`) |
| :---: | :--- | :--- | :--- |
| **01** | [**Adendum Kepemilikan & Pelepasan Cetakan (Mold) Kustom**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | Mencegah pabrik OEM menyandera cetakan injeksi saat menaikkan harga satuan 20%–30%; mengunci 100% hak milik pembeli, pelat seri baja terpaku keling, larangan produksi pihak ketiga, dan **kewajiban penyerahan dalam 7 hari kerja beserta denda harian**. | [Panduan Penyanderaan Mold](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=id) · [Auditor Kontrak Distribusi](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=id) |
| **02** | [**Klausul Pelunasan 70% Bersyarat Lulus AQL 2.5 & Berat Golden Sample**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Mencegah penurunan spesifikasi material secara diam-diam (gulungan CCA, sel baterai mAh rendah, dinding ABS ditipiskan) di balik foto karton studio; mengikat **pelunasan 70% T/T** pada kelulusan **ISO 2859-1 Level II AQL 2.5** dan kecocokan berat **±1,5%**. | [Kalkulator Sampling AQL](https://tools.chinabrandpath.com/aql-inspection-audit?lang=id) · [QC Tim Lapangan China](https://chinabrandpath.com/id/for-distributors/) |
| **03** | [**Konfirmasi Konversi LCL ke FOB & Batas Maksimum Biaya Pelabuhan Tujuan**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Mencegah penawaran kargo laut CIF LCL murah `$0–$25/CBM` (`$5/CBM`) yang berubah menjadi tagihan kejutan `$2.000+` (CFS, CISF, DDC, dan penahanan `D/O`) saat tiba di Tanjung Priok atau Tanjung Perak; mengubah ke **FOB Pelabuhan China** atau mengunci plafon biaya tujuan. | [Auditor Penawaran LCL](https://tools.chinabrandpath.com/lcl-quote-audit?lang=id) · [Jebakan Biaya Pelabuhan LCL](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=id) |
| **04** | [**SOP Video Stempel Merah Anti-BEC & Somasi Pengembalian Deposit 48 Jam**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | Melindungi dari peretasan email (BEC) yang mengalihkan transfer 70% ke rekening cangkang luar negeri serta pemasok yang menghilang usai menerima DP 30%; mewajibkan **panggilan video 90 detik stempel basah `Gongzhang`** dan somasi resmi berdasarkan **Pasal 509/577 KUHPerdata RRT**. | [Verifikator USCC & Rekening](https://tools.chinabrandpath.com/china-supplier-verifier?lang=id) · [Penyelamatan Deposit 48 Jam](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=id) |

---

## 3. Tolok Ukur Utama 2026–2027 dalam Sekilas

### A. Tahun Baru Imlek 2027 (`cny-2027-est`): Penghentian Produksi & Cutoff Pengapalan
- **Hari Tahun Baru Imlek:** `2027-02-06`
- **Estimasi Libur Resmi Pemerintah:** `2027-02-05` hingga `2027-02-11` (7 hari)
- **Penghentian Efektif Pabrik Ekspor:** **`2027-01-27` hingga `2027-02-22` (27 hari)**
- **Rekomendasi Cutoff Pengapalan Aman Pra-CNY:** **`2027-01-19`** (hitung mundur jadwal PO dan QC Anda di [Perencana Tutup Pabrik CNY 2027](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=id))

### B. Tolok Ukur Registri USCC 2026 pada Merek Ekspor China (`n = 1.190` Merek / `1.089` USCC Terverifikasi)
- **81,0% (`882 / 1.089`) Produsen Pabrik Langsung:** Memiliki izin lingkup produksi/manufaktur resmi SAMR, domisili kawasan industri, dan lini perakitan internal.
- **19,0% (`207 / 1.089`) Perusahaan Merek OEM Asset-Light:** Memegang hak merek dagang dan R&D sambil mengontrakkan produksi massal ke pabrik OEM spesialis.
- **Rujukan studi lengkap:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. Pergeseran De Minimis & Pajak Masukan Impor 2026 (Indonesia, AS, Meksiko)
- **Indonesia (`ID`):** Batas de minimis kiriman `$3,00 USD FOB`; impor komersial B2B wajib menggunakan **`NIB` (`API-U`/`API-P`)**, `NPWP/PKP`, dan pemberitahuan pabean resmi **`CEISA PIB`** (agar **PPN efektif 11%** dan **PPh Pasal 22 2,5%** dapat dikreditkan penuh, berbeda dengan jalur *borongan* ilegal yang menghanguskan kredit pajak dan berisiko penyitaan DJBC), ditambah persetujuan impor `PI`, `LS` Laporan Surveyor di Tiongkok, serta sertifikasi **`SNI` / `BPOM` / `BPJPH Halal`**.
- **Amerika Serikat (`US`):** Fasilitas bebas bea Section 321 (`$800 USD`) **dihapus untuk barang asal China & Hong Kong (`CN`/`HK`)**; tarif penuh HTSUS + Section 301 + tarif resiprokal/IEEPA berlaku mulai dari `$0` atas dasar nilai `FOB`.
- **Meksiko (`MX`):** Pajak impor **`16% IVA`** hanya dapat dikreditkan bila dikliring secara resmi dengan **`Pedimento A1`** di bawah **`RFC`** dan `Padrón de Importadores` milik importir Meksiko sendiri.

---

## 4. Penggunaan Pengembang & Verifikasi Data

Memerlukan **Node.js ≥ 18** (nol dependensi runtime `npm`).

```bash
# 1. Sinkronisasi ulang jendela libur pabrik & prefiks manufaktur GB/T 2260
npm run sync

# 2. Validasi skema JSON, integritas baris/kolom CSV RFC-4180, README 11 bahasa, dan aturan konten
npm run verify
```

### Contoh Konsumsi Cepat (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`Cutoff pengapalan CNY 2027: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const idMarket = markets.markets.find((m) => m.countryCode === 'ID');
console.log(`${idMarket.countryName}: ${idMarket.standardVatGstPct}% PPN (${idMarket.customsValuationBase} base)`);
```

---

## 5. Tata Kelola, Privasi & Eksekusi Lapangan di China

- **Jadwal Pembaruan:** Kalender libur pabrik dan cutoff pelabuhan ditinjau setiap November/Desember setelah pengumuman resmi Dewan Negara RRT dengan estimasi kalender lunar bergulir 24 bulan (`-est`). Matriks tarif 10 pasar diperbarui setiap kuartal.
- **Privasi & Dukungan Lapangan:** Repositori ini tidak pernah mempublikasikan data pribadi pihak lawan atau daftar pabrik yang belum diverifikasi. Untuk verifikasi fisik pabrik di Tiongkok, konsolidasi sampel multi-merek, kesiapan dokumen `LS`/label Bahasa Indonesia, inspeksi AQL pra-pengapalan, atau peluang keagenan merek UKM China terverifikasi bersama **Tim Lapangan China**, kunjungi [chinabrandpath.com/id/for-distributors/](https://chinabrandpath.com/id/for-distributors/) atau jelajahi [Peluang Distributor](https://chinabrandpath.com/id/distributor-opportunities/).

---

## 6. Kutipan / Sitasi

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Diakses dari https://tools.chinabrandpath.com/?lang=id dan https://chinabrandpath.com/id/for-distributors/
