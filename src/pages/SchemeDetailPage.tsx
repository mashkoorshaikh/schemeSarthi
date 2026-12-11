import { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Scheme } from '@/types';
import { 
  getSchemeBySlug, 
  getSchemeBySlugSync,
  getSavedSchemeIds, 
  toggleSaveScheme, 
  getDocumentChecklist, 
  toggleChecklistDoc,
  addApplicationTracking 
} from '@/lib/schemeService';
import { evaluateEligibility } from '@/lib/eligibilityEngine';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  FileText,
  HelpCircle,
  ListOrdered,
  Bookmark,
  Share2,
  CheckSquare,
  Square,
  Building2,
  CalendarCheck,
  AlertCircle,
  FileCheck2
} from 'lucide-react';

export function SchemeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'overview';
  const { language, t } = useLanguage();
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const initialScheme = slug ? getSchemeBySlugSync(slug) : null;
  const [scheme, setScheme] = useState<Scheme | null>(initialScheme);
  const [loading, setLoading] = useState(!initialScheme);
  const [saved, setSaved] = useState<boolean>(() => {
    if (!initialScheme) return false;
    return getSavedSchemeIds(user?.id).includes(initialScheme.id);
  });
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    if (!initialScheme) return {};
    return getDocumentChecklist(initialScheme.id, user?.id);
  });

  useEffect(() => {
    if (!slug) return;
    const local = getSchemeBySlugSync(slug);
    if (local) {
      setScheme(local);
      const savedList = getSavedSchemeIds(user?.id);
      setSaved(savedList.includes(local.id));
      setCheckedDocs(getDocumentChecklist(local.id, user?.id));
      setLoading(false);
    } else {
      setLoading(true);
    }

    let isMounted = true;
    getSchemeBySlug(slug).then((data) => {
      if (isMounted) {
        if (data) {
          setScheme(data);
          const savedList = getSavedSchemeIds(user?.id);
          setSaved(savedList.includes(data.id));
          setCheckedDocs(getDocumentChecklist(data.id, user?.id));
        }
        setLoading(false);
      }
    }).catch(() => {
      if (isMounted) setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [slug, user?.id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <p className="text-base font-extrabold text-[#0A0A0A] animate-pulse">
          Loading verified scheme details...
        </p>
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0A0A0A]">
          {language === 'kn' ? 'ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ' : 'Scheme Not Found'}
        </h2>
        <p className="text-sm text-[#1E293B]">
          {language === 'kn' ? 'ನೀವು ಹುಡುಕುತ್ತಿರುವ ಯೋಜನೆ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ ಅಥವಾ ಬದಲಾಗಿದೆ.' : 'The requested government scheme does not exist or has been relocated.'}
        </p>
        <Link to="/schemes">
          <Button variant="primary" size="md">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {language === 'kn' ? 'ಎಲ್ಲ ಯೋಜನೆಗಳಿಗೆ ಮರಳಿ' : 'Back to All Schemes'}
          </Button>
        </Link>
      </div>
    );
  }

  const translation = scheme.translations?.[language] || scheme.translations?.en;
  const isKarnataka = scheme.level === 'karnataka';

  // Evaluate eligibility against active citizen profile
  const evaluation = evaluateEligibility(scheme, profile);

  const toggleDocCheck = (docName: string) => {
    const isNowChecked = toggleChecklistDoc(scheme.id, docName, user?.id);
    setCheckedDocs((prev) => ({
      ...prev,
      [docName]: isNowChecked,
    }));
  };

  const handleSaveToggle = () => {
    const isNowSaved = toggleSaveScheme(scheme.id, user?.id);
    setSaved(isNowSaved);
    toast({
      type: 'success',
      title: isNowSaved
        ? (language === 'kn' ? 'ಯೋಜನೆಯನ್ನು ಉಳಿಸಲಾಗಿದೆ!' : 'Scheme Saved!')
        : (language === 'kn' ? 'ಯೋಜನೆಯನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ' : 'Scheme Removed'),
      description: isNowSaved
        ? (language === 'kn' ? 'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಲಭ್ಯವಿದೆ.' : 'Added to your dashboard for document preparation.')
        : (language === 'kn' ? 'ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಲಾಗಿದೆ.' : 'Removed from your dashboard saved list.'),
    });
  };

  const handleStartTracker = () => {
    addApplicationTracking(
      {
        user_id: user?.id || 'guest',
        scheme_id: scheme.id,
        application_date: new Date().toISOString().split('T')[0],
        status: 'draft',
        official_portal: scheme.sponsoring_agency,
        portal_url: scheme.official_portal_url,
        notes: `Application initiated on ${new Date().toLocaleDateString()}. Readying documents.`
      },
      user?.id
    );

    toast({
      type: 'success',
      title: language === 'kn' ? 'ಟ್ರ್ಯಾಕರ್ ಸಕ್ರಿಯಗೊಂಡಿದೆ!' : 'Application Tracker Started!',
      description: language === 'kn' ? 'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಅರ್ಜಿ ಟ್ರ್ಯಾಕರ್ ಸೇರಿಸಲಾಗಿದೆ.' : 'Scheme added to your Dashboard application tracker.',
    });

    navigate('/dashboard');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast({
        type: 'info',
        title: language === 'kn' ? 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ' : 'Link Copied',
        description: language === 'kn' ? 'ಯೋಜನೆಯ ಲಿಂಕ್ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿಯಾಗಿದೆ.' : 'Scheme URL has been copied to your clipboard.',
      });
    }
  };

  // Group documents into Common Identity vs Scheme-Specific
  const commonDocs = scheme.documents?.filter((d) => 
    d.document_type === 'aadhaar_card' || 
    d.document_type === 'ration_card' || 
    d.document_type === 'photo_id' || 
    d.document_type === 'bank_passbook'
  ) || [];

  const specificDocs = scheme.documents?.filter((d) => 
    !commonDocs.includes(d)
  ) || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/schemes"
          className="inline-flex items-center text-xs font-black text-[#0A0A0A] hover:underline transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1 text-[#EA580C]" />
          {language === 'kn' ? 'ಎಲ್ಲ ಯೋಜನೆಗಳಿಗೆ ಮರಳಿ' : 'Back to Scheme Explorer'}
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSaveToggle}
            className={`bg-[#FAF5E8] border-2 border-[#DED5C2] text-[#0A0A0A] ${saved ? 'border-[#0A0A0A] bg-[#FFE2C2]' : ''}`}
          >
            <Bookmark className={`h-4 w-4 mr-1.5 ${saved ? 'fill-black' : ''}`} />
            {saved
              ? (language === 'kn' ? 'ಉಳಿಸಲಾಗಿದೆ' : 'Saved')
              : (language === 'kn' ? 'ಉಳಿಸಿಕೊಳ್ಳಿ' : 'Save Scheme')}
          </Button>
          <Button variant="secondary" size="sm" onClick={handleShare} className="bg-[#FAF5E8] border-2 border-[#DED5C2] text-[#0A0A0A]">
            <Share2 className="h-4 w-4 mr-1.5" />
            {language === 'kn' ? 'ಹಂಚಿಕೊಳ್ಳಿ' : 'Share'}
          </Button>
        </div>
      </div>

      {/* Main Scheme Header Card */}
      <div className="rounded-3xl border-2 border-[#DED5C2] bg-[#FFFAF0] p-6 sm:p-8 space-y-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {scheme.sector_type === 'Private_CSR' ? (
              <span className="text-[11px] font-black px-3 py-1 rounded-full border shadow-2xs bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE] flex items-center gap-1">
                <Building2 className="h-3 w-3 text-[#4338CA]" />
                <span>{language === 'kn' ? 'ಕಾರ್ಪೊರೇಟ್ ಸಿಎಸ್‌ಆರ್ / ಫೌಂಡೇಶನ್' : 'Corporate CSR / Foundation'}</span>
              </span>
            ) : (
              <span
                className={`text-[11px] font-black px-3 py-1 rounded-full border shadow-2xs ${
                  isKarnataka
                    ? 'bg-[#EABF49] text-black border-black/15'
                    : 'bg-[#17365D] text-white border-transparent'
                }`}
              >
                {isKarnataka 
                  ? (language === 'kn' ? 'ಕರ್ನಾಟಕ .gov.in Verified' : 'KA .gov.in Verified') 
                  : (language === 'kn' ? 'ಕೇಂದ್ರ .gov.in Verified' : '.gov.in Verified')}
              </span>
            )}
            <span className="text-xs px-3 py-1 rounded-full bg-[#FAF5E8] border-2 border-[#DED5C2] text-[#0A0A0A] font-extrabold uppercase">
              {scheme.category.replace('_', ' ')}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-[#FFE2C2] border border-black/10 text-[#17365D] font-black">
              {scheme.application_mode.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#0A0A0A] font-extrabold bg-[#FAF5E8] px-3.5 py-1 rounded-full border-2 border-[#DED5C2]">
            <CalendarCheck className="h-4 w-4 text-[#16A34A]" />
            <span>{scheme.sector_type === 'Private_CSR' ? 'CSR Foundation Verified' : '2026-27 Gazette Verified'}</span>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A0A0A]">
            {translation?.title}
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#334155] font-semibold flex items-center gap-1.5">
            <Building2 className="h-4 w-4 text-[#1A3A3A]" />
            <span>{scheme.sponsoring_agency}</span>
          </p>

          {/* CSR Non-Governmental Notice */}
          {scheme.sector_type === 'Private_CSR' && (
            <div className="mt-3 p-3 rounded-xl bg-emerald-50 border-2 border-emerald-200 text-xs text-emerald-900 font-extrabold flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 flex-shrink-0" />
              <span>
                {language === 'kn'
                  ? 'ಗಮನಿಸಿ: ಈ ಯೋಜನೆಯು ಖಾಸಗಿ ಕಾರ್ಪೊರೇಟ್ ಸಾಮಾಜಿಕ ಜವಾಬ್ದಾರಿ (CSR) ಅಥವಾ ದತ್ತಿ ಪ್ರತಿಷ್ಠಾನದ ಧನಸಹಾಯವಾಗಿದ್ದು, ನೇರ ಸರ್ಕಾರಿ ಯೋಜನೆಯಲ್ಲ.'
                  : 'Notice: This program is a verified Corporate Social Responsibility (CSR) / Philanthropic Foundation grant and is not an official government welfare scheme.'}
              </span>
            </div>
          )}

          <p className="mt-4 text-sm sm:text-base text-[#1E293B] leading-relaxed font-medium">
            {translation?.short_description}
          </p>
        </div>

        {/* Benefit Highlight & Official Portal CTA */}
        <div className="p-5 rounded-2xl bg-[#FFE2C2] border-2 border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="text-xs font-black text-[#17365D] uppercase tracking-wider block">
              {t('featured.benefit')}
            </span>
            <p className="text-lg sm:text-xl font-black text-[#17365D] mt-0.5">
              {scheme.benefit_amount_desc}
            </p>
          </div>
          <a
            href={scheme.official_portal_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <Button variant="primary" size="md" className="bg-[#17365D] hover:bg-[#0F294A] text-white font-extrabold shadow-md">
              <span>Apply on Official Portal (.gov.in)</span>
              <ExternalLink className="h-4 w-4 ml-1.5 text-[#EABF49]" />
            </Button>
          </a>
        </div>
      </div>

      {/* Personalized Eligibility Breakdown Card */}
      <div className="p-6 rounded-3xl border-2 border-[#DED5C2] bg-[#FAF5E8] shadow-card space-y-4">
        <div className="flex items-center justify-between border-b-2 border-[#DED5C2] pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
            <h3 className="font-extrabold text-base text-[#0A0A0A]">
              {language === 'kn' ? 'ವೈಯಕ್ತಿಕ ಅರ್ಹತಾ ವಿಶ್ಲೇಷಣೆ' : 'Personalized Eligibility Breakdown'}
            </h3>
          </div>
          <div
            className={`px-3 py-1 rounded-full text-xs font-black border ${
              evaluation.status === 'Potentially Eligible'
                ? 'bg-[#DCFCE7] text-[#14532D] border-[#86EFAC]'
                : evaluation.status === 'More Information Required'
                ? 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]'
                : 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
            }`}
          >
            {evaluation.status}
          </div>
        </div>

        {/* Matched Rules */}
        {evaluation.matchedRules.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-black text-[#16A34A] uppercase tracking-wider block">
              Satisfied Criteria ({evaluation.matchedRules.length}):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {evaluation.matchedRules.map((r, i) => (
                <div key={i} className="p-3 rounded-xl bg-white border border-[#DED5C2] flex items-start gap-2 text-xs">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-[#0A0A0A]">{r.rule_name}</span>
                    <p className="text-[#334155] text-[11px] mt-0.5 font-medium">
                      {language === 'kn' ? r.description_kn : r.description_en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Missing Fields */}
        {evaluation.missingFields.length > 0 && (
          <div className="p-4 rounded-xl bg-[#FFFBEB] border-2 border-[#FDE68A] space-y-2 text-xs">
            <div className="flex items-center gap-2 text-[#92400E] font-black">
              <AlertCircle className="h-4 w-4" />
              <span>More Profile Information Needed to Confirm:</span>
            </div>
            <p className="text-[#78350F] text-[11px]">
              Complete your profile attributes (<strong>{evaluation.missingFields.map(m => m.label_en).join(', ')}</strong>) to complete deterministic matching.
            </p>
          </div>
        )}

        {/* Verification Notes */}
        <div className="p-3.5 rounded-xl bg-[#FFFAF0] border border-[#DED5C2] text-xs text-[#334155] space-y-1">
          <span className="font-bold text-[#0A0A0A] block">Official Statutory Verification:</span>
          {evaluation.verificationNotes.map((note, i) => (
            <p key={i} className="text-[11px] font-medium leading-relaxed">
              • {note}
            </p>
          ))}
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={(val) => {
          const params = new URLSearchParams(searchParams);
          params.set('tab', val);
          setSearchParams(params);
        }}
      >
        <TabsList className="w-full justify-start overflow-x-auto h-auto p-1.5 gap-1.5">
          <TabsTrigger value="overview" className="gap-1.5 text-xs sm:text-sm">
            <FileText className="h-4 w-4" />
            {language === 'kn' ? 'ವಿವರಣೆ & ಸೌಲಭ್ಯ' : 'Overview & Benefits'}
          </TabsTrigger>
          <TabsTrigger value="eligibility" className="gap-1.5 text-xs sm:text-sm">
            <CheckCircle2 className="h-4 w-4" />
            {language === 'kn' ? 'ಅರ್ಹತಾ ನಿಯಮಗಳು' : 'Eligibility Rules'}
          </TabsTrigger>
          <TabsTrigger value="documents" className="gap-1.5 text-xs sm:text-sm">
            <ShieldCheck className="h-4 w-4" />
            {language === 'kn' ? 'ದಾಖಲೆಗಳ ಪಟ್ಟಿ' : 'Document Checklist'}
          </TabsTrigger>
          <TabsTrigger value="steps" className="gap-1.5 text-xs sm:text-sm">
            <ListOrdered className="h-4 w-4" />
            {language === 'kn' ? 'ಅರ್ಜಿ ವಿಧಾನ' : 'Application Steps'}
          </TabsTrigger>
          <TabsTrigger value="faqs" className="gap-1.5 text-xs sm:text-sm">
            <HelpCircle className="h-4 w-4" />
            {language === 'kn' ? 'ಪ್ರಶ್ನೋತ್ತರ' : 'FAQs'}
          </TabsTrigger>
        </TabsList>

        {/* 1. Overview Tab */}
        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {language === 'kn' ? 'ಯೋಜನೆಯ ಸಮಗ್ರ ವಿವರ' : 'Detailed Scheme Overview'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-sm text-[#1E293B] leading-relaxed font-medium">
              <p>{translation?.detailed_description}</p>

              {/* Benefits Box */}
              <div className="p-5 rounded-2xl bg-[#FAF5E8] border-2 border-[#DED5C2]">
                <h4 className="font-extrabold text-[#0A0A0A] mb-2 text-base">
                  {language === 'kn' ? 'ಪ್ರಮುಖ ಪ್ರಯೋಜನಗಳು:' : 'Key Benefit Entitlements:'}
                </h4>
                <div className="whitespace-pre-line text-xs sm:text-sm text-[#1E293B] font-semibold space-y-1">
                  {translation?.benefits_summary}
                </div>
              </div>

              {/* Sources Audit Trail */}
              {scheme.sources && scheme.sources.length > 0 && (
                <div className="pt-4 border-t-2 border-[#DED5C2] text-xs">
                  <span className="font-extrabold text-[#0A0A0A] block mb-2 uppercase tracking-wider text-[11px]">
                    {language === 'kn' ? 'ದೃಢೀಕೃತ ಸರ್ಕಾರಿ ಆದೇಶ ಮತ್ತು ಮೂಲ:' : 'Verified Official Gazette & Source Audit Trail:'}
                  </span>
                  {scheme.sources.map((s, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[#1E293B] bg-[#FAF5E8] p-3 rounded-xl border border-[#DED5C2] mt-2 font-bold">
                      <span>{s.source_title}</span>
                      <a
                        href={s.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1A3A3A] hover:underline flex items-center gap-1 font-extrabold"
                      >
                        <span>{s.source_type}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 2. Eligibility Tab */}
        <TabsContent value="eligibility">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {language === 'kn' ? 'ಖಚಿತ ಅರ್ಹತಾ ಮಾನದಂಡಗಳು' : 'Deterministic Statutory Eligibility Criteria'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-[#FAF5E8] border-2 border-[#DED5C2] text-xs text-[#1E293B] font-semibold">
                {language === 'kn'
                  ? 'ಈ ನಿಯಮಗಳು ಸರ್ಕಾರದ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಗಳ ಮೇಲೆ ಆಧಾರಿತವಾಗಿವೆ. ಯಾವುದೇ ಊಹೆಗಳಿಲ್ಲದೆ ನಿಖರವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.'
                  : 'These statutory rules are directly validated against government gazettes. Evaluation is deterministic and non-discretionary.'}
              </div>

              <div className="space-y-3">
                {scheme.rules?.map((rule, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border-2 border-[#DED5C2] bg-white flex items-start gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-extrabold text-sm text-[#0A0A0A]">
                        {rule.rule_name}
                      </h5>
                      <p className="text-xs text-[#334155] font-medium mt-0.5">
                        {language === 'kn' ? rule.description_kn : rule.description_en}
                      </p>
                      {rule.is_mandatory && (
                        <span className="inline-block mt-2 text-[10px] font-black text-[#B91C1C] bg-[#FEE2E2] px-2.5 py-0.5 rounded-full border border-[#FCA5A5]">
                          {language === 'kn' ? 'ಕಡ್ಡಾಯ ಮಾನದಂಡ' : 'Mandatory Criterion'}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. Documents Tab */}
        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {language === 'kn' ? 'ಅಗತ್ಯವಿರುವ ಪ್ರಮಾಣಪತ್ರಗಳು & ಪರಿಶೀಲನಾ ಪಟ್ಟಿ' : 'Verified Document Readiness Checklist'}
              </CardTitle>
              <CardDescription className="text-xs text-[#1E293B]">
                Check off documents you have in hand to prepare for official application submission.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Common Identity & Address Documents */}
              {commonDocs.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-black text-[#0A0A0A] uppercase tracking-wider block">
                    Common Identity & Address Documents ({commonDocs.length}):
                  </span>
                  {commonDocs.map((doc, idx) => {
                    const docTitle = language === 'kn' ? doc.document_name_kn : doc.document_name_en;
                    const isChecked = !!checkedDocs[docTitle];

                    return (
                      <div
                        key={idx}
                        onClick={() => toggleDocCheck(docTitle)}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-start justify-between gap-3 ${
                          isChecked
                            ? 'border-[#86EFAC] bg-[#F0FDF4]'
                            : 'border-[#DED5C2] bg-white hover:bg-[#FAF5E8]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button type="button" className="mt-0.5 text-[#0A0A0A]">
                            {isChecked ? (
                              <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                            ) : (
                              <Square className="h-5 w-5 text-[#64748B]" />
                            )}
                          </button>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-bold ${isChecked ? 'line-through text-[#64748B]' : 'text-[#0A0A0A]'}`}>
                                {docTitle}
                              </span>
                              {doc.is_mandatory && (
                                <Badge variant="outline" className="text-[10px] py-0 border-[#DC2626] text-[#DC2626]">
                                  Mandatory
                                </Badge>
                              )}
                            </div>
                            {doc.issuance_authority && (
                              <span className="block text-xs text-[#475569] mt-0.5 font-medium">
                                Authority: {doc.issuance_authority}
                              </span>
                            )}
                          </div>
                        </div>

                        {doc.issuance_portal_url && (
                          <a
                            href={doc.issuance_portal_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs text-[#1A3A3A] hover:underline flex items-center gap-1 font-extrabold flex-shrink-0"
                          >
                            <span>Procure Online</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Scheme-Specific Documents */}
              {specificDocs.length > 0 && (
                <div className="space-y-3 pt-4 border-t-2 border-[#DED5C2]">
                  <span className="text-xs font-black text-[#0A0A0A] uppercase tracking-wider block">
                    Scheme-Specific Statutory Documents ({specificDocs.length}):
                  </span>
                  {specificDocs.map((doc, idx) => {
                    const docTitle = language === 'kn' ? doc.document_name_kn : doc.document_name_en;
                    const isChecked = !!checkedDocs[docTitle];

                    return (
                      <div
                        key={idx}
                        onClick={() => toggleDocCheck(docTitle)}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-start justify-between gap-3 ${
                          isChecked
                            ? 'border-[#86EFAC] bg-[#F0FDF4]'
                            : 'border-[#DED5C2] bg-white hover:bg-[#FAF5E8]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button type="button" className="mt-0.5 text-[#0A0A0A]">
                            {isChecked ? (
                              <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                            ) : (
                              <Square className="h-5 w-5 text-[#64748B]" />
                            )}
                          </button>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-bold ${isChecked ? 'line-through text-[#64748B]' : 'text-[#0A0A0A]'}`}>
                                {docTitle}
                              </span>
                              {doc.is_mandatory && (
                                <Badge variant="outline" className="text-[10px] py-0 border-[#DC2626] text-[#DC2626]">
                                  Mandatory
                                </Badge>
                              )}
                            </div>
                            {doc.issuance_authority && (
                              <span className="block text-xs text-[#475569] mt-0.5 font-medium">
                                Authority: {doc.issuance_authority}
                              </span>
                            )}
                          </div>
                        </div>

                        {doc.issuance_portal_url && (
                          <a
                            href={doc.issuance_portal_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs text-[#1A3A3A] hover:underline flex items-center gap-1 font-extrabold flex-shrink-0"
                          >
                            <span>Procure Online</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Start Application Tracker CTA */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t-2 border-[#DED5C2]">
                <span className="text-xs text-[#475569] font-medium">
                  Add this scheme to your dashboard to track checklist progress and official application deadlines.
                </span>
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleStartTracker}
                  className="bg-[#17365D] hover:bg-[#0F294A] text-white font-extrabold flex-shrink-0"
                >
                  <FileCheck2 className="h-4 w-4 mr-1.5 text-[#EABF49]" />
                  <span>Start Application Tracker</span>
                </Button>
              </div>

            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. Steps Tab */}
        <TabsContent value="steps">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {language === 'kn' ? 'ಹಂತ-ಹಂತದ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮಾರ್ಗದರ್ಶಿ' : 'Step-by-Step Official Application Procedure'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#DED5C2]">
                {translation?.application_steps?.map((step) => (
                  <div key={step.step_number} className="relative flex items-start gap-4 pl-8">
                    <span className="absolute left-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0A0A] text-white font-bold text-xs ring-4 ring-[#FFFAF0]">
                      {step.step_number}
                    </span>
                    <div className="bg-[#FAF5E8] p-4 rounded-xl border-2 border-[#DED5C2] w-full text-left">
                      <h5 className="font-extrabold text-[#0A0A0A] text-sm">
                        {step.title}
                      </h5>
                      <p className="mt-1 text-xs text-[#1E293B] leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t-2 border-[#DED5C2] flex justify-end">
                <a
                  href={scheme.official_portal_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="md" className="bg-[#1A3A3A] hover:bg-[#0A1A1A] text-white font-extrabold">
                    <span>{language === 'kn' ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' : 'Proceed to Official Portal to Apply'}</span>
                    <ExternalLink className="h-4 w-4 ml-1.5" />
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 5. FAQs Tab */}
        <TabsContent value="faqs">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {language === 'kn' ? 'ಈ ಯೋಜನೆಗೆ ಸಂಬಂಧಿಸಿದ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೋತ್ತರಗಳು' : 'Frequently Asked Questions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {translation?.faqs?.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl border-2 border-[#DED5C2] bg-[#FAF5E8] text-left">
                  <h5 className="font-extrabold text-[#0A0A0A] text-sm mb-1">
                    {faq.question}
                  </h5>
                  <p className="text-xs text-[#1E293B] leading-relaxed font-medium">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
