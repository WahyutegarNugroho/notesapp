import React, { useState } from 'react';
import { Check, Image as ImageIcon, Link2, PenLine } from 'lucide-react';

interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

const INITIAL_TASKS: ChecklistItem[] = [
  { id: 'folder', label: 'Rapikan folder kerja', done: true },
  { id: 'draft', label: 'Tulis draf ringkasan materi', done: false },
  { id: 'media', label: 'Lampirkan foto dokumentasi', done: false },
  { id: 'share', label: 'Bagikan tautan ke teman', done: false },
];

/**
 * Translucent masking-tape accent mounted at the top edge of sticky-note cards.
 */
export function TapeStrip({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-14 rounded-[2px] bg-white/75 border border-[#1A202C]/15 shadow-[0_1px_2px_rgba(26,32,44,0.08)] ${className}`}
    />
  );
}

/**
 * Interactive sticky-note collage for the hero section showcasing real MyNotes features.
 */
export function HeroStickyCollage() {
  const [tasks, setTasks] = useState<ChecklistItem[]>(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="relative mx-auto w-full max-w-[540px] py-4 sm:py-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
        {/* Yellow Interactive Checklist Card */}
        <div className="relative sm:col-span-7 rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-5 sm:p-6 shadow-[0_6px_0_rgba(26,32,44,0.08)] lg:-rotate-2">
          <TapeStrip />
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-sm font-bold text-[#1A202C]">Rencana Mingguan</span>
            <span className="text-xs font-semibold text-[#334155] tabular-nums">
              {tasks.filter((t) => t.done).length}/{tasks.length} selesai
            </span>
          </div>
          <ul className="space-y-1.5" aria-label="Contoh daftar tugas interaktif">
            {tasks.map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={task.done}
                  onClick={() => toggleTask(task.id)}
                  className="w-full min-h-[44px] px-2.5 py-2 rounded-lg flex items-center gap-3 text-left text-sm font-medium text-[#1A202C] hover:bg-[#1A202C]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] transition-colors motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-[5px] border-[1.5px] border-[#1A202C] flex items-center justify-center shrink-0 transition-colors ${
                      task.done ? 'bg-[#1A202C] text-white' : 'bg-[#FFFBF4]'
                    }`}
                  >
                    {task.done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                  </span>
                  <span className={task.done ? 'line-through text-[#334155]' : 'text-[#1A202C]'}>
                    {task.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Sky Blue Media Attachment Card */}
        <div className="relative sm:col-span-5 rounded-2xl border-[1.5px] border-[#1A202C] bg-[#B0DEF7] p-5 shadow-[0_6px_0_rgba(26,32,44,0.08)] lg:rotate-2 sm:mt-3">
          <TapeStrip />
          <div className="flex items-center gap-2 mb-3">
            <ImageIcon className="w-4 h-4 text-[#1A202C] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="text-sm font-bold text-[#1A202C]">Lampiran Media</span>
          </div>
          <div className="rounded-xl border-[1.5px] border-dashed border-[#1A202C]/45 bg-[#FFFBF4]/60 p-4 flex flex-col items-center justify-center text-center min-h-[112px]">
            <svg
              viewBox="0 0 64 48"
              className="w-12 h-9 mb-2 text-[#1A202C]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="4" y="6" width="56" height="36" rx="6" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
              <circle cx="20" cy="18" r="4" fill="#FCE68B" stroke="currentColor" strokeWidth="1.75" />
              <path d="M12 36L25 23L34 31L42 24L52 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xs font-semibold text-[#1A202C]">referensi.jpg</span>
            <span className="text-xs text-[#334155]">Siap disisipkan</span>
          </div>
        </div>
      </div>

      {/* Crisp White Overlapping Note Card */}
      <div className="relative mt-5 sm:-mt-4 sm:ml-10 rounded-2xl border-[1.5px] border-[#1A202C] bg-white p-5 sm:p-6 shadow-[0_6px_0_rgba(26,32,44,0.08)] lg:rotate-1">
        <TapeStrip />
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <PenLine className="w-4 h-4 text-[#1A202C] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="text-sm font-bold text-[#1A202C]">Catatan Mingguan</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#334155]">
            <Link2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            Publik
          </span>
        </div>
        <p className="text-sm text-[#4A5568] leading-relaxed mb-4">
          Tautkan catatan ke <span className="font-semibold text-[#1A202C]">Rencana Mingguan</span> dan aktifkan akses publik saat siap dibaca bersama.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-[#1A202C]/20 bg-[#FCE68B] px-3 py-1 text-xs font-semibold text-[#1A202C]">
            Catatan
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Custom editorial vector illustration for the workflow/mind-mapping section.
 */
export function NotebookIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] pt-3 pr-3">
      {/* Offset yellow back sheet */}
      <div
        aria-hidden="true"
        className="absolute inset-0 top-3 left-3 rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B]"
      />
      {/* Main warm ivory paper card */}
      <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FFFBF4] p-5 sm:p-7 shadow-[0_6px_0_rgba(26,32,44,0.06)]">
        <svg
          viewBox="0 0 460 320"
          className="w-full h-auto"
          role="img"
          aria-label="Ilustrasi buku catatan terbuka, pena, kartu catatan terhubung, folder, dan tautan publik di MyNotes"
        >
          {/* Floating connected mini sticky notes */}
          <g>
            {/* Dashed connection arcs */}
            <path
              d="M148 82 C175 44, 215 40, 240 62"
              fill="none"
              stroke="#1A202C"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />
            <path
              d="M295 72 C332 52, 360 66, 372 95"
              fill="none"
              stroke="#1A202C"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />
            <path
              d="M120 148 C90 120, 92 96, 114 86"
              fill="none"
              stroke="#1A202C"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />

            {/* Top-left blue note */}
            <g transform="translate(86, 46) rotate(-6)">
              <rect width="68" height="48" rx="8" fill="#B0DEF7" stroke="#1A202C" strokeWidth="2" />
              <line x1="12" y1="16" x2="48" y2="16" stroke="#1A202C" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="26" x2="54" y2="26" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="35" x2="38" y2="35" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Top-center yellow note */}
            <g transform="translate(234, 34) rotate(4)">
              <rect width="70" height="46" rx="8" fill="#FCE68B" stroke="#1A202C" strokeWidth="2" />
              <circle cx="16" cy="17" r="4" fill="#1A202C" />
              <line x1="25" y1="17" x2="56" y2="17" stroke="#1A202C" strokeWidth="2" strokeLinecap="round" />
              <line x1="13" y1="30" x2="52" y2="30" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Top-right mint note */}
            <g transform="translate(344, 62) rotate(7)">
              <rect width="64" height="46" rx="8" fill="#D4F0DA" stroke="#1A202C" strokeWidth="2" />
              <path d="M14 23L20 29L32 17" fill="none" stroke="#1A202C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="38" y1="23" x2="52" y2="23" stroke="#1A202C" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>

          {/* Open notebook */}
          <g transform="translate(70, 128) rotate(-4)">
            {/* Notebook cover */}
            <rect x="0" y="0" width="236" height="148" rx="12" fill="#B8C7FF" stroke="#1A202C" strokeWidth="2.2" />
            {/* Left page */}
            <rect x="8" y="8" width="108" height="132" rx="6" fill="#FFFFFF" stroke="#1A202C" strokeWidth="1.75" />
            {/* Right page */}
            <rect x="120" y="8" width="108" height="132" rx="6" fill="#FFFFFF" stroke="#1A202C" strokeWidth="1.75" />
            {/* Center spine */}
            <line x1="118" y1="8" x2="118" y2="140" stroke="#1A202C" strokeWidth="2" />

            {/* Left page content: checklist + heading */}
            <line x1="22" y1="28" x2="78" y2="28" stroke="#1A202C" strokeWidth="3" strokeLinecap="round" />
            <rect x="22" y="46" width="12" height="12" rx="3" fill="#B8C7FF" stroke="#1A202C" strokeWidth="1.6" />
            <path d="M25 52L27.5 54.5L31.5 49.5" fill="none" stroke="#1A202C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="40" y1="52" x2="98" y2="52" stroke="#4A5568" strokeWidth="2.2" strokeLinecap="round" />

            <rect x="22" y="68" width="12" height="12" rx="3" fill="#FFFBF4" stroke="#1A202C" strokeWidth="1.6" />
            <line x1="40" y1="74" x2="94" y2="74" stroke="#4A5568" strokeWidth="2.2" strokeLinecap="round" />

            <rect x="22" y="90" width="12" height="12" rx="3" fill="#FFFBF4" stroke="#1A202C" strokeWidth="1.6" />
            <line x1="40" y1="96" x2="88" y2="96" stroke="#4A5568" strokeWidth="2.2" strokeLinecap="round" />

            {/* Right page content: sketch + tag */}
            <rect x="134" y="24" width="80" height="52" rx="6" fill="#F3F5F9" stroke="#1A202C" strokeWidth="1.6" />
            <circle cx="156" cy="44" r="7" fill="#FCE68B" stroke="#1A202C" strokeWidth="1.6" />
            <path d="M144 68L164 50L178 62L190 52L204 68" fill="none" stroke="#1A202C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="134" y="88" width="44" height="18" rx="9" fill="#B0DEF7" stroke="#1A202C" strokeWidth="1.5" />
            <rect x="184" y="88" width="32" height="18" rx="9" fill="#D4F0DA" stroke="#1A202C" strokeWidth="1.5" />
          </g>

          {/* Foreground small folder card */}
          <g transform="translate(274, 176) rotate(5)">
            <path
              d="M0 12C0 5.37 5.37 0 12 0H48L58 10H108C114.63 10 120 15.37 120 22V76C120 82.63 114.63 88 108 88H12C5.37 88 0 82.63 0 76V12Z"
              fill="#FFFFFF"
              stroke="#1A202C"
              strokeWidth="2"
            />
            <rect x="14" y="26" width="92" height="12" rx="4" fill="#FCE68B" stroke="#1A202C" strokeWidth="1.5" />
            <rect x="14" y="46" width="92" height="12" rx="4" fill="#B0DEF7" stroke="#1A202C" strokeWidth="1.5" />
            <rect x="14" y="66" width="64" height="10" rx="4" fill="#F3F5F9" stroke="#1A202C" strokeWidth="1.5" />
          </g>

          {/* Diagonal Stylus / Pen across the scene */}
          <g transform="translate(178, 134) rotate(-22)">
            <rect x="0" y="0" width="160" height="22" rx="11" fill="#B0DEF7" stroke="#1A202C" strokeWidth="2.2" />
            <rect x="18" y="0" width="24" height="22" fill="#FCE68B" stroke="#1A202C" strokeWidth="2.2" />
            <path d="M160 3L182 11L160 19Z" fill="#FFFBF4" stroke="#1A202C" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="177" cy="11" r="2.5" fill="#1A202C" />
          </g>
        </svg>
      </div>
    </div>
  );
}
