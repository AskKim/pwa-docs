/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: A reusable in-app documentation modal shell for offline-first PWAs.
 * Shows an honest notice when no guides are supplied, or renders host-supplied guide metadata.
 * PART 2 — FOR AI / DEVELOPERS:
 *
 * Domain-agnostic Help Documentation modal (`HelpDocumentationModal`).
 * All app-specific titles, notices, and guide entries are passed via props.
 * Pedigree/species content lives in `@askkim/pedigree-docs`.
 */

import { useEffect, type MouseEvent, type RefObject } from 'react';
import { BookOpen, X } from 'lucide-react';

export interface HelpDocEntry {
  readonly id: string;
  readonly title: string;
  readonly markdown: string;
}

export interface HelpDocumentationModalProps {
  onClose: () => void;
  dialogRef?: RefObject<HTMLDivElement | null>;
  title?: string;
  subtitle?: string;
  notice?: string;
  disclaimer?: string;
  footerNote?: string;
  closeLabel?: string;
  closeAriaLabel?: string;
  guides?: readonly HelpDocEntry[];
}

/** Default notice shown when no guide content has been provided by the host app. */
export const DOCS_SECTION_NOTICE =
  'The documentation and guides are still being written, so this screen shows no guide content yet.';

export function HelpDocumentationModal({
  onClose,
  dialogRef,
  title = 'Documentation & Guides',
  subtitle = 'In-app guides for everyday workflows.',
  notice = DOCS_SECTION_NOTICE,
  disclaimer = 'No reference material is bundled here yet. Supply guide entries from your host app or content plugin.',
  footerNote = 'App guides will arrive in a later release.',
  closeLabel = 'Close Guide',
  closeAriaLabel = 'Close documentation and guides',
  guides = [],
}: HelpDocumentationModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
      onClick={handleBackdropClick}
      aria-labelledby="help-docs-modal-title"
      className="fixed inset-0 kb-overlay z-(--z-modal) bg-black/60 backdrop-blur-xs flex items-center justify-center"
    >
      <div className="bg-[var(--workspace-surface)] border border-[var(--workspace-border)] rounded-2xl w-full max-w-2xl flex flex-col overflow-hidden focus:outline-none">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--workspace-border)] flex flex-wrap items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[var(--workspace-sage)] shrink-0" aria-hidden="true" />
              <h2 id="help-docs-modal-title" className="font-display text-xl font-semibold">
                {title}
              </h2>
            </div>
            <p className="text-xs text-[var(--workspace-muted)] mt-0.5">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeAriaLabel}
            className="min-h-[38px] min-w-[38px] rounded-lg hover:bg-[var(--workspace-subtle)] flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-3">
          {guides.length === 0 ? (
            <>
              <p className="text-sm font-medium text-[var(--workspace-ink)]">{notice}</p>
              <p className="text-xs text-[var(--workspace-muted)]">{disclaimer}</p>
            </>
          ) : (
            <ul className="space-y-2">
              {guides.map((doc) => (
                <li key={doc.id} className="text-sm text-[var(--workspace-ink)]">
                  <span className="font-semibold">{doc.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[var(--workspace-border)] bg-[var(--workspace-canvas)] flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <span className="text-[var(--workspace-muted)]">{footerNote}</span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-4 py-1.5 rounded-xl bg-[var(--workspace-sage)] text-[var(--workspace-on-sage)] font-semibold"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
