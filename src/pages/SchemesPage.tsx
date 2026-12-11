import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Scheme, SchemeCategory, SchemeLevel, CitizenProfile } from '@/types';
import { getSchemes, getInitialSchemes, getSavedSchemeIds, toggleSaveScheme } from '@/lib/schemeService';
import { evaluateEligibility } from '@/lib/eligibilityEngine';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/Dialog';
import { useToast } from '@/components/ui/Toast';
import { 
  Search, 
  ExternalLink, 
  Filter, 
  RotateCcw,
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Bookmark,
  Sparkles,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  FileCheck2,
  ShieldCheck,
  Users,
  Landmark,
  Building,
  Scale,
  X,
  Check
} from 'lucide-react';
import { SchemeComparatorModal } from '@/components/schemes/SchemeComparatorModal';

export function SchemesPage() {
  const { language, t } = useLanguage();
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL Query Parameters
  const currentQuery = searchParams.get('q') || '';
  const currentCategory = (searchParams.get('category') || 'all') as SchemeCategory | 'all';
  const currentLevel = (searchParams.get('level') || 'all') as SchemeLevel | 'all';
  const currentSector = (searchParams.get('sector') || 'all') as 'all' | 'Government' | 'Private_CSR';
  const currentBenefit = searchParams.get('benefit') || 'all';
  const currentBeneficiary = searchParams.get('beneficiary') || 'all';
  const currentEligibility = searchParams.get('eligibility') || 'all';
  const currentSort = (searchParams.get('sort') || 'relevance') as 'relevance' | 'recently_verified';

  const [searchInput, setSearchInput] = useState(currentQuery);
  const [schemes, setSchemes] = useState<Scheme[]>(() =>
    getInitialSchemes({
      query: currentQuery,
      category: currentCategory,
      level: currentLevel,
      sector_type: currentSector,
      benefit_type: currentBenefit,
      sort: currentSort,
    })
  );
  const [savedIds, setSavedIds] = useState<string[]>(() => getSavedSchemeIds(user?.id));

  // Quick Eligibility Check state (collapsible bar)
  const [isQuickFilterOpen, setIsQuickFilterOpen] = useState(false);
  const [quickProfile, setQuickProfile] = useState<Partial<CitizenProfile>>({
    state: profile?.state || 'Karnataka',
    gender: profile?.gender || 'female',
    occupation: profile?.occupation || 'Farmer',
    ration_card_type: profile?.ration_card_type || 'BPL',
    annual_income: profile?.annual_income || 120000,
    is_farmer: profile?.is_farmer ?? true,
    is_woman_head: profile?.is_woman_head ?? true,
    is_student: profile?.is_student ?? false,
    social_category: profile?.social_category || 'OBC',
  });

  // Modal breakdown state
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState<Scheme | null>(null);

  // Side-by-side Scheme Comparator state (2 to 3 schemes across Govt & Private/CSR)
  const [compareSchemes, setCompareSchemes] = useState<Scheme[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareLimitWarning, setCompareLimitWarning] = useState(false);

  const handleToggleCompare = (targetScheme: Scheme) => {
    setCompareSchemes((prev) => {
      const exists = prev.some((s) => s.id === targetScheme.id);
      if (exists) {
        setCompareLimitWarning(false);
        return prev.filter((s) => s.id !== targetScheme.id);
      }
      if (prev.length >= 3) {
        setCompareLimitWarning(true);
        return prev;
      }
      setCompareLimitWarning(false);
      return [...prev, targetScheme];
    });
  };

  // Sync quickProfile when auth profile changes
  useEffect(() => {
    if (profile) {
      setQuickProfile((prev) => ({
        ...prev,
        ...profile,
      }));
    }
  }, [profile]);

  // Synchronous + background sync load
  useEffect(() => {
    // Instantly update from local catalog (0ms latency, zero buffering)
    const local = getInitialSchemes({
      query: currentQuery,
      category: currentCategory,
      level: currentLevel,
      sector_type: currentSector,
      benefit_type: currentBenefit,
      sort: currentSort,
    });
    setSchemes(local);

    let isMounted = true;
    getSchemes({
      query: currentQuery,
      category: currentCategory,
      level: currentLevel,
      sector_type: currentSector,
      benefit_type: currentBenefit,
      sort: currentSort,
    }).then((data) => {
      if (isMounted && data && data.length > 0) {
        setSchemes(data);
      }
    }).catch(() => {
      // local fallback already populated
    });

    setSavedIds(getSavedSchemeIds(user?.id));

    return () => {
      isMounted = false;
    };
  }, [currentQuery, currentCategory, currentLevel, currentSector, currentBenefit, currentSort, user?.id]);

  const categories: Array<{ id: SchemeCategory | 'all'; label: string }> = [
    { id: 'all', label: language === 'kn' ? 'ಎಲ್ಲ ವಿಭಾಗಗಳು' : 'All Categories' },
    { id: 'women_child', label: t('cat.women_child') },
    { id: 'agriculture', label: t('cat.agriculture') },
    { id: 'education', label: t('cat.education') },
    { id: 'employment', label: t('cat.employment') },
    { id: 'healthcare', label: t('cat.healthcare') },
    { id: 'housing', label: t('cat.housing') },
    { id: 'social_welfare', label: t('cat.social_welfare') },
  ];

  const levels: Array<{ id: SchemeLevel | 'all'; label: string }> = [
    { id: 'all', label: language === 'kn' ? 'ಎಲ್ಲ ಮಟ್ಟಗಳು' : 'All Levels' },
    { id: 'karnataka', label: language === 'kn' ? 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ' : 'Karnataka State' },
    { id: 'central', label: language === 'kn' ? 'ಕೇಂದ್ರ ಸರ್ಕಾರ' : 'Central Govt' },
  ];

  const beneficiaries = [
    { id: 'all', label: language === 'kn' ? 'ಎಲ್ಲ ಫಲಾನುಭವಿಗಳು' : 'All Beneficiaries' },
    { id: 'women', label: language === 'kn' ? 'ಮಹಿಳೆಯರು' : 'Women' },
    { id: 'farmers', label: language === 'kn' ? 'ರೈತರು' : 'Farmers' },
    { id: 'students', label: language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿಗಳು' : 'Students' },
    { id: 'youth', label: language === 'kn' ? 'ಯುವಜನತೆ / ನಿರುದ್ಯೋಗಿಗಳು' : 'Youth / Job Seekers' },
    { id: 'seniors', label: language === 'kn' ? 'ಹಿರಿಯ ನಾಗರಿಕರು' : 'Senior Citizens' },
  ];

  const sectorTabs = [
    {
      id: 'all' as const,
      label: language === 'kn' ? 'ಎಲ್ಲ ಕಾರ್ಯಕ್ರಮಗಳು (೫೧)' : 'All Programs (51)',
      icon: <Sparkles className="h-4 w-4" />
    },
    {
      id: 'Government' as const,
      label: language === 'kn' ? '🏛️ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು (ಕೇಂದ್ರ & ರಾಜ್ಯ)' : '🏛️ Government Schemes (Central & State)',
      icon: <Landmark className="h-4 w-4" />
    },
    {
      id: 'Private_CSR' as const,
      label: language === 'kn' ? '🏢 ಖಾಸಗಿ & ಸಿಎಸ್‌ಆರ್ ಅನುದಾನಗಳು' : '🏢 Private, CSR & Foundation Grants',
      icon: <Building className="h-4 w-4" />
    }
  ];

  const benefitTypes = [
    { id: 'all', label: language === 'kn' ? 'ಎಲ್ಲ ಸೌಲಭ್ಯಗಳು' : 'All Benefits' },
    { id: 'dbt', label: language === 'kn' ? 'ನೇರ ನಗದು / ಡಿಬಿಟಿ' : 'Direct Cash / DBT' },
    { id: 'scholarship', label: language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು' : 'Scholarships' },
    { id: 'loan', label: language === 'kn' ? 'ರಿಯಾಯಿತಿ ಸಾಲಗಳು' : 'Subsidized Loans' },
    { id: 'healthcare', label: language === 'kn' ? 'ಆರೋಗ್ಯ ಚಿಕಿತ್ಸೆ' : 'Healthcare' },
    { id: 'housing_solar', label: language === 'kn' ? 'ವಸತಿ & ಸೌರಶಕ್ತಿ' : 'Housing & Solar' },
    { id: 'startup_skill', label: language === 'kn' ? 'ನವೋದ್ಯಮ & ಕೌಶಲ್ಯ' : 'Startups & Skilling' },
    { id: 'pension', label: language === 'kn' ? 'ಪಿಂಚಣಿ' : 'Pensions' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      params.set('q', searchInput.trim());
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value === 'all' || !value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setSearchParams(params);
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const handleToggleSave = (schemeId: string, schemeTitle: string) => {
    const isSaved = toggleSaveScheme(schemeId, user?.id);
    setSavedIds(getSavedSchemeIds(user?.id));
    toast({
      type: 'success',
      title: isSaved 
        ? (language === 'kn' ? 'ಯೋಜನೆಯನ್ನು ಉಳಿಸಲಾಗಿದೆ' : 'Scheme Saved!') 
        : (language === 'kn' ? 'ಯೋಜನೆಯನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ' : 'Scheme Removed'),
      description: isSaved 
        ? `${schemeTitle} is added to your dashboard checklist.` 
        : `${schemeTitle} removed from saved list.`,
    });
  };

  // Evaluate schemes against current quickProfile
  const evaluatedSchemes = useMemo(() => {
    return schemes.map((scheme) => {
      const evaluation = evaluateEligibility(scheme, quickProfile);
      return { scheme, evaluation };
    });
  }, [schemes, quickProfile]);

  // Apply beneficiary & eligibility client-side filters
  const filteredSchemes = useMemo(() => {
    return evaluatedSchemes.filter(({ scheme, evaluation }) => {
      // Beneficiary filter
      if (currentBeneficiary !== 'all') {
        const titleEn = scheme.translations?.en.title.toLowerCase() || '';
        const titleKn = scheme.translations?.kn.title.toLowerCase() || '';
        const cat = scheme.category;

        if (currentBeneficiary === 'women' && cat !== 'women_child' && !titleEn.includes('women') && !titleEn.includes('lakshmi') && !titleEn.includes('shakti') && !titleKn.includes('ಮಹಿಳೆ')) {
          return false;
        }
        if (currentBeneficiary === 'farmers' && cat !== 'agriculture' && !titleEn.includes('farmer') && !titleEn.includes('kisan') && !titleKn.includes('ರೈತ')) {
          return false;
        }
        if (currentBeneficiary === 'students' && cat !== 'education' && !titleEn.includes('student') && !titleEn.includes('scholarship') && !titleKn.includes('ವಿದ್ಯಾರ್ಥಿ')) {
          return false;
        }
        if (currentBeneficiary === 'youth' && cat !== 'employment' && !titleEn.includes('youth') && !titleEn.includes('nidhi') && !titleKn.includes('ಯುವ')) {
          return false;
        }
        if (currentBeneficiary === 'seniors' && !titleEn.includes('senior') && !titleEn.includes('sandhya') && !titleKn.includes('ಹಿರಿಯ')) {
          return false;
        }
      }

      // Eligibility status filter
      if (currentEligibility === 'potentially_eligible' && evaluation.status !== 'Potentially Eligible') {
        return false;
      }
      if (currentEligibility === 'more_info' && evaluation.status !== 'More Information Required') {
        return false;
      }

      return true;
    });
  }, [evaluatedSchemes, currentBeneficiary, currentEligibility]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* 1. Header Banner */}
      <div className="border-b-2 border-[#DED5C2] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF5E8] border-2 border-[#DED5C2] text-xs font-black text-[#0A0A0A] mb-2 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
            <span>{language === 'kn' ? '೬೫+ ದೃಢೀಕೃತ ಯೋಜನೆಗಳು ಮತ್ತು ಸಿಎಸ್‌ಆರ್ ಅನುದಾನಗಳು' : '65+ Verified Schemes & Philanthropic Grants'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A]">
            {language === 'kn' ? 'ಸರ್ಕಾರಿ & ಸಿಎಸ್‌ಆರ್ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ಶೋಧಕ' : 'Welfare & CSR Program Explorer'}
          </h1>
          <p className="mt-1 text-sm sm:text-base text-[#1E293B] font-medium">
            {language === 'kn'
              ? 'ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಹಾಗೂ ಪ್ರಮುಖ ಪ್ರತಿಷ್ಠಾನಗಳ (CSR) ಅನುದಾನಗಳನ್ನು ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ಅನ್ವೇಷಿಸಿ.'
              : 'Explore verified Central & Karnataka welfare programs alongside leading CSR, philanthropic, and foundation grants.'}
          </p>
        </div>

        {/* Quick Check Toggle Button */}
        <Button
          variant="secondary"
          size="md"
          onClick={() => setIsQuickFilterOpen(!isQuickFilterOpen)}
          className="bg-[#FFE2C2] hover:bg-[#FED7AA] border-2 border-black/15 text-[#17365D] font-extrabold shadow-sm"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          <span>{language === 'kn' ? 'ತ್ವರಿತ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ' : 'Quick Eligibility Check'}</span>
          {isQuickFilterOpen ? <ChevronUp className="h-4 w-4 ml-1.5" /> : <ChevronDown className="h-4 w-4 ml-1.5" />}
        </Button>
      </div>

      {/* 2. Top-Level Sector Switcher Tab Bar */}
      <div className="bg-[#FAF5E8] p-2 rounded-2xl border-2 border-[#DED5C2] shadow-xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {sectorTabs.map((tab) => {
            const isActive = currentSector === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => updateParam('sector', tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#17365D] text-white shadow-xs'
                    : 'bg-[#FFFAF0] text-[#1E293B] hover:bg-[#F5EEDB] border border-[#DED5C2]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Collapsible Quick Eligibility Check Bar */}
      {isQuickFilterOpen && (
        <div className="p-6 rounded-3xl bg-[#FFE2C2] border-2 border-black/10 shadow-card animate-in fade-in slide-in-from-top-2 duration-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-black/10 pb-3">
            <div className="flex items-center gap-2 text-sm font-black text-[#17365D]">
              <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
              <span>{language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮಾನದಂಡಗಳನ್ನು ಬದಲಾಯಿಸಿ' : 'Live Interactive Eligibility Simulator'}</span>
            </div>
            <span className="text-xs text-[#17365D] font-bold">
              {language === 'kn' ? 'ಆಧಾರ್ ಅಗತ್ಯವಿಲ್ಲ • ೧೦೦% ಗೌಪ್ಯ' : 'Zero Aadhaar Required • Real-Time Rule Matching'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 text-xs">
            {/* Domicile State */}
            <div>
              <label className="block font-black text-[#17365D] uppercase mb-1">State</label>
              <select
                value={quickProfile.state || 'Karnataka'}
                onChange={(e) => setQuickProfile({ ...quickProfile, state: e.target.value })}
                className="w-full p-2.5 rounded-xl border-2 border-black/15 bg-white text-[#0A0A0A] font-bold"
              >
                <option value="Karnataka">Karnataka (ಕರ್ನಾಟಕ)</option>
                <option value="Other">Other State (ಇತರ ರಾಜ್ಯ)</option>
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="block font-black text-[#17365D] uppercase mb-1">Gender</label>
              <select
                value={quickProfile.gender || 'female'}
                onChange={(e) => setQuickProfile({ 
                  ...quickProfile, 
                  gender: e.target.value as any,
                  is_woman_head: e.target.value === 'female' ? true : quickProfile.is_woman_head 
                })}
                className="w-full p-2.5 rounded-xl border-2 border-black/15 bg-white text-[#0A0A0A] font-bold"
              >
                <option value="female">Female (ಮಹಿಳೆ)</option>
                <option value="male">Male (ಪುರುಷ)</option>
                <option value="transgender">Transgender (ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತ)</option>
              </select>
            </div>

            {/* Occupation */}
            <div>
              <label className="block font-black text-[#17365D] uppercase mb-1">Occupation</label>
              <select
                value={quickProfile.occupation || 'Farmer'}
                onChange={(e) => {
                  const occ = e.target.value;
                  setQuickProfile({
                    ...quickProfile,
                    occupation: occ,
                    is_farmer: occ === 'Farmer',
                    is_student: occ === 'Student',
                  });
                }}
                className="w-full p-2.5 rounded-xl border-2 border-black/15 bg-white text-[#0A0A0A] font-bold"
              >
                <option value="Farmer">Farmer (ರೈತ)</option>
                <option value="Student">Student (ವಿದ್ಯಾರ್ಥಿ)</option>
                <option value="Unemployed">Unemployed Graduate (ನಿರುದ್ಯೋಗಿ)</option>
                <option value="Artisan">Artisan / Craftsperson (ಕುಶಲಕರ್ಮಿ)</option>
                <option value="Self-Employed">Self-Employed (ಸ್ವಯಂ ಉದ್ಯೋಗಿ)</option>
              </select>
            </div>

            {/* Ration Card */}
            <div>
              <label className="block font-black text-[#17365D] uppercase mb-1">Ration Card</label>
              <select
                value={quickProfile.ration_card_type || 'BPL'}
                onChange={(e) => setQuickProfile({ ...quickProfile, ration_card_type: e.target.value as any })}
                className="w-full p-2.5 rounded-xl border-2 border-black/15 bg-white text-[#0A0A0A] font-bold"
              >
                <option value="BPL">BPL (ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗೆ)</option>
                <option value="AAY">AAY (ಅಂತ್ಯೋದಯ)</option>
                <option value="APL">APL (ಸಾಮಾನ್ಯ)</option>
                <option value="none">No Ration Card</option>
              </select>
            </div>

            {/* Annual Income */}
            <div>
              <label className="block font-black text-[#17365D] uppercase mb-1">Annual Income</label>
              <select
                value={quickProfile.annual_income || 120000}
                onChange={(e) => setQuickProfile({ ...quickProfile, annual_income: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl border-2 border-black/15 bg-white text-[#0A0A0A] font-bold"
              >
                <option value={40000}>Below ₹48,000 / yr</option>
                <option value={96000}>₹96,000 / yr</option>
                <option value={150000}>₹1,50,000 / yr</option>
                <option value={250000}>₹2,50,000 / yr</option>
                <option value={500000}>Above ₹5,00,000 / yr</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 3. Filter Controls Box */}
      <div className="bg-[#FAF5E8] p-6 rounded-2xl border-2 border-[#DED5C2] shadow-card space-y-5">
        
        {/* Search Bar + Reset */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2.5">
          <div className="flex-1">
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={language === 'kn' ? 'ಯೋಜನೆಯ ಹೆಸರು, ಇಲಾಖೆ, ಸೌಲಭ್ಯ ಅಥವಾ ಕೀವರ್ಡ್ ಮೂಲಕ ಹುಡುಕಿ...' : 'Search 65+ schemes by name, keyword, or benefits...'}
              icon={<Search className="h-4 w-4 text-[#1A3A3A]" />}
            />
          </div>
          <Button type="submit" variant="primary" size="md" className="bg-[#1A3A3A] hover:bg-[#0A1A1A] text-white font-extrabold px-6">
            {t('common.search')}
          </Button>
          {(currentQuery || currentCategory !== 'all' || currentLevel !== 'all' || currentSector !== 'all' || currentBenefit !== 'all' || currentBeneficiary !== 'all' || currentEligibility !== 'all') && (
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleResetFilters}
              title="Reset Filters"
              className="bg-[#FFFAF0] border-2 border-[#DED5C2] text-[#0A0A0A]"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </form>

        {/* Level Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t-2 border-[#DED5C2] text-xs">
          <span className="font-extrabold text-[#0A0A0A] mr-1 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5 text-[#1A3A3A]" />
            {t('common.level')}:
          </span>
          {levels.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => updateParam('level', lvl.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer shadow-2xs ${
                currentLevel === lvl.id
                  ? 'bg-[#0A0A0A] text-white shadow-xs'
                  : 'bg-[#FFFAF0] text-[#0A0A0A] hover:bg-[#F5F0E0] border-2 border-[#DED5C2]'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-extrabold text-[#0A0A0A] mr-1">
            {t('common.category')}:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateParam('category', cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer shadow-2xs ${
                currentCategory === cat.id
                  ? 'bg-[#EABF49] text-black border border-black/15 shadow-xs font-black'
                  : 'bg-[#FFFAF0] text-[#1E293B] hover:bg-[#F5F0E0] border-2 border-[#DED5C2]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Beneficiary & Eligibility Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#DED5C2] text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Benefit Type Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#0A0A0A] flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-[#1A3A3A]" />
                Benefit:
              </span>
              <select
                value={currentBenefit}
                onChange={(e) => updateParam('benefit', e.target.value)}
                className="p-1.5 rounded-lg border-2 border-[#DED5C2] bg-white text-[#0A0A0A] font-bold text-xs"
              >
                {benefitTypes.map((b) => (
                  <option key={b.id} value={b.id}>{b.label}</option>
                ))}
              </select>
            </div>

            {/* Beneficiary Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#0A0A0A] flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#1A3A3A]" />
                Target:
              </span>
              <select
                value={currentBeneficiary}
                onChange={(e) => updateParam('beneficiary', e.target.value)}
                className="p-1.5 rounded-lg border-2 border-[#DED5C2] bg-white text-[#0A0A0A] font-bold text-xs"
              >
                {beneficiaries.map((b) => (
                  <option key={b.id} value={b.id}>{b.label}</option>
                ))}
              </select>
            </div>

            {/* Eligibility Status Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#0A0A0A]">Eligibility:</span>
              <select
                value={currentEligibility}
                onChange={(e) => updateParam('eligibility', e.target.value)}
                className="p-1.5 rounded-lg border-2 border-[#DED5C2] bg-white text-[#0A0A0A] font-bold text-xs"
              >
                <option value="all">All Statuses</option>
                <option value="potentially_eligible">Potentially Eligible (ಹೊಂದಿಕೆಯಾಗುವ)</option>
                <option value="more_info">More Information Required</option>
              </select>
            </div>
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#0A0A0A]">Sort:</span>
            <select
              value={currentSort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="p-1.5 rounded-lg border-2 border-[#DED5C2] bg-white text-[#0A0A0A] font-bold text-xs"
            >
              <option value="relevance">Relevance</option>
              <option value="recently_verified">Recently Verified</option>
            </select>
          </div>
        </div>

      </div>

      {/* 4. Results Header */}
      <div className="flex items-center justify-between text-xs text-[#0A0A0A] font-bold">
        <span>
          {language === 'kn' 
            ? `${filteredSchemes.length} ಕಾರ್ಯಕ್ರಮಗಳು ಲಭ್ಯವಿವೆ (ಒಟ್ಟು ${schemes.length} ರಲ್ಲಿ)` 
            : `Showing ${filteredSchemes.length} of ${schemes.length} verified programs & grants`}
        </span>
        <span className="text-xs text-[#1A3A3A] font-black bg-[#EABF49]/20 px-3 py-1 rounded-full border border-[#EABF49]">
          {currentSector === 'Private_CSR' 
            ? (language === 'kn' ? 'ಸಿಎಸ್‌ಆರ್ & ಪ್ರತಿಷ್ಠಾನಗಳ ನೆರವು' : 'CSR & Foundation Grants')
            : currentSector === 'Government'
            ? (language === 'kn' ? 'ದೃಢೀಕೃತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' : 'Verified Government Schemes')
            : (language === 'kn' ? 'ಸರ್ಕಾರಿ & ಸಿಎಸ್‌ಆರ್ ವೇದಿಕೆ' : 'Govt & CSR Registry')}
        </span>
      </div>

      {/* 5. Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="text-center py-16 bg-[#FAF5E8] rounded-2xl border-2 border-[#DED5C2] p-8 shadow-card">
          <p className="text-base font-extrabold text-[#0A0A0A]">
            {language === 'kn' ? 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No schemes match your criteria'}
          </p>
          <p className="text-xs text-[#334155] font-medium mt-1">
            {language === 'kn' ? 'ದಯವಿಟ್ಟು ಬೇರೆ ಕೀವರ್ಡ್ ಅಥವಾ ಫಿಲ್ಟರ್ ಬಳಸಿ.' : 'Try adjusting your search terms or clearing filters.'}
          </p>
          <Button variant="secondary" size="sm" onClick={handleResetFilters} className="mt-4 font-bold bg-[#FFFAF0] border-2 border-[#DED5C2] text-[#0A0A0A]">
            {language === 'kn' ? 'ಎಲ್ಲ ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ' : 'Clear All Filters'}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchemes.map(({ scheme, evaluation }) => {
            const translation = scheme.translations?.[language] || scheme.translations?.en;
            const isKarnataka = scheme.level === 'karnataka';
            const isSaved = savedIds.includes(scheme.id);
            const isCSR = scheme.sector_type === 'Private_CSR';

            // Left border stripe based on sector & jurisdiction
            const borderStripe = isCSR
              ? 'border-l-4 border-l-indigo-600'
              : isKarnataka
              ? 'border-l-4 border-l-amber-500'
              : 'border-l-4 border-l-[#17365D]';

            const statusDotColor =
              evaluation.status === 'Potentially Eligible'
                ? 'bg-emerald-500'
                : evaluation.status === 'More Information Required'
                ? 'bg-amber-500'
                : 'bg-slate-400';

            return (
              <div
                key={scheme.id}
                className={`rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between overflow-hidden shadow-2xs group text-left ${borderStripe}`}
              >
                {/* ZONE 1: Top Meta Bar */}
                <div className="p-4 pb-2 border-b border-slate-100/80 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold truncate max-w-[200px]" title={scheme.sponsoring_agency}>
                      {scheme.sponsoring_agency}
                    </span>
                    {isCSR ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1 shrink-0">
                        <Building className="h-3 w-3" />
                        <span>CSR Grant</span>
                      </span>
                    ) : (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${
                          isKarnataka
                            ? 'bg-amber-50 text-amber-900 border-amber-200'
                            : 'bg-slate-100 text-slate-800 border-slate-200'
                        }`}
                      >
                        {isKarnataka ? 'KA .gov.in' : 'Central .gov.in'}
                      </span>
                    )}
                  </div>

                  {/* Status Badge with Live Status Dot & Bookmark */}
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        evaluation.status === 'Potentially Eligible'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : evaluation.status === 'More Information Required'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${statusDotColor}`} />
                      <span>{evaluation.status}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleCompare(scheme)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer ${
                          compareSchemes.some((s) => s.id === scheme.id)
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                        title={
                          compareSchemes.some((s) => s.id === scheme.id)
                            ? 'Remove from comparison'
                            : 'Add to side-by-side comparison (up to 3)'
                        }
                      >
                        {compareSchemes.some((s) => s.id === scheme.id) ? (
                          <Check className="h-3 w-3 text-amber-400" />
                        ) : (
                          <Scale className="h-3 w-3 text-slate-500" />
                        )}
                        <span>{language === 'kn' ? 'ಹೋಲಿಸಿ' : 'Compare'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleSave(scheme.id, translation?.title || scheme.slug)}
                        className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-amber-100 text-amber-900 border-amber-300'
                            : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-700'
                        }`}
                        title={isSaved ? 'Saved to Dashboard' : 'Save Scheme'}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-600 text-amber-600' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* ZONE 2: Core Value Block */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                      <Link to={`/schemes/${scheme.slug}`}>
                        {translation?.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-500 font-normal line-clamp-2 mt-1.5 leading-relaxed">
                      {translation?.short_description}
                    </p>
                  </div>

                  {/* Dedicated Financial Benefit Callout Box */}
                  <div className="bg-slate-50 border border-slate-200/90 rounded-lg px-3.5 py-2.5 font-mono tabular-nums text-xs font-bold text-slate-900 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                      Benefit Value:
                    </span>
                    <span className="text-teal-900 font-bold truncate max-w-[210px] text-right" title={scheme.benefit_amount_desc}>
                      {scheme.benefit_amount_desc}
                    </span>
                  </div>
                </div>

                {/* ZONE 3: Action Footer */}
                <div className="px-4 py-3 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                    <CalendarCheck className="h-3 w-3 text-emerald-600" />
                    Audited 2026-27
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="text-xs h-8 px-2.5 font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg"
                      onClick={() => setSelectedSchemeForModal(scheme)}
                    >
                      Check Rule
                    </Button>
                    <Link to={`/schemes/${scheme.slug}`}>
                      <Button variant="primary" size="sm" className="text-xs h-8 px-3 font-bold bg-slate-900 text-white hover:bg-slate-800 rounded-lg">
                        Details →
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 6. Interactive Eligibility Breakdown Modal */}
      {selectedSchemeForModal && (
        <Dialog open={!!selectedSchemeForModal} onOpenChange={() => setSelectedSchemeForModal(null)}>
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#EABF49] text-black">
                {selectedSchemeForModal.level.toUpperCase()}
              </span>
              <span className="text-xs text-[#475569] font-bold">
                {selectedSchemeForModal.category.replace('_', ' ')}
              </span>
            </div>
            <DialogTitle className="text-xl font-extrabold text-[#0A0A0A]">
              {selectedSchemeForModal.translations?.[language]?.title || selectedSchemeForModal.translations?.en.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#1E293B] font-medium">
              Deterministic rule evaluation based on current profile parameters.
            </DialogDescription>
          </DialogHeader>

          {(() => {
            const ev = evaluateEligibility(selectedSchemeForModal, quickProfile);
            return (
              <div className="space-y-4 text-xs text-left max-h-[60vh] overflow-y-auto pr-1">
                {/* Status Bar */}
                <div
                  className={`p-3.5 rounded-xl border flex items-center gap-2.5 font-bold ${
                    ev.status === 'Potentially Eligible'
                      ? 'bg-[#DCFCE7] text-[#14532D] border-[#86EFAC]'
                      : ev.status === 'More Information Required'
                      ? 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]'
                      : 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]'
                  }`}
                >
                  {ev.status === 'Potentially Eligible' && <CheckCircle2 className="h-5 w-5 text-[#16A34A] flex-shrink-0" />}
                  {ev.status === 'More Information Required' && <AlertCircle className="h-5 w-5 text-[#D97706] flex-shrink-0" />}
                  {ev.status === 'Criteria Not Matched' && <XCircle className="h-5 w-5 text-[#DC2626] flex-shrink-0" />}
                  <div>
                    <span className="font-extrabold text-sm block">{ev.status}</span>
                    <span className="text-[11px] font-normal">
                      {ev.status === 'Potentially Eligible'
                        ? 'All mandatory profile criteria are met. Proceed to official portal.'
                        : ev.status === 'More Information Required'
                        ? 'Some profile attributes are missing. You can still apply directly.'
                        : 'Your profile does not currently fulfill one or more mandatory statutory rules.'}
                    </span>
                  </div>
                </div>

                {/* Matched Rules */}
                {ev.matchedRules.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-extrabold text-[#0A0A0A] block uppercase tracking-wider text-[11px]">
                      Matched Statutory Rules ({ev.matchedRules.length}):
                    </span>
                    {ev.matchedRules.map((r, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#FAF5E8] border border-[#DED5C2] flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#0A0A0A]">{r.rule_name}</span>
                          <p className="text-[#334155] text-[11px] mt-0.5">
                            {language === 'kn' ? r.description_kn : r.description_en}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Unmatched Rules */}
                {ev.unmatchedRules.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-extrabold text-[#DC2626] block uppercase tracking-wider text-[11px]">
                      Unmatched Criteria ({ev.unmatchedRules.length}):
                    </span>
                    {ev.unmatchedRules.map((r, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#FFF5F5] border border-[#FCA5A5] flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#991B1B]">{r.rule_name}</span>
                          <p className="text-[#7F1D1D] text-[11px] mt-0.5">
                            {language === 'kn' ? r.description_kn : r.description_en}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Missing Fields */}
                {ev.missingFields.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-extrabold text-[#D97706] block uppercase tracking-wider text-[11px]">
                      Missing Profile Information ({ev.missingFields.length}):
                    </span>
                    <div className="p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] space-y-1">
                      <p className="font-semibold text-[11px]">
                        The following fields need to be specified in your profile to conclude automated matching:
                      </p>
                      <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                        {ev.missingFields.map((m, idx) => (
                          <li key={idx} className="font-bold">
                            {language === 'kn' ? m.label_kn : m.label_en}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Verification Notes */}
                {ev.verificationNotes.length > 0 && (
                  <div className="p-3 rounded-lg bg-[#FAF5E8] border border-[#DED5C2] text-[#334155] space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-[#0A0A0A]">
                      <FileCheck2 className="h-4 w-4 text-[#1A3A3A]" />
                      <span>Official Verification Notes:</span>
                    </div>
                    {ev.verificationNotes.map((note, idx) => (
                      <p key={idx} className="text-[11px] leading-relaxed">
                        • {note}
                      </p>
                    ))}
                  </div>
                )}

                {/* Modal Footer Actions */}
                <div className="pt-3 border-t-2 border-[#DED5C2] flex items-center justify-between gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedSchemeForModal(null)}
                    className="bg-[#FAF5E8] border-2 border-[#DED5C2] text-[#0A0A0A]"
                  >
                    Close
                  </Button>
                  <a
                    href={selectedSchemeForModal.official_portal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button variant="primary" size="sm" className="w-full bg-[#1A3A3A] hover:bg-[#0A1A1A] text-white font-extrabold">
                      <span>Apply on Official Portal (.gov.in)</span>
                      <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
                    </Button>
                  </a>
                </div>
              </div>
            );
          })()}
        </Dialog>
      )}

      {/* Sticky Bottom Comparison Bar */}
      {compareSchemes.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl bg-slate-900 text-white rounded-xl border border-slate-700 shadow-2xl px-4 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 shrink-0">
                <Scale className="h-3.5 w-3.5" />
                <span>{language === 'kn' ? 'ಹೋಲಿಕೆ ಪಟ್ಟಿ' : 'Compare'}</span>
                <span className="font-mono text-slate-300">({compareSchemes.length}/3)</span>
              </span>

              {compareSchemes.map((item) => {
                const tr = item.translations?.[language] || item.translations?.en;
                return (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs font-medium text-slate-100 max-w-[200px]"
                  >
                    <span className="truncate">{tr?.title || item.slug}</span>
                    <button
                      type="button"
                      onClick={() => handleToggleCompare(item)}
                      className="p-0.5 rounded hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer shrink-0"
                      aria-label={`Remove ${tr?.title || item.slug}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                );
              })}

              {compareLimitWarning && (
                <span className="text-[11px] font-medium text-amber-300">
                  {language === 'kn' ? 'ಗರಿಷ್ಠ 3 ಯೋಜನೆಗಳು ಮಾತ್ರ' : 'Max 3 schemes selected'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0 justify-end">
              <button
                type="button"
                onClick={() => {
                  setCompareSchemes([]);
                  setCompareLimitWarning(false);
                }}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {language === 'kn' ? 'ತೆರವುಗೊಳಿಸಿ' : 'Clear'}
              </button>
              <Button
                variant="primary"
                size="sm"
                disabled={compareSchemes.length < 2}
                onClick={() => setIsCompareModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 h-8 rounded-md disabled:opacity-50"
              >
                {language === 'kn'
                  ? `ಆಯ್ಕೆಗಳನ್ನು ಹೋಲಿಸಿ (${compareSchemes.length}/3)`
                  : `Compare Selected (${compareSchemes.length}/3)`}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Scheme Comparator Modal */}
      <SchemeComparatorModal
        open={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        schemes={compareSchemes}
        profile={profile || null}
        language={language}
        onRemoveScheme={(schemeId) => {
          setCompareLimitWarning(false);
          setCompareSchemes((prev) => prev.filter((s) => s.id !== schemeId));
        }}
      />

    </div>
  );
}
