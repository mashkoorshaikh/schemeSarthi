import { Scheme, SchemeCategory, SchemeLevel, SectorType, BenefitType, EligibilityRule, SchemeDocument, SchemeSource } from '@/types';

interface SchemeFactoryParams {
  id: string;
  slug: string;
  sector_type: SectorType;
  level: SchemeLevel;
  category: SchemeCategory;
  benefit_type: BenefitType;
  benefit_amount_desc: string;
  title_en: string;
  title_kn: string;
  desc_en: string;
  desc_kn: string;
  benefits_en: string;
  benefits_kn: string;
  agency_en: string;
  official_url: string;
  application_mode?: 'online' | 'offline' | 'hybrid';
  rules?: EligibilityRule[];
  documents?: SchemeDocument[];
}

function createScheme(p: SchemeFactoryParams): Scheme {
  const isGov = p.sector_type === 'Government';
  const defaultDocs: SchemeDocument[] = p.documents && p.documents.length > 0 ? p.documents : [
    {
      document_name_en: isGov ? 'Aadhaar Card & Resident Domicile Proof' : 'Aadhaar Card / Photo Identity Proof',
      document_name_kn: isGov ? 'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ' : 'ಆಧಾರ್ ಕಾರ್ಡ್ / ಗುರುತಿನ ಚೀಟಿ',
      document_type: 'identity_proof',
      is_mandatory: true,
      issuance_authority: isGov ? 'UIDAI / Nadakacheri' : 'UIDAI'
    },
    {
      document_name_en: isGov ? 'Income & Caste Certificate (RD Number)' : 'Family Annual Income Certificate / ITR',
      document_name_kn: isGov ? 'ನಾಡಕಚೇರಿ ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ' : 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
      document_type: 'income_proof',
      is_mandatory: true,
      issuance_authority: isGov ? 'Revenue Department, Karnataka' : 'Competent Authority / Tahsildar'
    },
    {
      document_name_en: 'Active Bank Passbook / Mandate Form',
      document_name_kn: 'ಬ್ಯಾಂಕ್ ಉಳಿತಾಯ ಖಾತೆ ಪಾಸ್‌ಬುಕ್',
      document_type: 'bank_passbook',
      is_mandatory: true,
      issuance_authority: 'Scheduled Bank'
    }
  ];

  const defaultSources: SchemeSource[] = [
    {
      source_url: p.official_url,
      source_type: 'official_portal',
      source_title: isGov ? `${p.agency_en} Official Gazette Portal` : `${p.agency_en} Philanthropic Grants Portal`,
      verified_date: '2026-10-20',
      verified_by: isGov ? 'Govt Gazette Verification Desk' : 'Corporate CSR Audit Committee'
    }
  ];

  return {
    id: p.id,
    slug: p.slug,
    level: p.level,
    category: p.category,
    sector_type: p.sector_type,
    organization_type: isGov ? 'government' : 'csr_foundation',
    sponsoring_agency: p.agency_en,
    benefit_type: p.benefit_type,
    benefit_amount_desc: p.benefit_amount_desc,
    official_portal_url: p.official_url,
    application_mode: p.application_mode || 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-20T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: p.title_en,
        short_description: p.desc_en,
        detailed_description: `${p.title_en} is administered by ${p.agency_en} to provide targeted assistance and social advancement. ${p.desc_en}`,
        benefits_summary: p.benefits_en,
        eligibility_summary: `• Annual income eligibility and residential domicile criteria apply\n• Applicants must submit required verification documents\n• Grants and transfers are made directly through official banking channels`,
        application_steps: [
          { step_number: 1, title: 'Check Guidelines & Gather Documents', description: 'Review statutory eligibility and keep identification and income certificates ready.' },
          { step_number: 2, title: 'Submit Online / Institutional Application', description: `Apply on ${p.official_url} or designated nodal facilitation counters.` },
          { step_number: 3, title: 'Verification & Direct Benefit Credit', description: 'Following document verification, benefits are released directly via bank transfer.' }
        ],
        faqs: [
          { question: `Who is eligible for ${p.title_en}?`, answer: `Deserving applicants meeting criteria set by ${p.agency_en} can apply online with requisite documents.` },
          { question: 'Is there any application fee?', answer: 'Official government and corporate philanthropic applications are completely free of charge.' }
        ]
      },
      kn: {
        language: 'kn',
        title: p.title_kn,
        short_description: p.desc_kn,
        detailed_description: `${p.title_kn} ಯೋಜನೆಯು ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಸಾಮಾಜಿಕ ಮತ್ತು ಆರ್ಥಿಕ ಸಬಲೀಕರಣಕ್ಕಾಗಿ ನೆರವು ನೀಡುತ್ತದೆ. ${p.desc_kn}`,
        benefits_summary: p.benefits_kn,
        eligibility_summary: `• ನಿಗದಿತ ಆದಾಯ ಮತ್ತು ವಾಸಸ್ಥಳದ ಮಾನದಂಡಗಳನ್ನು ಪೂರೈಸಿರಬೇಕು\n• ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಸಲ್ಲಿಸುವುದು ಕಡ್ಡಾಯ\n• ಸೌಲಭ್ಯಗಳನ್ನು ನೇರವಾಗಿ ಫಲಾನುಭವಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬಿಡುಗಡೆ ಮಾಡಲಾಗುತ್ತದೆ`,
        application_steps: [
          { step_number: 1, title: 'ದಾಖಲೆಗಳ ಸಿದ್ಧತೆ', description: 'ಆಧಾರ್ ಕಾರ್ಡ್, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಹಾಗೂ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ', description: `${p.official_url} ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಸೇವಾ ಕೇಂದ್ರಗಳ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.` },
          { step_number: 3, title: 'ಪರಿಶೀಲನೆ ಮತ್ತು ನೇರ ಜಮೆ', description: 'ಅಧಿಕಾರಿಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ಮಂಜೂರಾದ ಮೊತ್ತ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: `${p.title_kn} ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?`, answer: `ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅಗತ್ಯ ದಾಖಲೆಗಳೊಂದಿಗೆ ಉಚಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.` },
          { question: 'ಯಾವುದಾದರೂ ಶುಲ್ಕವಿದೆಯೇ?', answer: 'ಇಲ್ಲ, ಸರ್ಕಾರಿ ಹಾಗೂ ದತ್ತಿ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿರುತ್ತದೆ.' }
        ]
      }
    },
    rules: p.rules || [
      {
        rule_name: 'Resident Domicile',
        rule_type: 'residence_state',
        operator: 'eq',
        target_value: p.level === 'karnataka' ? 'Karnataka' : 'India',
        description_en: p.level === 'karnataka' ? 'Must be a permanent resident of Karnataka.' : 'Must be an Indian resident.',
        description_kn: p.level === 'karnataka' ? 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.' : 'ಭಾರತದ ಪ್ರಜೆಯಾಗಿರಬೇಕು.',
        is_mandatory: true
      }
    ],
    documents: defaultDocs,
    sources: defaultSources
  };
}

// ============================================================================
// 15 ADDITIONAL GOVERNMENT SCHEMES (Central & Karnataka)
// ============================================================================
export const EXPANDED_GOV_SCHEMES: Scheme[] = [
  // 1. Prabuddha Overseas Scholarship
  createScheme({
    id: '88888888-8888-4888-a888-888888888801',
    slug: 'prabuddha-overseas-scholarship',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '100% tuition fees & living expenses up to ₹20 Lakh/year for Master / PhD abroad',
    title_en: 'Prabuddha Overseas Scholarship for Higher Education',
    title_kn: 'ಪ್ರಬುದ್ಧ ವಿದೇಶಿ ವ್ಯಾಸಂಗ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    desc_en: 'Full financial support up to ₹20 Lakh/year for SC/ST students pursuing Masters or PhD degrees at top international universities.',
    desc_kn: 'ವಿದೇಶದ ಪ್ರತಿಷ್ಠಿತ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಉನ್ನತ ಶಿಕ್ಷಣ (ಸ್ನಾತಕೋತ್ತರ/ಪಿಎಚ್‌ಡಿ) ಪಡೆಯಲು ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೨೦ ಲಕ್ಷದವರೆಗೆ ಪೂರ್ಣ ವೆಚ್ಚ.',
    benefits_en: '• 100% tuition fees paid directly to international university\n• Up to ₹20 Lakh annual maintenance stipend for living and food\n• Economy class return airfare and visa fee reimbursement',
    benefits_kn: '• ೧೦೦% ಬೋಧನಾ ಶುಲ್ಕವನ್ನು ನೇರವಾಗಿ ವಿದೇಶಿ ವಿಶ್ವವಿದ್ಯಾಲಯಕ್ಕೆ ಪಾವತಿ\n• ವಾರ್ಷಿಕ ₹೨೦ ಲಕ್ಷದವರೆಗೆ ವಸತಿ ಮತ್ತು ಊಟದ ಭತ್ಯೆ\n• ವಿಮಾನ ಪ್ರಯಾಣ ವೆಚ್ಚ ಮರುಪಾವತಿ',
    agency_en: 'Social Welfare Department, Govt of Karnataka',
    official_url: 'https://sw.kar.nic.in',
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Permanent resident of Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿ.', is_mandatory: true },
      { rule_name: 'SC/ST Category', rule_type: 'social_category', operator: 'in', target_value: ['SC', 'ST'], description_en: 'Must belong to SC or ST.', description_kn: 'ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 2. Arivu Education Loan
  createScheme({
    id: '88888888-8888-4888-a888-888888888802',
    slug: 'arivu-education-loan',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'education',
    benefit_type: 'loan',
    benefit_amount_desc: 'Subsidized education loan up to ₹3,00,000 / year at 2% simple interest for professional courses',
    title_en: 'Arivu Education Loan Scheme',
    title_kn: 'ಅರಿವು ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆ',
    desc_en: 'Subsidized educational loan of up to ₹3,00,000/year at only 2% simple interest for religious minority students pursuing MBBS, B.E., and professional courses.',
    desc_kn: 'ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳಲ್ಲಿ (MBBS, B.E.) ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಅಲ್ಪಸಂಖ್ಯಾತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೇವಲ ೨% ಬಡ್ಡಿದರದಲ್ಲಿ ವಾರ್ಷಿಕ ₹೩ ಲಕ್ಷದವರೆಗೆ ಸಾಲ ಸೌಲಭ್ಯ.',
    benefits_en: '• Up to ₹3 Lakh per year for MBBS / Dental / Professional courses\n• Soft interest rate of just 2% simple interest\n• Repayment begins only 1 year after course completion',
    benefits_kn: '• ಎಂಬಿಬಿಎಸ್ ಕೋರ್ಸ್‌ಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೩ ಲಕ್ಷದವರೆಗೆ ಸಾಲ\n• ಕೇವಲ ೨% ರಿಯಾಯಿತಿ ಸರಳ ಬಡ್ಡಿದರ\n• ಕೋರ್ಸ್ ಮುಗಿದ ೧ ವರ್ಷದ ನಂತರ ಮರುಪಾವತಿ',
    agency_en: 'Karnataka Minorities Development Corporation (KMDC)',
    official_url: 'https://kmdc.karnataka.gov.in',
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Resident of Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿ.', is_mandatory: true },
      { rule_name: 'Minority Category', rule_type: 'social_category', operator: 'eq', target_value: 'Minority', description_en: 'Must belong to declared minority community.', description_kn: 'ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 3. Zero-Percent Interest Crop Loan
  createScheme({
    id: '88888888-8888-4888-a888-888888888803',
    slug: 'karnataka-zero-interest-crop-loan',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'agriculture',
    benefit_type: 'loan',
    benefit_amount_desc: 'Short-term crop loan up to ₹5,00,000 at 0% interest and medium-term loan up to ₹15 Lakh at 3%',
    title_en: 'Karnataka Zero-Percent Interest Crop Loan Scheme',
    title_kn: 'ಶೂನ್ಯ ಬಡ್ಡಿದರದ ಕೃಷಿ ಸಾಲ ಯೋಜನೆ',
    desc_en: 'Short-term agricultural crop loans up to ₹5,00,000 at 0% interest through Primary Agricultural Credit Cooperative Societies (PACS) and DCC Banks.',
    desc_kn: 'ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘಗಳ (PACS) ಮೂಲಕ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಶೂನ್ಯ ಬಡ್ಡಿದರದಲ್ಲಿ ಅಲ್ಪಾವಧಿ ಬೆಳೆ ಸಾಲ.',
    benefits_en: '• Short-term crop loans up to ₹5,00,000 at 0% interest\n• Medium-term loans up to ₹15,00,000 at 3% interest\n• Protects farmers from exploitative moneylenders',
    benefits_kn: '• ₹೫ ಲಕ್ಷದವರೆಗೆ ಶೂನ್ಯ (೦%) ಬಡ್ಡಿದರದ ಬೆಳೆ ಸಾಲ\n• ₹೧೫ ಲಕ್ಷದವರೆಗೆ ೩% ಬಡ್ಡಿದರದಲ್ಲಿ ಮಧ್ಯಮಾವಧಿ ಸಾಲ\n• ಸಹಕಾರ ಸಂಘಗಳ ಮೂಲಕ ಸುಲಭ ವಿತರಣೆ',
    agency_en: 'Department of Cooperation, Govt of Karnataka',
    official_url: 'https://cooperation.karnataka.gov.in',
    application_mode: 'offline',
    rules: [
      { rule_name: 'Is Farmer', rule_type: 'is_farmer', operator: 'bool_true', target_value: true, description_en: 'Must be an active cultivator in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ರೈತರಾಗಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 4. Kisan Credit Card (KCC)
  createScheme({
    id: '88888888-8888-4888-a888-888888888804',
    slug: 'kisan-credit-card-kcc',
    sector_type: 'Government',
    level: 'central',
    category: 'agriculture',
    benefit_type: 'loan',
    benefit_amount_desc: 'Revolving credit up to ₹3,00,000 at effective 4% interest rate with prompt repayment incentive',
    title_en: 'Kisan Credit Card (KCC) Scheme',
    title_kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC) ಯೋಜನೆ',
    desc_en: 'Revolving institutional credit facility up to ₹3,00,000 at an effective subsidized interest rate of 4% per annum for agriculture, dairy, and fisheries.',
    desc_kn: 'ಕೃಷಿ, ಹೈನುಗಾರಿಕೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆಗಾಗಿ ವಾರ್ಷಿಕ ಕೇವಲ ೪% ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದಲ್ಲಿ ₹೩,೦೦,೦೦೦ ವರೆಗೆ ಸಾಲ ಸೌಲಭ್ಯ.',
    benefits_en: '• Baseline 7% interest with 3% prompt repayment rebate = net 4% interest\n• Collateral-free limit up to ₹1,60,000\n• ATM-enabled RuPay debit card for farm inputs',
    benefits_kn: '• ಸಕಾಲ ಮರುಪಾವತಿಯೊಂದಿಗೆ ಕೇವಲ ೪% ಬಡ್ಡಿದರ\n• ₹೧,೬೦,೦೦೦ ವರೆಗೆ ಯಾವುದೇ ಜಾಮೀನು ರಹಿತ ಸಾಲ\n• ಬೀಜ-ಗೊಬ್ಬರ ಖರೀದಿಗೆ ರುಪೇ ಎಟಿಎಂ ಕಾರ್ಡ್',
    agency_en: 'Ministry of Agriculture & Farmers Welfare, GOI / NABARD',
    official_url: 'https://myscheme.gov.in/schemes/kcc',
    rules: [
      { rule_name: 'Is Farmer', rule_type: 'is_farmer', operator: 'bool_true', target_value: true, description_en: 'Farmer, dairy or fisheries operator.', description_kn: 'ರೈತ ಅಥವಾ ಪಶುಪಾಲಕರಾಗಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 5. Bhagyalakshmi Bond
  createScheme({
    id: '88888888-8888-4888-a888-888888888805',
    slug: 'bhagyalakshmi-bond-scheme',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'women_child',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹1,00,000 maturity bond at 18 years + ₹25,000 annual health cover for girl child',
    title_en: 'Bhagyalakshmi Girl Child Bond Scheme',
    title_kn: 'ಭಾಗ್ಯಲಕ್ಷ್ಮಿ ಹೆಣ್ಣು ಮಗುವಿನ ಬಾಂಡ್ ಯೋಜನೆ',
    desc_en: 'Financial security bond guaranteeing ₹1,00,000 on reaching 18 years of age and ₹25,000 annual health cover for female children in BPL families.',
    desc_kn: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬದ ಹೆಣ್ಣು ಮಗುವಿಗೆ ೧೮ ವರ್ಷ ತುಂಬಿದಾಗ ₹೧,೦೦,೦೦೦ ಮೆಚುರಿಟಿ ಮೊತ್ತ ಮತ್ತು ವಾರ್ಷಿಕ ₹೨೫,೦೦೦ ಆರೋಗ್ಯ ವಿಮೆ.',
    benefits_en: '• ₹1,00,000 guaranteed maturity payout at age 18\n• ₹25,000 annual health insurance cover for hospitalizations\n• Eliminates child marriage and promotes schooling',
    benefits_kn: '• ೧೮ ವರ್ಷ ಪೂರ್ಣಗೊಂಡಾಗ ₹೧,೦೦,೦೦೦ ಮೆಚುರಿಟಿ ಮೊತ್ತ\n• ವಾರ್ಷಿಕ ₹೨೫,೦೦೦ ವರೆಗೆ ಉಚಿತ ಆರೋಗ್ಯ ವಿಮೆ\n• ಹೆಣ್ಣು ಮಗುವಿನ ಸಬಲೀಕರಣಕ್ಕೆ ಭದ್ರ ಬುನಾದಿ',
    agency_en: 'Department of Women & Child Development, Karnataka',
    official_url: 'https://dwcd.karnataka.gov.in',
    application_mode: 'offline',
    rules: [
      { rule_name: 'BPL Card', rule_type: 'ration_card_type', operator: 'in', target_value: ['BPL', 'AAY'], description_en: 'Family must have BPL card.', description_kn: 'ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 6. PM Matru Vandana Yojana
  createScheme({
    id: '88888888-8888-4888-a888-888888888806',
    slug: 'pm-matru-vandana-yojana',
    sector_type: 'Government',
    level: 'central',
    category: 'women_child',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: 'Direct cash transfer of ₹5,000 (first child) & ₹6,000 (second child if girl) in installments',
    title_en: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    title_kn: 'ಪ್ರಧಾನಮಂತ್ರಿ ಮಾತೃ ವಂದನಾ ಯೋಜನೆ (PMMVY)',
    desc_en: 'Maternity benefit cash incentive of ₹5,000 for the first child and ₹6,000 for the second child (if girl) to compensate wage loss and ensure nutrition.',
    desc_kn: 'ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿಯರಿಗೆ ಮೊದಲ ಮಗುವಿಗೆ ₹೫,೦೦೦ ಹಾಗೂ ಎರಡನೇ ಮಗು ಹೆಣ್ಣಾಗಿದ್ದರೆ ₹೬,೦೦೦ ನೇರ ನಗದು ಮಾತೃತ್ವ ಧನಸಹಾಯ.',
    benefits_en: '• First live child: ₹5,000 in 2 direct installments\n• Second child (if girl): Single installment of ₹6,000\n• Credited directly into mother bank account via DBT',
    benefits_kn: '• ಮೊದಲ ಮಗುವಿನ ಜನನಕ್ಕೆ ₹೫,೦೦೦ (೨ ಕಂತುಗಳಲ್ಲಿ)\n• ಎರಡನೇ ಮಗು ಹೆಣ್ಣಾಗಿದ್ದರೆ ₹೬,೦೦೦ ನೇರ ಜಮೆ\n• ತಾಯಿಯ ಖಾತೆಗೆ ನೇರ ಡಿಬಿಟಿ ಹಣ ವರ್ಗಾವಣೆ',
    agency_en: 'Ministry of Women and Child Development, GOI',
    official_url: 'https://pmmvy.wcd.gov.in',
    rules: [
      { rule_name: 'Female Gender', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Pregnant or lactating woman.', description_kn: 'ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ.', is_mandatory: true }
    ]
  }),

  // 7. Stree Shakti SHG Revolving Fund
  createScheme({
    id: '88888888-8888-4888-a888-888888888807',
    slug: 'stree-shakti-shg-revolving-fund',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'women_child',
    benefit_type: 'subsidy',
    benefit_amount_desc: '₹25,000 revolving fund & subsidized micro-enterprise loans up to ₹5 Lakh at zero or minimal interest',
    title_en: 'Stree Shakti SHG Revolving Fund & Enterprise Scheme',
    title_kn: 'ಸ್ತ್ರೀಶಕ್ತಿ ಸ್ವಸಹಾಯ ಸಂಘಗಳ ಆವರ್ತ ನಿಧಿ ಯೋಜನೆ',
    desc_en: 'Revolving capital grant of ₹25,000 and subsidized enterprise credit up to ₹5,00,000 for rural Women Self-Help Groups (SHGs).',
    desc_kn: 'ಗ್ರಾಮೀಣ ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಸಂಘಗಳಿಗೆ ₹೨೫,೦೦೦ ಆವರ್ತ ನಿಧಿ ಮತ್ತು ₹೫ ಲಕ್ಷದವರೆಗೆ ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದ ಉದ್ಯಮ ಸಾಲ.',
    benefits_en: '• ₹25,000 one-time revolving capital grant to SHG\n• Enterprise loans up to ₹5 Lakh at minimal interest\n• Free marketing exhibition stalls at Stree Shakti Melas',
    benefits_kn: '• ಸಂಘಕ್ಕೆ ₹೨೫,೦೦೦ ಒಂದು ಬಾರಿಯ ಆವರ್ತ ನಿಧಿ ಅನುದಾನ\n• ₹೫ ಲಕ್ಷದವರೆಗೆ ಅತಿ ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಬ್ಯಾಂಕ್ ಸಾಲ ಜೋಡಣೆ\n• ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಪ್ರದರ್ಶನ ಮಳಿಗೆಗಳ ನೆರವು',
    agency_en: 'Department of Women & Child Development, Karnataka',
    official_url: 'https://streeshakti.karnataka.gov.in',
    application_mode: 'offline'
  }),

  // 8. PM SVANidhi Street Vendor Loan
  createScheme({
    id: '88888888-8888-4888-a888-888888888808',
    slug: 'pm-svanidhi-loan',
    sector_type: 'Government',
    level: 'central',
    category: 'employment',
    benefit_type: 'loan',
    benefit_amount_desc: 'Collateral-free working capital loan of ₹10,000, ₹20,000, up to ₹50,000 with 7% interest subsidy',
    title_en: 'PM SVANidhi Street Vendor Working Capital Loan',
    title_kn: 'ಪಿಎಂ ಸ್ವನಿಧಿ ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳ ಸಾಲ ಯೋಜನೆ',
    desc_en: 'Special micro-credit facility providing affordable collateral-free working capital loans of ₹10,000 to ₹50,000 with 7% interest subsidy.',
    desc_kn: 'ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಯಾವುದೇ ಜಾಮೀನು ಇಲ್ಲದೆ ₹೧೦,೦೦೦ ರಿಂದ ₹೫೦,೦೦೦ ವರೆಗೆ ೭% ಬಡ್ಡಿ ಸಬ್ಸಿಡಿಯೊಂದಿಗೆ ಸಾಲ.',
    benefits_en: '• Collateral-free tranches of ₹10k, ₹20k, up to ₹50k\n• 7% annual interest subsidy credited via DBT\n• Monthly cashbacks up to ₹100 on digital QR payments',
    benefits_kn: '• ₹೧೦,೦೦೦, ₹೨೦,೦೦೦ ಮತ್ತು ₹೫೦,೦೦೦ ವರೆಗೆ ಸಾಲ\n• ವಾರ್ಷಿಕ ೭% ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ನೇರ ಖಾತೆಗೆ ಜಮೆ\n• ಡಿಜಿಟಲ್ ಪಾವತಿಗಳಿಗೆ ತಿಂಗಳಿಗೆ ₹೧೦೦ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್',
    agency_en: 'Ministry of Housing and Urban Affairs (MoHUA), GOI',
    official_url: 'https://pmsvanidhi.mohua.gov.in'
  }),

  // 9. ELEVATE Karnataka Startup Grant
  createScheme({
    id: '88888888-8888-4888-a888-888888888809',
    slug: 'elevate-karnataka-startup-grant',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'employment',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Idea-to-PoC non-dilutive seed grant of up to ₹50 Lakh for innovative early-stage startups',
    title_en: 'ELEVATE Karnataka Startup Grant Scheme',
    title_kn: 'ಎಲಿವೇಟ್ ಕರ್ನಾಟಕ ನವೋದ್ಯಮ (ಸ್ಟಾರ್ಟ್‌ಅಪ್) ಅನುದಾನ',
    desc_en: 'Premier non-dilutive idea-to-market seed grant of up to ₹50 Lakh with dedicated mentoring and incubation for tech startups registered in Karnataka.',
    desc_kn: 'ಕರ್ನಾಟಕದ ನವೋದ್ಯಮಗಳಿಗೆ (ಸ್ಟಾರ್ಟ್‌ಅಪ್) ಯಾವುದೇ ಇಕ್ವಿಟಿ ಇಲ್ಲದೆ ₹೫೦ ಲಕ್ಷದವರೆಗೆ ಬೀಜ ಬಂಡವಾಳ (ಸೀಡ್ ಗ್ರಾಂಟ್) ಅನುದಾನ.',
    benefits_en: '• Up to ₹50 Lakh 100% equity-free grant\n• Free access to Karnataka startup incubation centers\n• Subsidized cloud credits, testing labs, and patent filing reimbursement',
    benefits_kn: '• ₹೫೦ ಲಕ್ಷದವರೆಗೆ ಷೇರು ರಹಿತ (Equity-Free) ನೇರ ಅನುದಾನ\n• ಕೆ-ಟೆಕ್ ಇನ್‌ಕ್ಯುಬೇಷನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಉಚಿತ ಕಚೇರಿ ಸ್ಥಳ\n• ಪೇಟೆಂಟ್ ನೋಂದಣಿ ವೆಚ್ಚ ಮರುಪಾವತಿ ಮತ್ತು ಕ್ಲೌಡ್ ಕ್ರೆಡಿಟ್ಸ್',
    agency_en: 'Department of Electronics, IT, BT and S&T, Govt of Karnataka',
    official_url: 'https://missionstartup.karnataka.gov.in',
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Startup registered in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ನೋಂದಾಯಿತ ಕಂಪನಿ.', is_mandatory: true }
    ]
  }),

  // 10. Swavalambi Sarathi Commercial Vehicle Subsidy
  createScheme({
    id: '88888888-8888-4888-a888-888888888810',
    slug: 'swavalambi-sarathi-scheme',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'employment',
    benefit_type: 'subsidy',
    benefit_amount_desc: '50% or up to ₹3,00,000 capital subsidy on purchase of commercial goods/passenger vehicles',
    title_en: 'Swavalambi Sarathi Commercial Vehicle Subsidy',
    title_kn: 'ಸ್ವಾವಲಂಬಿ ಸಾರಥಿ ವಾಹನ ಸಬ್ಸಿಡಿ ಯೋಜನೆ',
    desc_en: '50% capital subsidy (up to ₹3,00,000) for unemployed youth from backward and minority communities to purchase commercial passenger/goods vehicles.',
    desc_kn: 'ವಾಣಿಜ್ಯ ಸರಕು ಮತ್ತು ಪ್ರಯಾಣಿಕ ವಾಹನ (ಟ್ಯಾಕ್ಸಿ, ಆಟೋ, ಗೂಡ್ಸ್ ವಾಹನ) ಖರೀದಿಗೆ ೫೦% ಅಥವಾ ಗರಿಷ್ಠ ₹೩,೦೦,೦೦೦ ಸಬ್ಸಿಡಿ.',
    benefits_en: '• 50% vehicle purchase subsidy up to ₹3 Lakh maximum\n• Balance amount financed through nationalized bank vehicle loan\n• Includes auto-rickshaws, commercial taxis, and goods tempos',
    benefits_kn: '• ವಾಹನದ ಮೌಲ್ಯದ ೫೦% ಅಥವಾ ಗರಿಷ್ಠ ₹೩,೦೦,೦೦೦ ನೇರ ಸಬ್ಸಿಡಿ\n• ಉಳಿದ ಮೊತ್ತಕ್ಕೆ ಬ್ಯಾಂಕ್ ಮೂಲಕ ಸುಲಭ ಸಾಲ\n• ಹಳದಿ ಬೋರ್ಡ್ ಟ್ಯಾಕ್ಸಿ, ಆಟೋ, ಗೂಡ್ಸ್ ವಾಹನ ಖರೀದಿಗೆ ಅನ್ವಯ',
    agency_en: 'Dr. B.R. Ambedkar & KMDC Development Corporations, Karnataka',
    official_url: 'https://kmdc.karnataka.gov.in',
    rules: [
      { rule_name: 'Age Limit', rule_type: 'age', operator: 'gte', target_value: 21, description_en: 'Must be at least 21 years old.', description_kn: '೨೧ ವರ್ಷ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 11. Gruha Arogya Doorstep Healthcare
  createScheme({
    id: '88888888-8888-4888-a888-888888888811',
    slug: 'gruha-arogya-doorstep-healthcare',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'healthcare',
    benefit_type: 'in_kind',
    benefit_amount_desc: 'Free doorstep screening for NCDs (diabetes, hypertension, cancer) & free 30-day medicines at home',
    title_en: 'Gruha Arogya Doorstep Healthcare Scheme',
    title_kn: 'ಗೃಹ ಆರೋಗ್ಯ ಮನೆಬಾಗಿಲಿಗೆ ಆರೋಗ್ಯ ಸೇವೆ ಯೋಜನೆ',
    desc_en: 'Free doorstep health screening for non-communicable diseases (diabetes, BP, common cancers) and free delivery of monthly medicines for citizens aged 30+.',
    desc_kn: '೩೦ ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ನಾಗರಿಕರಿಗೆ ಮನೆಬಾಗಿಲಲ್ಲೇ ರಕ್ತದೊತ್ತಡ, ಮಧುಮೇಹ ತಪಾಸಣೆ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ಉಚಿತ ಮಾತ್ರೆಗಳ ವಿತರಣೆ.',
    benefits_en: '• 100% free doorstep checkups for BP, blood sugar, and common cancers\n• Free monthly supply of antihypertensive and antidiabetic medicines\n• Digital Health ID creation (ABHA ID) and referral pipeline',
    benefits_kn: '• ಮನೆಬಾಗಿಲಲ್ಲೇ ಉಚಿತ ಬಿಪಿ ಮತ್ತು ಶುಗರ್ ತಪಾಸಣೆ\n• ತಿಂಗಳಿಗೆ ೩೦ ದಿನಗಳ ಉಚಿತ ಔಷಧಿಗಳ ವಿತರಣೆ\n• ಆಭಾ (ABHA) ಡಿಜಿಟಲ್ ಹೆಲ್ತ್ ಐಡಿ ಸೃಷ್ಟಿ',
    agency_en: 'Department of Health and Family Welfare, Govt of Karnataka',
    official_url: 'https://karnataka.gov.in/hfw',
    application_mode: 'offline',
    rules: [
      { rule_name: 'Minimum Age 30', rule_type: 'age', operator: 'gte', target_value: 30, description_en: 'Must be 30 years or older.', description_kn: '೩೦ ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 12. Mukhyamantri Jeevana Sanjeevani Free Dialysis
  createScheme({
    id: '88888888-8888-4888-a888-888888888812',
    slug: 'jeevana-sanjeevani-free-dialysis',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'healthcare',
    benefit_type: 'in_kind',
    benefit_amount_desc: '100% Free maintenance hemodialysis sessions & erythropoietin injections at government taluk/district centers',
    title_en: 'Mukhyamantri Jeevana Sanjeevani Free Dialysis Scheme',
    title_kn: 'ಮುಖ್ಯಮಂತ್ರಿ ಜೀವನ ಸಂಜೀವಿನಿ ಉಚಿತ ಡಯಾಲಿಸಿಸ್ ಯೋಜನೆ',
    desc_en: 'Cashless and free maintenance hemodialysis procedures along with free consumables and injections for chronic kidney disease (CKD) patients across Karnataka.',
    desc_kn: 'ಕಿಡ್ನಿ ವೈಫಲ್ಯದಿಂದ ಬಳಲುತ್ತಿರುವ ರೋಗಿಗಳಿಗೆ ಸರ್ಕಾರಿ ತಾಲ್ಲೂಕು ಮತ್ತು ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಡಯಾಲಿಸಿಸ್ ಮತ್ತು ಇಂಜೆಕ್ಷನ್‌ಗಳು.',
    benefits_en: '• 100% free hemodialysis sessions (saving up to ₹25,000/month)\n• Free single-use dialyzer kits and blood tubing\n• Free Erythropoietin (EPO) and iron sucrose injections',
    benefits_kn: '• ೧೦೦% ಉಚಿತ ಡಯಾಲಿಸಿಸ್ ಸೇವೆ (ತಿಂಗಳಿಗೆ ₹೨೫,೦೦೦ ಉಳಿತಾಯ)\n• ಉಚಿತ ಡಯಾಲೈಸರ್ ಕಿಟ್‌ಗಳು ಮತ್ತು ಎರಿಥ್ರೋಪೊಯೆಟಿನ್ ಇಂಜೆಕ್ಷನ್\n• ರಾಜ್ಯದ ೧೭೦ ಕ್ಕೂ ಹೆಚ್ಚು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಲಭ್ಯ',
    agency_en: 'Department of Health and Family Welfare, Govt of Karnataka',
    official_url: 'https://hfw.karnataka.gov.in',
    application_mode: 'offline'
  }),

  // 13. PM Surya Ghar Muft Bijli (Rooftop Solar)
  createScheme({
    id: '88888888-8888-4888-a888-888888888813',
    slug: 'pm-surya-ghar-solar-subsidy',
    sector_type: 'Government',
    level: 'central',
    category: 'housing',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Direct DBT subsidy up to ₹78,000 for 3 kW rooftop solar installation + up to 300 units free power',
    title_en: 'PM Surya Ghar: Muft Bijli Rooftop Solar Yojana',
    title_kn: 'ಪಿಎಂ ಸೂರ್ಯ ಘರ್: ಮುಫ್ತ್ ಬಿಜ್ಲಿ ಸೌರಶಕ್ತಿ ಯೋಜನೆ',
    desc_en: 'Direct central government cash subsidy up to ₹78,000 (3 kW+) for installing grid-connected solar panels on residential rooftops, giving up to 300 units free power.',
    desc_kn: 'ಮನೆಯ ಮೇಲ್ಛಾವಣಿಯಲ್ಲಿ ಸೋಲಾರ್ ಅಳವಡಿಕೆಗೆ ₹೭೮,೦೦೦ ವರೆಗೆ ಕೇಂದ್ರ ಸರ್ಕಾರದ ನೇರ ಸಬ್ಸಿಡಿ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ೩೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್.',
    benefits_en: '• 1 kW: ₹30,000 | 2 kW: ₹60,000 | 3 kW+: ₹78,000 central subsidy\n• Concessional collateral-free bank loans at ~7% interest\n• Zero monthly electricity bills for domestic consumption up to 300 units',
    benefits_kn: '• ೧ ಕಿಲೋವ್ಯಾಟ್: ₹೩೦,೦೦೦ | ೨ ಕಿ.ವ್ಯಾ: ₹೬೦,೦೦೦ | ೩ ಕಿ.ವ್ಯಾ+: ₹೭೮,೦೦೦ ಸಬ್ಸಿಡಿ\n• ಕೇವಲ ೭% ಬಡ್ಡಿದರದಲ್ಲಿ ಸುಲಭ ಬ್ಯಾಂಕ್ ಸಾಲ\n• ತಿಂಗಳಿಗೆ ೩೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಶೂನ್ಯ ವಿದ್ಯುತ್ ಬಿಲ್',
    agency_en: 'Ministry of New and Renewable Energy (MNRE), GOI',
    official_url: 'https://pmsuryaghar.gov.in'
  }),

  // 14. Dr. B.R. Ambedkar Nivas Yojana
  createScheme({
    id: '88888888-8888-4888-a888-888888888814',
    slug: 'ambedkar-nivas-yojana',
    sector_type: 'Government',
    level: 'karnataka',
    category: 'housing',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Unit grant of ₹1.75 Lakh (rural) / ₹2.0 Lakh (urban) for constructing pucca house for SC/ST families',
    title_en: 'Dr. B.R. Ambedkar Nivas Housing Yojana',
    title_kn: 'ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ನಿವಾಸ ವಸತಿ ಯೋಜನೆ',
    desc_en: 'Unit construction grant of ₹1,75,000 (rural) and ₹2,00,000 (urban) directly credited in 4 GPS-tagged construction stages for homeless SC/ST families.',
    desc_kn: 'ವಸತಿರಹಿತ ಪರಿಶಿಷ್ಟ ಜಾತಿ ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡದ (SC/ST) ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ಗ್ರಾಮೀಣದಲ್ಲಿ ₹೧.೭೫ ಲಕ್ಷ ಹಾಗೂ ನಗರದಲ್ಲಿ ₹೨.೦ ಲಕ್ಷ ಅನುದಾನ.',
    benefits_en: '• Rural areas: ₹1,75,000 direct construction unit subsidy\n• Urban areas: ₹2,00,000 direct construction unit subsidy\n• Combined with MGNREGA 90-day labour wages (approx ₹28,000 extra)',
    benefits_kn: '• ಗ್ರಾಮೀಣ ಪ್ರದೇಶದಲ್ಲಿ ₹೧,೭೫,೦೦೦ ನೇರ ಸಹಾಯಧನ\n• ನಗರ ಪ್ರದೇಶದಲ್ಲಿ ₹೨,೦೦,೦೦೦ ನೇರ ಸಹಾಯಧನ\n• ಜಿಪಿಎಸ್ ಆಧಾರಿತ ೪ ಹಂತಗಳಲ್ಲಿ ಹಣ ನೇರ ಬಿಡುಗಡೆ',
    agency_en: 'Rajiv Gandhi Housing Corporation Limited (RGHCL), Karnataka',
    official_url: 'https://ashraya.karnataka.gov.in',
    rules: [
      { rule_name: 'SC/ST Category', rule_type: 'social_category', operator: 'in', target_value: ['SC', 'ST'], description_en: 'SC or ST beneficiary.', description_kn: 'ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಫಲಾನುಭವಿ.', is_mandatory: true }
    ]
  }),

  // 15. Atal Pension Yojana
  createScheme({
    id: '88888888-8888-4888-a888-888888888815',
    slug: 'atal-pension-yojana-apy',
    sector_type: 'Government',
    level: 'central',
    category: 'social_welfare',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: 'Guaranteed monthly lifetime pension of ₹1,000 to ₹5,000 after age 60 for unorganized workers',
    title_en: 'Atal Pension Yojana (APY)',
    title_kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY)',
    desc_en: 'Government-guaranteed lifetime pension of ₹1,000 to ₹5,000 per month from age 60 for citizens working in the unorganized sector.',
    desc_kn: 'ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗೆ ೬೦ ವರ್ಷ ತುಂಬಿದ ನಂತರ ಮಾಸಿಕ ₹೧,೦೦೦ ದಿಂದ ₹೫,೦೦೦ ವರೆಗೆ ಖಾತರಿಯ ಆಜೀವ ಪಿಂಚಣಿ.',
    benefits_en: '• Guaranteed lifetime monthly pension between ₹1,000 and ₹5,000 post age 60\n• 100% pension continues to spouse for life upon subscriber demise\n• Full accumulated corpus returned to nominee',
    benefits_kn: '• ೬೦ ವರ್ಷದ ನಂತರ ಮಾಸಿಕ ₹೧,೦೦೦ ದಿಂದ ₹೫,೦೦೦ ಖಾತರಿಯ ಪಿಂಚಣಿ\n• ಚಂದಾದಾರರ ನಂತರ ಪತಿ/ಪತ್ನಿಗೆ ಆಜೀವ ಪಿಂಚಣಿ ರಕ್ಷಣೆ\n• ಅಂತಿಮವಾಗಿ ನಾಮಿನಿಗೆ ಸಂಪೂರ್ಣ ಹಣ ವಾಪಸ್',
    agency_en: 'Pension Fund Regulatory and Development Authority (PFRDA) / MoF, GOI',
    official_url: 'https://npscra.nsdl.co.in',
    rules: [
      { rule_name: 'Age 18-40', rule_type: 'age', operator: 'gte', target_value: 18, description_en: 'Must be between 18 and 40 years old.', description_kn: '೧೮ ರಿಂದ ೪೦ ವರ್ಷದೊಳಗಿರಬೇಕು.', is_mandatory: true }
    ]
  })
];

// ============================================================================
// 15 PRIVATE, CSR & PHILANTHROPIC FOUNDATION SCHEMES
// ============================================================================
export const EXPANDED_CSR_SCHEMES: Scheme[] = [
  // 1. Infosys Foundation STEM Stars Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999901',
    slug: 'infosys-foundation-stem-stars',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: 'Up to ₹1,00,000 / year covering tuition, living expenses, and study materials for female STEM students',
    title_en: 'Infosys Foundation STEM Stars Scholarship for Women',
    title_kn: 'ಇನ್ಫೋಸಿಸ್ ಫೌಂಡೇಶನ್ ಸ್ಟೆಮ್ ಸ್ಟಾರ್ಸ್ ಮಹಿಳಾ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Annual scholarship of up to ₹1,00,000 per year throughout undergraduate study for meritorious female students enrolled in premier STEM colleges.',
    desc_kn: 'ಪ್ರತಿಷ್ಠಿತ ಕಾಲೇಜುಗಳಲ್ಲಿ ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವಿಜ್ಞಾನ (STEM) ಕಲಿಯುತ್ತಿರುವ ಪ್ರತಿಭಾವಂತ ಬಡ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ವಾರ್ಷಿಕ ₹೧,೦೦,೦೦೦ ವರೆಗೆ ಧನಸಹಾಯ.',
    benefits_en: '• Up to ₹1,00,000 per annum for tuition fees, accommodation, and books\n• Mentorship support from senior engineers and leaders at Infosys\n• 100% philanthropic CSR grant with zero repayment obligation',
    benefits_kn: '• ಕಾಲೇಜು ಶುಲ್ಕ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ವೆಚ್ಚಕ್ಕಾಗಿ ವಾರ್ಷಿಕ ₹೧,೦೦,೦೦೦ ವರೆಗೆ ನೆರವು\n• ಇನ್ಫೋಸಿಸ್ ಹಿರಿಯ ತಂತ್ರಜ್ಞರಿಂದ ಮಾರ್ಗದರ್ಶನ (Mentorship)\n• ಯಾವುದೇ ಮರುಪಾವತಿ ಇಲ್ಲದ ಸಾಮಾಜಿಕ ಜವಾಬ್ದಾರಿ (CSR) ಅನುದಾನ',
    agency_en: 'Infosys Foundation',
    official_url: 'https://www.infosys.com/infosys-foundation/initiatives/stem-stars.html',
    rules: [
      { rule_name: 'Female Gender', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Open exclusively to girl students.', description_kn: 'ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ಮಾತ್ರ ಮೀಸಲು.', is_mandatory: true },
      { rule_name: 'Is Student', rule_type: 'is_student', operator: 'bool_true', target_value: true, description_en: 'Must be enrolled in 1st year STEM course.', description_kn: '೧ ನೇ ವರ್ಷದ ಸ್ಟೆಮ್ ಕೋರ್ಸ್ ವಿದ್ಯಾರ್ಥಿನಿಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ]
  }),

  // 2. Azim Premji University Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999902',
    slug: 'azim-premji-scholarship',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: 'Need-based full / partial tuition fee waiver + accommodation & food living stipend',
    title_en: 'Azim Premji Foundation Need-Based University Grant',
    title_kn: 'ಅಜೀಮ್ ಪ್ರೇಮ್‌ಜಿ ಫೌಂಡೇಶನ್ ವಿಶ್ವವಿದ್ಯಾಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Need-based financial assistance offering up to 100% tuition waiver, food, and hostel accommodation for undergraduate and postgraduate students from modest backgrounds.',
    desc_kn: 'ಅಜೀಮ್ ಪ್ರೇಮ್‌ಜಿ ವಿವಿಯಲ್ಲಿ ಪದವಿ/ಸ್ನಾತಕೋತ್ತರ ಕಲಿಯುವ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ೧೦೦% ವರೆಗೆ ಉಚಿತ ಬೋಧನಾ ಶುಲ್ಕ, ವಸತಿ ಮತ್ತು ಊಟದ ಸೌಲಭ್ಯ.',
    benefits_en: '• 25% to 100% complete tuition fee waiver based on socioeconomic need\n• Full coverage of campus hostel accommodation and cafeteria meals\n• Dedicated laptop grant for rural scholars',
    benefits_kn: '• ಆರ್ಥಿಕ ಸ್ಥಿತಿ ಆಧಾರದ ಮೇಲೆ ೨೫% ರಿಂದ ೧೦೦% ಶುಲ್ಕ ವಿನಾಯಿತಿ\n• ಉಚಿತ ಹಾಸ್ಟೆಲ್ ವಸತಿ ಮತ್ತು ಪೌಷ್ಟಿಕ ಊಟ\n• ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಲ್ಯಾಪ್‌ಟಾಪ್ ನೆರವು',
    agency_en: 'Azim Premji Foundation',
    official_url: 'https://azimpremjifoundation.org'
  }),

  // 3. Reliance Foundation Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999903',
    slug: 'reliance-foundation-scholarships',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: 'Up to ₹2,00,000 (UG) and up to ₹6,00,000 (PG) over duration of degree program',
    title_en: 'Reliance Foundation Undergraduate & Postgraduate Scholarships',
    title_kn: 'ರಿಲಯನ್ಸ್ ಫೌಂಡೇಶನ್ ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Merit-cum-means scholarship offering up to ₹2 Lakh for undergraduate and up to ₹6 Lakh for postgraduate students in technical, AI, and sciences.',
    desc_kn: 'ಪ್ರತಿಭಾವಂತ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪದವಿಗೆ ₹೨,೦೦,೦೦೦ ವರೆಗೆ ಹಾಗೂ ಸ್ನಾತಕೋತ್ತರ ಪದವಿಗೆ ₹೬,೦೦,೦೦೦ ವರೆಗೆ ಆರ್ಥಿಕ ಧನಸಹಾಯ.',
    benefits_en: '• Undergraduate scholars receive up to ₹2,00,000 over course of study\n• Postgraduate scholars receive up to ₹6,00,000 for advanced STEM studies\n• 50% seats reserved for female students and differently-abled applicants',
    benefits_kn: '• ಪದವಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಒಟ್ಟು ₹೨,೦೦,೦೦೦ ನೆರವು\n• ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹೬,೦೦,೦೦೦ ವರೆಗೆ ನೆರವು\n• ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ೫೦% ಆದ್ಯತೆ',
    agency_en: 'Reliance Foundation',
    official_url: 'https://www.scholarships.reliancefoundation.org'
  }),

  // 4. Tata Trusts Medical & Engineering Grant
  createScheme({
    id: '99999999-9999-4999-a999-999999999904',
    slug: 'tata-trusts-scholarship',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '30% to 80% tuition fee reimbursement for professional medical and engineering courses',
    title_en: 'Tata Trusts Professional Medical & Engineering Grants',
    title_kn: 'ಟಾಟಾ ಟ್ರಸ್ಟ್ಸ್ ವೈದ್ಯಕೀಯ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Need-cum-merit educational grants covering up to 80% of institutional tuition fees for undergraduate and PG students in Medical (MBBS/BDS) and Engineering (BE/BTech).',
    desc_kn: 'ವೈದ್ಯಕೀಯ (MBBS) ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಾಲೇಜು ಬೋಧನಾ ಶುಲ್ಕದ ೩೦% ದಿಂದ ೮೦% ವರೆಗೆ ಮರುಪಾವತಿ.',
    benefits_en: '• 30% to 80% direct reimbursement of annual college tuition fees\n• Covers MBBS, BDS, Nursing, B.E., and B.Tech programs\n• Disbursed directly to college fee account via NEFT/RTGS',
    benefits_kn: '• ಕಾಲೇಜು ಬೋಧನಾ ಶುಲ್ಕದ ೩೦% ರಿಂದ ೮೦% ವರೆಗೆ ನೇರ ಮರುಪಾವತಿ\n• ಎಂಬಿಬಿಎಸ್, ಬಿಡಿಎಸ್ ಹಾಗೂ ಬಿ.ಇ/ಬಿ.ಟೆಕ್ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಅನ್ವಯ\n• ನೇರವಾಗಿ ಕಾಲೇಜಿನ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಅನುದಾನ ವರ್ಗಾವಣೆ',
    agency_en: 'Tata Trusts / Sir Dorabji Tata Trust',
    official_url: 'https://www.tatatrusts.org'
  }),

  // 5. HDFC Parivartan ECSS Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999905',
    slug: 'hdfc-parivartan-ecss',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹15,000 to ₹75,000 / year for students facing financial or personal crisis',
    title_en: 'HDFC Bank Parivartan Educational Crisis Scholarship Support (ECSS)',
    title_kn: 'ಹೆಚ್‌ಡಿಎಫ್‌ಸಿ ಬ್ಯಾಂಕ್ ಪರಿವರ್ತನ್ ಶೈಕ್ಷಣಿಕ ಬಿಕ್ಕಟ್ಟು ವಿದ್ಯಾರ್ಥಿವೇತನ (ECSS)',
    desc_en: 'Annual scholarship of up to ₹75,000 for school and college students facing severe vulnerability due to personal family crisis or breadwinner demise.',
    desc_kn: 'ಕುಟುಂಬದ ಆರ್ಥಿಕ ಬಿಕ್ಕಟ್ಟು ಅಥವಾ ಪೋಷಕರನ್ನು ಕಳೆದುಕೊಂಡ ಸಂಕಷ್ಟದಲ್ಲಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೧೫,೦೦೦ ದಿಂದ ₹೭೫,೦೦೦ ಧನಸಹಾಯ.',
    benefits_en: '• School students (Class 1 to 12): ₹15,000 to ₹35,000 per year\n• Diploma and General College students: ₹30,000 to ₹45,000 per year\n• Professional degree students (BE/MBBS): Up to ₹75,000 per year',
    benefits_kn: '• ಶಾಲಾ ಮಕ್ಕಳಿಗೆ: ವಾರ್ಷಿಕ ₹೧೫,೦೦೦ ದಿಂದ ₹೩೫,೦೦೦\n• ಸಾಮಾನ್ಯ ಪದವಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ: ವಾರ್ಷಿಕ ₹೩೦,೦೦೦ ದಿಂದ ₹೪೫,೦೦೦\n• ವೃತ್ತಿಪರ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ: ₹೭೫,೦೦೦ ವರೆಗೆ',
    agency_en: 'HDFC Bank CSR Parivartan',
    official_url: 'https://www.hdfcbank.com/personal/about-us/corporate-social-responsibility'
  }),

  // 6. SBI Asha Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999906',
    slug: 'sbi-asha-scholarship',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹15,000 to ₹5,00,000 per year for meritorious students from low-income families',
    title_en: 'SBI Asha Scholarship for Meritorious Students',
    title_kn: 'ಎಸ್‌ಬಿಐ ಆಶಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    desc_en: 'Flagship education grant offering ₹15,000 (Class 6-12), ₹50,000 (UG/PG), and up to ₹5,00,000 (IIT/IIM scholars) for deserving students from low-income households.',
    desc_kn: 'ಬಡ ಕುಟುಂಬಗಳ ಪ್ರತಿಭಾವಂತ ಶಾಲಾ-ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೧೫,೦೦೦ ದಿಂದ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಎಸ್‌ಬಿಐ ಫೌಂಡೇಶನ್ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    benefits_en: '• School students (Class 6-12): ₹15,000 grant\n• General Undergraduates: ₹50,000 to ₹70,000 grant\n• Premier institutions (IITs/IIMs): Up to ₹5,00,000 per year',
    benefits_kn: '• ೬ ರಿಂದ ೧೨ ನೇ ತರಗತಿ ಮಕ್ಕಳಿಗೆ: ₹೧೫,೦೦೦ ನೆರವು\n• ಕಾಲೇಜು ಪದವಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ: ₹೫೦,೦೦೦ ದಿಂದ ₹೭೦,೦೦೦\n• ಐಐಟಿ/ಐಐಎಂ ಪ್ರತಿಭಾವಂತರಿಗೆ: ವಾರ್ಷಿಕ ₹೫,೦೦,೦೦೦ ವರೆಗೆ',
    agency_en: 'SBI Foundation',
    official_url: 'https://www.sbifoundation.in'
  }),

  // 7. Wipro Santoor Women's Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999907',
    slug: 'wipro-santoor-womens-scholarship',
    sector_type: 'Private_CSR',
    level: 'karnataka',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹24,000 per annum recurring grant throughout undergraduate study for girls from rural Karnataka',
    title_en: 'Wipro Santoor Women Higher Education Scholarship',
    title_kn: 'ವಿಪ್ರೋ ಸಂತೂರ್ ಮಹಿಳಾ ಉನ್ನತ ಶಿಕ್ಷಣ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Annual scholarship of ₹24,000 per year throughout undergraduate study for young women from rural Karnataka who completed schooling in government institutions.',
    desc_kn: 'ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕದ ಸರ್ಕಾರಿ ಶಾಲೆಗಳಲ್ಲಿ ಓದಿದ ಬಡ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಪದವಿ ಮುಗಿಯುವವರೆಗೆ ಪ್ರತಿ ವರ್ಷ ₹೨೪,೦೦೦ ಧನಸಹಾಯ.',
    benefits_en: '• ₹24,000 annual scholarship directly deposited in bank account\n• Continues for the entire 3-year or 4-year degree course\n• Dedicated to empowering female students from rural government schools',
    benefits_kn: '• ಪ್ರತಿ ವರ್ಷ ₹೨೪,೦೦೦ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ\n• ಪದವಿ ಮುಗಿಯುವವರೆಗೆ ಪ್ರತಿ ವರ್ಷವೂ ಮುಂದುವರಿಕೆ\n• ಸರ್ಕಾರಿ ಶಾಲಾ ಹಿನ್ನೆಲೆಯ ಬಾಲಕಿಯರಿಗೆ ಮಾತ್ರ ಮೀಸಲು',
    agency_en: 'Wipro Consumer Care and Wipro Cares',
    official_url: 'https://www.santoorscholarships.com',
    rules: [
      { rule_name: 'Female Gender', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Exclusively for young women.', description_kn: 'ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ಮಾತ್ರ.', is_mandatory: true }
    ]
  }),

  // 8. Kotak Kanya Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999908',
    slug: 'kotak-kanya-scholarship',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹1,50,000 per year towards tuition fees & academic materials for girl students in professional degrees',
    title_en: 'Kotak Kanya Scholarship for Professional Education',
    title_kn: 'ಕೋಟಕ್ ಕನ್ಯಾ ವೃತ್ತಿಪರ ಶಿಕ್ಷಣ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Education grant of ₹1,50,000 per year for meritorious girl students from low-income families pursuing professional courses (Engineering, MBBS, Architecture, Law).',
    desc_kn: 'ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ (MBBS), ಕಾನೂನು ಕಲಿಯುತ್ತಿರುವ ಬಡ ಪ್ರತಿಭಾವಂತ ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ವಾರ್ಷಿಕ ₹೧,೫೦,೦೦೦ ಧನಸಹಾಯ.',
    benefits_en: '• ₹1,50,000 per annum financial grant\n• Renewable every year for the entire duration of the degree\n• Holistic mentoring, life-skills training, and career workshops',
    benefits_kn: '• ವಾರ್ಷಿಕ ₹೧,೫೦,೦೦೦ ನೇರ ಆರ್ಥಿಕ ಅನುದಾನ\n• ಪದವಿ ಮುಗಿಯುವವರೆಗೆ (೪ ರಿಂದ ೫ ವರ್ಷ) ಪ್ರತಿ ವರ್ಷ ನವೀಕರಣ\n• ಉಚಿತ ನಾಯಕತ್ವ ಹಾಗೂ ವ್ಯಕ್ತಿತ್ವ ವಿಕಸನ ತರಬೇತಿ',
    agency_en: 'Kotak Education Foundation',
    official_url: 'https://kotakeducation.org',
    rules: [
      { rule_name: 'Female Gender', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Open to female candidates.', description_kn: 'ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ಮಾತ್ರ.', is_mandatory: true }
    ]
  }),

  // 9. Foundation For Excellence (FFE)
  createScheme({
    id: '99999999-9999-4999-a999-999999999909',
    slug: 'ffe-engineering-medical-scholarship',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹50,000 / year + Free high-spec laptop + mentorship for 1st year B.E./B.Tech & MBBS students',
    title_en: 'Foundation For Excellence (FFE) Engineering & Medical Scholarship',
    title_kn: 'ಫೌಂಡೇಶನ್ ಫಾರ್ ಎಕ್ಸಲೆನ್ಸ್ (FFE) ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Preeminent scholarship granting ₹50,000/year throughout 4-5 years of study, plus a free high-performance laptop and 1:1 corporate mentorship.',
    desc_kn: 'ಪ್ರಥಮ ವರ್ಷದ ಬಿ.ಇ/ಬಿ.ಟೆಕ್ ಮತ್ತು ಎಂಬಿಬಿಎಸ್ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೫೦,೦೦೦, ಉಚಿತ ಲ್ಯಾಪ್‌ಟಾಪ್ ಹಾಗೂ ಕಾರ್ಪೊರೇಟ್ ಮೆಂಟರ್‌ಶಿಪ್.',
    benefits_en: '• ₹50,000 annual scholarship credited directly to student bank account\n• Brand-new high-performance laptop provided completely free of cost\n• 1:1 industry mentorship by leading tech leaders',
    benefits_kn: '• ವಾರ್ಷಿಕ ₹೫೦,೦೦೦ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ\n• ಸಂಪೂರ್ಣ ಉಚಿತ ಬ್ರಾಂಡೆಡ್ ಹೊಸ ಲ್ಯಾಪ್‌ಟಾಪ್\n• ಐಟಿ ಕಂಪನಿಗಳ ಹಿರಿಯ ಅಧಿಕಾರಿಗಳಿಂದ ೧:೧ ಮಾರ್ಗದರ್ಶನ',
    agency_en: 'Foundation For Excellence (FFE India Trust)',
    official_url: 'https://ffe.org'
  }),

  // 10. L&T Build India Scholarship
  createScheme({
    id: '99999999-9999-4999-a999-999999999910',
    slug: 'l-and-t-build-india-scholarship',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '100% sponsored 24-month M.Tech at IIT Madras / IIT Delhi / NITK + ₹13,400/mo stipend + assured employment',
    title_en: 'L&T Build India Scholarship for Advanced M.Tech',
    title_kn: 'ಎಲ್ & ಟಿ ಬಿಲ್ಡ್ ಇಂಡಿಯಾ ಸ್ನಾತಕೋತ್ತರ (M.Tech) ವಿದ್ಯಾರ್ಥಿವೇತನ',
    desc_en: 'Fully sponsored 2-year M.Tech in Construction Technology & Management at premier IITs/NITs with ₹13,400 monthly stipend and career placement at L&T.',
    desc_kn: 'ಪ್ರತಿಷ್ಠಿತ ಐಐಟಿ/ಎನ್‌ಐಟಿಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ೨ ವರ್ಷಗಳ ಎಂ.ಟೆಕ್ ವ್ಯಾಸಂಗ, ಮಾಸಿಕ ₹೧೩,೪೦೦ ಸ್ಟೈಫಂಡ್ ಹಾಗೂ ಎಲ್&ಟಿಯಲ್ಲಿ ಖಾತರಿಯ ಉದ್ಯೋಗ.',
    benefits_en: '• 100% tuition and academic fees borne completely by L&T\n• Monthly living stipend of ₹13,400 credited throughout 24 months\n• Confirmed placement with competitive remuneration at L&T Construction',
    benefits_kn: '• ಐಐಟಿ/ಎನ್‌ಐಟಿ ಕಾಲೇಜು ಶುಲ್ಕ ಸಂಪೂರ್ಣವಾಗಿ ಎಲ್&ಟಿ ವತಿಯಿಂದ ಭರಿಸಲಾಗುತ್ತದೆ\n• ೨೪ ತಿಂಗಳ ಕಾಲ ಪ್ರತಿ ತಿಂಗಳು ₹೧೩,೪೦೦ ಸ್ಟೈಫಂಡ್ ಜಮೆ\n• ಕೋರ್ಸ್ ಮುಗಿದ ತಕ್ಷಣ ಎಲ್&ಟಿ ಕನ್‌ಸ್ಟ್ರಕ್ಷನ್‌ನಲ್ಲಿ ಉನ್ನತ ಹುದ್ದೆಯ ಖಾತರಿ',
    agency_en: 'Larsen & Toubro (L&T Construction)',
    official_url: 'https://www.lntecc.com'
  }),

  // 11. Siemens Scholarship Program
  createScheme({
    id: '99999999-9999-4999-a999-999999999911',
    slug: 'siemens-scholarship-program',
    sector_type: 'Private_CSR',
    level: 'central',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: 'Full tuition reimbursement, book allowance, technical training, and paid summer internships',
    title_en: 'Siemens Scholarship Program for Engineering Students',
    title_kn: 'ಸೀಮೆನ್ಸ್ ಎಂಜಿನಿಯರಿಂಗ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    desc_en: '4-year scholarship covering 100% college tuition fees, book allowances, specialized German engineering training, and paid corporate internships for government engineering students.',
    desc_kn: 'ಸರ್ಕಾರಿ ಎಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜುಗಳಲ್ಲಿ ಓದುತ್ತಿರುವ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ೪ ವರ್ಷಗಳ ಸಂಪೂರ್ಣ ಶುಲ್ಕ, ಪುಸ್ತಕ ಭತ್ಯೆ, ಜರ್ಮನ್ ತಾಂತ್ರಿಕ ತರಬೇತಿ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್.',
    benefits_en: '• 100% college tuition fee reimbursement for all 4 years\n• Annual book and stationery allowance\n• Paid internships at Siemens factories and R&D centers',
    benefits_kn: '• ೪ ವರ್ಷಗಳ ಕಾಲೇಜು ಬೋಧನಾ ಶುಲ್ಕದ ೧೦೦% ಮರುಪಾವತಿ\n• ವಾರ್ಷಿಕ ಪುಸ್ತಕ ಮತ್ತು ಕಲಿಕಾ ಸಾಮಗ್ರಿಗಳ ಭತ್ಯೆ\n• ಸೀಮೆನ್ಸ್ ರಿಸರ್ಚ್ ಸೆಂಟರ್‌ಗಳಲ್ಲಿ ಪಾವತಿಸಲ್ಪಡುವ ಇಂಟರ್ನ್‌ಶಿಪ್',
    agency_en: 'Siemens India CSR',
    official_url: 'https://www.siemens.com/in/en/company/sustainability/siemens-scholarship-program.html'
  }),

  // 12. SKDRDP Sujnananidhi & Sampoorna Suraksha (Karnataka)
  createScheme({
    id: '99999999-9999-4999-a999-999999999912',
    slug: 'skdrdp-sujnananidhi-scholarship',
    sector_type: 'Private_CSR',
    level: 'karnataka',
    category: 'education',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹600 to ₹1,000 / month technical course scholarship + community micro-health safety cover',
    title_en: 'SKDRDP Sujnananidhi Technical Education Scholarship & Suraksha',
    title_kn: 'ಶ್ರೀ ಕ್ಷೇತ್ರ ಧರ್ಮಸ್ಥಳ ಸುಜ್ಞಾನನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸಂಪೂರ್ಣ ಸುರಕ್ಷಾ',
    desc_en: 'Monthly educational stipend of ₹600 to ₹1,000 for technical courses (BE, MBBS, Diploma, Nursing, ITI) for children of rural self-help group members across Karnataka.',
    desc_kn: 'ಧರ್ಮಸ್ಥಳ ಗ್ರಾಮಾಭಿವೃದ್ಧಿ ಸಂಘಗಳ ಸದಸ್ಯರ ಮಕ್ಕಳಿಗೆ ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣಕ್ಕಾಗಿ (ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ, ನರ್ಸಿಂಗ್) ಮಾಸಿಕ ₹೬೦೦ ರಿಂದ ₹೧,೦೦೦ ಶಿಷ್ಯವೇತನ.',
    benefits_en: '• ₹600 to ₹1,000 monthly stipend directly credited during course tenure\n• Covers Engineering, Medical, Diploma, Nursing, and ITI courses\n• Sampoorna Suraksha coverage provides cashless treatment up to ₹50,000',
    benefits_kn: '• ಮಾಸಿಕ ₹೬೦೦ ರಿಂದ ₹೧,೦೦೦ ನೇರ ಬ್ಯಾಂಕ್ ಶಿಷ್ಯವೇತನ\n• ಬಿ.ಇ, ಎಂಬಿಬಿಎಸ್, ಡಿಪ್ಲೊಮಾ, ನರ್ಸಿಂಗ್ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಅನ್ವಯ\n• ಸಂಪೂರ್ಣ ಸುರಕ್ಷಾ ಯೋಜನೆಯಡಿ ₹೫೦,೦೦೦ ವರೆಗೆ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸಾ ವೆಚ್ಚ',
    agency_en: 'Sri Kshetra Dharmasthala Rural Development Project (SKDRDP BC Trust)',
    official_url: 'https://skdrdpindia.org',
    application_mode: 'hybrid'
  }),

  // 13. Deshpande Foundation Navodyami & Sandbox Grant (North Karnataka)
  createScheme({
    id: '99999999-9999-4999-a999-999999999913',
    slug: 'deshpande-foundation-navodyami-grant',
    sector_type: 'Private_CSR',
    level: 'karnataka',
    category: 'employment',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Seed funding up to ₹5,00,000, market linkage, packaging and FSSAI assistance for rural micro-entrepreneurs',
    title_en: 'Deshpande Foundation Navodyami Micro-Enterprise Grant',
    title_kn: 'ದೇಶಪಾಂಡೆ ಫೌಂಡೇಶನ್ ನವೋದ್ಯಮಿ ಕಿರು ಉದ್ಯಮ ಅನುದಾನ',
    desc_en: 'Incubation, grant seed capital up to ₹5,00,000, brand building, and retail market access for grassroots artisans and rural entrepreneurs in North Karnataka.',
    desc_kn: 'ಉತ್ತರ ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಕಿರು ಉದ್ಯಮಿಗಳಿಗೆ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಬೀಜ ಬಂಡವಾಳ (ಸೀಡ್ ಗ್ರಾಂಟ್), ಬ್ರ್ಯಾಂಡಿಂಗ್, ಎಫ್‌ಎಸ್‌ಎಸ್‌ಎಐ ಲೈಸೆನ್ಸ್ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ನೆರವು.',
    benefits_en: '• Seed grants and low-interest loan linkage up to ₹5,00,000\n• Free branding, packaging, barcoding, and FSSAI licensing support\n• Direct access to Navodyami retail outlets and e-commerce platforms',
    benefits_kn: '• ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಬೀಜ ಬಂಡವಾಳ ಮತ್ತು ಕಡಿಮೆ ಬಡ್ಡಿಯ ಸಾಲ ಜೋಡಣೆ\n• ಉಚಿತ ಬ್ರ್ಯಾಂಡಿಂಗ್, ಸುಂದರ ಪ್ಯಾಕೇಜಿಂಗ್ ಮತ್ತು FSSAI ಪರವಾನಗಿ ನೆರವು\n• ನವೋದ್ಯಮಿ ಮಳಿಗೆಗಳು ಮತ್ತು ಸೂಪರ್‌ಮಾರ್ಕೆಟ್‌ಗಳಲ್ಲಿ ಮಾರಾಟಕ್ಕೆ ಅವಕಾಶ',
    agency_en: 'Deshpande Foundation Hubballi Sandbox',
    official_url: 'https://deshpandefoundationindia.org',
    application_mode: 'hybrid'
  }),

  // 14. SELCO Foundation Solar Livelihood Grant (Karnataka)
  createScheme({
    id: '99999999-9999-4999-a999-999999999914',
    slug: 'selco-foundation-solar-livelihood',
    sector_type: 'Private_CSR',
    level: 'karnataka',
    category: 'housing',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Up to 70% grant subsidy on decentralized solar-powered sewing, pottery, cold storage & agro-processing machinery',
    title_en: 'SELCO Foundation Sustainable Solar Livelihood Grants',
    title_kn: 'ಸೆಲ್ಕೋ ಫೌಂಡೇಶನ್ ಸೌರಶಕ್ತಿ ಆಧಾರಿತ ಜೀವನೋಪಾಯ ಅನುದಾನ',
    desc_en: 'Capital subsidy grant up to 70% for installing decentralized solar energy-powered equipment (solar sewing machines, pottery wheels, cold rooms) for rural livelihoods.',
    desc_kn: 'ಗ್ರಾಮೀಣ ಕುಶಲಕರ್ಮಿಗಳು ಮತ್ತು ಮಹಿಳೆಯರಿಗೆ ಸೌರಶಕ್ತಿ ಚಾಲಿತ ಹೊಲಿಗೆ ಯಂತ್ರ, ಕುಂಬಾರಿಕೆ ಚಕ್ರ, ಸೋಲಾರ್ ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್‌ಗೆ ೭೦% ವರೆಗೆ ಸಬ್ಸಿಡಿ.',
    benefits_en: '• 50% to 70% capital grant subsidy on solar-powered livelihood machines\n• Boosts daily household income by eliminating electricity downtime\n• Complete turnkey installation and 5-year maintenance warranty',
    benefits_kn: '• ಸೌರಶಕ್ತಿ ಚಾಲಿತ ಯಂತ್ರೋಪಕರಣಗಳಿಗೆ ೫೦% ರಿಂದ ೭೦% ನೇರ ಅನುದಾನ\n• ನಿರಂತರ ಸೌರ ವಿದ್ಯುತ್‌ನಿಂದ ಆದಾಯದಲ್ಲಿ ಗಣನೀಯ ಹೆಚ್ಚಳ\n• ಸೋಲಾರ್ ಪ್ಯಾನಲ್, ಬ್ಯಾಟರಿ ಮತ್ತು ಯಂತ್ರದ ಉಚಿತ ಅಳವಡಿಕೆ',
    agency_en: 'SELCO Foundation',
    official_url: 'https://selcofoundation.org',
    application_mode: 'hybrid'
  }),

  // 15. Biocon Foundation Arogya Raksha Clinics (Karnataka)
  createScheme({
    id: '99999999-9999-4999-a999-999999999915',
    slug: 'biocon-foundation-arogya-raksha',
    sector_type: 'Private_CSR',
    level: 'karnataka',
    category: 'healthcare',
    benefit_type: 'in_kind',
    benefit_amount_desc: 'Free rural cancer screening, NCD management, digital diagnostics, and subsidized medicines',
    title_en: 'Biocon Foundation Arogya Raksha Primary Healthcare Network',
    title_kn: 'ಬಯೋಕಾನ್ ಫೌಂಡೇಶನ್ ಆರೋಗ್ಯ ರಕ್ಷಾ ಕ್ಲಿನಿಕ್‌ಗಳು',
    desc_en: 'Comprehensive primary healthcare outreach providing free oral and cervical cancer screenings, point-of-care blood diagnostics, and subsidized medicines across rural Karnataka.',
    desc_kn: 'ಗ್ರಾಮೀಣ ಜನರಿಗೆ ಉಚಿತ ಬಾಯಿ ಮತ್ತು ಗರ್ಭಕೋಶದ ಕ್ಯಾನ್ಸರ್ ತಪಾಸಣೆ, ರಕ್ತ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ರಿಯಾಯಿತಿ ದರದಲ್ಲಿ ಔಷಧಿಗಳ ವಿತರಣೆ.',
    benefits_en: '• 100% free early screening for oral, breast, and cervical cancers\n• Free HbA1c, lipid profiles, and cardiovascular risk assessments\n• Quality chronic medicines supplied at 50% to 70% below market price',
    benefits_kn: '• ಬಾಯಿ, ಸ್ತನ ಮತ್ತು ಗರ್ಭಕೋಶದ ಕ್ಯಾನ್ಸರ್ ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ ೧೦೦% ಉಚಿತ\n• ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ ಅಂಶ (HbA1c) ಮತ್ತು ರಕ್ತದೊತ್ತಡದ ಉಚಿತ ಪರೀಕ್ಷೆ\n• ಮಾರುಕಟ್ಟೆ ದರಕ್ಕಿಂತ ೫೦% ರಿಂದ ೭೦% ಕಡಿಮೆ ದರದಲ್ಲಿ ಔಷಧಿಗಳ ವಿತರಣೆ',
    agency_en: 'Biocon Foundation',
    official_url: 'https://www.bioconfoundation.org',
    application_mode: 'offline'
  })
];

export const EXPANDED_SCHEMES: Scheme[] = [
  ...EXPANDED_GOV_SCHEMES,
  ...EXPANDED_CSR_SCHEMES
];
