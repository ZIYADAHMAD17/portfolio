import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Search, X } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from '../data/certificates';
import { IssuerMark } from './IssuerMark';
import { CertificateModal } from './CertificateModal';
import { Reveal, SectionHeader } from './Reveal';

export function Certifications() {
  const [category, setCategory] = useState<CertificateCategory>('All');
  const [query, setQuery] = useState('');
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATES.filter((c) => {
      const catMatch = category === 'All' || c.category === category;
      const queryMatch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.platform && c.platform.toLowerCase().includes(q)) ||
        c.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [category, query]);

  return (
    <section
      id="certifications"
      className="relative border-b border-[#303030] bg-[#141414] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          label="Certifications & Achievements"
          title="Verified"
          serifWord="credentials."
          aside={
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#A5A5A5]">
              {CERTIFICATES.length} unique credentials from AWS, Microsoft, IBM, Cisco, BITS Pilani,
              and IIT Bombay Spoken Tutorial.
            </p>
          }
        />

        {/* Controls: Category Filter + Live Search */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CERTIFICATE_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === 'All'
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors sm:text-[11px] ${
                    active
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#101010]'
                      : 'border-[#303030] bg-[#181818] text-[#A5A5A5] hover:border-[#F5F3EE] hover:text-[#F5F3EE]'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6E]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search issuer or title..."
              aria-label="Search certifications"
              className="w-full border border-[#303030] bg-[#101010] py-2.5 pl-10 pr-9 font-mono text-xs text-[#F5F3EE] placeholder:text-[#6E6E6E] focus:border-[#FF5A1F] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6E6E] hover:text-[#F5F3EE]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 border border-[#303030] bg-[#181818] px-6 py-16 text-center font-mono text-xs uppercase tracking-[0.16em] text-[#A5A5A5]">
            No certificates match your current filter.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-px border border-[#303030] bg-[#303030] md:grid-cols-2 lg:grid-cols-4">
            {filtered.map((cert, idx) => (
              <motion.article
                layout
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group flex flex-col justify-between bg-[#181818] p-6 transition-colors duration-300 hover:bg-[#1e1e1e]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <IssuerMark mark={cert.issuerMark} />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Minimal Credential Meta Strip */}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="border border-[#303030] bg-[#101010] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                      {cert.category}
                    </span>
                    {cert.score && (
                      <span className="border border-[#FF5A1F]/50 bg-[#FF5A1F]/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FF5A1F]">
                        Score {cert.score}
                      </span>
                    )}
                    {cert.duration && (
                      <span className="border border-[#303030] bg-[#101010] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F5F3EE]">
                        {cert.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug tracking-tight text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5A5A5]">
                    {cert.issuer}
                    {cert.platform ? ` · ${cert.platform}` : ''}
                  </p>
                </div>

                <div className="mt-7 space-y-4 border-t border-[#232323] pt-4">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#6E6E6E]">
                    <span>Issued</span>
                    <span className="text-[#A5A5A5]">{cert.issuedDate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      data-cursor="CERT"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[#303030] bg-[#101010] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="VERIFY"
                        aria-label={`Verify ${cert.title}`}
                        className="inline-flex items-center justify-center gap-1 border border-[#303030] bg-[#101010] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5A5A5] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
                      >
                        Verify
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <Reveal className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
          Note: Duplicate Linux Training document omitted — displayed once (8 unique credentials).
          Original PDFs can be placed in{' '}
          <span className="text-[#A5A5A5]">public/certificates/</span> for in-modal viewing.
        </Reveal>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}

