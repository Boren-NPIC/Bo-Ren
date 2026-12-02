import React, { useState } from 'react';
import { Download, Share, PlusSquare, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { LanguageCode } from '../types/finance';
import { t } from '../lib/i18n';

interface PWAInstallButtonProps {
  lang?: LanguageCode;
  onOpenInstallHub?: () => void;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang = 'km',
  onOpenInstallHub,
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border border-teal-700/20 bg-teal-700 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" />
        <span>{t(lang, 'installApp')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
          <span>{t(lang, 'installIOS')}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4 backdrop-blur-xs">
            <div className="pb-safe max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  វិធីដំឡើងលើ iPhone និង iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="បិទ"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    ១
                  </span>
                  <span>
                    បើកគេហទំព័រនេះក្នុងកម្មវិធី <strong>Safari</strong> រួចចុចប៊ូតុង{' '}
                    <Share className="inline h-4 w-4 text-teal-700 dark:text-teal-400" />{' '}
                    <strong>ចែករំលែក (Share)</strong>។
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    ២
                  </span>
                  <span>
                    អូសចុះក្រោម រួចចុច{' '}
                    <PlusSquare className="inline h-4 w-4 text-teal-700 dark:text-teal-400" />{' '}
                    <strong>Add to Home Screen</strong>។
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    ៣
                  </span>
                  <span>
                    ចុច <strong>Add</strong>។ កម្មវិធីនឹងបើកជាលក្ខណៈ App ពេញអេក្រង់។
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white hover:bg-slate-800 dark:bg-teal-700 dark:hover:bg-teal-600 cursor-pointer"
              >
                យល់ព្រម
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (onOpenInstallHub && !compact) {
    return (
      <button
        type="button"
        onClick={onOpenInstallHub}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
        <span>{t(lang, 'installApp')}</span>
      </button>
    );
  }

  return null;
};
