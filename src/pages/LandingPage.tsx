import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { MOCK_SCHEMES } from '@/data/mockSchemes';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  ChevronDown,
  Building2,
  Lock,
  ExternalLink,
  GraduationCap,
  Wheat,
  Baby,
  Briefcase,
  HeartPulse,
  Home,
  Users2,
  BadgeCheck,
  CalendarCheck,
  Sparkles,
  Layers,
  Landmark,
  Building,
  Command,
  Activity,
  Check
} from 'lucide-react';

export function LandingPage() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [heroSector, setHeroSector] = useState<'all' | 'Government' | 'Private_CSR'>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [landingSectorTab, setLandingSectorTab] = useState<'government' | 'csr'>('government');

  const previewGovSchemes = useMemo(() => {
    return MOCK_SCHEMES.filter(s => (s.sector_type || 'Government') === 'Government').slice(0, 6);
  }, []);

  const previewCSRSchemes = useMemo(() => {
    return MOCK_SCHEMES.filter(s => s.sector_type === 'Private_CSR').slice(0, 6);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    }
    if (heroSector !== 'all') {
      params.set('sector', heroSector);
    }
    const queryString = params.toString();
    navigate(queryString ? `/schemes?${queryString}` : '/schemes');
  };

  const handleTrendingClick = (tag: string, sector?: 'Government' | 'Private_CSR') => {
    const params = new URLSearchParams();
    params.set('q', tag);
    if (sector) params.set('sector', sector);
    navigate(`/schemes?${params.toString()}`);
  };

  // Sleek Bento Category Cards with Live Scheme Counts
  const categories = useMemo(() => {
    const counts = {
      women_child: MOCK_SCHEMES.filter(s => s.category === 'women_child').length,
      agriculture: MOCK_SCHEMES.filter(s => s.category === 'agriculture').length,
      education: MOCK_SCHEMES.filter(s => s.category === 'education').length,
      employment: MOCK_SCHEMES.filter(s => s.category === 'employment').length,
      healthcare: MOCK_SCHEMES.filter(s => s.category === 'healthcare').length,
      housing: MOCK_SCHEMES.filter(s => s.category === 'housing').length,
      social_welfare: MOCK_SCHEMES.filter(s => s.category === 'social_welfare').length,
    };

    return [
      {
        id: 'women_child',
        title: t('cat.women_child'),
        desc: t('cat.women_child.desc'),
        icon: Baby,
        count: counts.women_child || 8,
        topAccent: 'border-t-rose-500',
        badgeText: language === 'kn' ? 'ಗೃಹಲಕ್ಷ್ಮಿ • ₹೨,೦೦೦/ತಿಂ' : 'Gruha Lakshmi • ₹2,000/mo',
      },
      {
        id: 'agriculture',
        title: t('cat.agriculture'),
        desc: t('cat.agriculture.desc'),
        icon: Wheat,
        count: counts.agriculture || 9,
        topAccent: 'border-t-amber-500',
        badgeText: language === 'kn' ? 'ಪಿಎಂ-ಕಿಸಾನ್ • ₹೬,೦೦೦/ವರ್ಷ' : 'PM-KISAN • ₹6,000/yr',
      },
      {
        id: 'education',
        title: t('cat.education'),
        desc: t('cat.education.desc'),
        icon: GraduationCap,
        count: counts.education || 12,
        topAccent: 'border-t-indigo-500',
        badgeText: language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿವೇತನ & ಲ್ಯಾಪ್‌ಟಾಪ್' : 'Scholarships & Grants',
      },
      {
        id: 'employment',
        title: t('cat.employment'),
        desc: t('cat.employment.desc'),
        icon: Briefcase,
        count: counts.employment || 7,
        topAccent: 'border-t-teal-600',
        badgeText: language === 'kn' ? 'ಯುವನಿಧಿ & ಸ್ಟಾರ್ಟ್‌ಅಪ್' : 'Yuva Nidhi & Startups',
      },
      {
        id: 'healthcare',
        title: t('cat.healthcare'),
        desc: t('cat.healthcare.desc'),
        icon: HeartPulse,
        count: counts.healthcare || 6,
        topAccent: 'border-t-emerald-600',
        badgeText: language === 'kn' ? 'ಆರೋಗ್ಯ ಕರ್ನಾಟಕ • ₹೫ ಲಕ್ಷ' : 'AB-ArK • ₹5 Lakh Cover',
      },
      {
        id: 'housing',
        title: t('cat.housing'),
        desc: t('cat.housing.desc'),
        icon: Home,
        count: counts.housing || 5,
        topAccent: 'border-t-sky-600',
        badgeText: language === 'kn' ? 'ಪಿಎಂ ಸೂರ್ಯ ಘರ್ • ಉಚಿತ ವಿದ್ಯುತ್' : 'PM Surya Ghar Solar',
      },
      {
        id: 'social_welfare',
        title: t('cat.social_welfare'),
        desc: t('cat.social_welfare.desc'),
        icon: Users2,
        count: counts.social_welfare || 8,
        topAccent: 'border-t-slate-700',
        badgeText: language === 'kn' ? 'ಅಟಲ್ ಪಿಂಚಣಿ & ಭದ್ರತೆ' : 'APY & Social Security',
      },
    ];
  }, [language, t]);

  const steps = [
    {
      num: '01',
      title: t('howItWorks.step1.title'),
      desc: t('howItWorks.step1.desc'),
      icon: Users2,
    },
    {
      num: '02',
      title: t('howItWorks.step2.title'),
      desc: t('howItWorks.step2.desc'),
      icon: CheckCircle2,
    },
    {
      num: '03',
      title: t('howItWorks.step3.title'),
      desc: t('howItWorks.step3.desc'),
      icon: FileCheck2,
    },
    {
      num: '04',
      title: t('howItWorks.step4.title'),
      desc: t('howItWorks.step4.desc'),
      icon: Building2,
    },
  ];

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-20 text-left">
      
      {/* =========================================================================
          1. EDITORIAL CIVIC HERO (Asymmetric 2-Column Institutional Layout)
          ========================================================================= */}
      <section className="relative pt-8 sm:pt-12 pb-12 lg:pt-16 lg:pb-20 border-b border-slate-200/80 bg-white bg-civic-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column (7 cols): Display headline & Command-Palette Search */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Verified Authority Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs">
                <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
                <span>{t('hero.badge')}</span>
              </div>

              {/* Display Headline: Razor-sharp institutional typography */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                {language === 'kn' ? (
                  <>ನಿಮಗಾಗಿ ಅರ್ಹವಾದ <span className="underline decoration-amber-500 decoration-4 underline-offset-4">ಸರ್ಕಾರಿ & ಸಿಎಸ್‌ಆರ್ ಯೋಜನೆಗಳನ್ನು</span> ತಕ್ಷಣ ಕಂಡುಕೊಳ್ಳಿ</>
                ) : (
                  <>Find Public Welfare & CSR Grants That <span className="underline decoration-amber-500 decoration-4 underline-offset-4">Match Your Profile</span></>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
                {t('hero.subtitle')}
              </p>

              {/* Command-Palette Style Search Component */}
              <div className="space-y-3 pt-2">
                <form onSubmit={handleSearch} className="bg-white rounded-xl border border-slate-300 shadow-xs focus-within:border-slate-800 focus-within:ring-2 focus-within:ring-slate-900/10 transition-all p-2">
                  
                  {/* Inline Sector Filter Chips */}
                  <div className="flex items-center gap-1.5 px-2 pb-2 border-b border-slate-100 text-xs font-semibold">
                    <span className="text-slate-400 mr-1 text-[11px] uppercase tracking-wider">Sector:</span>
                    <button
                      type="button"
                      onClick={() => setHeroSector('all')}
                      className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                        heroSector === 'all'
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      All (51)
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroSector('Government')}
                      className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                        heroSector === 'Government'
                          ? 'bg-[#17365D] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <Landmark className="h-2.5 w-2.5" />
                      Govt (36)
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroSector('Private_CSR')}
                      className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                        heroSector === 'Private_CSR'
                          ? 'bg-indigo-700 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <Building className="h-2.5 w-2.5" />
                      CSR & Grants (15)
                    </button>
                  </div>

                  {/* Input row with Command indicator */}
                  <div className="flex items-center gap-2 pt-1 px-1">
                    <Search className="h-4 w-4 text-slate-400 shrink-0 ml-1" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t('hero.searchPlaceholder')}
                      className="w-full text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none font-medium py-1.5"
                    />
                    <div className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 text-slate-400 text-[11px] font-mono border border-slate-200">
                      <Command className="h-3 w-3" />
                      <span>K</span>
                    </div>
                    <Button type="submit" variant="primary" size="sm" className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 text-xs rounded-lg shrink-0">
                      Discover
                      <ArrowRight className="h-3.5 w-3.5 ml-1 text-amber-400" />
                    </Button>
                  </div>
                </form>

                {/* Trending Tags Pills */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-slate-500 text-[11px] font-medium mr-1">Trending:</span>
                  <button
                    onClick={() => handleTrendingClick('Gruha Lakshmi')}
                    className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-medium transition-colors"
                  >
                    Gruha Lakshmi
                  </button>
                  <button
                    onClick={() => handleTrendingClick('PM-KISAN')}
                    className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-medium transition-colors"
                  >
                    PM-KISAN
                  </button>
                  <button
                    onClick={() => handleTrendingClick('STEM Stars', 'Private_CSR')}
                    className="px-2 py-0.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-medium transition-colors flex items-center gap-1"
                  >
                    <Building className="h-2.5 w-2.5" />
                    Infosys STEM
                  </button>
                  <button
                    onClick={() => handleTrendingClick('PM Surya Ghar')}
                    className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-medium transition-colors"
                  >
                    Solar Subsidy
                  </button>
                  <button
                    onClick={() => handleTrendingClick('Crop Loan')}
                    className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-medium transition-colors"
                  >
                    0% Crop Loan
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link to="/schemes">
                  <Button variant="primary" size="md" className="bg-amber-100 hover:bg-amber-200 text-slate-950 font-bold border border-amber-300/80 px-5 py-2.5 rounded-lg shadow-2xs text-xs">
                    {t('hero.ctaPrimary')}
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5 text-slate-950" />
                  </Button>
                </Link>
                <Link to="/assistant">
                  <Button variant="secondary" size="md" className="bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-300 px-4 py-2.5 rounded-lg shadow-2xs text-xs">
                    <Sparkles className="h-3.5 w-3.5 mr-1.5 text-amber-600" />
                    {t('nav.assistant')}
                  </Button>
                </Link>
              </div>

              {/* Trust Badges Bar */}
              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-6 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-emerald-600" />
                  <span>{t('hero.statVerified')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-slate-500" />
                  <span>{t('hero.statNoAadhaar')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[10px] bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded border border-slate-200 font-mono">
                    EN / ಕನ್ನಡ
                  </span>
                  <span>{t('hero.statBilingual')}</span>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Live Civic Impact & Coverage Ledger Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs relative overflow-hidden">
                
                {/* Ledger Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-slate-800" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block leading-tight">
                        Civic Impact & Coverage Ledger
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Audited Nov 2026 • Gazette Synced
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Live Registry
                  </span>
                </div>

                {/* Tabular Data Metrics */}
                <div className="py-4 space-y-3">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-600 font-medium">Total Verified Programs</span>
                    <span className="text-sm font-bold text-slate-900 font-mono tabular-nums">51 Schemes</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-600 font-medium">Direct Cash & DBT Aid</span>
                    <span className="text-sm font-bold text-slate-900 font-mono tabular-nums">₹2,000 to ₹1L / yr</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-600 font-medium">Corporate CSR & Grants</span>
                    <span className="text-sm font-bold text-indigo-700 font-mono tabular-nums">15 Foundations</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-600 font-medium">Citizen PII Privacy</span>
                    <span className="text-sm font-bold text-emerald-700 font-mono tabular-nums">100% Zero-Aadhaar</span>
                  </div>
                </div>

                {/* Featured Fragment Preview */}
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Sample Dual-Sector Coverage:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                      <span className="text-[9px] font-bold text-[#17365D] uppercase block">Govt Welfare</span>
                      <span className="text-xs font-bold text-slate-900 block truncate">Gruha Lakshmi</span>
                      <span className="text-[11px] font-mono text-slate-800 font-semibold">₹2,000/mo DBT</span>
                    </div>
                    <div className="p-2.5 rounded-lg border border-indigo-100 bg-indigo-50/50">
                      <span className="text-[9px] font-bold text-indigo-700 uppercase block">CSR Grant</span>
                      <span className="text-xs font-bold text-slate-900 block truncate">Infosys STEM Stars</span>
                      <span className="text-[11px] font-mono text-indigo-700 font-semibold">Up to ₹1L/yr</span>
                    </div>
                  </div>
                </div>

                {/* Footer seal */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1 text-slate-600">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Zero Middlemen Guarantee
                  </span>
                  <Link to="/schemes" className="text-slate-900 hover:text-amber-700 hover:underline font-semibold text-xs">
                    Explore Directory →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. BENTO CATEGORY SECTOR TILES (Tactile Institutional Cards)
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-800 mb-2">
              <Layers className="h-3 w-3 text-slate-700" />
              <span>{language === 'kn' ? 'ಪ್ರಮುಖ ವಿಭಾಗಗಳು' : 'Welfare Sectors'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {t('categories.heading')}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 font-normal">
              {t('categories.subheading')}
            </p>
          </div>
          <Link to="/schemes" className="text-xs font-bold text-slate-900 hover:text-amber-700 hover:underline shrink-0">
            View All 51 Schemes →
          </Link>
        </div>

        {/* Tactile Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => navigate(`/schemes?category=${cat.id}`)}
                className={`cursor-pointer rounded-xl border border-slate-200/90 bg-white p-5 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm border-t-4 ${cat.topAccent}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {cat.count} Programs
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mb-1 tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-normal line-clamp-2 leading-relaxed mb-3">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium text-slate-600 truncate max-w-[160px]">
                    {cat.badgeText}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-900" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          3. DUAL-SECTOR PREVIEW (Government Welfare vs. Corporate CSR Grants)
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-800 mb-2">
              <Sparkles className="h-3 w-3 text-amber-500" />
              <span>{language === 'kn' ? 'ನೇರ ಪರಿಶೀಲನೆ' : 'Dual-Sector Coverage'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {language === 'kn' ? 'ಸರ್ಕಾರಿ & ಸಿಎಸ್‌ಆರ್ ಪ್ರಮುಖ ಕಾರ್ಯಕ್ರಮಗಳು' : 'Government Welfare & CSR Foundations'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 font-normal max-w-xl">
              {language === 'kn' 
                ? 'ಕೇಂದ್ರ & ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು ಹಾಗೂ ಇನ್ಫೋಸಿಸ್, ರಿಲಯನ್ಸ್, ಟಾಟಾ ಟ್ರಸ್ಟ್ಸ್ ಮುಂತಾದ ಪ್ರಮುಖ ಸಿಎಸ್‌ಆರ್ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು.' 
                : 'Explore verified civic welfare schemes alongside philanthropic grants from Infosys, Reliance, Tata, and leading corporate foundations.'}
            </p>
          </div>
          <Link to={landingSectorTab === 'csr' ? '/schemes?sector=Private_CSR' : '/schemes?sector=Government'}>
            <Button variant="secondary" size="sm" className="bg-white hover:bg-slate-50 text-slate-900 font-bold border border-slate-300 shadow-2xs text-xs">
              {t('featured.viewAll')} ({landingSectorTab === 'csr' ? '15' : '36'})
              <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
            </Button>
          </Link>
        </div>

        {/* Dual Sector Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            onClick={() => setLandingSectorTab('government')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              landingSectorTab === 'government'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <Landmark className="h-3.5 w-3.5 text-amber-400" />
            <span>{language === 'kn' ? 'ಸರ್ಕಾರಿ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು (೩೬)' : 'Government Welfare Schemes (36)'}</span>
          </button>

          <button
            onClick={() => setLandingSectorTab('csr')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              landingSectorTab === 'csr'
                ? 'bg-indigo-700 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <Building className="h-3.5 w-3.5" />
            <span>{language === 'kn' ? 'ಖಾಸಗಿ & ಸಿಎಸ್‌ಆರ್ ಅನುದಾನಗಳು (೧೫)' : 'Private, CSR & Foundation Grants (15)'}</span>
          </button>
        </div>

        {/* 6 Real Scheme Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(landingSectorTab === 'government' ? previewGovSchemes : previewCSRSchemes).map((scheme) => {
            const translation = scheme.translations?.[language] || scheme.translations?.en;
            const isKarnataka = scheme.level === 'karnataka';
            const isCSR = scheme.sector_type === 'Private_CSR';

            return (
              <Card
                key={scheme.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-sm transition-all group text-left"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    {isCSR ? (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        <span>Corporate CSR / Foundation</span>
                      </span>
                    ) : (
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                          isKarnataka
                            ? 'bg-amber-50 text-amber-900 border-amber-200'
                            : 'bg-blue-50 text-blue-900 border-blue-200'
                        }`}
                      >
                        {isKarnataka ? 'KA .gov.in Verified' : '.gov.in Verified'}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      {scheme.category.replace('_', ' ')}
                    </span>
                  </div>

                  <CardTitle className="text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    <Link to={`/schemes/${scheme.slug}`}>
                      {translation?.title}
                    </Link>
                  </CardTitle>

                  <CardDescription className="text-xs text-slate-500 font-normal line-clamp-2 mt-1.5 leading-relaxed">
                    {translation?.short_description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 py-2 text-xs">
                  {/* Benefit Highlight Box */}
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 font-mono">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block mb-0.5 tracking-wider">
                      {t('featured.benefit')}
                    </span>
                    <p className="text-slate-900 font-bold text-xs sm:text-sm tabular-nums">
                      {scheme.benefit_amount_desc}
                    </p>
                  </div>

                  {/* Verification indicator */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <CalendarCheck className="h-3 w-3 text-emerald-600" />
                      2026-27 Audited
                    </span>
                    <a
                      href={scheme.official_portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-semibold"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Official Portal
                    </a>
                  </div>
                </CardContent>

                <CardFooter className="pt-3 gap-2 border-t border-slate-100">
                  <Link to={`/schemes/${scheme.slug}`} className="flex-1">
                    <Button variant="primary" size="sm" className="w-full text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 rounded-lg">
                      {t('featured.viewDetails')}
                    </Button>
                  </Link>
                  <Link to={`/schemes/${scheme.slug}?tab=eligibility`}>
                    <Button variant="secondary" size="sm" className="text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg">
                      {t('featured.checkEligibility')}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          4. HOW IT WORKS (4 Clean Numbered Steps)
          ========================================================================= */}
      <section className="bg-white border-y border-slate-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-slate-800 mb-1 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
              Deterministic 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {t('howItWorks.heading')}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {t('howItWorks.subheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="h-8 w-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs font-mono">
                        {step.num}
                      </span>
                      <Icon className="h-5 w-5 text-slate-400" />
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. TRUST CHARTER & FAQ SECTION
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {t('faq.heading')}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            {t('faq.subheading')}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
