import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '@/types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.schemes': 'Explore Schemes',
    'nav.assistant': 'AI Assistant',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Login / Register',
    'nav.tagline': 'Civic Tech Welfare Assistant',
    'nav.brandTitle': 'SchemeSarthi',
    'nav.brandSub': 'Govt Welfare Assistant',

    // Hero Section
    'hero.badge': 'Verified Official Central & Karnataka Schemes',
    'hero.title': 'Find Government Schemes That Match Your Needs',
    'hero.subtitle': 'Discover authentic welfare benefits from Karnataka & Central Governments. Check deterministic eligibility in minutes, generate verified document checklists, and apply via official portals — zero sensitive data required.',
    'hero.searchPlaceholder': 'Search by scheme name, benefit, caste, or keyword (e.g., Gruha Lakshmi, PM-KISAN)...',
    'hero.searchBtn': 'Search Schemes',
    'hero.ctaPrimary': 'Find Eligible Schemes',
    'hero.ctaSecondary': 'Explore All Schemes',
    'hero.statVerified': '100% Official .gov.in Sources',
    'hero.statNoAadhaar': 'Zero Aadhaar/PAN Required to Browse',
    'hero.statBilingual': 'Full English & Kannada Support',

    // Categories
    'categories.heading': 'Popular Scheme Categories',
    'categories.subheading': 'Browse government welfare programs categorized by sector and target beneficiary group.',
    'cat.education': 'Education',
    'cat.education.desc': 'Scholarships, fee concessions, hostel assistance, and study grants.',
    'cat.agriculture': 'Agriculture',
    'cat.agriculture.desc': 'Farmer income support, crop subsidies, irrigation, and equipment loans.',
    'cat.women_child': 'Women & Child Welfare',
    'cat.women_child.desc': 'Direct benefit transfers, maternity benefits, and self-help group aid.',
    'cat.employment': 'Employment & Skills',
    'cat.employment.desc': 'Unemployment stipends, vocational training, and startup assistance.',
    'cat.healthcare': 'Healthcare',
    'cat.healthcare.desc': 'Cashless hospitalization, maternal health, and medical expense protection.',
    'cat.housing': 'Housing',
    'cat.housing.desc': 'Pucca housing grants, urban home loan interest subsidies, and rural shelter.',
    'cat.social_welfare': 'Social Welfare',
    'cat.social_welfare.desc': 'Pensions for senior citizens, widows, and persons with disabilities.',

    // How It Works
    'howItWorks.heading': 'How SchemeSarthi Works',
    'howItWorks.subheading': 'A transparent, 4-step civic workflow designed to guide you from discovery to verified application.',
    'howItWorks.step1.num': '01',
    'howItWorks.step1.title': 'Create Non-Sensitive Profile',
    'howItWorks.step1.desc': 'Enter general details like age, district, education, and category. We never request Aadhaar or financial account numbers for browsing.',
    'howItWorks.step2.num': '02',
    'howItWorks.step2.title': 'Check Deterministic Eligibility',
    'howItWorks.step2.desc': 'Our transparent rules engine evaluates eligibility criteria against official government gazettes with zero guesswork or hallucinations.',
    'howItWorks.step3.num': '03',
    'howItWorks.step3.title': 'Prepare Verified Document Checklist',
    'howItWorks.step3.desc': 'Get the exact list of required certificates (Nadakacheri RD numbers, RTC, ration card) with direct links to issuing departments.',
    'howItWorks.step4.num': '04',
    'howItWorks.step4.title': 'Apply via Official Portal',
    'howItWorks.step4.desc': 'Follow step-by-step instructions and proceed directly to authenticated portals like Seva Sindhu, Bhoomi, or PM-KISAN to submit.',

    // Featured Schemes
    'featured.heading': 'Featured Welfare Schemes',
    'featured.subheading': 'Most accessed programs for Karnataka residents and Indian citizens, regularly updated and verified.',
    'featured.viewAll': 'View All Schemes',
    'featured.karnatakaGov': 'Karnataka Govt',
    'featured.centralGov': 'Central Govt',
    'featured.lastVerified': 'Last verified:',
    'featured.officialPortal': 'Official Portal',
    'featured.checkEligibility': 'Check Eligibility',
    'featured.viewDetails': 'View Scheme Details',
    'featured.benefit': 'Benefit:',
    'featured.eligibility': 'Key Criteria:',

    // Trust & Verification Banner
    'trust.heading': 'Civic Trust & Data Integrity Guarantee',
    'trust.subheading': 'SchemeSarthi is built strictly as an informational civic-tech guide to empower citizens with verified government information.',
    'trust.pillar1.title': '100% Official .gov.in Verification',
    'trust.pillar1.desc': 'Every scheme in our registry is cross-referenced with Government Orders (GOs), gazettes, and official department portals before publishing.',
    'trust.pillar2.title': 'Privacy-First Architecture',
    'trust.pillar2.desc': 'You can discover schemes, test eligibility, and generate document checklists without ever entering your Aadhaar number, PAN, or bank credentials.',
    'trust.pillar3.title': 'Clear AI vs. Official Separation',
    'trust.pillar3.desc': 'Our AI assistant provides contextual bilingual guidance, but deterministic eligibility rules and official links always remain the ground truth.',

    // FAQ
    'faq.heading': 'Frequently Asked Questions',
    'faq.subheading': 'Everything you need to know about navigating government welfare schemes with SchemeSarthi.',
    'faq.q1': 'Is SchemeSarthi an official Government of Karnataka portal?',
    'faq.a1': 'SchemeSarthi is an independent, open civic-tech initiative built to assist citizens. All scheme data and application steps link directly to authentic official government portals such as Seva Sindhu, Nadakacheri, and PM-KISAN.',
    'faq.q2': 'Do I have to enter my Aadhaar number or pay any fee to use this tool?',
    'faq.a2': 'No! SchemeSarthi is 100% free and open. We never ask for your Aadhaar number, OTP, bank account password, or payment for finding schemes or checking eligibility.',
    'faq.q3': 'How accurate is the eligibility calculation?',
    'faq.a3': 'Our eligibility engine runs deterministic boolean rules formulated directly from official government scheme notifications (e.g. age limits, income ceiling, Karnataka residence, ration card criteria). It does not guess or make statistical assumptions.',
    'faq.q4': 'Can I apply for schemes directly on SchemeSarthi?',
    'faq.a4': 'No portal other than official government platforms (e.g., sevasindhu.karnataka.gov.in) can legally process government scheme benefits. SchemeSarthi prepares your document checklist and takes you directly to the authenticated official government submission link.',
    'faq.q5': 'Is support available in Kannada?',
    'faq.a5': 'Yes! SchemeSarthi provides full first-class support in Kannada. You can toggle between English and Kannada instantly anywhere using the EN | ಕನ್ನಡ toggle in the header.',

    // Footer
    'footer.description': 'A citizen-first civic technology platform designed to bridge information gaps and make Karnataka & Central Government welfare benefits accessible to every family.',
    'footer.colSchemes': 'Schemes by Sector',
    'footer.colPortals': 'Official Portals',
    'footer.colCivic': 'Civic Initiative',
    'footer.disclaimer': 'Disclaimer: SchemeSarthi is a civic information assistant and does not collect application fees or process official welfare sanctions. Citizens are redirected to verified .gov.in portals for final submissions.',
    'footer.rights': 'SchemeSarthi Civic Tech Project. Dedicated to citizen welfare transparency.',
    'footer.portalSevaSindhu': 'Seva Sindhu Karnataka',
    'footer.portalNadakacheri': 'Nadakacheri (Revenue Dept)',
    'footer.portalPmKisan': 'PM-KISAN Portal',
    'footer.portalEpass': 'Karnataka ePass / SSP',

    // Common UI
    'common.all': 'All',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.level': 'Government Level',
    'common.category': 'Category',
    'common.online': 'Online Application',
    'common.offline': 'Offline Application',
    'common.hybrid': 'Hybrid / Center',
    'common.back': 'Back',
    'common.close': 'Close',
    'common.learnMore': 'Learn More',
    'common.officialSite': 'Visit Official .gov.in Site',
    'common.requiredDocs': 'Required Documents',
  },
  kn: {
    // Navigation
    'nav.home': 'ಮುಖಪುಟ',
    'nav.schemes': 'ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
    'nav.assistant': 'ಎಐ ಸಹಾಯಕ',
    'nav.dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'nav.login': 'ಲಾಗಿನ್ / ನೋಂದಣಿ',
    'nav.tagline': 'ಸರ್ಕಾರಿ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ನಾಗರಿಕ ಸಹಾಯಕ',
    'nav.brandTitle': 'ಯೋಜನೆಸಾರಥಿ',
    'nav.brandSub': 'ಸರ್ಕಾರಿ ಯೋಜನೆ ಸಹಾಯಕ',

    // Hero Section
    'hero.badge': 'ದೃಢೀಕೃತ ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
    'hero.title': 'ನಿಮ್ಮ ಅರ್ಹತೆಗೆ ತಕ್ಕ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ',
    'hero.subtitle': 'ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ಮಾಹಿತಿ. ನಿಖರ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ, ಅಧಿಕೃತ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ತಯಾರಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ನೇರ ಮಾರ್ಗದರ್ಶನ — ಯಾವುದೇ ಆಧಾರ್ ಅಥವಾ ಸೂಕ್ಷ್ಮ ಮಾಹಿತಿ ಅಗತ್ಯವಿಲ್ಲ.',
    'hero.searchPlaceholder': 'ಯೋಜನೆಯ ಹೆಸರು, ಸೌಲಭ್ಯ, ಜಾತಿ ಅಥವಾ ಕೀವರ್ಡ್ ಮೂಲಕ ಹುಡುಕಿ (ಉದಾ: ಗೃಹಲಕ್ಷ್ಮಿ, ವಿದ್ಯಾಸಿರಿ, ಪಿಎಂ-ಕಿಸಾನ್)...',
    'hero.searchBtn': 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ',
    'hero.ctaPrimary': 'ಅರ್ಹ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ',
    'hero.ctaSecondary': 'ಎಲ್ಲ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    'hero.statVerified': '೧೦೦% ಅಧಿಕೃತ .gov.in ಮೂಲಗಳು',
    'hero.statNoAadhaar': 'ಮಾಹಿತಿ ವೀಕ್ಷಣೆಗೆ ಆಧಾರ್ ಕಡ್ಡಾಯವಿಲ್ಲ',
    'hero.statBilingual': 'ಸಂಪೂರ್ಣ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಬೆಂಬಲ',

    // Categories
    'categories.heading': 'ಪ್ರಮುಖ ಯೋಜನೆಗಳ ವಿಭಾಗಗಳು',
    'categories.subheading': 'ನಿಮ್ಮ ಅಗತ್ಯತೆ ಮತ್ತು ಫಲಾನುಭವಿ ವರ್ಗಕ್ಕೆ ತಕ್ಕಂತೆ ವರ್ಗೀಕರಿಸಲಾದ ಸರ್ಕಾರಿ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    'cat.education': 'ಶಿಕ್ಷಣ',
    'cat.education.desc': 'ವಿದ್ಯಾರ್ಥಿವೇತನ, ಶುಲ್ಕ ವಿನಾಯಿತಿ, ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಅನುದಾನಗಳು.',
    'cat.agriculture': 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ',
    'cat.agriculture.desc': 'ರೈತರ ಆದಾಯ ಬೆಂಬಲ, ಬಿತ್ತನೆ ಬೀಜ ಸಹಾಯಧನ, ನೀರಾವರಿ ಮತ್ತು ಕೃಷಿ ಯಂತ್ರೋಪಕರಣ ಸಾಲ.',
    'cat.women_child': 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ',
    'cat.women_child.desc': 'ನೇರ ನಗದು ವರ್ಗಾವಣೆ, ಮಾತೃಶ್ರೀ ಸಹಾಯಧನ ಮತ್ತು ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳ ನೆರವು.',
    'cat.employment': 'ಉದ್ಯೋಗ ಮತ್ತು ಕೌಶಲ್ಯ',
    'cat.employment.desc': 'ನಿರುದ್ಯೋಗ ಭತ್ಯೆ, ವೃತ್ತಿ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗ ಯೋಜನೆಗಳು.',
    'cat.healthcare': 'ಆರೋಗ್ಯ ಸೇವೆಗಳು',
    'cat.healthcare.desc': 'ಉಚಿತ ನಗದುರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ, ತಾಯಿ-ಮಗು ಆರೈಕೆ ಮತ್ತು ಜೀವ ವಿಮೆ ರಕ್ಷಣೆ.',
    'cat.housing': 'ವಸತಿ ಯೋಜನೆಗಳು',
    'cat.housing.desc': 'ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣ ಅನುದಾನ, ನಗರ ಗೃಹ ಸಾಲ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ಮತ್ತು ಗ್ರಾಮೀಣ ಆಶ್ರಯ.',
    'cat.social_welfare': 'ಸಾಮಾಜಿಕ ಕಲ್ಯಾಣ',
    'cat.social_welfare.desc': 'ವೃದ್ಧಾಪ್ಯ ವೇತನ, ವಿಧವಾ ವೇತನ ಮತ್ತು ವಿಕಲಚೇತನರ ಮಾಸಾಶನ ಯೋಜನೆಗಳು.',

    // How It Works
    'howItWorks.heading': 'ಯೋಜನೆಸಾರಥಿ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
    'howItWorks.subheading': 'ಯೋಜನೆಗಳ ಶೋಧನೆಯಿಂದ ಹಿಡಿದು ಅಧಿಕೃತ ಅರ್ಜಿ ಸಲ್ಲಿಕೆಯವರೆಗೆ ಪಾರದರ್ಶಕ ೪ ಹಂತಗಳ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶಿ.',
    'howItWorks.step1.num': '೦೧',
    'howItWorks.step1.title': 'ಸಾಮಾನ್ಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ',
    'howItWorks.step1.desc': 'ವಯಸ್ಸು, ಜಿಲ್ಲೆ, ಶಿಕ್ಷಣ ಮತ್ತು ವರ್ಗದಂತಹ ಸಾಮಾನ್ಯ ವಿವರಗಳನ್ನು ನೀಡಿ. ಬ್ರೌಸ್ ಮಾಡಲು ಯಾವುದೇ ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಅಗತ್ಯವಿಲ್ಲ.',
    'howItWorks.step2.num': '೦೨',
    'howItWorks.step2.title': 'ಖಚಿತ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
    'howItWorks.step2.desc': 'ಸರ್ಕಾರದ ಅಧಿಕೃತ ಆದೇಶಗಳು ಮತ್ತು ಗೆಜೆಟ್ ನಿಯಮಗಳ ಆಧಾರದ ಮೇಲೆ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ತಕ್ಷಣ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
    'howItWorks.step3.num': '೦೩',
    'howItWorks.step3.title': 'ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸಿ',
    'howItWorks.step3.desc': 'ನಾಡಕಚೇರಿ ಆರ್‌ಡಿ ಸಂಖ್ಯೆ, ಪಹಣಿ, ಪಡಿತರ ಚೀಟಿ ಸೇರಿದಂತೆ ಅಗತ್ಯವಿರುವ ಪ್ರಮಾಣಪತ್ರಗಳ ವಿವರ ಮತ್ತು ಪಡೆಯುವ ಲಿಂಕ್ ಪಡೆಯಿರಿ.',
    'howItWorks.step4.num': '೦೪',
    'howItWorks.step4.title': 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    'howItWorks.step4.desc': 'ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಸೇವಾ ಸಿಂಧು, ಭೂಮಿ ಅಥವಾ ಪಿಎಂ-ಕಿಸಾನ್ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ತೆರಳಿ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',

    // Featured Schemes
    'featured.heading': 'ಪ್ರಮುಖ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    'featured.subheading': 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳಿಗೆ ಮತ್ತು ಭಾರತದ ನಾಗರಿಕರಿಗೆ ಹೆಚ್ಚು ಉಪಯುಕ್ತವಾದ ದೃಢೀಕೃತ ಯೋಜನೆಗಳು.',
    'featured.viewAll': 'ಎಲ್ಲ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    'featured.karnatakaGov': 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    'featured.centralGov': 'ಕೇಂದ್ರ ಸರ್ಕಾರ',
    'featured.lastVerified': 'ಕೊನೆಯ ಪರಿಶೀಲನೆ:',
    'featured.officialPortal': 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
    'featured.checkEligibility': 'ಅರ್ಹತೆ ಪರೀಕ್ಷಿಸಿ',
    'featured.viewDetails': 'ಯೋಜನೆಯ ವಿವರ',
    'featured.benefit': 'ಸೌಲಭ್ಯ:',
    'featured.eligibility': 'ಪ್ರಮುಖ ಮಾನದಂಡ:',

    // Trust & Verification Banner
    'trust.heading': 'ನಾಗರಿಕ ವಿಶ್ವಾಸಾರ್ಹತೆ ಮತ್ತು ದತ್ತಾಂಶ ಭದ್ರತೆ',
    'trust.subheading': 'ಯೋಜನೆಸಾರಥಿ ನಾಗರಿಕರಿಗೆ ಸರಿಯಾದ ಸರ್ಕಾರಿ ಮಾಹಿತಿಯನ್ನು ತಲುಪಿಸಲು ರೂಪಿಸಲಾದ ಸ್ವತಂತ್ರ ನಾಗರಿಕ-ತಂತ್ರಜ್ಞಾನ ವೇದಿಕೆಯಾಗಿದೆ.',
    'trust.pillar1.title': '೧೦೦% ಅಧಿಕೃತ .gov.in ಮೂಲ ದೃಢೀಕರಣ',
    'trust.pillar1.desc': 'ನಮ್ಮಲ್ಲಿರುವ ಪ್ರತಿಯೊಂದು ಯೋಜನೆಯನ್ನು ಪ್ರಕಟಿಸುವ ಮುನ್ನ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಆದೇಶಗಳು, ಗೆಜೆಟ್ ಹಾಗೂ ಇಲಾಖಾ ವೆಬ್‌ಸೈಟ್‌ಗಳೊಂದಿಗೆ ತಾಳೆ ನೋಡಲಾಗುತ್ತದೆ.',
    'trust.pillar2.title': 'ಗೌಪ್ಯತೆಗೆ ಮೊದಲ ಆದ್ಯತೆ',
    'trust.pillar2.desc': 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು, ಅರ್ಹತೆ ಪರೀಕ್ಷಿಸಲು ನಿಮ್ಮ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನಾವು ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.',
    'trust.pillar3.title': 'ಎಐ ಮತ್ತು ಅಧಿಕೃತ ನಿಯಮಗಳ ಪ್ರತ್ಯೇಕತೆ',
    'trust.pillar3.desc': 'ನಮ್ಮ ಎಐ ಸಹಾಯಕ ಕನ್ನಡದಲ್ಲಿ ಸಂಭಾಷಣೆ ನಡೆಸಲು ನೆರವಾಗುತ್ತದೆ, ಆದರೆ ಅರ್ಹತೆಯು ಸರ್ಕಾರದ ಅಧಿಕೃತ ನಿಯಮಾವಳಿಗಳ ಆಧಾರದ ಮೇಲೆಯೇ ನಿರ್ಧಾರವಾಗುತ್ತದೆ.',

    // FAQ
    'faq.heading': 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೋತ್ತರಗಳು (FAQ)',
    'faq.subheading': 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ ಮತ್ತು ಯೋಜನೆಸಾರಥಿ ಬಳಕೆ ಕುರಿತ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು.',
    'faq.q1': 'ಯೋಜನೆಸಾರಥಿ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟೇ?',
    'faq.a1': 'ಯೋಜನೆಸಾರಥಿ ನಾಗರಿಕರಿಗೆ ನೆರವಾಗಲು ರೂಪಿಸಲಾದ ಸ್ವತಂತ್ರ ಸಿವಿಕ್-ಟೆಕ್ ಉಪಕ್ರಮವಾಗಿದೆ. ಇಲ್ಲಿರುವ ಎಲ್ಲ ಮಾಹಿತಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಲಿಂಕ್‌ಗಳು ಸೇವಾ ಸಿಂಧು, ನಾಡಕಚೇರಿ ಮುಂತಾದ ಸರ್ಕಾರದ ಅಧಿಕೃತ .gov.in ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ನಿರ್ದೇಶಿಸುತ್ತವೆ.',
    'faq.q2': 'ಈ ವೇದಿಕೆ ಬಳಸಲು ಹಣ ನೀಡಬೇಕೇ ಅಥವಾ ಆಧಾರ್ ಸಂಖ್ಯೆ ನೀಡಬೇಕೇ?',
    'faq.a2': 'ಖಂಡಿತಾ ಇಲ್ಲ! ಯೋಜನೆಸಾರಥಿ ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿದೆ. ಯೋಜನೆಗಳ ಮಾಹಿತಿ ಪಡೆಯಲು ಆಧಾರ್ ಸಂಖ್ಯೆ, ಒಟಿಪಿ ಅಥವಾ ಯಾವುದೇ ಶುಲ್ಕ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
    'faq.q3': 'ಅರ್ಹತೆ ಲೆಕ್ಕಾಚಾರ ಎಷ್ಟು ನಿಖರವಾಗಿದೆ?',
    'faq.a3': 'ನಮ್ಮ ವ್ಯವಸ್ಥೆಯು ಸರ್ಕಾರದ ಅಧಿಕೃತ ಆದೇಶಗಳಲ್ಲಿ ನಿಗದಿಪಡಿಸಿದ ವಯಸ್ಸು, ಆದಾಯ ಮಿತಿ, ಕರ್ನಾಟಕದ ವಾಸ್ತವ್ಯ ಮತ್ತು ಪಡಿತರ ಚೀಟಿ ನಿಯಮಗಳ ಆಧಾರದ ಮೇಲೆ ಖಚಿತವಾಗಿ ಫಲಿತಾಂಶ ನೀಡುತ್ತದೆ.',
    'faq.q4': 'ಇಲ್ಲಿಯೇ ನೇರವಾಗಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?',
    'faq.a4': 'ಸರ್ಕಾರದ ಸೇವಾ ಸಿಂಧು (sevasindhu.karnataka.gov.in) ಮುಂತಾದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳ ಹೊರತಾಗಿ ಬೇರೆಲ್ಲಿಯೂ ಅಧಿಕೃತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ನಾವು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ನೇರ ಲಿಂಕ್ ನೀಡುತ್ತೇವೆ.',
    'faq.q5': 'ಕನ್ನಡದಲ್ಲಿ ಮಾಹಿತಿ ಲಭ್ಯವಿದೆಯೇ?',
    'faq.a5': 'ಹೌದು! ಯೋಜನೆಸಾರಥಿ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಎರಡೂ ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆ. ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ EN | ಕನ್ನಡ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ ತಕ್ಷಣ ಭಾಷೆ ಬದಲಾಯಿಸಬಹುದು.',

    // Footer
    'footer.description': 'ಸರ್ಕಾರಿ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ಪ್ರತಿ ಮನೆ-ಮನಕ್ಕೂ ಸುಲಭವಾಗಿ ತಲುಪಿಸಲು ರೂಪಿಸಲಾದ ನಾಗರಿಕ-ಸ್ನೇಹಿ ತಂತ್ರಜ್ಞಾನ ಉಪಕ್ರಮ.',
    'footer.colSchemes': 'ವಿಭಾಗವಾರು ಯೋಜನೆಗಳು',
    'footer.colPortals': 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು',
    'footer.colCivic': 'ನಾಗರಿಕ ಉಪಕ್ರಮ',
    'footer.disclaimer': 'ಗಮನಿಸಿ: ಯೋಜನೆಸಾರಥಿ ಕೇವಲ ನಾಗರಿಕ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶಿಯಾಗಿದೆ. ಇದು ಯಾವುದೇ ಅರ್ಜಿ ಶುಲ್ಕ ಪಡೆಯುವುದಿಲ್ಲ ಅಥವಾ ಮಂಜೂರಾತಿ ನೀಡುವುದಿಲ್ಲ. ಅಂತಿಮ ಅರ್ಜಿ ಸಲ್ಲಿಕೆಗೆ ಅಧಿಕೃತ .gov.in ಪೋರ್ಟಲ್‌ಗಳನ್ನೇ ಬಳಸಬೇಕು.',
    'footer.rights': 'ಯೋಜನೆಸಾರಥಿ ಸಿವಿಕ್ ಟೆಕ್ ಯೋಜನೆ. ನಾಗರಿಕ ಕಲ್ಯಾಣ ಪಾರದರ್ಶಕತೆಗಾಗಿ ಸಮರ್ಪಿತ.',
    'footer.portalSevaSindhu': 'ಸೇವಾ ಸಿಂಧು ಕರ್ನಾಟಕ',
    'footer.portalNadakacheri': 'ನಾಡಕಚೇರಿ (ಕಂದಾಯ ಇಲಾಖೆ)',
    'footer.portalPmKisan': 'ಪಿಎಂ-ಕಿಸಾನ್ ಪೋರ್ಟಲ್',
    'footer.portalEpass': 'ಕರ್ನಾಟಕ ಇ-ಪಾಸ್ / ಎಸ್‌ಎಸ್‌ಪಿ',

    // Common UI
    'common.all': 'ಎಲ್ಲ',
    'common.search': 'ಹುಡುಕಿ',
    'common.filter': 'ಫಿಲ್ಟರ್',
    'common.level': 'ಸರ್ಕಾರದ ಹಂತ',
    'common.category': 'ವಿಭಾಗ',
    'common.online': 'ಆನ್‌ಲೈನ್ ಅರ್ಜಿ',
    'common.offline': 'ಕಚೇರಿ ಅರ್ಜಿ',
    'common.hybrid': 'ಹೈಬ್ರಿಡ್ / ಕೇಂದ್ರಗಳು',
    'common.back': 'ಹಿಂದೆ',
    'common.close': 'ಮುಚ್ಚಿ',
    'common.learnMore': 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ',
    'common.officialSite': 'ಅಧಿಕೃತ .gov.in ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
    'common.requiredDocs': 'ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('schemesathi_language');
    if (saved === 'kn' || saved === 'en') return saved;
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('schemesathi_language', lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'kn' : 'en');
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    const langDict = translations[language];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    if (translations.en[key]) {
      return translations.en[key];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      <div className={language === 'kn' ? 'font-kannada' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

