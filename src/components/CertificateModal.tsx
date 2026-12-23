import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink, Download, FileText, FolderOpen, ShieldCheck } from 'lucide-react';
import type { CertificateItem } from '../data/certificates';
import { IssuerMark } from './IssuerMark';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [pdfStatus, setPdfStatus] = useState<'checking' | 'available' | 'missing'>('checking');

  const pdfUrl = certificate ? `/certificates/${certificate.pdfFilename}` : '';

  useEffect(() => {
    if (!certificate) return;
    let cancelled = false;
    setPdfStatus('checking');

    async function checkPdf() {
      try {
        const res = await fetch(pdfUrl, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') ?? '';
        if (!cancelled) {
          if (res.ok && contentType.toLowerCase().includes('pdf')) {
            setPdfStatus('available');
          } else {
            setPdfStatus('missing');
          }
        }
      } catch {
        if (!cancelled) setPdfStatus('missing');
      }
    }

    checkPdf();
    return () => {
      cancelled = true;
    };
  }, [certificate, pdfUrl]);

  useEffect(() => {
    if (!certificate) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[#303030] bg-[#101010]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#303030] bg-[#181818] px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5A1F]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{certificate.category}</span>
                  <span className="text-[#6E6E6E]">·</span>
                  <span className="text-[#A5A5A5]">{certificate.issuedDate}</span>
                </div>
                <h3
                  id="certificate-modal-title"
                  className="text-lg font-bold leading-snug text-[#F5F3EE] sm:text-xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#303030] bg-[#101010] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto bg-[#121212]">
              {pdfStatus === 'checking' && (
                <div className="flex min-h-[340px] flex-col items-center justify-center gap-3 p-8 font-mono text-xs uppercase tracking-[0.16em] text-[#A5A5A5]">
                  <span className="h-2 w-2 animate-ping rounded-full bg-[#FF5A1F]" />
                  Checking certificate document...
                </div>
              )}

              {pdfStatus === 'available' && (
                <div className="h-[62vh] w-full bg-[#181818]">
                  <object
                    data={pdfUrl}
                    type="application/pdf"
                    className="h-full w-full"
                    aria-label={certificate.title}
                  >
                    <iframe
                      src={pdfUrl}
                      title={certificate.title}
                      className="h-full w-full border-0"
                    />
                  </object>
                </div>
              )}

              {pdfStatus === 'missing' && (
                <div className="p-6 sm:p-10">
                  {/* Archival Metadata Record (Not a fake certificate image) */}
                  <div className="border border-[#303030] bg-[#181818] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232323] pb-6">
                      <IssuerMark mark={certificate.issuerMark} />
                      <span className="border border-[#303030] bg-[#101010] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                        Verified Record · PDF Pending
                      </span>
                    </div>

                    <div className="mt-6 space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
                        Credential Title
                      </div>
                      <h4 className="text-2xl font-extrabold leading-tight tracking-tight text-[#F5F3EE] sm:text-3xl">
                        {certificate.title}
                      </h4>
                      <p className="text-sm text-[#A5A5A5]">
                        Issued by <span className="text-[#F5F3EE]">{certificate.issuer}</span>
                        {certificate.platform ? ` via ${certificate.platform}` : ''}
                      </p>
                    </div>

                    <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#232323] pt-6 font-mono text-xs sm:grid-cols-3">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                          Issued On
                        </dt>
                        <dd className="mt-1 text-[#F5F3EE]">{certificate.issuedDate}</dd>
                      </div>
                      {certificate.score && (
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                            Assessment Score
                          </dt>
                          <dd className="mt-1 text-[#FF5A1F] font-semibold">{certificate.score}</dd>
                        </div>
                      )}
                      {certificate.duration && (
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                            Training Duration
                          </dt>
                          <dd className="mt-1 text-[#F5F3EE]">{certificate.duration}</dd>
                        </div>
                      )}
                      {certificate.verifyId && (
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                            Verification ID
                          </dt>
                          <dd className="mt-1 text-[#F5F3EE]">{certificate.verifyId}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  {/* Honest Asset Drop-in Guidance */}
                  <div className="mt-5 flex items-start gap-3 border border-dashed border-[#303030] bg-[#101010] p-4 font-mono text-[11px] leading-relaxed text-[#A5A5A5]">
                    <FolderOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    <div>
                      <span className="text-[#F5F3EE]">Original PDF not yet placed in workspace.</span>{' '}
                      To enable the embedded full-page preview, save the original certificate PDF to{' '}
                      <code className="bg-[#181818] px-1.5 py-0.5 text-[#FF5A1F]">
                        public/certificates/{certificate.pdfFilename}
                      </code>
                      .
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#303030] bg-[#181818] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                <FileText className="h-3.5 w-3.5" />
                <span>{certificate.pdfFilename}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {pdfStatus === 'available' && (
                  <a
                    href={pdfUrl}
                    download={certificate.pdfFilename}
                    className="inline-flex items-center gap-1.5 border border-[#303030] bg-[#101010] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                )}
                {certificate.verifyUrl && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#FF5A1F] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#101010] transition-colors hover:bg-[#F5F3EE]"
                  >
                    Verify Online
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

