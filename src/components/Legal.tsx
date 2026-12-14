import React, { useEffect, useSyncExternalStore } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LEGAL_EFFECTIVE_DATE } from '../lib/translations';

// 로그인 없이도 열리는 주소: #/privacy, #/terms
export type LegalPageId = 'privacy' | 'terms';
export const LEGAL_HASH: Record<LegalPageId, string> = { privacy: '#/privacy', terms: '#/terms' };

function subscribeHash(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useLegalRoute(): LegalPageId | null {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash);
  if (hash === LEGAL_HASH.privacy) return 'privacy';
  if (hash === LEGAL_HASH.terms) return 'terms';
  return null;
}

// 앱 안의 링크로 들어왔으면 뒤로 가기, 주소로 바로 들어왔으면 첫 화면으로
let openedFromApp = false;

function leaveLegalPage() {
  if (openedFromApp) {
    openedFromApp = false;
    window.history.back();
    return;
  }
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export const LanguageSwitch: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const btn = (lang: 'ko' | 'en', label: string) => (
    <button
      onClick={() => setLanguage(lang)}
      aria-pressed={language === lang}
      className={`px-2 py-1 rounded-md ${
        language === lang ? 'font-bold text-[#2C2723] dark:text-[#E6E1DA]' : 'text-[#8A8174] hover:text-[#2C2723] dark:hover:text-[#E6E1DA]'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex items-center gap-0.5 text-xs" role="group" aria-label="Language">
      {btn('ko', '한국어')}
      <span className="text-[#C9C0B0]" aria-hidden="true">|</span>
      {btn('en', 'English')}
    </div>
  );
};

// 앱 안에서 법적 고지 페이지로 가는 링크 (돌아가기를 누르면 원래 화면으로)
export const LegalLink: React.FC<{ page: LegalPageId; className?: string; children: React.ReactNode }> = ({ page, className, children }) => {
  const onClick = () => {
    // 이미 다른 법적 고지 페이지에 있으면 그대로 두어, 돌아가기가 앱 화면으로 가게 함
    if (!Object.values(LEGAL_HASH).includes(window.location.hash)) openedFromApp = true;
  };
  return (
    <a href={LEGAL_HASH[page]} onClick={onClick} className={className}>
      {children}
    </a>
  );
};

export const LegalLinks: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t } = useLanguage();
  return (
    <nav className={`flex items-center justify-center gap-3 text-xs ${className}`} aria-label={`${t.privacyLink} · ${t.termsLink}`}>
      <LegalLink page="privacy" className="font-bold text-[#5C5549] dark:text-[#C5BEB3] hover:underline">
        {t.privacyLink}
      </LegalLink>
      <span className="text-[#C9C0B0]" aria-hidden="true">·</span>
      <LegalLink page="terms" className="text-[#5C5549] dark:text-[#C5BEB3] hover:underline">
        {t.termsLink}
      </LegalLink>
    </nav>
  );
};

export const LegalPage: React.FC<{ page: LegalPageId }> = ({ page }) => {
  const { t } = useLanguage();
  const doc = page === 'privacy' ? t.privacyPolicy : t.termsOfService;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen bg-[#FCFAF6] dark:bg-[#121110] text-[#2C2723] dark:text-[#E6E1DA] font-serif-kr">
      <div className="max-w-2xl mx-auto px-5 py-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={leaveLegalPage}
            className="flex items-center gap-1.5 text-xs font-bold text-[#5C5549] dark:text-[#C5BEB3] px-2 py-1.5 -ml-2 rounded-lg hover:bg-[#F3EFE6] dark:hover:bg-[#25221F]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {t.legalBack}
          </button>
          <LanguageSwitch />
        </div>

        <h1 className="text-2xl font-bold font-batang">{doc.title}</h1>
        <p className="text-xs text-[#8A8174] mt-1">{doc.effective.replace('{date}', LEGAL_EFFECTIVE_DATE)}</p>
        <p className="mt-5 text-sm leading-relaxed text-[#5C5549] dark:text-[#C5BEB3]">{doc.intro}</p>

        <div className="mt-6 space-y-6">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-base font-bold font-batang mb-2">{s.heading}</h2>
              {s.body.length === 1 ? (
                <p className="text-sm leading-relaxed text-[#5C5549] dark:text-[#C5BEB3]">{s.body[0]}</p>
              ) : (
                <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed text-[#5C5549] dark:text-[#C5BEB3]">
                  {s.body.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <LegalLinks className="mt-10 pt-6 border-t border-[#E8E2D5] dark:border-[#2C2824]" />
      </div>
    </div>
  );
};
