import { useEffect } from 'react';
import {
  Printer,
  X,
  CheckSquare,
  Square,
  ShieldCheck,
  ExternalLink,
  FileCheck2,
  Clock,
  Landmark,
} from 'lucide-react';
import type {
  ApplicationTrackingItem,
  CitizenProfile,
  Language,
  Scheme,
  SchemeDocument,
} from '@/types';
import { evaluateEligibility } from '@/lib/eligibilityEngine';
import { getDocumentChecklist } from '@/lib/schemeService';
import { Button } from '@/components/ui/Button';

interface GramaOnePrintSlipProps {
  scheme: Scheme;
  profile: CitizenProfile | null;
  userId?: string;
  trackedItem?: ApplicationTrackingItem;
  language: Language;
  onClose: () => void;
}

interface IssuingAuthorityInfo {
  authority: string;
  portal: string;
}

function getIssuingAuthority(doc: SchemeDocument): IssuingAuthorityInfo {
  const name = `${doc.document_name_en} ${doc.document_type || ''}`.toLowerCase();

  if (
    name.includes('income') ||
    name.includes('caste') ||
    name.includes('domicile') ||
    name.includes('residence') ||
    name.includes('widow') ||
    name.includes('disability')
  ) {
    return {
      authority: 'Nadakacheri (Atalji Janasnehi Kendra)',
      portal: 'https://nadakacheri.karnataka.gov.in',
    };
  }
  if (name.includes('ration') || name.includes('bpl') || name.includes('apl') || name.includes('antyodaya')) {
    return {
      authority: 'Ahara (Food & Civil Supplies Dept)',
      portal: 'https://ahara.kar.nic.in',
    };
  }
  if (name.includes('land') || name.includes('rtc') || name.includes('pahani') || name.includes('fruits')) {
    return {
      authority: 'Bhoomi / FRUITS Land Registry',
      portal: 'https://bhoomojamabandi.karnataka.gov.in',
    };
  }
  if (
    name.includes('scholarship') ||
    name.includes('marks') ||
    name.includes('bonafide') ||
    name.includes('degree') ||
    name.includes('diploma') ||
    name.includes('study')
  ) {
    return {
      authority: 'SSP / Educational Institution',
      portal: 'https://ssp.postmatric.karnataka.gov.in',
    };
  }
  if (name.includes('aadhaar') || name.includes('aadhar')) {
    return {
      authority: 'UIDAI / Aadhaar Seva Kendra',
      portal: 'https://myaadhaar.uidai.gov.in',
    };
  }
  if (name.includes('bank') || name.includes('passbook') || name.includes('ifsc')) {
    return {
      authority: 'NPCI-Linked Bank Branch',
      portal: 'https://sevasindhu.karnataka.gov.in',
    };
  }

  return {
    authority: 'Grama One / Seva Sindhu Kendra',
    portal: 'https://sevasindhu.karnataka.gov.in',
  };
}

export function GramaOnePrintSlip({
  scheme,
  profile,
  userId,
  trackedItem,
  language,
  onClose,
}: GramaOnePrintSlipProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const isKn = language === 'kn';
  const enTranslation = scheme.translations?.en;
  const knTranslation = scheme.translations?.kn;

  const evaluation = evaluateEligibility(scheme, profile);

  const checklist = getDocumentChecklist(scheme.id, userId);
  const allDocs = scheme.documents || [];
  const readyDocs = allDocs.filter((doc) =>
    Boolean(checklist[doc.document_name_en] || checklist[doc.document_name_kn])
  );
  const pendingDocs = allDocs.filter(
    (doc) => !checklist[doc.document_name_en] && !checklist[doc.document_name_kn]
  );

  const generatedTimestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs overflow-y-auto p-3 sm:p-6 print:static print:inset-auto print:bg-white print:p-0 print:overflow-visible"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="grama-one-slip-title"
    >
      <div
        className="max-w-3xl mx-auto space-y-3 print:max-w-none print:space-y-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screen-Only Action Bar */}
        <div className="print:hidden bg-slate-900 text-white rounded-xl border border-slate-700 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xl">
          <div className="flex items-center gap-2.5 text-left">
            <FileCheck2 className="h-4 w-4 text-amber-400 shrink-0" />
            <div>
              <p className="text-xs font-bold tracking-tight">
                {isKn
                  ? 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಮುದ್ರಣ ಪೂರ್ವವೀಕ್ಷಣೆ'
                  : 'Grama One / Karnataka One Readiness Slip Preview'}
              </p>
              <p className="text-[11px] text-slate-400">
                {isKn
                  ? 'ಮುದ್ರಿಸಲು ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಲು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ'
                  : 'Use system Print to print directly or Save as PDF'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => window.print()}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3 h-8 rounded-md gap-1.5"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{isKn ? 'ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ' : 'Print / Save PDF'}</span>
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close print preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 Facilitation Sheet */}
        <article
          id="grama-one-print-slip"
          className="bg-white text-slate-900 rounded-xl border border-slate-300 shadow-2xl p-6 sm:p-8 space-y-6 text-left print:rounded-none print:shadow-none print:border print:border-slate-800 print:p-6"
        >
          {/* Official Bilingual Slip Header */}
          <header className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <Landmark className="h-3.5 w-3.5 text-slate-900" />
                <span>SchemeSarthi • ಯೋಜನೆಸಾರಥಿ • Citizen Facilitation Desk</span>
              </div>
              <h1 id="grama-one-slip-title" className="text-xl font-extrabold tracking-tight text-slate-950">
                Grama One / Karnataka One Application Readiness Slip
              </h1>
              <p className="text-xs font-semibold text-slate-700">
                ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಅರ್ಜಿ ಸಿದ್ಧತಾ ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲನಾ ಪತ್ರ
              </p>
            </div>

            <div className="sm:text-right text-[11px] font-mono text-slate-600 space-y-0.5 shrink-0">
              <div className="font-bold text-slate-900 uppercase">
                {scheme.sector_type === 'Private_CSR'
                  ? 'CSR / Foundation Grant'
                  : scheme.level === 'central'
                  ? 'Central Govt Scheme'
                  : 'Karnataka State Scheme'}
              </div>
              <div>Generated: {generatedTimestamp}</div>
              <div>Docs Ready: {readyDocs.length}/{allDocs.length}</div>
            </div>
          </header>

          {/* Scheme Identification & Saved Acknowledgement Number */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4 print:bg-white print:border-slate-400">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Selected Scheme / ಆಯ್ಕೆಯಾದ ಯೋಜನೆ
              </span>
              <p className="text-base font-extrabold text-slate-950 leading-snug">
                {enTranslation?.title || scheme.slug}
              </p>
              {knTranslation?.title && (
                <p className="text-xs font-semibold text-slate-700">{knTranslation.title}</p>
              )}
              <p className="text-xs text-slate-600 pt-1">
                <strong className="text-slate-800">Sponsoring Agency:</strong> {scheme.sponsoring_agency}
              </p>
            </div>

            <div className="space-y-2 sm:border-l sm:border-slate-200 sm:pl-4 print:border-slate-400 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Saved Ref / Acknowledgement No
                </span>
                {trackedItem?.acknowledgment_no ? (
                  <p className="font-mono font-bold text-sm text-slate-950 mt-0.5">
                    {trackedItem.acknowledgment_no}
                  </p>
                ) : (
                  <p className="text-xs italic text-slate-500 mt-0.5">
                    Not yet filed — New Grama One Counter Submission
                  </p>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Benefit & Application Mode
                </span>
                <p className="font-mono font-semibold text-slate-900 tabular-nums">
                  {scheme.benefit_amount_desc} ({scheme.application_mode})
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Official Portal URL / ಅಧಿಕೃತ ಜಾಲತಾಣ
                </span>
                <a
                  href={scheme.official_portal_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-900 underline break-all"
                >
                  <span>{scheme.official_portal_url}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 print:hidden" />
                </a>
              </div>
            </div>
          </section>

          {/* Eligibility Snapshot & Non-Sensitive Profile Context */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1 print:border-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Deterministic Eligibility Pre-Check
              </span>
              <p className="text-sm font-bold text-slate-950">{evaluation.status}</p>
              <p className="text-[11px] text-slate-600 tabular-nums">
                Matched {evaluation.matchedRules.length} statutory rules ({evaluation.score}% match)
                {evaluation.missingFields.length > 0 &&
                  ` • ${evaluation.missingFields.length} profile attributes pending verification`}
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3.5 space-y-1 print:border-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Non-Sensitive Citizen Context (Zero-PII)
              </span>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-700 pt-0.5">
                <div>
                  <strong>District:</strong> {profile?.district || 'Karnataka'}
                </div>
                <div>
                  <strong>Category:</strong> {profile?.social_category || 'Not specified'}
                </div>
                <div>
                  <strong>Ration Card:</strong> {profile?.ration_card_type || 'Not specified'}
                </div>
                <div>
                  <strong>Occupation:</strong> {profile?.occupation || 'Not specified'}
                </div>
              </div>
            </div>
          </section>

          {/* Separated Document Readiness Section: Ready vs. Pending */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
                Document Readiness Checklist / ದಾಖಲೆ ಸಿದ್ಧತಾ ಪಟ್ಟಿ
              </h2>
              <span className="text-xs font-mono font-bold text-slate-700 tabular-nums">
                Ready: {readyDocs.length} | Pending: {pendingDocs.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Ready Documents Column */}
              <div className="border border-emerald-300 bg-emerald-50/40 rounded-lg p-4 space-y-2.5 print:bg-white print:border-slate-400">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider">
                  <CheckSquare className="h-4 w-4 text-emerald-700" />
                  <span>
                    Ready Documents ({readyDocs.length}) • ಸಿದ್ಧವಿರುವ ದಾಖಲೆಗಳು
                  </span>
                </div>

                {readyDocs.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">
                    No documents marked ready yet. Tick ready items in your Citizen Dashboard checklist.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {readyDocs.map((doc, idx) => {
                      const info = getIssuingAuthority(doc);
                      return (
                        <li
                          key={doc.id || `${doc.document_name_en}-${idx}`}
                          className="text-xs border-b last:border-b-0 border-emerald-200/70 pb-2 last:pb-0 print:border-slate-200"
                        >
                          <div className="font-bold text-slate-950 flex items-start gap-1.5">
                            <span className="font-mono text-emerald-700 shrink-0">[✓]</span>
                            <span>
                              {doc.document_name_en}
                              {doc.document_name_kn ? ` / ${doc.document_name_kn}` : ''}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600 pl-6">
                            Authority: {info.authority}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Pending Documents Column */}
              <div className="border border-amber-300 bg-amber-50/40 rounded-lg p-4 space-y-2.5 print:bg-white print:border-slate-400">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                  <Clock className="h-4 w-4 text-amber-700" />
                  <span>
                    Pending to Arrange ({pendingDocs.length}) • ಬಾಕಿ ಇರುವ ದಾಖಲೆಗಳು
                  </span>
                </div>

                {pendingDocs.length === 0 ? (
                  <p className="text-xs font-semibold text-emerald-800">
                    All required documents are marked Ready! You can proceed directly to Grama One / Official Portal submission.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {pendingDocs.map((doc, idx) => {
                      const info = getIssuingAuthority(doc);
                      return (
                        <li
                          key={doc.id || `${doc.document_name_en}-${idx}`}
                          className="text-xs border-b last:border-b-0 border-amber-200/70 pb-2 last:pb-0 print:border-slate-200"
                        >
                          <div className="font-bold text-slate-950 flex items-start gap-1.5">
                            <Square className="h-3.5 w-3.5 text-slate-600 mt-0.5 shrink-0" />
                            <span>
                              {doc.document_name_en}
                              {doc.document_name_kn ? ` / ${doc.document_name_kn}` : ''}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-700 pl-5 space-y-0.5">
                            <div>
                              <strong>Issuing Authority:</strong> {info.authority}
                            </div>
                            <div className="font-mono text-[10px] text-slate-600 break-all">
                              Portal: {info.portal}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </section>

          {/* Zero-PII Civic Privacy Notice */}
          <footer className="border-2 border-slate-900 rounded-lg p-3.5 bg-slate-50 flex items-start gap-3 print:bg-white">
            <ShieldCheck className="h-5 w-5 text-slate-900 shrink-0 mt-0.5" />
            <div className="text-[11px] text-slate-800 leading-relaxed space-y-0.5">
              <p className="font-extrabold uppercase tracking-wide text-slate-950">
                Zero-PII Civic Privacy Guarantee • ಶೂನ್ಯ ವೈಯಕ್ತಿಕ ಗುರುತಿನ ಮಾಹಿತಿ ಭದ್ರತೆ
              </p>
              <p>
                SchemeSarthi never collects, stores, transmits, or prints Aadhaar numbers, PAN cards,
                ration card numbers, bank account numbers, or passwords. Present original documents or
                DigiLocker copies only at an authorized Grama One / Karnataka One counter or the official
                government portal listed above.
              </p>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
