import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { MOCK_SCHEMES } from '@/data/mockSchemes';
import { 
  getSavedSchemeIds, 
  getApplicationTracking, 
  getDocumentChecklist 
} from '@/lib/schemeService';
import { Scheme, ApplicationTrackingItem } from '@/types';
import { evaluateEligibility } from '@/lib/eligibilityEngine';
import { DocumentChecklistWidget } from '@/components/dashboard/DocumentChecklistWidget';
import { ApplicationTrackerWidget } from '@/components/dashboard/ApplicationTrackerWidget';
import { ProfileEditor } from '@/components/dashboard/ProfileEditor';
import { GramaOnePrintSlip } from '@/components/dashboard/GramaOnePrintSlip';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { 
  Bookmark, 
  FileCheck2, 
  ShieldCheck, 
  Plus, 
  Clock, 
  Sparkles, 
  UserCheck, 
  ListChecks, 
  User, 
  LayoutDashboard,
  Printer
} from 'lucide-react';

export function DashboardPage() {
  const { language, t } = useLanguage();
  const { user, profile, isAuthenticated, demoLogin } = useAuth();

  const [activeTab, setActiveTab] = useState<'overview' | 'checklist' | 'tracker' | 'profile'>('overview');
  const [savedSchemeIds, setSavedSchemeIds] = useState<string[]>([]);
  const [trackedApps, setTrackedApps] = useState<ApplicationTrackingItem[]>([]);
  const [refreshTick, setRefreshTick] = useState(0);
  const [printScheme, setPrintScheme] = useState<Scheme | null>(null);

  // Sync saved schemes and tracking from storage on load and tick
  useEffect(() => {
    const ids = getSavedSchemeIds(user?.id);
    setSavedSchemeIds(ids);

    const apps = getApplicationTracking(user?.id);
    setTrackedApps(apps);
  }, [user, refreshTick]);

  const handleRefresh = () => {
    setRefreshTick((t) => t + 1);
  };

  const savedSchemes: Scheme[] = useMemo(() => {
    return MOCK_SCHEMES.filter(s => savedSchemeIds.includes(s.id));
  }, [savedSchemeIds]);

  // Document Readiness Calculation
  const docStats = useMemo(() => {
    let totalDocs = 0;
    let readyDocs = 0;

    savedSchemes.forEach(scheme => {
      const docs = scheme.documents || [];
      totalDocs += docs.length;
      const checklist = getDocumentChecklist(scheme.id, user?.id);
      docs.forEach(d => {
        if (checklist[d.document_name_en]) {
          readyDocs += 1;
        }
      });
    });

    const percent = totalDocs > 0 ? Math.round((readyDocs / totalDocs) * 100) : 100;
    return { totalDocs, readyDocs, percent };
  }, [savedSchemes, user?.id, refreshTick]);

  // Eligibility Count across all 51 schemes with current profile
  const matchCount = useMemo(() => {
    if (!profile) return 0;
    return MOCK_SCHEMES.filter(scheme => {
      const ev = evaluateEligibility(scheme, profile);
      return ev.status === 'Potentially Eligible';
    }).length;
  }, [profile]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left print:max-w-none print:p-0">
      <div className="print:hidden space-y-6">
      
      {/* Anonymous Guest Alert */}
      {!isAuthenticated && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <Sparkles className="h-5 w-5 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <h3 className="font-bold text-amber-900 text-sm">
                {language === 'kn' ? 'ನೀವು ಅತಿಥಿಯಾಗಿ ವೀಕ್ಷಿಸುತ್ತಿದ್ದೀರಿ' : 'You are viewing as an Anonymous Guest'}
              </h3>
              <p className="text-xs text-amber-800 mt-0.5">
                {language === 'kn'
                  ? 'ಯೋಜನೆಗಳನ್ನು ಉಳಿಸಲು, ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ಅರ್ಜಿಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಡೆಮೊ ಖಾತೆ ಬಳಸಿ ಅಥವಾ ಲಾಗಿನ್ ಆಗಿ.'
                  : 'To persist saved schemes and manage document readiness across sessions, launch the one-click Demo Session or Sign In.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={demoLogin}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg cursor-pointer whitespace-nowrap shadow-2xs"
            >
              <UserCheck className="h-3.5 w-3.5 mr-1 text-amber-400" />
              {language === 'kn' ? 'ಡೆಮೊ ನಾಗರಿಕ ಪ್ರವೇಶ' : 'Try Demo Citizen'}
            </Button>
            <Link to="/auth">
              <Button
                variant="secondary"
                size="sm"
                className="bg-white border border-slate-300 text-slate-800 font-semibold text-xs hover:bg-slate-50 rounded-lg"
              >
                {t('nav.login')}
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Dashboard Top Header */}
      <div className="border-b border-slate-200/80 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {language === 'kn' ? 'ನಾಗರಿಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Citizen Welfare Dashboard'}
            </h1>
            {user?.isDemo && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                Demo Citizen
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-normal">
            {language === 'kn'
              ? `ಸ್ವಾಗತ ${user ? user.full_name : 'ನಾಗರಿಕರೇ'}, ನಿಮ್ಮ ಉಳಿಸಿದ ಯೋಜನೆಗಳು, ದಾಖಲೆಗಳ ಸಿದ್ಧತೆ ಮತ್ತು ಅರ್ಜಿ ಟ್ರ್ಯಾಕರ್ ನಿರ್ವಹಿಸಿ.`
              : `Welcome ${user ? user.full_name : 'Citizen'}, manage saved schemes, track document checklist readiness, and monitor application milestones.`}
          </p>
        </div>

        <Link to="/schemes">
          <Button variant="primary" size="sm" className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg cursor-pointer shadow-2xs">
            <Plus className="h-3.5 w-3.5 mr-1.5 text-amber-400" />
            {language === 'kn' ? 'ಹೊಸ ಯೋಜನೆ ಸೇರಿಸಿ' : 'Explore All Schemes'}
          </Button>
        </Link>
      </div>

      {/* 4 Fintech-Grade KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Saved Schemes */}
        <div 
          onClick={() => setActiveTab('checklist')}
          className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              {language === 'kn' ? 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು' : 'Saved Bookmarks'}
            </span>
            <div className="p-1.5 rounded-md bg-amber-50 text-amber-700">
              <Bookmark className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-2 tabular-nums">{savedSchemes.length}</p>
          <span className="text-xs text-slate-500 font-medium mt-1 block truncate">
            {savedSchemes.length > 0 
              ? `${savedSchemes.length} programs in checklist` 
              : 'No saved schemes yet'}
          </span>
        </div>

        {/* Card 2: Document Readiness */}
        <div 
          onClick={() => setActiveTab('checklist')}
          className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              {language === 'kn' ? 'ದಾಖಲೆ ಸಿದ್ಧತೆ' : 'Doc Readiness'}
            </span>
            <div className="p-1.5 rounded-md bg-emerald-50 text-emerald-700">
              <FileCheck2 className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-2 tabular-nums">{docStats.percent}%</p>
          <div className="mt-1.5">
            <Progress value={docStats.percent} variant="teal" />
          </div>
          <span className="text-xs text-slate-500 font-medium mt-1 block">
            {docStats.readyDocs} / {docStats.totalDocs} documents verified
          </span>
        </div>

        {/* Card 3: Active Application Tracking */}
        <div 
          onClick={() => setActiveTab('tracker')}
          className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              {language === 'kn' ? 'ಅರ್ಜಿ ಟ್ರ್ಯಾಕಿಂಗ್' : 'Tracked Apps'}
            </span>
            <div className="p-1.5 rounded-md bg-blue-50 text-blue-700">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-2 tabular-nums">{trackedApps.length}</p>
          <span className="text-xs text-slate-500 font-medium mt-1 block">
            6-stage milestone tracker
          </span>
        </div>

        {/* Card 4: Match Impact */}
        <div 
          onClick={() => setActiveTab('profile')}
          className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              {language === 'kn' ? 'ಅರ್ಹತಾ ವ್ಯಾಪ್ತಿ' : 'Profile Match'}
            </span>
            <div className="p-1.5 rounded-md bg-indigo-50 text-indigo-700">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-2 tabular-nums">{matchCount} / 51</p>
          <span className="text-xs text-slate-500 font-medium mt-1 block">
            Potentially eligible schemes
          </span>
        </div>

      </div>

      {/* Segmented Navigation Tab Bar */}
      <div className="flex items-center gap-1 border-b border-slate-200 text-xs font-semibold overflow-x-auto pb-0">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 border-b-2 font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'overview'
              ? 'border-slate-900 text-slate-900 bg-slate-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <LayoutDashboard className="h-3.5 w-3.5" />
          <span>{language === 'kn' ? 'ಅವಲೋಕನ' : 'Saved Schemes'} ({savedSchemes.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-2.5 border-b-2 font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'checklist'
              ? 'border-slate-900 text-slate-900 bg-slate-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <ListChecks className="h-3.5 w-3.5" />
          <span>{language === 'kn' ? 'ದಾಖಲೆ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ' : 'Document Checklist'} ({docStats.readyDocs}/{docStats.totalDocs})</span>
        </button>

        <button
          onClick={() => setActiveTab('tracker')}
          className={`px-4 py-2.5 border-b-2 font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'tracker'
              ? 'border-slate-900 text-slate-900 bg-slate-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          <span>{language === 'kn' ? 'ಅರ್ಜಿ ಟ್ರ್ಯಾಕರ್' : 'Application Milestones'} ({trackedApps.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2.5 border-b-2 font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'profile'
              ? 'border-slate-900 text-slate-900 bg-slate-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          <span>{language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿ' : 'Citizen Profile'}</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div>
        {/* Tab 1: Overview & Saved Schemes */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {savedSchemes.length === 0 ? (
              <div className="text-center py-12 border border-slate-200 bg-white rounded-xl p-8">
                <Bookmark className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 text-base">
                  {language === 'kn' ? 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಉಳಿಸಲ್ಪಟ್ಟಿಲ್ಲ' : 'No Schemes Saved Yet'}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-5">
                  {language === 'kn'
                    ? 'ಯೋಜನೆಗಳ ಪಟ್ಟಿಯಿಂದ ನಿಮಗೆ ಆಸಕ್ತಿಯಿರುವ ಯೋಜನೆಗಳನ್ನು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿ ಇಲ್ಲಿ ದಾಖಲೆಗಳ ಸಿದ್ಧತೆಯನ್ನು ನಿರ್ವಹಿಸಿ.'
                    : 'Browse through our directory of 51+ welfare schemes and click the bookmark icon to start tracking prerequisites.'}
                </p>
                <Link to="/schemes">
                  <Button variant="primary" size="sm" className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg">
                    {language === 'kn' ? 'ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ' : 'Browse Scheme Directory →'}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedSchemes.map((scheme) => {
                  const translation = scheme.translations?.[language] || scheme.translations?.en;
                  const isCSR = scheme.sector_type === 'Private_CSR';
                  return (
                    <div
                      key={scheme.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between shadow-2xs hover:border-slate-300 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isCSR ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {isCSR ? 'CSR Grant' : scheme.level.toUpperCase()}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 uppercase">
                            {scheme.category}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-900 leading-snug line-clamp-1">
                          {translation?.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                          {translation?.short_description}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-teal-800 truncate">
                          {scheme.benefit_amount_desc}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setPrintScheme(scheme)}
                            className="text-xs h-7 px-2 font-semibold bg-slate-900 border border-slate-900 text-white hover:bg-slate-800 rounded gap-1"
                            title={language === 'kn' ? 'ಗ್ರಾಮ ಒನ್ ಸಿದ್ಧತಾ ಚೀಟಿ ಮುದ್ರಿಸಿ' : 'Print Grama One Readiness Slip'}
                            aria-label="Print Grama One Readiness Slip"
                          >
                            <Printer className="h-3 w-3 text-amber-400" />
                            <span>{language === 'kn' ? 'ಮುದ್ರಣ ಚೀಟಿ' : 'Print Slip'}</span>
                          </Button>
                          <Link to={`/schemes/${scheme.slug}`}>
                            <Button variant="secondary" size="sm" className="text-xs h-7 px-2 font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded">
                              View →
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tracked Applications Quick Print Strip */}
            {trackedApps.length > 0 && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {language === 'kn'
                        ? 'ಟ್ರ್ಯಾಕ್ ಮಾಡಿದ ಅರ್ಜಿಗಳು • ಗ್ರಾಮ ಒನ್ ಸಿದ್ಧತಾ ಚೀಟಿ'
                        : 'Tracked Applications • Grama One Readiness Slips'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {language === 'kn'
                        ? 'ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಕೊಂಡೊಯ್ಯಲು ಮುದ್ರಣ ಚೀಟಿ ಪಡೆಯಿರಿ'
                        : 'Print a Zero-PII document checklist and acknowledgement summary for your center visit'}
                    </p>
                  </div>
                </div>
                <div className="divide-y divide-slate-100">
                  {trackedApps.map((tracked) => {
                    const trackedScheme = MOCK_SCHEMES.find((s) => s.id === tracked.scheme_id);
                    if (!trackedScheme) return null;
                    const tr = trackedScheme.translations?.[language] || trackedScheme.translations?.en;
                    return (
                      <div
                        key={tracked.id}
                        className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {tr?.title || trackedScheme.slug}
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">
                            {tracked.acknowledgment_no
                              ? `Ref: ${tracked.acknowledgment_no}`
                              : `Stage: ${tracked.status.replace('_', ' ')}`}
                          </p>
                        </div>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setPrintScheme(trackedScheme)}
                          className="text-xs h-7 px-2.5 font-semibold bg-slate-900 border border-slate-900 text-white hover:bg-slate-800 rounded gap-1.5 shrink-0 self-start sm:self-auto"
                        >
                          <Printer className="h-3 w-3 text-amber-400" />
                          <span>
                            {language === 'kn'
                              ? 'ಗ್ರಾಮ ಒನ್ ಸಿದ್ಧತಾ ಚೀಟಿ ಮುದ್ರಿಸಿ'
                              : 'Print Grama One Readiness Slip'}
                          </span>
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Document Checklist Widget */}
        {activeTab === 'checklist' && (
          <DocumentChecklistWidget
            savedSchemes={savedSchemes}
            onChecklistChange={handleRefresh}
          />
        )}

        {/* Tab 3: Application Tracker Widget */}
        {activeTab === 'tracker' && (
          <ApplicationTrackerWidget
            trackedApps={trackedApps}
            allSchemes={MOCK_SCHEMES}
            onTrackerChange={handleRefresh}
            onPrintSlip={setPrintScheme}
          />
        )}

        {/* Tab 4: Profile Editor */}
        {activeTab === 'profile' && (
          <ProfileEditor allSchemes={MOCK_SCHEMES} />
        )}
      </div>

      </div>

      {/* Printable Grama One / Karnataka One Readiness Slip */}
      {printScheme && (
        <GramaOnePrintSlip
          scheme={printScheme}
          profile={profile}
          userId={user?.id}
          trackedItem={trackedApps.find((item) => item.scheme_id === printScheme.id)}
          language={language}
          onClose={() => setPrintScheme(null)}
        />
      )}
    </div>
  );
}
