# MyNotes Design System (Paper & Sticky-Note Editorial)

> Sistem desain editorial taktil untuk **MyNotes**: menggabungkan kehangatan kertas ivory, kartu catatan pastel (*sticky notes*) dengan aksen selotip transparan dan border tinta tegas, serta tata letak asimetris yang terstruktur.
>
> **Design Read & Dials:** `ENERGY 2 / RHYTHM 3 / MOTION 1` (ramah, ekspresif namun tetap bersih, variasi komposisi antar seksi, dan transisi hover yang halus dengan dukungan `prefers-reduced-motion`).

---

## 1. Palet Warna (Core + Neutrals)

Palet dibatasi pada **1 aksen utama (Periwinkle)** + **3 warna kertas sticky note (Butter Yellow, Sky Blue, Mint)** di atas permukaan netral kertas hangat dan tinta gelap ber-kontras tinggi (seluruh pasangan teks memenuhi WCAG 2.1 AA >= 4.5:1 dan batas komponen >= 3.0:1).

### Neutrals (Kertas & Tinta)
| Token | Value | Penggunaan | Kontras vs Ink (`#1A202C`) |
|---|---|---|---|
| `paper-warm` | `#FFFBF4` | Latar kanvas utama (Hero, seksi editorial, alur kerja) | `15.82:1` |
| `paper-cool` | `#F3F5F9` | Latar band pemisah (Fitur, Footer) | `14.95:1` |
| `paper-card` | `#FFFFFF` | Kartu catatan putih dan tombol sekunder outline | `16.32:1` |
| `ink` | `#1A202C` | Judul, border kartu (`1.5px`), ikon aktif, teks utama | — |
| `ink-body` | `#4A5568` | Paragraf isi, subjudul, tautan navigasi & footer | `6.89:1` - `7.53:1` |
| `ink-on-note` | `#334155` | Teks deskripsi di atas kartu pastel (`yellow`/`sky`/`mint`) | `7.22:1` - `8.52:1` |
| `tape` | `rgba(255, 255, 255, 0.72)` | Aksen selotip masking di bagian atas kartu catatan | — |

### Brand Accent & Sticky-Note Surfaces
| Token | Value | Penggunaan | Kontras teks `#1A202C` |
|---|---|---|---|
| `periwinkle` | `#B8C7FF` | CTA utama, kartu fitur 1, badge nomor langkah, ikon brand | `9.83:1` |
| `periwinkle-hover` | `#A2B5FC` | State hover CTA utama | `8.20:1` |
| `periwinkle-banner` | `#B3C3FC` | Banner CTA penutup | `9.42:1` |
| `note-yellow` | `#FCE68B` | Sticky note checklist, CTA sekunder hero, kartu fitur 2 | `13.08:1` |
| `note-yellow-hover` | `#F7DC6F` | State hover tombol kuning sekunder | — |
| `note-sky` | `#B0DEF7` | Kartu inspirasi, kartu fitur 3, langkah 3 | `11.37:1` |
| `note-mint` | `#D4F0DA` | Mini-kartu papan rencana & tag sekunder | `13.42:1` |

### Prinsip Warna
- **Dilarang** memakai gradien neon/ungu default AI atau *glow* latar belakang (`blur-3xl`).
- **Dilarang** memakai *skeleton bar* abu-abu sebagai isi mockup; seluruh preview kartu memakai cuplikan teks catatan nyata.
- **Border Tegas:** Kartu sticky note dan tombol utama menggunakan border `1.5px solid #1A202C` dengan bayangan offset padat ringan (`0 4px 0 rgba(26, 32, 44, 0.08)` atau `3px 4px 0 rgba(26, 32, 44, 0.08)`) untuk memberi kesan kertas fisik.

---

## 2. Tipografi

Menggunakan **Inter** (sudah dimuat di `_app.tsx` bobot `400`, `500`, `600`, `700`) agar konsisten dan cepat dimuat tanpa payload font tambahan.

| Role | Ukuran | Weight | Line Height | Letter Spacing | Penggunaan |
|---|---|---|---|---|---|
| `hero-h1` | `clamp(2.25rem, 4.5vw, 3.75rem)` (`36px` - `60px`) | `700` | `1.05` | `-0.03em` | Judul utama hero (1 `<h1>` per halaman, `text-balance`) |
| `section-h2` | `clamp(1.875rem, 3.2vw, 2.75rem)` (`30px` - `44px`) | `700` | `1.08` | `-0.025em` | Pembuka tiap seksi utama (`margin-bottom: 32px` sebelum paragraf) |
| `card-h3` | `1.25rem` (`20px`) | `700` | `1.25` | `-0.015em` | Judul kartu fitur, kartu template, & langkah kerja |
| `lead` | `1.125rem` (`18px`) | `400` | `1.6` | `0` | Subjudul hero & pembuka seksi (`max-w-[60ch]`) |
| `body` | `1rem` (`16px`) | `400` | `1.55` | `0` | Teks paragraf utama & label tombol |
| `support` | `0.875rem` - `0.9375rem` (`14px` - `15px`) | `400` - `500` | `1.5` | `0` | Deskripsi di dalam kartu & tautan footer (batas bawah `14px`) |
| `micro-tag` | `0.75rem` (`12px`) | `600` | `1.2` | `0` | Hanya untuk label tag di dalam preview catatan & nomor `01`–`03` |

---

## 3. Skala Spasi & Tata Letak

- **Skala 4-point:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `80px`, `96px`.
- **Lebar Kanvas Kanonis:** `max-w-7xl` (`1280px`) dengan `px-5 sm:px-8` yang sejajar antara inner navbar dan seluruh seksi konten.
- **Sticky Navbar Clearance:** Tinggi navbar `72px` (`h-[72px]`), padding atas hero `168px` pada desktop (`72px + 96px`), dan `scroll-mt-24` pada semua target anchor (`#fitur`, `#cara-kerja`, `#contoh`).
- **Heading -> Paragraph:** Seluruh `<h1>` dan `<h2>` yang diikuti paragraf memakai `mb-8` (`32px`) atau `mb-4` ke blok pengantar sebelum `mb-8` ke konten seksi.

---

## 4. Radius & Elevasi

| Elemen | Radius | Border & Shadow |
|---|---|---|
| Tombol CTA & Nav Auth | `12px` (`rounded-xl`) | Border `1.5px solid #1A202C` (opsional pada CTA), tinggi min `44px` (`min-h-[44px]`) |
| Kartu Sticky Note & Langkah | `16px` (`rounded-2xl`) | Border `1.5px solid #1A202C`, offset shadow `shadow-[0_6px_0_rgba(26,32,44,0.06)]` |
| Ikon Tile di dalam Kartu | `10px` (`rounded-[10px]`) | Border `1.5px solid #1A202C`, latar `#FFFFFF` (`outer 16px - pad/gap 6px`) |
| Banner CTA Penutup | `24px` (`rounded-3xl`) | Latar `#B3C3FC`, border `1.5px solid rgba(26,32,44,0.16)` |
| Tag Chip & Nomor Langkah | `9999px` (`rounded-full`) | Inline content-sized, tidak pernah full-width |

---

## 5. Komponen Khas Landing Page

1. **Taped Sticky Card:** Kartu dengan border tinta `#1A202C`, selotip transparan di tengah atas (`w-14 h-4 -top-2`), dan rotasi halus (`-rotate-1` / `rotate-1`) hanya pada desktop (`lg:`) agar tidak memicu overflow di mobile.
2. **Interactive Checklist Preview (Hero):** Kolase 3 kartu (kuning checklist interaktif yang bisa dicentang pengguna, biru preview lampiran media, dan putih catatan rapat dengan tag MyNotes) yang mewakili fitur nyata MyNotes.
3. **Mobile Navigation:** Di bawah `md` (`768px`), link navigasi dan tombol auth berpindah ke tombol `"Menu"` berlabel jelas (`min-h-[44px]`, `aria-expanded`, dapat ditutup dengan `Escape`).

---

## 6. Cakupan Saat Ini & Rencana Berikutnya

- **Diterapkan sekarang:** Landing page ([src/pages/index.tsx](src/pages/index.tsx)) beserta komponen visual ([src/components/features/LandingArtwork.tsx](src/components/features/LandingArtwork.tsx)) menggunakan token mandiri agar tidak mengganggu halaman aplikasi yang ada.
- **Tahap berikutnya (ditunda sesuai arahan user):** Penyelarasan halaman `/login`, `/register`, serta dukungan tema gelap (Dark Mode) dengan palet Paper & Sticky-Note.
