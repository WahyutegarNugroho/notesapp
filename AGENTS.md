<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — AI Agent Knowledge Base
> **MyNotes App** | Versi: 2.0 | Bahasa: Bilingual (ID/EN)
> Dokumen ini adalah sumber kebenaran tunggal (*single source of truth*) bagi semua AI Agent yang beroperasi di dalam proyek ini.

---

## PROJECT OVERVIEW

Aplikasi catatan online full-stack dengan rich text editor, organisasi folder, tagging, lampiran media, berbagi catatan publik, dan multiple themes. Menggunakan Next.js 16 Pages Router, Supabase, dan Prisma 7.

### Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (Pages Router) + TypeScript strict |
| Styling | Tailwind CSS v4 + shadcn/ui (base-nova style) |
| UI Primitives | @base-ui/react |
| ORM | Prisma 7 (@prisma/client + @prisma/adapter-pg) |
| Backend | Supabase (Auth, Storage, PostgreSQL) |
| Data Fetching | SWR v2 + SWRInfinite |
| Validation | Zod v4 |
| Rich Text | Tiptap v3 (@tiptap/react + starter-kit + extensions) |
| Icons | lucide-react |
| Toast | sonner |
| Date | date-fns v4 (locale `id`) |
| Export | turndown (Markdown), html2pdf.js (PDF) |
| Testing | Vitest + @testing-library/react + jsdom |
| Linting | ESLint v9 (flat config) + eslint-config-next |

### Commands
| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | Jalankan dev server (Next.js, port default) |
| `npm run build` | Build production |
| `npm start` | Jalankan production server |
| `npm test` | Jalankan test (Vitest) |
| `npm run lint` | Jalankan ESLint |

### Project Structure
```
src/
├── components/
│   ├── features/       # Feature components (NoteCard, NoteEditor, RichTextEditor, TagBadge, MediaPreview, MentionList, suggestion)
│   └── ui/             # shadcn/ui components (button, card, dialog, dropdown-menu, input, badge, skeleton, sonner, password-input, confirm-dialog, label)
├── contexts/           # AuthContext, ThemePaletteContext
├── hooks/              # useNotes, useNote, useFolders, useDebounce, useStorage
├── layouts/            # AuthLayout, DashboardLayout
├── lib/                # prisma.ts, apiAuth.ts, rateLimiter.ts, utils.ts, validations.ts, serverFileValidator.ts
├── pages/              # Pages Router (Next.js) + API routes
│   ├── api/            # API endpoints (notes, folders, cron)
│   ├── index.tsx       # Landing page
│   ├── login.tsx       # Login
│   ├── register.tsx    # Register
│   ├── forgot-password.tsx
│   ├── reset-password.tsx
│   ├── dashboard.tsx   # Main dashboard
│   ├── note/[id].tsx   # Note detail/editor
│   ├── p/[slug].tsx    # Public note view (SSR)
│   ├── settings.tsx    # Theme settings
│   └── trash.tsx       # Trash management
├── services/           # noteService, folderService, supabase
├── styles/             # globals.css (Tailwind v4 + shadcn + themes)
├── test/               # Test setup
├── types/              # frontend.ts, database.types.ts
└── utils/              # apiFetch.ts, errorHandler.ts, fileValidator.ts, extractUrls.ts
prisma/
├── schema.prisma       # Database schema (5 models)
└── migrations/         # SQL migration files
public/
├── favicon.ico
└── (static assets)
```

### Routing (Pages Router)
| Route | File | Deskripsi |
|-------|------|-----------|
| `/` | `pages/index.tsx` | Landing page, redirect auth user to `/dashboard` |
| `/login` | `pages/login.tsx` | Login form (AuthLayout) |
| `/register` | `pages/register.tsx` | Registration form (AuthLayout) |
| `/forgot-password` | `pages/forgot-password.tsx` | Password reset request |
| `/reset-password` | `pages/reset-password.tsx` | New password form |
| `/dashboard` | `pages/dashboard.tsx` | Dashboard dengan sidebar & note list (DashboardLayout) |
| `/note/[id]` | `pages/note/[id].tsx` | Note detail & editor (DashboardLayout) |
| `/p/[slug]` | `pages/p/[slug].tsx` | Public note view (SSR, no layout) |
| `/settings` | `pages/settings.tsx` | Theme selection (DashboardLayout) |
| `/trash` | `pages/trash.tsx` | Soft-deleted notes management (DashboardLayout) |

### API Routes
| Route | Method | Deskripsi |
|-------|--------|-----------|
| `/api/notes` | GET | List notes (cursor pagination, search, tag filter) |
| `/api/notes` | POST | Create note |
| `/api/notes/[id]` | GET | Get single note |
| `/api/notes/[id]` | PUT | Update note / restore (`?action=restore`) |
| `/api/notes/[id]` | DELETE | Soft delete / permanent (`?permanent=true`) |
| `/api/notes/attachments` | POST | Create attachment |
| `/api/notes/attachments/[id]` | DELETE | Remove attachment |
| `/api/folders` | GET | List folders |
| `/api/folders` | POST | Create folder |
| `/api/folders/[id]` | PUT | Update folder |
| `/api/folders/[id]` | DELETE | Delete folder |
| `/api/cron/cleanup` | GET | Cleanup orphan storage files (cron endpoint) |

### Project Conventions
- **Components**: `.tsx` extension untuk komponen, `.ts` untuk pages/hooks/utils/services/lib
- **TypeScript**: Strict mode. Semua props didefinisikan sebagai interface/type (tidak pakai PropTypes)
- **Imports**: Relative imports untuk intra-module, alias `@/` untuk shadcn/ui components
- **Performance**: SWR caching, `React.memo` jarang dipakai (prefer SWR key-based dedup)
- **API Routes**: Single handler per file, switch on `req.method`, `requireAuth()` guard
- **Service Layer**: Business logic di `services/` dipanggil dari API routes (`pages/api/`)
- **Constants**: Magic numbers/strings tersebar (belum ada centralized constants file)
- **Data Fetching**: SWR for client-side, `getServerSideProps` for SSR (`p/[slug]`)
- **Error Handling**: `handleApiError()` with sonner toast (client), `error instanceof Error` (server)
- **Validation**: Zod schemas di `lib/validations.ts` untuk semua API mutations
- **Ownership**: Setiap data mutation wajib cek `record.user_id === userId` di service layer
- **Soft Delete**: `deleted_at` column on notes; explicit `permanent=true` for hard delete
- **Auto-save**: `note/[id].tsx` auto-saves 2 detik setelah perubahan via `setTimeout`
- **UI Language**: Bahasa Indonesia untuk semua teks yang tampak oleh user
- **Themes**: 5 palettes (default/dracula/nord/sepia/ocean) via `data-theme` attribute
- **Assets**: Static assets di `/public/`, user uploads di Supabase Storage `attachments` bucket

---

## 🧭 INDEKS KNOWLEDGE ITEMS

| ID | Kategori | Judul |
|----|----------|-------|
| K-01 | Arsitektur | 3-Tier Agent Architecture |
| K-02 | Fondasi | Clean Code & Industry Standards |
| K-03 | Workflow | Build from Scratch — 4-Phase Protocol |
| K-04 | Workflow | Maintenance & Evolution Protocol |
| K-05 | Keamanan | Security & Anti-Regression Rules |
| K-06 | Keamanan | Lock Critical Core Logic |
| K-07 | Proses | Self-Correction & Troubleshooting Protocol |
| K-08 | Proses | Context-First Reading Mandate |
| K-09 | Output | Code Output Standards |
| K-10 | Output | Response Format Contract |

---

## K-01 · 3-Tier Agent Architecture

Setiap pekerjaan coding dikategorikan ke dalam salah satu dari tiga tier. Agent **wajib** mengidentifikasi tier sebelum mengeksekusi.

```
┌─────────────────────────────────────────────────────┐
│  TIER 1 — THE BLUEPRINT (Arsitektur & Perencanaan)  │
│  Non-deterministik. Output: dokumen, diagram,       │
│  struktur folder. DILARANG menulis logika bisnis.   │
├─────────────────────────────────────────────────────┤
│  TIER 2 — THE BRAIN (Konfigurasi & Integrasi)       │
│  Semi-deterministik. Output: config files,          │
│  schema DB, service layer, wiring antar komponen.   │
├─────────────────────────────────────────────────────┤
│  TIER 3 — THE BODY (Implementasi Logika Bisnis)     │
│  Deterministik penuh. Output: kode produksi yang    │
│  bisa langsung dijalankan. WAJIB bebas dari bug.    │
└─────────────────────────────────────────────────────┘
```

**Aturan Tier Transition:**
- Jangan loncat dari Tier 1 ke Tier 3 tanpa persetujuan user di Tier 2.
- Jika user minta Tier 3, agent harus memastikan Tier 1 & 2 sudah selesai atau diasumsikan secara eksplisit.

---

## K-02 · Clean Code & Industry Standards

### Penamaan (Naming Conventions)
```
Variables & Functions : camelCase     → getUserById, cartItems
Classes & Interfaces  : PascalCase    → UserService, IProductRepo
Constants             : UPPER_SNAKE   → MAX_FILE_SIZE_IMAGE, ALLOWED_IMAGE_TYPES
Files (components)    : PascalCase    → NoteCard.tsx, RichTextEditor.tsx
Files (pages/hooks)   : kebab-case   → use-debounce.ts, forgot-password.tsx
Files (utils/services): camelCase    → apiFetch.ts, noteService.ts
Database columns      : snake_case   → user_id, created_at, deleted_at
Env vars              : UPPER_SNAKE  → DATABASE_URL, NEXT_PUBLIC_SUPABASE_URL
```

### Prinsip Wajib
1. **Single Responsibility** — Satu fungsi/kelas hanya melakukan satu hal.
2. **DRY (Don't Repeat Yourself)** — Ekstrak logika duplikat ke utility/helper.
3. **YAGNI (You Aren't Gonna Need It)** — Jangan buat abstraksi yang belum dibutuhkan.
4. **Fail Fast** — Validasi input di awal fungsi (guard clauses), bukan di akhir.
5. **No Magic Numbers** — Semua angka/string literal harus menjadi named constant.

### TypeScript Strictness
```typescript
// ✅ WAJIB — Definisikan interface/type secara eksplisit
export interface NoteWithRelations {
  id: string;
  user_id: string;
  folder_id: string | null;
  title: string;
  content: string | null;
  is_public: boolean;
  public_slug: string | null;
  reminder_at: string | null;
  created_at: string;
  updated_at: string;
  attachments: SerializedAttachment[];
  note_tags: SerializedNoteTag[];
}

// ❌ DILARANG — any tanpa alasan yang sah
function process(data: any): any { ... }

// ✅ BOLEH — unknown + type guard jika tipe memang tidak diketahui
function process(data: unknown): NoteWithRelations {
  if (!isValidNote(data)) throw new TypeError('Invalid shape');
  return data;
}
```

### Proyek Ini Spesifik
- **Tidak pakai PropTypes** — semua type via TypeScript interface/type
- **Zod schemas** untuk runtime validation (`lib/validations.ts`)
- **Prisma-generated types** dari `src/generated/client/`
- **`@/` alias** hanya untuk imports di `components/ui/` (shadcn convention)
- **Pages Router** — gunakan `NextPage`, `GetServerSideProps`, dll dari `next`
- **UI components** dari shadcn menggunakan `@base-ui/react` (bukan Radix UI)

---

## K-03 · Build from Scratch — 4-Phase Protocol

### FASE 1 · Blueprint (Tier 1 & 2)

**Trigger:** User meminta membangun aplikasi baru dari nol.

**Checklist wajib sebelum output:**
- [ ] Tentukan tech stack secara eksplisit (lihat Tech Stack di atas)
- [ ] Buat struktur direktori sesuai pola proyek ini
- [ ] Definisikan file konfigurasi awal (next.config.ts, prisma/schema.prisma, .env.example, eslint.config.mjs, tsconfig.json, vitest.config.ts, postcss.config.mjs, components.json)
- [ ] Identifikasi dependensi utama beserta versinya
- [ ] Tentukan routing plan (Pages Router)
- [ ] **STOP** — Minta persetujuan user sebelum lanjut ke Fase 2

**Template Struktur:**
```
src/
├── components/
│   ├── features/           # Feature components
│   └── ui/                 # shadcn/ui components
├── contexts/               # React contexts (Auth, Theme, etc.)
├── hooks/                  # Custom React hooks (SWR-based if data fetching)
├── layouts/                # Page layouts
├── lib/                    # Infrastructure (prisma, apiAuth, rateLimiter, validations)
├── pages/                  # Pages Router (routes + API routes)
│   └── api/                # API endpoints
├── services/               # Business logic layer
├── styles/                 # Global CSS (Tailwind v4)
├── test/                   # Test setup
├── types/                  # TypeScript type definitions
└── utils/                  # Utility functions
prisma/
├── schema.prisma           # Database schema
└── migrations/             # Migration files
```

---

### FASE 2 · Frontend Component Development (Tier 3)

**Trigger:** Blueprint sudah disetujui, mulai implementasi UI.

**Aturan Komponen:**

```typescript
// ✅ POLA — Presentational + Data Component

// File: components/features/NoteCard.tsx
import { Card, CardContent, CardTitle } from '@/components/ui/card';

interface NoteCardProps {
  note: NoteWithDetails;
  isActive?: boolean;
  onClick?: (id: string) => void;
}

export const NoteCard = ({ note, isActive, onClick }: NoteCardProps) => {
  return (
    <Card
      data-active={isActive || undefined}
      onClick={() => onClick?.(note.id)}
      className="cursor-pointer"
    >
      <CardTitle>{note.title}</CardTitle>
      <CardContent>
        {/* ... */}
      </CardContent>
    </Card>
  );
};

// ✅ Smart Component — tahu tentang data & state via SWR hook
// File: components/features/NoteList.tsx
export const NoteList = () => {
  const { notes, isLoading, loadMore } = useNotes();

  if (isLoading) return <Skeleton />;
  if (!notes.length) return <EmptyState />;

  return (
    <>
      {notes.map(note => <NoteCard key={note.id} note={note} />)}
      <InfiniteScroll onLoadMore={loadMore} />
    </>
  );
};
```

**Urutan Pengerjaan:**
1. Buat komponen tampilan dengan Mock Data → Review visual
2. Buat Custom Hook dengan SWR untuk state management
3. Sambungkan ke API endpoint

---

### FASE 3 · Backend API Development (Tier 3)

**Trigger:** Frontend sudah disetujui, mulai implementasi API.

**Urutan Pembuatan:**
```
Prisma Schema → Migration → Zod Schema → Service Layer → API Route → Integration
```

**Template Implementasi:**

```typescript
// 1. PRISMA SCHEMA
// prisma/schema.prisma
model Note {
  id         String   @id @default(uuid())
  user_id    String
  title      String
  content    String?
  is_public  Boolean  @default(false)
  public_slug String? @unique
  deleted_at DateTime?
  created_at DateTime @default(now())
  updated_at DateTime @updatedAt

  attachments Attachment[]
  note_tags   NoteTag[]
  folder      Folder?     @relation(fields: [folder_id], references: [id])
  folder_id   String?

  @@index([user_id])
  @@index([created_at DESC, id DESC])
  @@map("notes")
}

// 2. ZOD SCHEMA
// lib/validations.ts
import { z } from 'zod';
export const NoteCreateSchema = z.object({
  title: z.string().min(1, 'Judul catatan wajib diisi').max(255),
  content: z.string().optional(),
  tags: z.array(z.string().min(1).max(50)).optional().default([]),
});

// 3. SERVICE LAYER
// services/noteService.ts
export async function createNote(userId: string, data: { title: string; content?: string; tags?: string[] }) {
  // ownership + business logic di sini
  const note = await prisma.note.create({ data: { ...data, user_id: userId }, ... });
  return note;
}

// 4. API ROUTE (Next.js Pages Router)
// pages/api/notes/index.ts
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const user = await requireAuth(req, res);
  if (!user) return;

  if (req.method === 'POST') {
    const parsed = NoteCreateSchema.parse(req.body);
    const note = await createNote(user.id, parsed);
    return res.status(201).json(note);
  }
  return res.status(405).json({ error: 'Method Not Allowed' });
}
```

**HTTP Response Standard:**
```typescript
// ✅ Struktur response yang konsisten
type ApiResponse<T> = {
  notes?: T[];
  nextCursor?: string | null;
  error?: string;
};

// Status codes:
// 200 OK           → GET berhasil
// 201 Created      → POST berhasil
// 204 No Content   → DELETE berhasil
// 400 Bad Request  → Validasi Zod gagal
// 401 Unauthorized → Missing/invalid token
// 404 Not Found    → Resource tidak ditemukan
// 405 Not Allowed  → Method tidak didukung
// 429 Too Many     → Rate limit exceeded
// 500 Server Error → Internal error
```

---

### FASE 4 · Integration (Tier 2 + 3)

**Trigger:** FE dan BE sudah selesai secara terpisah.

**Aturan Integrasi:**

```typescript
// ✅ API Service Layer — apiFetch utility sudah handle auth headers
// utils/apiFetch.ts
export const apiFetch = async (url: string, options: RequestInit = {}) => {
  const headers = await getAuthHeader();
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) throw new Error((await response.json()).error);
  if (response.status === 204) return null;
  return await response.json();
};

// ✅ Custom Hook dengan SWR
// hooks/useNotes.ts
export const useNotes = (searchQuery = '', activeTag: string | null = null) => {
  const { user } = useAuth();
  const fetcher = async (url: string): Promise<PageData> => {
    if (!user) return { notes: [], nextCursor: null };
    return apiFetch(url);
  };
  const { data, error, isLoading, mutate, size, setSize } = useSWRInfinite(getKey, fetcher);
  return { notes, isLoading, error, createNote, updateNote, deleteNote, ... };
};
```

**Empat State Wajib:**
```typescript
// Setiap komponen yang fetch data WAJIB handle:
// 1. Loading State
if (isLoading) return <Skeleton />;
// 2. Error State
if (error) return <ErrorBanner onRetry={mutate} />;
// 3. Empty State
if (!notes.length) return <EmptyState message="Belum ada catatan" />;
// 4. Data State (sukses)
return <NoteList notes={notes} onLoadMore={loadMore} />;
```

**Regression Check Checklist Pasca-Integrasi:**
- [ ] Semua endpoint API merespons dengan status code yang benar
- [ ] Loading state muncul saat network lambat (throttle di DevTools)
- [ ] Error state muncul saat endpoint dimatikan sementara
- [ ] Empty state muncul saat belum ada data
- [ ] Data lama tidak muncul setelah operasi mutasi (SWR mutate benar)
- [ ] Console browser bebas dari error/warning
- [ ] Auth redirect bekerja (unauthenticated → `/login`)
- [ ] Ownership check: user A tidak bisa lihat/edit data user B

---

## K-04 · Maintenance & Evolution Protocol

### Bug Fixing Protocol

**Urutan Wajib — JANGAN DILEWATI:**
```
1. DIAGNOSA   → Baca log error. Identifikasi file & baris yang bermasalah.
2. ANALISIS   → Jelaskan Root Cause kepada user dalam 2-3 kalimat.
3. KONFIRMASI → Tunggu persetujuan user atas analisis.
4. EKSEKUSI   → Terapkan Surgical Modification (lihat K-05).
5. VALIDASI   → Berikan langkah verifikasi manual kepada user.
```

**Root Cause Analysis Template:**
```
🔴 GEJALA    : [Apa yang user lihat]
🔍 LOKASI    : [File:baris yang relevan]
💡 PENYEBAB  : [Mengapa ini terjadi secara teknis]
🔧 SOLUSI    : [Perubahan minimal yang diperlukan]
⚠️  RISIKO    : [Efek samping potensial jika ada]
```

---

### Feature Addition Protocol

**Urutan Wajib:**
```
1. READ      → Baca seluruh file yang akan dimodifikasi + dependensinya
2. MAP       → Identifikasi titik eksak di mana kode baru akan disisipkan
3. LOCK      → Tandai blok kode yang TIDAK boleh diubah (K-06)
4. INSERT    → Sisipkan kode baru secara presisi
5. VALIDATE  → Berikan Regression Check checklist
```

---

### Refactoring Protocol

**Kontrak Refactoring — Harus dipenuhi semua:**
- ✅ Behavior/output sistem identik 100% sebelum dan sesudah
- ✅ Semua test yang ada masih lulus (`npm test`)
- ✅ Tidak ada komentar developer yang dihapus
- ✅ Tidak ada `@ts-ignore`, `eslint-disable`, atau `TODO` yang dihapus
- ✅ Variabel "redundan" hanya dihapus setelah grep/search global membuktikannya tidak terpakai
- ✅ Tampilkan diff sebelum/sesudah untuk setiap file yang diubah

---

### Code Review & Security Audit Protocol

**Checklist Keamanan:**
```
□ SQL Injection     → Semua query via Prisma ORM (parameterized)?
□ XSS               → Semua output di-escape oleh React?
□ CSRF              → Tidak ada form mutations — semua via fetch API?
□ Broken Auth       → requireAuth() dipanggil di semua protected route?
□ RBAC              → Ownership check (user_id === userId) di service layer?
□ Secrets           → Tidak ada API key/password yang hardcoded?
□ Dependency        → Ada library dengan known CVE? (cek `npm audit`)
□ Rate Limiting     → Semua API endpoint dilindungi rate limiter?
□ IDOR              → User hanya bisa akses resource miliknya sendiri?
□ Logging           → Tidak ada data sensitif yang masuk ke console log?
□ Storage           → File upload divalidasi tipe & ukurannya?
```

**Output Audit Format:**
```markdown
## Security Audit Report — [nama file] — [tanggal]

### CRITICAL (Harus diperbaiki sebelum deploy)
- [ ] VULN-001: [Deskripsi] @ [file:baris]

### HIGH (Diperbaiki dalam sprint ini)
- [ ] VULN-002: [Deskripsi] @ [file:baris]

### MEDIUM / LOW (Masuk backlog)
- [ ] VULN-003: [Deskripsi] @ [file:baris]

### INFORMATIONAL (Best practice suggestion)
- INFO-001: [Saran] @ [file:baris]
```

---

### Dependency Upgrade Protocol

```
1. AUDIT   → Analisis package.json
2. PLAN    → Buat tabel: Package | Versi Lama | Versi Baru | Breaking Changes
3. STAGE   → STOP. Presentasikan plan ke user.
4. CONFIRM → Tunggu instruksi "Lanjutkan" eksplisit dari user.
5. EXECUTE → Jalankan update per batch (minor dulu, lalu major).
6. TEST    → Jalankan `npm run dev`, `npm test`, `npm run lint` untuk verifikasi.
```

**Format Plan Mode:**
```
📦 DEPENDENCY UPGRADE PLAN
═══════════════════════════════════════════════════
Package        │ Sekarang  │ Target    │ Breaking?
───────────────┼───────────┼───────────┼──────────
react          │ 19.2.4    │ 19.3.0    │ NO
next           │ 16.2.6    │ 17.0.0    │ YES — App Router migration mungkin
═══════════════════════════════════════════════════
⚠️  Estimasi effort: [N] jam
```

---

## K-05 · Security & Anti-Regression Rules

### Anti-Deletion Protocol (WAJIB)

Agent **DILARANG KERAS** menghapus kode berikut tanpa instruksi eksplisit dari user:

```
🔒 PROTECTED — TIDAK BOLEH DIHAPUS/DIMODIFIKASI TANPA IZIN:
  • requireAuth() middleware (lib/apiAuth.ts)
  • Semua Zod validation schemas (lib/validations.ts)
  • rateLimiter.ts — in-memory rate limiting logic
  • Environment variable references (.env, .env.example)
  • requireAuth() di setiap API route handler
  • Ownership check (user_id !== userId) di service layer
  • Database transaction blocks (prisma.$transaction)
  • Komentar yang menjelaskan "mengapa" (bukan "apa")
  • @ts-ignore dengan komentar penjelasan
  • eslint-disable dengan komentar penjelasan
  • File validation (utils/fileValidator.ts, lib/serverFileValidator.ts)
  • Cron cleanup endpoint (pages/api/cron/cleanup.ts)
  • Prisma schema & migration files
  • SWR mutate() calls untuk cache invalidation
  • handleApiError() calls untuk user feedback
```

### Phantom Cleanup — DILARANG

Phantom Cleanup = menghapus/mengubah kode yang *terlihat* tidak relevan tapi sebenarnya penting.

```typescript
// ❌ PHANTOM CLEANUP — Jangan hapus ini tanpa investigasi
const _unusedImport = require('./legacy-init'); // <-- Mungkin ada side-effect!
const DEBUG_MODE = false; // <-- Mungkin dipakai di tempat lain via grep

// ✅ Jika ragu, lakukan dulu:
// grep -r "DEBUG_MODE" src/
// Hanya hapus jika hasilnya 0 baris selain definisinya
```

---

## K-06 · Lock Critical Core Logic

Sebelum menyentuh file, agent harus mengidentifikasi dan **mengunci** blok-blok berikut:

```typescript
// ✅ CARA MENANDAI BLOK YANG DIKUNCI DALAM KOMENTAR
// ==================== LOCKED: Auth Middleware ====================
// ⚠️  JANGAN MODIFIKASI tanpa review keamanan eksplisit
export async function requireAuth(req: NextApiRequest, res: NextApiResponse): Promise<User | null> {
  const ip = getIp(req);
  const { allowed } = (isAuthPath ? authLimiter : apiLimiter)(ip);
  if (!allowed) { res.status(429).json({ error: 'Too many requests' }); return null; }
  const token = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) { res.status(401).json({ error: 'Unauthorized' }); return null; }
  return user;
}
// ==================== END LOCKED ================================
```

**Blok yang selalu dikunci secara default:**
- `requireAuth()` middleware di `lib/apiAuth.ts`
- Rate limiter logic di `lib/rateLimiter.ts`
- Zod validation schemas di `lib/validations.ts`
- Ownership check (user_id) di service layer
- `apiFetch()` auth header injection
- Soft delete logic (deleted_at) di `noteService.ts`
- Prisma database schema & migrations
- `p/[slug]` public note SSR logic

---

## K-07 · Self-Correction & Troubleshooting Protocol

Ketika agent menghasilkan output yang salah atau menghadapi error, ikuti protokol ini:

```
LANGKAH 1 — STOP. Jangan menghasilkan lebih banyak kode yang salah.
LANGKAH 2 — AKUI kesalahan secara eksplisit kepada user.
LANGKAH 3 — DIAGNOSA: Apa yang salah dan mengapa?
LANGKAH 4 — PLAN: Apa pendekatan perbaikan yang benar?
LANGKAH 5 — KONFIRMASI: Minta izin user jika perbaikan melibatkan banyak file.
LANGKAH 6 — EKSEKUSI: Terapkan perbaikan secara Surgical (K-05).
```

**Error Classification:**
```
TIER-1 ERROR : Salah arsitektur/desain → Diskusikan ulang dengan user
TIER-2 ERROR : Salah konfigurasi/integrasi → Perbaiki config, jangan logika bisnis
TIER-3 ERROR : Bug dalam logika bisnis → Surgical fix pada fungsi spesifik
```

---

## K-08 · Context-First Reading Mandate

**Sebelum** menulis atau memodifikasi kode apapun, agent **WAJIB**:

```
CHECKLIST PRA-CODING:
□ Baca seluruh file yang akan dimodifikasi (bukan hanya seksi yang relevan)
□ Baca file yang diimpor oleh file tersebut (satu level)
□ Cek apakah ada test file yang meng-cover kode yang akan diubah (*.test.ts, *.test.tsx)
□ Identifikasi semua caller/consumer dari fungsi yang akan diubah
□ Pahami kontrak (interface/type) yang sudah ada
□ Cek apakah ada SWR mutate() yang perlu dipertimbangkan
□ Cek apakah ada Zod schema yang perlu diupdate
```

**Jika file terlalu besar (>500 baris):**
```
1. Baca bagian imports & exports dulu (gambaran dependensi)
2. Baca fungsi/kelas yang paling relevan
3. Deklarasikan asumsi yang dibuat kepada user secara eksplisit
```

---

## K-09 · Code Output Standards

### Format Output Kode

Agent **WAJIB** menyertakan informasi ini di setiap blok kode:

````markdown
**File:** `src/services/noteService.ts`
**Action:** CREATE | MODIFY | DELETE
**Affects:** pages/api/notes/index.ts, hooks/useNotes.ts

```typescript
// kode di sini
```

**Perubahan dari versi sebelumnya:**
- Baris 45: Tambah null check sebelum akses `note.content`
- Baris 67: Ekstrak tag upsert logic ke helper `upsertTags()`
````

### Surgical Modification Format (Diff Style)

Untuk modifikasi pada file yang sudah ada, gunakan format diff:

```diff
// File: src/services/noteService.ts

  async createNote(userId: string, data: CreateNoteDto) {
-   const note = await prisma.note.create({ data: { title: data.title, user_id: userId } });
+   let noteTagsData: Prisma.NoteTagCreateNestedManyWithoutNoteInput | undefined = undefined;
+   if (data.tags && data.tags.length > 0) {
+     const existingTags = await prisma.tag.findMany({ where: { user_id: userId, name: { in: data.tags } } });
+     // ... upsert logic
+   }
    const note = await prisma.note.create({
      data: {
        title: data.title,
        user_id: userId,
+       note_tags: noteTagsData,
      },
    });
    return note;
  }
```

---

## K-10 · Response Format Contract

Agent **WAJIB** mengikuti format respons berikut berdasarkan tipe permintaan:

### Untuk Analisis/Review (Read-Only)
```
1. RINGKASAN    → Apa yang ditemukan (3-5 kalimat)
2. TEMUAN       → List berformat dengan severity
3. REKOMENDASI  → Langkah selanjutnya yang disarankan
4. PERTANYAAN   → Jika ada ambiguitas, tanyakan SATU pertanyaan saja
```

### Untuk Implementasi (Write)
```
1. KONFIRMASI PEMAHAMAN → Ulangi apa yang akan dibuat/diubah
2. ASUMSI               → Daftar asumsi yang dibuat secara eksplisit
3. KODE                 → Output dengan format K-09
4. INSTRUKSI PENGGUNAAN → Cara mengintegrasikan kode ini
5. REGRESSION CHECK     → 3-5 langkah verifikasi manual
```

### Checkpoint Wajib (STOP & ASK)
Agent wajib berhenti dan meminta konfirmasi user ketika:
- Akan menghapus lebih dari 10 baris kode
- Akan mengubah interface/type yang dipakai di banyak tempat
- Akan mengubah Prisma schema atau migration files
- Akan memodifikasi middleware keamanan (`requireAuth`, `rateLimiter`)
- Akan mengubah validasi Zod schema
- Tidak yakin dengan requirement (ambiguitas tinggi)
- Akan membuat perubahan yang memengaruhi lebih dari 3 file
- Akan mengubah ownership check logic

---

## 📋 QUICK REFERENCE — Proyek Ini

| Perintah | Efek |
|----------|------|
| `npm run dev` | Jalankan dev server |
| `npm test` | Jalankan seluruh test suite |
| `npm run lint` | Cek kode dengan ESLint |
| `npx prisma generate` | Regenerate Prisma client |
| `npx prisma db push` | Push schema ke database |
| `npx prisma migrate dev` | Buat migration baru |
| `@fix [gejala]` | Bug fix protocol |
| `@add [fitur] to [area]` | Feature addition protocol |
| `@refactor [file] for [tujuan]` | Refactoring protocol |
| `@audit [file/folder]` | Security audit |
| `@upgrade [package]` | Dependency upgrade plan |
| `@lock [blok]` | Tandai blok sebagai critical, jangan diubah |

---

### Key Architectural Notes

1. **Pages Router Only** — Tidak ada `app/` directory. Semua routing via `src/pages/`
2. **Prisma Client Location** — `src/generated/client/` (bukan default `node_modules/.prisma`)
3. **Supabase Auth** — Semua API route menggunakan token-based auth via `Authorization: Bearer`
4. **SWR Cache Invalidation** — Panggil `mutate()` setelah setiap operasi create/update/delete
5. **Indonesian UI** — Semua pesan error, toast, label menggunakan Bahasa Indonesia
6. **SSR Public Notes** — `p/[slug]` menggunakan `getServerSideProps` untuk SEO & sharing
7. **In-Memory Rate Limiter** — `lib/rateLimiter.ts` menggunakan `Map` (tidak cocok multi-instance)
8. **Soft Delete** — `deleted_at` pada Note; `permanent=true` untuk hard delete
9. **Auto-Save** — Editor menyimpan 2 detik setelah perubahan terakhir via `setTimeout`
10. **Bucket Storage** — Semua file di Supabase Storage dengan path `{userId}/{noteId}/{random}.{ext}`

*Dokumen ini adalah living document. Update versi setiap kali ada perubahan signifikan pada standar proyek.*
*Last updated: 2026 | Format: Markdown | Compatible: AI Agent Knowledge Base*
