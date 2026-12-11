import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Scheme, SchemeDocument } from '@/types';
import { getDocumentChecklist, toggleChecklistDoc } from '@/lib/schemeService';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { useToast } from '@/components/ui/Toast';
import {
  FileCheck2,
  ExternalLink,
  CheckSquare,
  Square,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Bookmark,
  FileText
} from 'lucide-react';

interface DocumentChecklistWidgetProps {
  savedSchemes: Scheme[];
  onChecklistChange?: () => void;
}

// Fallback official procurement portals
function getProcurementUrl(doc: SchemeDocument): string {
  if (doc.issuance_portal_url) return doc.issuance_portal_url;
  const type = doc.document_type.toLowerCase();
  if (type.includes('income') || type.includes('caste') || type.includes('rd')) {
    return 'https://nadakacheri.karnataka.gov.in';
  }
  if (type.includes('ration')) {
    return 'https://ahara.kar.nic.in';
  }
  if (type.includes('land') || type.includes('rtc') || type.includes('fruits')) {
    return 'https://bhoomojamabandi.karnataka.gov.in';
  }
  if (type.includes('aadhaar') || type.includes('identity')) {
    return 'https://myaadhaar.uidai.gov.in';
  }
  if (type.includes('scholarship') || type.includes('marks') || type.includes('admission')) {
    return 'https://ssp.postmatric.karnataka.gov.in';
  }
  return 'https://sevasindhu.karnataka.gov.in';
}

function isCommonDoc(doc: SchemeDocument): boolean {
  const type = doc.document_type.toLowerCase();
  const name = doc.document_name_en.toLowerCase();
  return (
    type.includes('identity') ||
    type.includes('aadhaar') ||
    type.includes('voter') ||
    type.includes('ration') ||
    type.includes('bank') ||
    name.includes('aadhaar') ||
    name.includes('ration card') ||
    name.includes('bank passbook') ||
    name.includes('voter id')
  );
}

export function DocumentChecklistWidget({ savedSchemes, onChecklistChange }: DocumentChecklistWidgetProps) {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();

  // Accordion state: map schemeId -> boolean (expanded or collapsed)
  const [expandedSchemes, setExpandedSchemes] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    savedSchemes.forEach((s, idx) => {
      // First 2 schemes expanded by default
      initial[s.id] = idx < 2;
    });
    return initial;
  });

  // Local checklist cache state to force immediate re-render on toggle
  const [, setChecklistVersion] = useState(0);

  const toggleAccordion = (schemeId: string) => {
    setExpandedSchemes((prev) => ({
      ...prev,
      [schemeId]: !prev[schemeId],
    }));
  };

  const handleToggleDoc = (scheme: Scheme, docName: string) => {
    const isNowReady = toggleChecklistDoc(scheme.id, docName, user?.id);
    setChecklistVersion((v) => v + 1);

    toast({
      type: isNowReady ? 'success' : 'info',
      title: isNowReady
        ? (language === 'kn' ? 'ದಾಖಲೆ ಸಿದ್ಧವಾಗಿದೆ' : 'Document Marked Ready')
        : (language === 'kn' ? 'ದಾಖಲೆ ಬಾಕಿ ಇದೆ' : 'Document Unmarked'),
      description: `${docName} • ${isNowReady ? 'Ready for application' : 'Pending collection'}`
    });

    if (onChecklistChange) {
      onChecklistChange();
    }
  };

  if (savedSchemes.length === 0) {
    return (
      <Card className="border-2 border-dashed border-[#DED5C2] bg-[#FFFAF0] text-center p-8">
        <Bookmark className="h-10 w-10 text-[#64748B] mx-auto mb-3" />
        <h3 className="text-base font-extrabold text-[#0A0A0A]">
          {language === 'kn' ? 'ಯಾವುದೇ ಉಳಿಸಿದ ಯೋಜನೆಗಳಿಲ್ಲ' : 'No Saved Schemes to Checklist'}
        </h3>
        <p className="text-xs text-[#334155] font-medium mt-1 max-w-md mx-auto">
          {language === 'kn'
            ? 'ಯೋಜನೆಗಳ ಪಟ್ಟಿಗೆ ಹೋಗಿ "ಯೋಜನೆ ಉಳಿಸಿ" ಒತ್ತಿ, ಇಲ್ಲಿ ಸಾಮಾನ್ಯ ಮತ್ತು ಯೋಜನೆ-ನಿರ್ದಿಷ್ಟ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ ಲಭ್ಯವಾಗುತ್ತದೆ.'
            : 'Bookmark schemes from the explorer to generate an actionable document readiness checklist here.'}
        </p>
        <Link to="/schemes" className="inline-block mt-4">
          <Button variant="primary" size="sm" className="bg-[#0A0A0A] text-white font-extrabold cursor-pointer">
            {language === 'kn' ? 'ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ' : 'Explore Schemes'}
          </Button>
        </Link>
      </Card>
    );
  }

  // Calculate overall stats across all saved schemes
  let grandTotalDocs = 0;
  let grandCollectedDocs = 0;

  savedSchemes.forEach((scheme) => {
    const docs = scheme.documents || [];
    grandTotalDocs += docs.length;
    const checklist = getDocumentChecklist(scheme.id, user?.id);
    docs.forEach((d) => {
      if (checklist[d.document_name_en]) grandCollectedDocs += 1;
    });
  });

  const grandPercentage = grandTotalDocs > 0 ? Math.round((grandCollectedDocs / grandTotalDocs) * 100) : 100;

  return (
    <div className="space-y-4 text-left">
      {/* Top Overview Progress Banner */}
      <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 text-amber-400" />
            <h3 className="font-bold text-white text-sm">
              {language === 'kn' ? 'ಒಟ್ಟಾರೆ ದಾಖಲೆ ಸಿದ್ಧತೆ' : 'Total Document Readiness Score'}
            </h3>
          </div>
          <p className="text-xs text-slate-300 mt-1 font-normal">
            {language === 'kn'
              ? `${savedSchemes.length} ಉಳಿಸಿದ ಯೋಜನೆಗಳ ಪೈಕಿ ${grandCollectedDocs}/${grandTotalDocs} ದಾಖಲೆಗಳು ಸಿದ್ಧವಾಗಿವೆ.`
              : `${grandCollectedDocs} of ${grandTotalDocs} mandatory documents ready across ${savedSchemes.length} bookmarked welfare schemes.`}
          </p>
        </div>
        <div className="sm:w-44 text-right">
          <span className="text-xl font-bold font-mono text-amber-400 block tabular-nums">
            {grandPercentage}%
          </span>
          <div className="mt-1">
            <Progress value={grandPercentage} variant="teal" />
          </div>
        </div>
      </div>

      {/* Individual Scheme Checklist Cards */}
      <div className="space-y-3">
        {savedSchemes.map((scheme) => {
          const translation = scheme.translations?.[language] || scheme.translations?.en;
          const isExpanded = !!expandedSchemes[scheme.id];
          const docs = scheme.documents || [];
          const checklist = getDocumentChecklist(scheme.id, user?.id);

          const commonList = docs.filter(isCommonDoc);
          const specificList = docs.filter((d) => !isCommonDoc(d));

          const readyCount = docs.filter((d) => checklist[d.document_name_en]).length;
          const schemePercent = docs.length > 0 ? Math.round((readyCount / docs.length) * 100) : 100;

          return (
            <div key={scheme.id} className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
              {/* Header / Summary Bar */}
              <div
                onClick={() => toggleAccordion(scheme.id)}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        scheme.level === 'karnataka'
                          ? 'bg-amber-50 text-amber-900 border border-amber-200'
                          : 'bg-slate-100 text-slate-800 border border-slate-200'
                      }`}
                    >
                      {scheme.level === 'karnataka' ? 'KARNATAKA' : 'CENTRAL'}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-slate-400">
                      {scheme.category.replace('_', ' ')}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {translation?.title}
                  </h4>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right min-w-[130px]">
                    <span className="text-xs font-mono font-bold text-teal-800 block tabular-nums">
                      {readyCount} / {docs.length} Ready ({schemePercent}%)
                    </span>
                    <div className="w-24 mt-1 inline-block">
                      <Progress value={schemePercent} variant="teal" />
                    </div>
                  </div>
                  <button type="button" className="p-1 rounded-lg text-[#0A0A0A] hover:bg-black/5">
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <CardContent className="p-5 sm:p-6 space-y-6 bg-white/60">
                  {/* 1. Common Identity & Address Documents */}
                  {commonList.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                        <h5 className="text-xs font-black text-[#0A0A0A] uppercase tracking-wider">
                          {language === 'kn' ? 'ಸಾಮಾನ್ಯ ಗುರುತು ಮತ್ತು ವಿಳಾಸ ದಾಖಲೆಗಳು' : 'Common Identity & Address Documents'} ({commonList.length})
                        </h5>
                      </div>
                      <div className="space-y-2">
                        {commonList.map((doc, idx) => {
                          const docName = doc.document_name_en;
                          const localizedName = language === 'kn' ? doc.document_name_kn : doc.document_name_en;
                          const isReady = !!checklist[docName];
                          const procureUrl = getProcurementUrl(doc);

                          return (
                            <div
                              key={idx}
                              onClick={() => handleToggleDoc(scheme, docName)}
                              className={`p-3.5 rounded-xl border-2 transition-all flex items-start justify-between gap-3 cursor-pointer ${
                                isReady
                                  ? 'border-[#86EFAC] bg-[#F0FDF4]'
                                  : 'border-[#DED5C2] bg-[#FFFAF0] hover:bg-[#FAF5E8]'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button type="button" className="mt-0.5 text-[#0A0A0A] shrink-0">
                                  {isReady ? (
                                    <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                                  ) : (
                                    <Square className="h-5 w-5 text-[#64748B]" />
                                  )}
                                </button>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className={`text-xs sm:text-sm font-bold ${isReady ? 'line-through text-[#64748B]' : 'text-[#0A0A0A]'}`}>
                                      {localizedName}
                                    </span>
                                    {doc.is_mandatory && (
                                      <span className="text-[10px] font-black px-2 py-0.2 rounded-full border border-[#DC2626] text-[#DC2626] bg-[#FEE2E2]">
                                        Mandatory
                                      </span>
                                    )}
                                  </div>
                                  {doc.issuance_authority && (
                                    <span className="block text-[11px] text-[#475569] font-medium mt-0.5">
                                      Authority: {doc.issuance_authority}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <a
                                href={procureUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-xs text-[#17365D] hover:underline flex items-center gap-1 font-extrabold shrink-0 px-2.5 py-1 rounded-lg bg-white border border-[#DED5C2] shadow-2xs hover:bg-[#FAF5E8]"
                                title="Open official issuance portal"
                              >
                                <span>{language === 'kn' ? 'ಆನ್‌ಲೈನ್‌ ಪಡೆಯಿರಿ' : 'Procure Online'}</span>
                                <ExternalLink className="h-3 w-3 text-[#E8B94A]" />
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 2. Scheme-Specific Documents */}
                  {specificList.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-[#DED5C2]">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-[#EA580C]" />
                        <h5 className="text-xs font-black text-[#0A0A0A] uppercase tracking-wider">
                          {language === 'kn' ? 'ಯೋಜನೆ-ನಿರ್ದಿಷ್ಟ ಕಡ್ಡಾಯ ದಾಖಲೆಗಳು' : 'Scheme-Specific Statutory Documents'} ({specificList.length})
                        </h5>
                      </div>
                      <div className="space-y-2">
                        {specificList.map((doc, idx) => {
                          const docName = doc.document_name_en;
                          const localizedName = language === 'kn' ? doc.document_name_kn : doc.document_name_en;
                          const isReady = !!checklist[docName];
                          const procureUrl = getProcurementUrl(doc);

                          return (
                            <div
                              key={idx}
                              onClick={() => handleToggleDoc(scheme, docName)}
                              className={`p-3.5 rounded-xl border-2 transition-all flex items-start justify-between gap-3 cursor-pointer ${
                                isReady
                                  ? 'border-[#86EFAC] bg-[#F0FDF4]'
                                  : 'border-[#DED5C2] bg-[#FFFAF0] hover:bg-[#FAF5E8]'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button type="button" className="mt-0.5 text-[#0A0A0A] shrink-0">
                                  {isReady ? (
                                    <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                                  ) : (
                                    <Square className="h-5 w-5 text-[#64748B]" />
                                  )}
                                </button>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className={`text-xs sm:text-sm font-bold ${isReady ? 'line-through text-[#64748B]' : 'text-[#0A0A0A]'}`}>
                                      {localizedName}
                                    </span>
                                    {doc.is_mandatory && (
                                      <span className="text-[10px] font-black px-2 py-0.2 rounded-full border border-[#DC2626] text-[#DC2626] bg-[#FEE2E2]">
                                        Mandatory
                                      </span>
                                    )}
                                  </div>
                                  {doc.issuance_authority && (
                                    <span className="block text-[11px] text-[#475569] font-medium mt-0.5">
                                      Authority: {doc.issuance_authority}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <a
                                href={procureUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-xs text-[#17365D] hover:underline flex items-center gap-1 font-extrabold shrink-0 px-2.5 py-1 rounded-lg bg-white border border-[#DED5C2] shadow-2xs hover:bg-[#FAF5E8]"
                                title="Open official issuance portal"
                              >
                                <span>{language === 'kn' ? 'ಆನ್‌ಲೈನ್‌ ಪಡೆಯಿರಿ' : 'Procure Online'}</span>
                                <ExternalLink className="h-3 w-3 text-[#E8B94A]" />
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Scheme Card Actions */}
                  <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#DED5C2]">
                    <Link to={`/schemes/${scheme.slug}`}>
                      <Button variant="secondary" size="sm" className="bg-[#FAF5E8] border border-[#DED5C2] text-xs font-extrabold text-[#0A0A0A] hover:bg-white">
                        {language === 'kn' ? 'ಸಂಪೂರ್ಣ ಯೋಜನೆ ವಿವರ' : 'Full Scheme Details'}
                      </Button>
                    </Link>
                    <a
                      href={scheme.official_portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="primary" size="sm" className="bg-[#17365D] hover:bg-[#0F294A] text-white text-xs font-extrabold">
                        <span>{language === 'kn' ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' : 'Apply on Official Portal'}</span>
                        <ExternalLink className="h-3.5 w-3.5 ml-1 text-[#EABF49]" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
