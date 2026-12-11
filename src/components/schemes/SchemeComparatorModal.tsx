import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  XCircle,
  FileText,
  Landmark,
  Building,
  Scale,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import type { CitizenProfile, Language, Scheme } from '@/types';
import { evaluateEligibility } from '@/lib/eligibilityEngine';
import { Button } from '@/components/ui/Button';

interface SchemeComparatorModalProps {
  open: boolean;
  onClose: () => void;
  schemes: Scheme[];
  profile: Partial<CitizenProfile> | null;
  language: Language;
  onRemoveScheme: (schemeId: string) => void;
}

export function SchemeComparatorModal({
  open,
  onClose,
  schemes,
  profile,
  language,
  onRemoveScheme,
}: SchemeComparatorModalProps) {
  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  const isKn = language === 'kn';

  const getTranslation = (scheme: Scheme) =>
    scheme.translations?.[language] || scheme.translations?.en;

  const getStatusBadge = (status: string) => {
    if (status === 'Potentially Eligible') {
      return {
        classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dot: 'bg-emerald-500',
        icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />,
        label: isKn ? 'ಅರ್ಹತೆ ಸಾಧ್ಯತೆ ಇದೆ' : 'Potentially Eligible',
      };
    }
    if (status === 'More Information Required') {
      return {
        classes: 'bg-amber-50 text-amber-800 border-amber-200',
        dot: 'bg-amber-500',
        icon: <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" />,
        label: isKn ? 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಗತ್ಯ' : 'More Information Required',
      };
    }
    return {
      classes: 'bg-slate-100 text-slate-700 border-slate-200',
      dot: 'bg-slate-400',
      icon: <XCircle className="h-3.5 w-3.5 text-slate-500 shrink-0" />,
      label: isKn ? 'ಮಾನದಂಡ ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ' : 'Criteria Not Matched',
    };
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-comparator-title"
    >
      <div
        className="w-full max-w-5xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
              <Scale className="h-4 w-4 text-amber-400" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 id="scheme-comparator-title" className="text-base sm:text-lg font-bold tracking-tight truncate">
                  {isKn ? 'ಯೋಜನೆಗಳ ಪಕ್ಕ-ಪಕ್ಕ ಹೋಲಿಕೆ' : 'Side-by-Side Scheme Comparison'}
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-slate-800 text-slate-200 border border-slate-700">
                  {schemes.length}/3
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">
                {isKn
                  ? 'ಪ್ರಯೋಜನಗಳು, ಲೈವ್ ಅರ್ಹತೆ ಮತ್ತು ದಾಖಲೆ ಅವಶ್ಯಕತೆಗಳನ್ನು ಹೋಲಿಸಿ'
                  : 'Compare benefits, live eligibility evaluation, key rules, and document readiness'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close comparison modal'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-50/60">
          {schemes.length < 2 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                {isKn
                  ? 'ಪಕ್ಕ-ಪಕ್ಕ ಹೋಲಿಸಲು ಕನಿಷ್ಠ 2 ಯೋಜನೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
                  : 'Select at least 2 schemes to compare side by side.'}
              </p>
              <p className="text-xs text-slate-500">
                {isKn
                  ? 'ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ/CSR ಕಾರ್ಯಕ್ರಮಗಳ ನಡುವೆ ಪ್ರಯೋಜನಗಳು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಹೋಲಿಸಲು ಕಾರ್ಡ್ ಮೇಲಿನ Compare ಬಟನ್ ಒತ್ತಿ.'
                  : 'Use the Compare toggle on scheme cards to compare Government and Private/CSR programs.'}
              </p>
              <Button variant="primary" size="sm" onClick={onClose}>
                {isKn ? 'ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Schemes'}
              </Button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="w-44 p-4 text-left align-top text-[11px] font-bold uppercase tracking-wider text-slate-500 border-r border-slate-200">
                        {isKn ? 'ಹೋಲಿಕೆ ಮಾನದಂಡ' : 'Comparison Criteria'}
                      </th>
                      {schemes.map((scheme) => {
                        const translation = getTranslation(scheme);
                        const isPrivate = scheme.sector_type === 'Private_CSR';
                        return (
                          <th
                            key={scheme.id}
                            className={`p-4 text-left align-top border-r last:border-r-0 border-slate-200 min-w-[220px] border-t-4 ${
                              isPrivate
                                ? 'border-t-indigo-600'
                                : scheme.level === 'central'
                                ? 'border-t-slate-900'
                                : 'border-t-amber-600'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="space-y-1 min-w-0">
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                  {isPrivate ? (
                                    <Building className="h-3 w-3 text-indigo-600" />
                                  ) : (
                                    <Landmark className="h-3 w-3 text-slate-700" />
                                  )}
                                  {isPrivate
                                    ? isKn
                                      ? 'ಖಾಸಗಿ / CSR'
                                      : 'Private / CSR'
                                    : scheme.level === 'central'
                                    ? isKn
                                      ? 'ಕೇಂದ್ರ ಸರ್ಕಾರ'
                                      : 'Central Govt'
                                    : isKn
                                    ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ'
                                    : 'Karnataka State'}
                                </span>
                                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                                  {translation?.title || scheme.slug}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveScheme(scheme.id)}
                                className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                                title={isKn ? 'ಹೋಲಿಕೆಯಿಂದ ತೆಗೆದುಹಾಕಿ' : 'Remove from comparison'}
                                aria-label={`Remove ${translation?.title || scheme.slug}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {/* Row 1: Benefit Amount & Type */}
                    <tr>
                      <td className="p-4 align-top font-semibold text-slate-700 bg-slate-50/70 border-r border-slate-200 text-xs">
                        {isKn ? 'ಆರ್ಥಿಕ ಪ್ರಯೋಜನ ಮತ್ತು ವಿಧ' : 'Benefit Amount & Type'}
                      </td>
                      {schemes.map((scheme) => (
                        <td
                          key={scheme.id}
                          className="p-4 align-top border-r last:border-r-0 border-slate-200"
                        >
                          <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 space-y-1">
                            <div className="font-mono tabular-nums text-sm font-bold text-slate-900">
                              {scheme.benefit_amount_desc}
                            </div>
                            <div className="text-[11px] font-medium text-slate-600 uppercase tracking-wide">
                              {scheme.benefit_type}
                            </div>
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Row 2: Sector, Level & Sponsoring Authority */}
                    <tr>
                      <td className="p-4 align-top font-semibold text-slate-700 bg-slate-50/70 border-r border-slate-200 text-xs">
                        {isKn ? 'ವಲಯ ಮತ್ತು ಪ್ರಾಯೋಜಕ ಸಂಸ್ಥೆ' : 'Sector, Level & Authority'}
                      </td>
                      {schemes.map((scheme) => {
                        const isPrivate = scheme.sector_type === 'Private_CSR';
                        return (
                          <td
                            key={scheme.id}
                            className="p-4 align-top border-r last:border-r-0 border-slate-200 space-y-1.5"
                          >
                            <div className="flex flex-wrap gap-1.5">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${
                                  isPrivate
                                    ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                                    : 'bg-slate-100 text-slate-800 border-slate-200'
                                }`}
                              >
                                {isPrivate ? 'Private / CSR Grant' : 'Public Govt Scheme'}
                              </span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-white text-slate-700 border border-slate-200 capitalize">
                                {scheme.level}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {scheme.sponsoring_agency}
                            </p>
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 3: Live Eligibility Status */}
                    <tr>
                      <td className="p-4 align-top font-semibold text-slate-700 bg-slate-50/70 border-r border-slate-200 text-xs">
                        {isKn ? 'ಲೈವ್ ಅರ್ಹತೆ ಸ್ಥಿತಿ' : 'Live Eligibility Status'}
                      </td>
                      {schemes.map((scheme) => {
                        const evaluation = evaluateEligibility(scheme, profile);
                        const badge = getStatusBadge(evaluation.status);
                        return (
                          <td
                            key={scheme.id}
                            className="p-4 align-top border-r last:border-r-0 border-slate-200 space-y-2"
                          >
                            <div
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${badge.classes}`}
                            >
                              {badge.icon}
                              <span>{badge.label}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums">
                              <span className="font-mono font-semibold text-slate-900">
                                {evaluation.score}% ({evaluation.matchedRules.length}{' '}
                                {isKn ? 'ನಿಯಮಗಳು ತೃಪ್ತಿ' : 'rules matched'})
                              </span>
                              {evaluation.missingFields.length > 0 && (
                                <span className="text-[11px] text-amber-700">
                                  ({evaluation.missingFields.length}{' '}
                                  {isKn ? 'ಕ್ಷೇತ್ರಗಳು ಬಾಕಿ' : 'fields needed'})
                                </span>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 4: Key Eligibility Rules */}
                    <tr>
                      <td className="p-4 align-top font-semibold text-slate-700 bg-slate-50/70 border-r border-slate-200 text-xs">
                        {isKn ? 'ಪ್ರಮುಖ ಅರ್ಹತಾ ನಿಯಮಗಳು' : 'Key Eligibility Rules'}
                      </td>
                      {schemes.map((scheme) => {
                        const rules = scheme.rules || [];
                        return (
                          <td
                            key={scheme.id}
                            className="p-4 align-top border-r last:border-r-0 border-slate-200"
                          >
                            {rules.length === 0 ? (
                              <span className="text-xs text-slate-500">
                                {isKn ? 'ನಿಯಮ ವಿವರಗಳಿಲ್ಲ' : 'No statutory rules listed'}
                              </span>
                            ) : (
                              <ul className="space-y-1.5 text-xs text-slate-700">
                                {rules.slice(0, 4).map((rule, idx) => (
                                  <li key={`${rule.rule_name}-${idx}`} className="flex items-start gap-1.5 leading-snug">
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                                    <span>
                                      {isKn && rule.description_kn
                                        ? rule.description_kn
                                        : rule.description_en}
                                    </span>
                                  </li>
                                ))}
                                {rules.length > 4 && (
                                  <li className="text-[11px] font-medium text-slate-500 pl-3">
                                    +{rules.length - 4} {isKn ? 'ಹೆಚ್ಚುವರಿ ನಿಯಮಗಳು' : 'more rules'}
                                  </li>
                                )}
                              </ul>
                            )}
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 5: Required Document Count & Checklist Preview */}
                    <tr>
                      <td className="p-4 align-top font-semibold text-slate-700 bg-slate-50/70 border-r border-slate-200 text-xs">
                        {isKn ? 'ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು' : 'Required Documents'}
                      </td>
                      {schemes.map((scheme) => {
                        const docs = scheme.documents || [];
                        return (
                          <td
                            key={scheme.id}
                            className="p-4 align-top border-r last:border-r-0 border-slate-200 space-y-2"
                          >
                            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs font-mono font-semibold text-slate-800 tabular-nums">
                              <FileText className="h-3.5 w-3.5 text-slate-600" />
                              <span>
                                {docs.length} {isKn ? 'ದಾಖಲೆಗಳು' : 'Documents'}
                              </span>
                            </div>
                            <ul className="space-y-1 text-xs text-slate-600">
                              {docs.slice(0, 3).map((doc, idx) => (
                                <li key={doc.id || `${doc.document_name_en}-${idx}`} className="truncate" title={isKn ? doc.document_name_kn : doc.document_name_en}>
                                  • {isKn ? doc.document_name_kn : doc.document_name_en}
                                </li>
                              ))}
                              {docs.length > 3 && (
                                <li className="text-[11px] text-slate-500">
                                  +{docs.length - 3} {isKn ? 'ಇತರೆ' : 'more'}
                                </li>
                              )}
                            </ul>
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 6: Official Portal & Full View */}
                    <tr>
                      <td className="p-4 align-top font-semibold text-slate-700 bg-slate-50/70 border-r border-slate-200 text-xs">
                        {isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮತ್ತು ವಿವರಗಳು' : 'Application & Portal'}
                      </td>
                      {schemes.map((scheme) => (
                        <td
                          key={scheme.id}
                          className="p-4 align-top border-r last:border-r-0 border-slate-200 space-y-2.5"
                        >
                          <div className="text-xs text-slate-600">
                            <span className="font-semibold text-slate-800">
                              {isKn ? 'ವಿಧಾನ: ' : 'Mode: '}
                            </span>
                            {scheme.application_mode}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {scheme.official_portal_url && (
                              <a
                                href={scheme.official_portal_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors"
                              >
                                <span>{isKn ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್' : 'Official Portal'}</span>
                                <ExternalLink className="h-3 w-3 text-slate-500" />
                              </a>
                            )}
                            <Link
                              to={`/schemes/${scheme.slug}`}
                              onClick={onClose}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                            >
                              <span>{isKn ? 'ಪೂರ್ಣ ವಿವರ' : 'View Details'}</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
