import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { SchemeSathiLogo } from '@/components/ui/SchemeSathiLogo';
import { 
  Languages, 
  Menu, 
  X, 
  ShieldCheck, 
  Home, 
  Compass, 
  Bot, 
  LayoutDashboard,
  User,
  LogOut,
  Sparkles,
  Landmark
} from 'lucide-react';

export function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState<'sm' | 'base' | 'lg'>('base');

  const navLinks = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/schemes', label: t('nav.schemes'), icon: Compass },
    { to: '/assistant', label: t('nav.assistant'), icon: Bot, isSpecial: true },
    { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleAdjustFontSize = (level: 'sm' | 'base' | 'lg') => {
    setFontSizeLevel(level);
    if (level === 'sm') document.documentElement.style.fontSize = '92%';
    else if (level === 'base') document.documentElement.style.fontSize = '100%';
    else if (level === 'lg') document.documentElement.style.fontSize = '108%';
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 1. Official Civic Status Ribbon (Institutional High-Authority Slate-900 Bar) */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800 tracking-normal">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Left: Official Authority Notice */}
          <div className="flex items-center gap-2.5 truncate">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <div className="flex items-center gap-1.5 truncate">
              <Landmark className="h-3.5 w-3.5 text-amber-400 flex-shrink-0" />
              <span className="font-semibold text-slate-200 truncate">
                {language === 'kn' 
                  ? 'ದೃಢೀಕೃತ ಸಾರ್ವಜನಿಕ & ಸಿಎಸ್‌ಆರ್ ಕಲ್ಯಾಣ ಮಾಹಿತಿ ಕೋಶ • ಭಾರತ ಹಾಗೂ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಗೆಜೆಟ್ ಉಲ್ಲೇಖ' 
                  : 'Verified Public & CSR Welfare Directory • Government of India & Karnataka Gazette Reference'}
              </span>
            </div>
          </div>

          {/* Right: Accessibility Font Size Adjuster & Language Selector */}
          <div className="flex items-center gap-3.5 flex-shrink-0 text-xs">
            {/* Font Size Accessibility Controls */}
            <div className="hidden md:flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 text-[11px] font-mono">
              <button
                onClick={() => handleAdjustFontSize('sm')}
                className={`px-1.5 py-0.5 rounded hover:text-white transition-colors ${fontSizeLevel === 'sm' ? 'bg-slate-700 text-amber-400 font-bold' : 'text-slate-400'}`}
                title="Decrease font size"
              >
                A-
              </button>
              <span className="text-slate-600">|</span>
              <button
                onClick={() => handleAdjustFontSize('base')}
                className={`px-1.5 py-0.5 rounded hover:text-white transition-colors ${fontSizeLevel === 'base' ? 'bg-slate-700 text-amber-400 font-bold' : 'text-slate-400'}`}
                title="Default font size"
              >
                A
              </button>
              <span className="text-slate-600">|</span>
              <button
                onClick={() => handleAdjustFontSize('lg')}
                className={`px-1.5 py-0.5 rounded hover:text-white transition-colors ${fontSizeLevel === 'lg' ? 'bg-slate-700 text-amber-400 font-bold' : 'text-slate-400'}`}
                title="Increase font size"
              >
                A+
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1 text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-[11px] font-medium text-slate-300">100% Free Civic Service</span>
            </div>

            {/* Language Switcher Pill */}
            <button
              onClick={toggleLanguage}
              type="button"
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium transition-all cursor-pointer text-[11px]"
              title="Switch language between English and Kannada"
            >
              <Languages className="h-3 w-3 text-amber-400" />
              <span className={language === 'en' ? 'text-amber-300 font-bold' : 'text-slate-400'}>EN</span>
              <span className="text-slate-600">/</span>
              <span className={language === 'kn' ? 'text-amber-300 font-bold font-kannada' : 'text-slate-400 font-kannada'}>ಕನ್ನಡ</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar Surface (Frosted Glass bg-white/90 backdrop-blur-md) */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            
            {/* Logo & Brand Emblem */}
            <Link to="/" className="flex items-center gap-3 group">
              <SchemeSathiLogo className="h-10 w-10 flex-shrink-0" />
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xl text-slate-900 tracking-tight">
                    Scheme<span className="text-amber-600">Sarthi</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold border border-slate-200/80 tracking-wide uppercase">
                    {language === 'kn' ? 'ಯೋಜನೆಸಾರಥಿ' : 'Civic Guide'}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium leading-none">
                  {t('nav.tagline')}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links with Active Bottom Indicator */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const active = isActive(link.to);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative flex items-center gap-2 px-3.5 py-2 text-sm font-semibold transition-all rounded-lg ${
                      active
                        ? 'text-slate-900 bg-slate-100/90 font-bold shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-slate-900' : 'text-slate-500'}`} />
                    <span>{link.label}</span>
                    {link.isSpecial && (
                      <span className="text-[10px] bg-amber-50 text-amber-800 font-bold px-1.5 py-0.2 rounded border border-amber-200/80 flex items-center gap-0.5">
                        <Sparkles className="h-2.5 w-2.5 text-amber-600" />
                        AI
                      </span>
                    )}
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-slate-900 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Cluster */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Active User or Login Button */}
              {isAuthenticated && user ? (
                <div className="flex items-center gap-2">
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all"
                  >
                    <div className="h-7 w-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                      {user.full_name?.charAt(0) || 'C'}
                    </div>
                    <div className="text-left hidden lg:block">
                      <span className="block text-xs font-bold text-slate-900 leading-tight">
                        {user.full_name.split(' ')[0]}
                      </span>
                      {user.isDemo && (
                        <span className="block text-[9px] font-semibold uppercase text-amber-700">
                          Demo Citizen
                        </span>
                      )}
                    </div>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => logout()}
                    className="text-xs h-9 px-2.5 text-rose-600 hover:bg-rose-50 border-slate-200"
                    title="Sign Out"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Link to="/auth">
                  <Button variant="primary" size="md" className="font-bold gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg shadow-2xs text-xs px-4 py-2">
                    <User className="h-3.5 w-3.5 text-amber-400" />
                    {t('nav.login')}
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-800 hover:bg-slate-100 border border-slate-200"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {isAuthenticated && user && (
            <div className="p-3 mb-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-slate-900">{user.full_name}</span>
                <span className="block text-[10px] text-slate-500">{user.email}</span>
              </div>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-rose-600 font-semibold"
              >
                Sign Out
              </button>
            </div>
          )}

          {navLinks.map((link) => {
            const active = isActive(link.to);
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                  active
                    ? 'text-slate-900 bg-slate-100 font-bold border-l-3 border-slate-900'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-4 w-4 text-slate-800" />
                {link.label}
              </Link>
            );
          })}
          
          {!isAuthenticated && (
            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="md" className="w-full justify-center font-bold bg-slate-900 text-white rounded-lg">
                  <User className="h-4 w-4 mr-2 text-amber-400" />
                  {t('nav.login')}
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
