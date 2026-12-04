import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { BookText } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { TapeStrip } from './LandingArtwork';

export type ErrorCardTone = 'yellow' | 'rose' | 'periwinkle' | 'sky';

const TONE_CLASSES: Record<ErrorCardTone, { card: string; badge: string }> = {
  yellow: {
    card: 'bg-[#FCE68B] text-[#1A202C]',
    badge: 'bg-white text-[#1A202C]',
  },
  rose: {
    card: 'bg-[#FEE2E2] text-[#1A202C]',
    badge: 'bg-white text-[#B91C1C]',
  },
  periwinkle: {
    card: 'bg-[#B8C7FF] text-[#1A202C]',
    badge: 'bg-white text-[#1A202C]',
  },
  sky: {
    card: 'bg-[#B0DEF7] text-[#1A202C]',
    badge: 'bg-white text-[#1A202C]',
  },
};

export interface ErrorAction {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  icon?: LucideIcon;
}

interface ErrorStateCardProps {
  pageTitle: string;
  codeLabel: string;
  title: string;
  description: string;
  hint?: string;
  tone?: ErrorCardTone;
  icon: LucideIcon;
  actions: ErrorAction[];
}

/**
 * Shared Paper & Sticky-Note editorial error screen used across 404, 500,
 * _error, offline, and the React runtime ErrorBoundary.
 */
export function ErrorStateCard({
  pageTitle,
  codeLabel,
  title,
  description,
  hint,
  tone = 'yellow',
  icon: Icon,
  actions,
}: ErrorStateCardProps) {
  const styles = TONE_CLASSES[tone];

  return (
    <div
      lang="id"
      className="min-h-screen bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9] font-sans antialiased flex flex-col"
    >
      <Head>
        <title>{pageTitle} | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <header className="border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20 bg-[#FFFBF4]/95 dark:bg-[#13161E]/95">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C] dark:text-[#F1F5F9]">
              MyNotes
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <section
          aria-labelledby="error-page-heading"
          className={`relative w-full max-w-lg rounded-2xl border-[1.5px] border-[#1A202C] ${styles.card} p-7 sm:p-9 shadow-[0_6px_0_rgba(26,32,44,0.08)] dark:shadow-[0_6px_0_rgba(0,0,0,0.4)] text-center`}
        >
          <TapeStrip />

          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center mb-4 shadow-[0_3px_0_#1A202C]">
              <Icon className="w-7 h-7 text-[#1A202C]" strokeWidth={1.85} aria-hidden="true" />
            </div>

            <span
              className={`inline-flex items-center rounded-full border border-[#1A202C]/30 ${styles.badge} px-3.5 py-1 text-xs font-bold tracking-wide uppercase tabular-nums mb-3`}
            >
              {codeLabel}
            </span>

            <h1
              id="error-page-heading"
              className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#1A202C] mb-3 text-balance"
            >
              {title}
            </h1>

            <p className="text-[15px] text-[#334155] leading-relaxed max-w-[44ch]">
              {description}
            </p>

            {hint && (
              <p className="mt-3 rounded-xl border border-[#1A202C]/15 bg-white/65 px-4 py-2.5 text-xs font-medium text-[#334155]">
                {hint}
              </p>
            )}
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            {actions.map((action) => {
              const ActionIcon = action.icon;
              const isPrimary = action.variant !== 'secondary';
              const buttonClasses = isPrimary
                ? 'inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-sm font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#FFFBF4] active:translate-y-px transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]'
                : 'inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl border-[1.5px] border-[#1A202C]/50 bg-[#FFFBF4]/70 text-sm font-semibold text-[#1A202C] hover:bg-white hover:border-[#1A202C] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]';

              if (action.href) {
                return (
                  <Link key={action.label} href={action.href} className={buttonClasses}>
                    {ActionIcon && <ActionIcon className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    <span>{action.label}</span>
                  </Link>
                );
              }

              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={action.onClick}
                  className={buttonClasses}
                >
                  {ActionIcon && <ActionIcon className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  <span>{action.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
