import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { SchemeSathiLogo } from '@/components/ui/SchemeSathiLogo';
import { ShieldCheck, ExternalLink, Globe2, HeartHandshake, CheckCircle2 } from 'lucide-react';

export function Footer() {
  const { language, t } = useLanguage();

  const officialPortals = [
    { name: t('footer.portalSevaSindhu'), url: 'https://sevasindhu.karnataka.gov.in', authority: 'Govt of Karnataka' },
    { name: t('footer.portalNadakacheri'), url: 'https://nadakacheri.karnataka.gov.in', authority: 'Revenue Dept' },
    { name: t('footer.portalPmKisan'), url: 'https://pmkisan.gov.in', authority: 'Govt of India' },
    { name: t('footer.portalEpass'), url: 'https://karepass.cgg.gov.in', authority: 'BCWD Karnataka' },
  ];

  const schemeCategories = [
    { label: t('cat.women_child'), category: 'women_child' },
    { label: t('cat.agriculture'), category: 'agriculture' },
    { label: t('cat.education'), category: 'education' },
    { label: t('cat.employment'), category: 'employment' },
    { label: t('cat.healthcare'), category: 'healthcare' },
    { label: t('cat.housing'), category: 'housing' },
  ];

  return (
    // DESIGN.md footer: surface-soft background (#FAF5E8), body text (#1E293B), solid borders
    <footer className="border-t-2 border-[#DED5C2] bg-[#FAF5E8] text-[#1E293B]">
      {/* Top Banner: Civic Verification Band */}
      <div className="border-b border-[#DED5C2] py-6 px-4 sm:px-6 lg:px-8 bg-[#F5F0E0] text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-[#FFFAF0] border-2 border-[#DED5C2] flex items-center justify-center text-[#0A0A0A] flex-shrink-0">
              <ShieldCheck className="h-5 w-5 text-[#1A3A3A]" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#0A0A0A]">
                {language === 'kn' ? '೧೦೦% ಅಧಿಕೃತ ಮೂಲ ಪರಿಶೀಲನೆ' : '100% Official Source Cross-Verification'}
              </h4>
              <p className="text-xs text-[#334155] font-medium">
                {language === 'kn' ? 'ಪ್ರತಿಯೊಂದು ಯೋಜನೆಯನ್ನು ಸರ್ಕಾರದ ಗೆಜೆಟ್ ಮತ್ತು ಆದೇಶಗಳೊಂದಿಗೆ ತಾಳೆ ನೋಡಲಾಗುತ್ತದೆ.' : 'Every welfare scheme is verified against official government notifications & gazettes.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs text-[#0A0A0A] font-bold">
            <span className="flex items-center gap-1.5 text-[#1A3A3A]">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              {language === 'kn' ? 'ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ' : 'Zero Middlemen'}
            </span>
            <span className="flex items-center gap-1.5 text-[#1A3A3A]">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              {language === 'kn' ? 'ಆಧಾರ್ ವಿವರ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ' : 'No Aadhaar Stored'}
            </span>
            <span className="flex items-center gap-1.5 text-[#1A3A3A]">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              {language === 'kn' ? 'ಸಂಪೂರ್ಣ ಉಚಿತ ಸೇವೆ' : 'Free Civic Tool'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-left">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <SchemeSathiLogo className="h-12 w-12" />
              <div>
                <span className="font-extrabold text-xl text-[#0A0A0A] tracking-tight">
                  Scheme<span className="text-[#EA580C]">Sarthi</span>
                </span>
                <span className="block text-[11px] text-[#1A3A3A] font-extrabold uppercase tracking-wider">ಯೋಜನೆಸಾರಥಿ</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#334155] font-medium">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#0A0A0A] font-bold">
              <Globe2 className="h-4 w-4 text-[#1A3A3A]" />
              <span>{language === 'kn' ? 'ಕರ್ನಾಟಕ & ಭಾರತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' : 'Karnataka & Central Welfare Portal'}</span>
            </div>
          </div>

          {/* Scheme Categories */}
          <div>
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] mb-3.5">
              {t('footer.colSchemes')}
            </h5>
            <ul className="space-y-2 text-xs">
              {schemeCategories.map((item) => (
                <li key={item.category}>
                  <Link
                    to={`/schemes?category=${item.category}`}
                    className="text-[#334155] hover:text-[#0A0A0A] hover:underline font-semibold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Portals */}
          <div>
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] mb-3.5">
              {t('footer.colPortals')}
            </h5>
            <ul className="space-y-2 text-xs">
              {officialPortals.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[#334155] hover:text-[#0A0A0A] font-semibold"
                  >
                    <span className="group-hover:underline">{p.name}</span>
                    <ExternalLink className="h-3 w-3 text-[#334155]" />
                  </a>
                  <span className="block text-[10px] text-[#475569] font-medium">{p.authority}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Civic Trust & Guarantee Charter */}
          <div>
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A] mb-3.5">
              {t('footer.colTrust')}
            </h5>
            <ul className="space-y-2 text-xs text-[#334155] font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                <span>{t('footer.trust1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                <span>{t('footer.trust2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                <span>{t('footer.trust3')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                <span>{t('footer.trust4')}</span>
              </li>
            </ul>

            <div className="mt-4 p-3 rounded-lg bg-[#F5F0E0] border border-[#DED5C2]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0A0A0A]">
                <HeartHandshake className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>Non-Commercial Civic Project</span>
              </div>
              <p className="mt-1 text-[11px] text-[#334155] leading-relaxed">
                Built strictly for public welfare transparency. We never charge citizens or collect bank credentials.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-12 pt-6 border-t-2 border-[#DED5C2] text-xs text-[#334155] space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-semibold">
              © {new Date().getFullYear()} SchemeSarthi (ಯೋಜನೆಸಾರಥಿ). Public Domain Civic Technology.
            </p>
            <div className="flex items-center gap-4 text-[#0A0A0A] font-bold">
              <Link to="/schemes" className="hover:underline">Schemes</Link>
              <span>•</span>
              <Link to="/assistant" className="hover:underline">AI Assistant</Link>
              <span>•</span>
              <Link to="/dashboard" className="hover:underline">My Readiness</Link>
              <span>•</span>
              <Link to="/admin" className="hover:underline">Audit Desk</Link>
            </div>
          </div>
          <p className="text-[11px] text-[#475569] leading-relaxed font-medium">
            <strong>Disclaimer:</strong> SchemeSarthi is an independent civic discovery portal and is not directly affiliated with the Government of Karnataka or Government of India. Official scheme eligibility and benefit disbursement remain solely under the jurisdiction of designated government authorities.
          </p>
        </div>
      </div>
    </footer>
  );
}
