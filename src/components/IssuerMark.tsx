import type { CertificateItem } from '../data/certificates';

interface IssuerMarkProps {
  mark: CertificateItem['issuerMark'];
  className?: string;
}

export function IssuerMark({ mark, className = '' }: IssuerMarkProps) {
  switch (mark) {
    case 'aws':
      return (
        <div className={`inline-flex flex-col items-start justify-center leading-none ${className}`}>
          <span className="font-display text-lg font-black tracking-tight text-[#F5F3EE]">aws</span>
          <svg width="36" height="9" viewBox="0 0 36 9" fill="none" className="-mt-0.5">
            <path d="M2 2.5C9.5 7.5 23 7.5 31 3" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />
            <path d="M28.5 1.8L32 2.7L30.2 5.8" stroke="#FF5A1F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    case 'microsoft':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="0" y="0" width="9" height="9" fill="#F5F3EE" />
            <rect x="11" y="0" width="9" height="9" fill="#A5A5A5" />
            <rect x="0" y="11" width="9" height="9" fill="#A5A5A5" />
            <rect x="11" y="11" width="9" height="9" fill="#FF5A1F" />
          </svg>
          <span className="font-display text-xs font-bold tracking-[0.06em] uppercase text-[#F5F3EE]">
            Microsoft
          </span>
        </div>
      );
    case 'ibm':
      return (
        <div className={`inline-flex items-center ${className}`}>
          <span
            className="font-mono text-xl font-bold tracking-[0.18em] text-[#F5F3EE]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, #F5F3EE 0px, #F5F3EE 2px, transparent 2px, transparent 3.4px)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            IBM
          </span>
        </div>
      );
    case 'cisco':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
            <rect x="1" y="7" width="2" height="6" rx="1" fill="#A5A5A5" />
            <rect x="6" y="4" width="2" height="9" rx="1" fill="#F5F3EE" />
            <rect x="11" y="1" width="2" height="12" rx="1" fill="#FF5A1F" />
            <rect x="16" y="4" width="2" height="9" rx="1" fill="#F5F3EE" />
            <rect x="21" y="7" width="2" height="6" rx="1" fill="#A5A5A5" />
            <rect x="26" y="9" width="2" height="4" rx="1" fill="#A5A5A5" />
          </svg>
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#F5F3EE]">CISCO</span>
        </div>
      );
    case 'bits':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <span className="flex h-7 w-7 items-center justify-center border border-[#303030] font-mono text-[10px] font-bold text-[#FF5A1F]">
            BP
          </span>
          <span className="font-display text-xs font-bold tracking-[0.06em] uppercase text-[#F5F3EE]">
            BITS Pilani
          </span>
        </div>
      );
    case 'iitb':
      return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
          <span className="flex h-7 w-7 items-center justify-center border border-[#303030] font-mono text-[10px] font-bold text-[#F5F3EE]">
            IIT
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.06em] text-[#F5F3EE]">
              IIT Bombay
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A5A5A5]">
              Spoken Tutorial
            </span>
          </div>
        </div>
      );
  }
}

