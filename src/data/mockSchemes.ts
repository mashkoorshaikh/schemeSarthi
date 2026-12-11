import { Scheme } from '@/types';
import { EXPANDED_SCHEMES } from './expandedSchemes';

export const ORIGINAL_21_SCHEMES: Scheme[] = [
  // ============================================================================
  // 1. EDUCATION (3 Schemes)
  // ============================================================================
  {
    id: '11111111-1111-4111-a111-111111111101',
    slug: 'vidyasiri',
    level: 'karnataka',
    category: 'education',
    sponsoring_agency: 'Department of Backward Classes Welfare, Govt of Karnataka',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹1,500 / month food & accommodation stipend for 10 months (₹15,000/yr)',
    official_portal_url: 'https://karepass.cgg.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-15T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Vidyasiri – Food & Accommodation Scheme',
        short_description: 'Monthly stipend of ₹1,500 for post-matric OBC/SC/ST students who did not get government hostel seats.',
        detailed_description: 'Vidyasiri (Karepass) is a welfare scholarship scheme by the Government of Karnataka for post-matric students belonging to backward classes, SC, ST, and minority communities who reside in rural areas and pursue higher education in urban centers without departmental hostel accommodations.',
        benefits_summary: '• ₹1,500 monthly stipend credited directly for 10 academic months (Total: ₹15,000/year)\n• Direct Benefit Transfer (DBT) via Aadhaar-linked bank accounts\n• Supports post-matric, degree, and postgraduate students',
        eligibility_summary: '• Must be a resident of Karnataka\n• Annual family income must be ≤ ₹2.5 Lakh for Category-1, SC, ST; ≤ ₹1.0 Lakh for 2A, 2B, 3A, 3B\n• Must have at least 75% student attendance\n• Distance between residence and college must be > 5 km\n• Must NOT be admitted to any government hostel',
        application_steps: [
          { step_number: 1, title: 'Check Post-Matric Admission', description: 'Ensure successful enrollment in a recognized post-matric degree or diploma college in Karnataka.' },
          { step_number: 2, title: 'Procure RD Certificates', description: 'Obtain digital Income and Caste certificates from Nadakacheri portal with valid 15-digit RD numbers.' },
          { step_number: 3, title: 'Submit on SSP/Karepass', description: 'Log in to Karnataka State Scholarship Portal (SSP) and submit application with college admission number.' },
          { step_number: 4, title: 'College e-Attestation & DBT', description: 'Complete college verification and receive monthly ₹1,500 direct bank transfer.' }
        ],
        faqs: [
          { question: 'Can students staying in private paying guest (PG) accommodations apply?', answer: 'Yes, any student who did not receive admission into a government BCM/Social Welfare hostel is eligible.' },
          { question: 'Is day-scholar travel eligible?', answer: 'Yes, if the student resides beyond 5 kilometers from the college campus.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ವಿದ್ಯಾಸಿರಿ – ಊಟ ಮತ್ತು ವಸತಿ ಸಹಾಯ ಯೋಜನೆ',
        short_description: 'ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಸಿಗದ ಹಿಂದುಳಿದ ವರ್ಗ ಹಾಗೂ ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾಸಿಕ ₹೧,೫೦೦ ಸಹಾಯಧನ.',
        detailed_description: 'ವಿದ್ಯಾಸಿರಿ (ಕಾರೆಪಾಸ್) ಯೋಜನೆಯು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ ವತಿಯಿಂದ ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೋರ್ಸ್‌ಗಳಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಹಾಗೂ ಸರ್ಕಾರಿ ವಸತಿ ನಿಲಯಗಳಲ್ಲಿ ಪ್ರವೇಶ ಸಿಗದ ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಊಟ ಮತ್ತು ವಸತಿ ವೆಚ್ಚಕ್ಕಾಗಿ ಮಾಸಿಕ ₹೧,೫೦೦ ಆರ್ಥಿಕ ನೆರವು ಒದಗಿಸುತ್ತದೆ.',
        benefits_summary: '• ೧೦ ಶೈಕ್ಷಣಿಕ ತಿಂಗಳುಗಳಿಗೆ ಮಾಸಿಕ ₹೧,೫೦೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ (ಒಟ್ಟು ₹೧೫,೦೦೦/ವರ್ಷ)\n• ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಜಮೆ\n• ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ ಹಾಗೂ ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅನ್ವಯ',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು\n• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ: ಪ್ರವರ್ಗ-೧, ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿಗೆ ≤ ₹೨.೫ ಲಕ್ಷ; ೨ಎ, ೨ಬಿ, ೩ಎ, ೩ಬಿಗೆ ≤ ₹೧.೦ ಲಕ್ಷ\n• ಕಾಲೇಜಿನಲ್ಲಿ ಕನಿಷ್ಠ ೭೫% ಹಾಜರಾತಿ ಹೊಂದಿರಬೇಕು\n• ಸ್ವಂತ ಊರು ಮತ್ತು ಕಾಲೇಜಿನ ನಡುವಿನ ಅಂತರ ೫ ಕಿ.ಮೀ ಗಿಂತ ಹೆಚ್ಚಿರಬೇಕು\n• ಯಾವುದೇ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆದಿರಬಾರದು',
        application_steps: [
          { step_number: 1, title: 'ಕಾಲೇಜು ಪ್ರವೇಶ ಪರಿಶೀಲನೆ', description: 'ಮಾನ್ಯತೆ ಪಡೆದ ಮೆಟ್ರಿಕ್ ನಂತರದ ಕಾಲೇಜಿನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ಆರ್‌ಡಿ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧತೆ', description: 'ನಾಡಕಚೇರಿಯಿಂದ ೧೫ ಅಂಕಿಯ ಆರ್‌ಡಿ ಸಂಖ್ಯೆ ಹೊಂದಿರುವ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ.' },
          { step_number: 3, title: 'ಎಸ್‌ಎಸ್‌ಪಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ', description: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP) ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 4, title: 'ಇ-ದೃಢೀಕರಣ ಮತ್ತು ಜಮೆ', description: 'ಕಾಲೇಜು ಪರಿಶೀಲನೆ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ₹೧,೫೦೦ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಪಿಜಿ ಅಥವಾ ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ಇರುವ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?', answer: 'ಹೌದು, ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಪ್ರವೇಶ ಪಡೆಯದ ಎಲ್ಲಾ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.' },
          { question: 'ಹಾಜರಾತಿ ಕಡ್ಡಾಯವೇ?', answer: 'ಹೌದು, ಕಾಲೇಜಿನಲ್ಲಿ ಕನಿಷ್ಠ ೭೫% ಹಾಜರಾತಿ ಕಡ್ಡಾಯವಾಗಿರುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Applicant must be a permanent resident of Karnataka.', description_kn: 'ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Student Status', rule_type: 'is_student', operator: 'bool_true', target_value: true, description_en: 'Must be actively enrolled in a post-matric college course.', description_kn: 'ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Income Ceiling', rule_type: 'annual_income', operator: 'lte', target_value: 250000, description_en: 'Annual family income must not exceed ₹2,50,000.', description_kn: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹೨,೫೦,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Nadakacheri Caste & Income Certificate (RD)', document_name_kn: 'ನಾಡಕಚೇರಿ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD)', document_type: 'income_caste_cert', is_mandatory: true, issuance_authority: 'Revenue Department, Karnataka', issuance_portal_url: 'https://nadakacheri.karnataka.gov.in' },
      { document_name_en: 'College Bonafide / Admission Receipt', document_name_kn: 'ಕಾಲೇಜು ಪ್ರವೇಶ ರಶೀದಿ / ಬೋನಫೈಡ್ ಪ್ರಮಾಣಪತ್ರ', document_type: 'admission_proof', is_mandatory: true, issuance_authority: 'Admitted College' },
      { document_name_en: 'Hostel Non-Allotment Certificate', document_name_kn: 'ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಹಂಚಿಕೆಯಾಗದ ದೃಢೀಕರಣ ಪತ್ರ', document_type: 'hostel_cert', is_mandatory: false, issuance_authority: 'BCM / Social Welfare Dept' }
    ],
    sources: [
      { source_url: 'https://karepass.cgg.gov.in', source_type: 'official_portal', source_title: 'Karepass BCWD Portal', verified_date: '2026-10-15', verified_by: 'Govt of Karnataka BCWD' }
    ]
  },

  {
    id: '11111111-1111-4111-a111-111111111102',
    slug: 'cm-raitha-vidya-nidhi',
    level: 'karnataka',
    category: 'education',
    sponsoring_agency: 'Department of Agriculture, Govt of Karnataka',
    benefit_type: 'scholarship',
    benefit_amount_desc: '₹2,000 to ₹11,000 / year annual scholarship directly to farmer children',
    official_portal_url: 'https://ssp.postmatric.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-18T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Chief Minister Raitha Vidya Nidhi Scholarship',
        short_description: 'Annual educational scholarship ranging from ₹2,000 to ₹11,000 for children of farmers in Karnataka.',
        detailed_description: 'The Chief Minister Raitha Vidya Nidhi scheme encourages higher education among the children of registered farmers in Karnataka. Disbursed directly through the State Scholarship Portal (SSP), the assistance is credited into students\' accounts without requiring income certificates.',
        benefits_summary: '• PUC / ITI / Diploma: ₹2,500 (Boys) / ₹3,000 (Girls) per year\n• BA / BSc / BCom: ₹5,000 (Boys) / ₹5,500 (Girls) per year\n• LLB / B.Pharm / Nursing: ₹7,500 (Boys) / ₹8,000 (Girls) per year\n• MBBS / BE / Post-Graduate: ₹10,000 (Boys) / ₹11,000 (Girls) per year',
        eligibility_summary: '• Parent must be a registered agricultural landholder in Karnataka (verified via FRUITS/FID)\n• Student must have completed SSLC and enrolled in higher education\n• Must be a resident of Karnataka',
        application_steps: [
          { step_number: 1, title: 'Obtain Parent FRUITS ID', description: 'Ensure the farmer parent has an active Farmer Registration and Unified Beneficiary Information System (FRUITS) ID.' },
          { step_number: 2, title: 'Apply on SSP Portal', description: 'Log in to SSP Post-Matric with Student SATS/Aadhaar and link the parent\'s FID number.' },
          { step_number: 3, title: 'Verification & Direct Credit', description: 'Automatic departmental verification via Bhoomi database and annual DBT credit.' }
        ],
        faqs: [
          { question: 'Is an income certificate required for Raitha Vidya Nidhi?', answer: 'No income certificate is needed; eligibility is determined solely by the parent\'s farmer landholder status.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಮುಖ್ಯಮಂತ್ರಿ ರೈತ ವಿದ್ಯಾ ನಿಧಿ ಯೋಜನೆ',
        short_description: 'ಕರ್ನಾಟಕದ ರೈತರ ಮಕ್ಕಳಿಗೆ ವಾರ್ಷಿಕ ₹೨,೦೦೦ ದಿಂದ ₹೧೧,೦೦೦ ವರೆಗಿನ ಶೈಕ್ಷಣಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
        detailed_description: 'ರೈತ ಕುಟುಂಬಗಳ ಮಕ್ಕಳು ಉನ್ನತ ಶಿಕ್ಷಣದಿಂದ ವಂಚಿತರಾಗಬಾರದು ಎಂಬ ಉದ್ದೇಶದಿಂದ ಕರ್ನಾಟಕ ಸರ್ಕಾರವು ರೈತ ವಿದ್ಯಾ ನಿಧಿ ಯೋಜನೆಯನ್ನು ಜಾರಿಗೆ ತಂದಿದೆ. ಎಸ್‌ಎಸ್‌ಪಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪಿಯುಸಿ, ಐಟಿಐ, ಪದವಿ ಹಾಗೂ ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ಧನಸಹಾಯ ನೀಡಲಾಗುತ್ತದೆ.',
        benefits_summary: '• ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ: ಬಾಲಕರಿಗೆ ₹೨,೫೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೩,೦೦೦\n• ಸಾಮಾನ್ಯ ಪದವಿ: ಬಾಲಕರಿಗೆ ₹೫,೦೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೫,೫೦೦\n• ಎಲ್ಎಲ್‌ಬಿ, ನರ್ಸಿಂಗ್: ಬಾಲಕರಿಗೆ ₹೭,೫೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೮,೦೦೦\n• ಮೆಡಿಕಲ್, ಇಂಜಿನಿಯರಿಂಗ್, ಪಿಜಿ: ಬಾಲಕರಿಗೆ ₹೧೦,೦೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೧೧,೦೦೦',
        eligibility_summary: '• ಪೋಷಕರು ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ನೋಂದಾಯಿತ ರೈತರಾಗಿರಬೇಕು (FRUITS ID)\n• ವಿದ್ಯಾರ್ಥಿಯು ಎಸ್ಎಸ್ಎಲ್‌ಸಿ ಉತ್ತೀರ್ಣರಾಗಿ ಮುಂದಿನ ವ್ಯಾಸಂಗದಲ್ಲಿರಬೇಕು\n• ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ರೈತರ ಫ್ರೂಟ್ಸ್ ಐಡಿ ಖಚಿತಪಡಿಸಿ', description: 'ಪೋಷಕರ ಭೂ ದಾಖಲೆಗಳು ಫ್ರೂಟ್ಸ್ (FRUITS) ತಂತ್ರಾಂಶದಲ್ಲಿ ನೋಂದಣಿಯಾಗಿರಬೇಕು.' },
          { step_number: 2, title: 'ಎಸ್‌ಎಸ್‌ಪಿಯಲ್ಲಿ ಅರ್ಜಿ', description: 'ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆ ತೆರೆದು ಪೋಷಕರ ಎಫ್‌ಐಡಿ ನಮೂದಿಸಿ.' },
          { step_number: 3, title: 'ನೇರ ನಗದು ಜಮೆ', description: 'ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ವಿದ್ಯಾರ್ಥಿಯ ಖಾತೆಗೆ ನೇರವಾಗಿ ಡಿಬಿಟಿ ಮೂಲಕ ಹಣ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಇದಕ್ಕೆ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಬೇಕೇ?', answer: 'ಇಲ್ಲ, ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರ ಮಕ್ಕಳಿಗೆ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಈ ಸೌಲಭ್ಯ ದೊರೆಯುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Applicant must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Farmer Parent Status', rule_type: 'is_farmer', operator: 'bool_true', target_value: true, description_en: 'Student parent must own agricultural land in Karnataka.', description_kn: 'ಪೋಷಕರು ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Student Enrollment', rule_type: 'is_student', operator: 'bool_true', target_value: true, description_en: 'Must be actively enrolled in post-SSLC course.', description_kn: 'ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Parent FRUITS ID / Farmer Land Record', document_name_kn: 'ಪೋಷಕರ ಫ್ರೂಟ್ಸ್ ಐಡಿ / ಪಹಣಿ (RTC)', document_type: 'fruits_id', is_mandatory: true, issuance_authority: 'Agriculture & Revenue Dept Karnataka', issuance_portal_url: 'https://fruits.karnataka.gov.in' },
      { document_name_en: 'Student College ID & Marksheet', document_name_kn: 'ವಿದ್ಯಾರ್ಥಿ ಕಾಲೇಜು ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಅಂಕಪಟ್ಟಿ', document_type: 'student_proof', is_mandatory: true, issuance_authority: 'College / PUE Board' }
    ],
    sources: [
      { source_url: 'https://ssp.postmatric.karnataka.gov.in', source_type: 'official_portal', source_title: 'State Scholarship Portal Karnataka', verified_date: '2026-10-18', verified_by: 'Agriculture Dept Karnataka' }
    ]
  },

  {
    id: '11111111-1111-4111-a111-111111111103',
    slug: 'nsp-post-matric',
    level: 'central',
    category: 'education',
    sponsoring_agency: 'Ministry of Social Justice & Empowerment / Minority Affairs, Govt of India',
    benefit_type: 'scholarship',
    benefit_amount_desc: 'Full course fee reimbursement + monthly maintenance allowance up to ₹13,500/yr',
    official_portal_url: 'https://scholarships.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-12T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'National Scholarship Portal (NSP) Post-Matric Scholarship',
        short_description: 'Centrally sponsored tuition fee reimbursement and maintenance allowance for SC, ST, and Minority students.',
        detailed_description: 'The National Scholarship Portal (NSP) central post-matric scheme ensures financial assistance for students belonging to Scheduled Castes, Scheduled Tribes, and recognized minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) pursuing Class 11 through doctoral studies in recognized institutions across India.',
        benefits_summary: '• 100% non-refundable compulsory course fee reimbursement\n• Monthly maintenance allowance of ₹550 to ₹1,350/month\n• Additional book allowances and disability study allowances',
        eligibility_summary: '• Belongs to SC, ST, or notified Minority community\n• Annual family income from all sources ≤ ₹2,50,000 for SC/ST; ≤ ₹2,00,000 for Minorities\n• Secured at least 50% marks in the previous final examination\n• Regular full-time student in an AICTE/UGC recognized college',
        application_steps: [
          { step_number: 1, title: 'One-Time Registration (OTR)', description: 'Create an OTR profile on scholarships.gov.in using Aadhaar face-authentication or biometric e-KYC.' },
          { step_number: 2, title: 'Fill Application & Upload Docs', description: 'Fill institutional and academic details and upload income certificate and previous year marksheet.' },
          { step_number: 3, title: 'Institute & State Verification', description: 'Application is verified online by the institute nodal officer (INO) and state nodal officer (SNO).' },
          { step_number: 4, title: 'PFMS Disbursal', description: 'Scholarship amount disbursed directly to Aadhaar-seeded bank account via Public Financial Management System (PFMS).' }
        ],
        faqs: [
          { question: 'Can I apply for both State and Central scholarships?', answer: 'A student can receive only one scholarship benefit from the government for the same academic year.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ಮೆಟ್ರಿಕ್ ನಂತರದ ಸ್ಕಾಲರ್‌ಶಿಪ್',
        short_description: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ, ಪಂಗಡ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಂಪೂರ್ಣ ಬೋಧನಾ ಶುಲ್ಕ ಮತ್ತು ನಿರ್ವಹಣಾ ಭತ್ಯೆ.',
        detailed_description: 'ಕೇಂದ್ರ ಸರ್ಕಾರದ ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ಮೂಲಕ ಪಿಯುಸಿ, ಪದವಿ, ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ ಹಾಗೂ ಸಂಶೋಧನಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಡ್ಡಾಯ ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ಮಾಸಿಕ ನಿರ್ವಹಣಾ ಭತ್ಯೆಯನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೀಡಲಾಗುತ್ತದೆ.',
        benefits_summary: '• ಕಾಲೇಜಿನ ಸಂಪೂರ್ಣ ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ\n• ತಿಂಗಳಿಗೆ ₹೫೫೦ ರಿಂದ ₹೧,೩೫೦ ವರೆಗೆ ಹಾಸ್ಟೆಲ್/ದೈನಂದಿನ ನಿರ್ವಹಣಾ ವೆಚ್ಚ\n• ಪಿಎಫ್‌ಎಂಎಸ್ ಮೂಲಕ ನೇರ ನಗದು ವರ್ಗಾವಣೆ',
        eligibility_summary: '• ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ ಅಥವಾ ಅಧಿಸೂಚಿತ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿದವರಾಗಿರಬೇಕು\n• ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ ₹೨.೫ ಲಕ್ಷದ ಒಳಗೆ ಇರಬೇಕು\n• ಹಿಂದಿನ ತರಗತಿಯಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳನ್ನು ಪಡೆದಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಒಟಿಆರ್ ನೋಂದಣಿ', description: 'scholarships.gov.in ನಲ್ಲಿ ಆಧಾರ್ ಆಧಾರಿತ ಒನ್-ಟೈಮ್ ರಿಜಿಸ್ಟ್ರೇಷನ್ ಪೂರ್ಣಗೊಳಿಸಿ.' },
          { step_number: 2, title: 'ಅರ್ಜಿ ನಮೂನೆ ಭರ್ತಿ', description: 'ಕಾಲೇಜು ಹಾಗೂ ಅಂಕಗಳ ವಿವರಗಳನ್ನು ದಾಖಲಿಸಿ ಅಗತ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.' },
          { step_number: 3, title: 'ಕಾಲೇಜು ಪರಿಶೀಲನೆ', description: 'ನಿಮ್ಮ ವಿದ್ಯಾಸಂಸ್ಥೆಯ ನೋಡಲ್ ಅಧಿಕಾರಿಯು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.' },
          { step_number: 4, title: 'ನೇರ ಖಾತೆಗೆ ಹಣ', description: 'ಪಿಎಫ್‌ಎಂಎಸ್ ವ್ಯವಸ್ಥೆಯ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಖಾಸಗಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಓದುವವರಿಗೂ ಇದು ಅನ್ವಯಿಸುವುದೇ?', answer: 'ಹೌದು, ಯುಜಿಸಿ/ಎಐಸಿಟಿಇ ಮಾನ್ಯತೆ ಪಡೆದ ಕಾಲೇಜುಗಳಲ್ಲಿ ಓದುವ ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Social Category', rule_type: 'social_category', operator: 'in', target_value: ['SC', 'ST', 'Minority', 'OBC'], description_en: 'Must belong to SC, ST, OBC, or Minority community.', description_kn: 'ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ, ಒಬಿಸಿ ಅಥವಾ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Income Ceiling', rule_type: 'annual_income', operator: 'lte', target_value: 250000, description_en: 'Family annual income must not exceed ₹2,50,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೨,೫೦,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true },
      { rule_name: 'Student Status', rule_type: 'is_student', operator: 'bool_true', target_value: true, description_en: 'Must be enrolled in recognized post-matric education.', description_kn: 'ಮೆಟ್ರಿಕ್ ನಂತರದ ಶಿಕ್ಷಣದಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Caste / Minority Community Certificate', document_name_kn: 'ಜಾತಿ / ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯ ಪ್ರಮಾಣಪತ್ರ', document_type: 'caste_cert', is_mandatory: true, issuance_authority: 'Revenue Department' },
      { document_name_en: 'Official Income Certificate', document_name_kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', document_type: 'income_cert', is_mandatory: true, issuance_authority: 'Tahsildar / Nadakacheri' },
      { document_name_en: 'Previous Year Marksheet & Fee Receipt', document_name_kn: 'ಹಿಂದಿನ ಸಾಲಿನ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಶುಲ್ಕ ರಶೀದಿ', document_type: 'marksheet', is_mandatory: true, issuance_authority: 'College / Examination Board' }
    ],
    sources: [
      { source_url: 'https://scholarships.gov.in', source_type: 'official_portal', source_title: 'National Scholarship Portal GOI', verified_date: '2026-10-12', verified_by: 'Ministry of Social Justice & Empowerment' }
    ]
  },

  // ============================================================================
  // 2. AGRICULTURE (3 Schemes)
  // ============================================================================
  {
    id: '22222222-2222-4222-a222-222222222201',
    slug: 'pm-kisan',
    level: 'central',
    category: 'agriculture',
    sponsoring_agency: 'Ministry of Agriculture and Farmers Welfare, Govt of India',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹6,000 per year paid in 3 equal installments of ₹2,000 via DBT',
    official_portal_url: 'https://pmkisan.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-20T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'PM-KISAN Samman Nidhi',
        short_description: 'Direct income support of ₹6,000 per year in three installments for all landholding farmer families.',
        detailed_description: 'Pradhan Mantri Kisan Samman Nidhi is a central sector scheme providing supplementary income to landholder farmer families to procure agricultural inputs and manage domestic needs.',
        benefits_summary: '• ₹6,000 annually credited in 3 tranches of ₹2,000 every 4 months\n• 100% centrally funded direct bank transfer\n• Automatic biometric e-KYC integration',
        eligibility_summary: '• Farmer family holding cultivable agricultural land in their name\n• Not an institutional landholder\n• Applicant or family member must not be Income Tax payer or high-salary government servant',
        application_steps: [
          { step_number: 1, title: 'Land Record Verification', description: 'Ensure your land records (RTC/Pahani) are updated in the state land database (Bhoomi in Karnataka).' },
          { step_number: 2, title: 'Self-Registration or CSC', description: 'Register via pmkisan.gov.in Farmers Corner or visit a local Common Service Center (CSC).' },
          { step_number: 3, title: 'Complete e-KYC', description: 'Complete mandatory Aadhaar OTP-based or biometric e-KYC on the portal.' },
          { step_number: 4, title: 'Direct Benefit Transfer', description: '₹2,000 per installment is credited automatically to Aadhaar-seeded account.' }
        ],
        faqs: [
          { question: 'Is e-KYC mandatory for receiving installments?', answer: 'Yes, mandatory biometric or OTP-based e-KYC is required to receive PM-KISAN benefits.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ',
        short_description: 'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹೬,೦೦೦ ನೇರ ಆರ್ಥಿಕ ಬೆಂಬಲ.',
        detailed_description: 'ಪ್ರಧಾನಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ ಯೋಜನೆಯು ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ರಸಗೊಬ್ಬರ, ಬೀಜ ಹಾಗೂ ಕೃಷಿ ವೆಚ್ಚಗಳಿಗಾಗಿ ವಾರ್ಷಿಕ ₹೬,೦೦೦ ಮೊತ್ತವನ್ನು ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ (ಪ್ರತಿ ಕಂತಿಗೆ ₹೨,೦೦೦) ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೀಡುವ ಯೋಜನೆಯಾಗಿದೆ.',
        benefits_summary: '• ಪ್ರತಿ ೪ ತಿಂಗಳಿಗೊಮ್ಮೆ ₹೨,೦೦೦ ದಂತೆ ವರ್ಷಕ್ಕೆ ₹೬,೦೦೦ ನೇರ ಜಮೆ\n• ನೂರು ಪ್ರತಿಶತ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಧನಸಹಾಯ\n• ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ಆಧಾರ್ ಆಧಾರಿತ ಡಿಬಿಟಿ ವರ್ಗಾವಣೆ',
        eligibility_summary: '• ತಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಸಾಗುವಳಿ ಮಾಡಬಹುದಾದ ಕೃಷಿ ಭೂಮಿಯ ಪಹಣಿ (RTC) ಹೊಂದಿರುವ ರೈತರು\n• ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಅಥವಾ ಸಾಂವಿಧಾನಿಕ ಹುದ್ದೆ ಹೊಂದಿರುವವರು ಅರ್ಹರಲ್ಲ\n• ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಹಾಗೂ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಭೂ ದಾಖಲೆ ಪರಿಶೀಲನೆ', description: 'ಕರ್ನಾಟಕದ ಭೂಮಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಆರ್‌ಟಿಸಿ ಇರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ಆನ್‌ಲೈನ್ ನೋಂದಣಿ', description: 'pmkisan.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ "ನ್ಯೂ ಫಾರ್ಮರ್ ರಿಜಿಸ್ಟ್ರೇಷನ್" ಮೂಲಕ ವಿವರ ನಮೂದಿಸಿ.' },
          { step_number: 3, title: 'ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ', description: 'ಆಧಾರ್ ಒಟಿಪಿ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಇ-ಕೆವೈಸಿ ಮಾಡಿ.' },
          { step_number: 4, title: 'ಖಾತೆಗೆ ಕಂತಿನ ಹಣ', description: 'ಪರಿಶೀಲನೆ ನಂತರ ಪ್ರತಿ ಕಂತಿನ ₹೨,೦೦೦ ಹಣ ನೇರವಾಗಿ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಇ-ಕೆವೈಸಿ ಕಡ್ಡಾಯವೇ?', answer: 'ಹೌದು, ಕಂತಿನ ಹಣ ಪಡೆಯಲು ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಕಡ್ಡಾಯವಾಗಿರುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Farmer Land Ownership', rule_type: 'is_farmer', operator: 'bool_true', target_value: true, description_en: 'Must own cultivable agricultural land registered in Bhoomi.', description_kn: 'ತಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಸಾಗುವಳಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Record of Rights, Tenancy and Crops (RTC / Pahani)', document_name_kn: 'ಪಹಣಿ ಪತ್ರಿಕೆ (ಆರ್‌ಟಿಸಿ)', document_type: 'land_rtc', is_mandatory: true, issuance_authority: 'Revenue Dept (Bhoomi Karnataka)', issuance_portal_url: 'https://landrecords.karnataka.gov.in' },
      { document_name_en: 'Aadhaar Card with linked Mobile for e-KYC', document_name_kn: 'ಆಧಾರ್ ಕಾರ್ಡ್', document_type: 'aadhaar_card', is_mandatory: true, issuance_authority: 'UIDAI' }
    ],
    sources: [
      { source_url: 'https://pmkisan.gov.in', source_type: 'official_portal', source_title: 'PM-KISAN Official Portal', verified_date: '2026-10-20', verified_by: 'Ministry of Agriculture GOI' }
    ]
  },

  {
    id: '22222222-2222-4222-a222-222222222202',
    slug: 'pm-fasal-bima',
    level: 'central',
    category: 'agriculture',
    sponsoring_agency: 'Ministry of Agriculture & Farmers Welfare, Govt of India',
    benefit_type: 'insurance',
    benefit_amount_desc: 'Comprehensive crop insurance claim settlement based on notified area yield losses',
    official_portal_url: 'https://pmfby.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-14T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
        short_description: 'Low-premium crop insurance protecting farmers against non-preventable natural risks, drought, and pest attacks.',
        detailed_description: 'PMFBY provides comprehensive insurance coverage for food crops, oilseeds, and annual commercial/horticultural crops against adverse weather conditions (drought, flood, unseasonal rains, and localized pest calamities) at nominal premium rates (1.5% for Rabi, 2% for Kharif, 5% for commercial).',
        benefits_summary: '• Minimal farmer premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial crops\n• Balance premium subsidized by Central & Karnataka Governments\n• Covers prevented sowing, mid-season adversity, and post-harvest losses up to 14 days\n• Fast settlement through Samrakshane Karnataka portal integration',
        eligibility_summary: '• All farmers growing notified crops in notified areas (loanee and non-loanee, sharecroppers, tenant farmers)\n• Must have insurable interest in the cultivated crop',
        application_steps: [
          { step_number: 1, title: 'Check Crop Calendar', description: 'Confirm that your crop and hobli/panchayat are notified for the current season on the Samrakshane portal.' },
          { step_number: 2, title: 'Submit Proposal Form', description: 'Apply via bank branch, CSC center, or pmfby.gov.in with land RTC and sowing certificate.' },
          { step_number: 3, title: 'Pay Nominal Premium', description: 'Pay the farmer share of 1.5% to 2% premium before the cutoff date.' },
          { step_number: 4, title: 'Automatic Claim Settlement', description: 'Claims are calculated using Crop Cutting Experiments (CCE) and directly credited to bank accounts.' }
        ],
        faqs: [
          { question: 'What is the cutoff date for Kharif crop insurance?', answer: 'Cutoff dates are notified season-wise by the Agriculture Department, typically July 31st for Kharif.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಪ್ರಧಾನಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)',
        short_description: 'ಬರ, ನೆರೆ ಹಾಗೂ ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಂದ ಬೆಳೆ ನಷ್ಟವಾದರೆ ರೈತರಿಗೆ ಸಮಗ್ರ ವಿಮಾ ಪರಿಹಾರ.',
        detailed_description: 'ಪ್ರಧಾನಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆಯು (ಕರ್ನಾಟಕದಲ್ಲಿ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್) ರೈತರು ಬೆಳೆಯುವ ಆಹಾರ ಧಾನ್ಯ, ಎಣ್ಣೆಕಾಳು ಹಾಗೂ ವಾಣಿಜ್ಯ ಬೆಳೆಗಳಿಗೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ ದರದಲ್ಲಿ ವಿಮಾ ರಕ್ಷಣೆ ಒದಗಿಸುತ್ತದೆ. ಹವಾಮಾನ ವೈಪರೀತ್ಯ ಹಾಗೂ ಅಕಾಲಿಕ ಮಳೆಯಿಂದ ಬೆಳೆ ನಷ್ಟವಾದರೆ ಪರಿಹಾರ ದೊರೆಯುತ್ತದೆ.',
        benefits_summary: '• ರೈತರು ಪಾವತಿಸಬೇಕಾದದ್ದು ಅತೀ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ: ಮುಂಗಾರು ಬೆಳೆಗೆ ೨%, ಹಿಂಗಾರು ಬೆಳೆಗೆ ೧.೫%\n• ಉಳಿದ ಬೃಹತ್ ಮೊತ್ತವನ್ನು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳೇ ಭರಿಸುತ್ತವೆ\n• ಬಿತ್ತನೆ ವಿಫಲತೆ, ನಿಂತ ಬೆಳೆ ಹಾನಿ ಹಾಗೂ ಕಟಾವಿನ ನಂತರದ ಹಾನಿಗೂ ರಕ್ಷಣೆ\n• ಕರ್ನಾಟಕದ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ',
        eligibility_summary: '• ಅಧಿಸೂಚಿತ ಪ್ರದೇಶದಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು (ಸಾಲ ಪಡೆದವರು ಮತ್ತು ಸಾಲ ಪಡೆಯದವರು)\n• ಕೃಷಿ ಭೂಮಿಯ ಪಹಣಿ ಹಾಗೂ ಬಿತ್ತನೆ ದೃಢೀಕರಣ ಪತ್ರ ಹೊಂದಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಬೆಳೆ ಅಧಿಸೂಚನೆ ಪರಿಶೀಲನೆ', description: 'ನಿಮ್ಮ ಹೋಬಳಿ ಅಥವಾ ಗ್ರಾಮಕ್ಕೆ ಬೆಳೆ ವಿಮೆ ಅಧಿಸೂಚನೆ ಆಗಿರುವುದನ್ನು ಪರಿಶೀಲಿಸಿ.' },
          { step_number: 2, title: 'ಅರ್ಜಿ ಸಲ್ಲಿಕೆ', description: 'ಗ್ರಾಮ ಒನ್, ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮೂಲಕ ನಿಗದಿತ ದಿನಾಂಕದೊಳಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 3, title: 'ಕನಿಷ್ಠ ಪ್ರೀಮಿಯಂ ಪಾವತಿ', description: 'ಸರ್ಕಾರ ನಿಗದಿಪಡಿಸಿದ ೧.೫% ರಿಂದ ೨% ರವರೆಗಿನ ಪ್ರೀಮಿಯಂ ಮೊತ್ತ ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ.' },
          { step_number: 4, title: 'ಪರಿಹಾರ ಜಮೆ', description: 'ಬೆಳೆ ಸಮೀಕ್ಷೆ ಹಾಗೂ ಕಟಾವು ಪ್ರಯೋಗಗಳ ಆಧಾರದ ಮೇಲೆ ನಷ್ಟ ಪರಿಹಾರ ನೇರವಾಗಿ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಬೆಳೆ ಹಾನಿಯಾದರೆ ಯಾರನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು?', answer: 'ಸ್ಥಳೀಯ ಹಾನಿಯಾದರೆ ೭೨ ಗಂಟೆಗಳ ಒಳಗೆ ಕೃಷಿ ಇಲಾಖೆ ಅಥವಾ ವಿಮಾ ಕಂಪನಿಯ ಟೋಲ್ ಫ್ರೀ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಮಾಹಿತಿ ನೀಡಬೇಕು.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Farmer Land Cultivator', rule_type: 'is_farmer', operator: 'bool_true', target_value: true, description_en: 'Must be actively cultivating agricultural crops.', description_kn: 'ಕೃಷಿ ಬೆಳೆಗಳನ್ನು ಸಾಗುವಳಿ ಮಾಡುತ್ತಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Current Season Land RTC / Pahani', document_name_kn: 'ಚಾಲ್ತಿ ಸಾಲಿನ ಪಹಣಿ (RTC)', document_type: 'land_rtc', is_mandatory: true, issuance_authority: 'Revenue Dept (Bhoomi)' },
      { document_name_en: 'Sowing Certificate / Self-Declaration', document_name_kn: 'ಬಿತ್ತನೆ ದೃಢೀಕರಣ ಪತ್ರ / ಬೆಳೆ ದರ್ಶಕ್ ದೃಢೀಕರಣ', document_type: 'sowing_cert', is_mandatory: true, issuance_authority: 'Village Administrative Officer / Farmer Self' }
    ],
    sources: [
      { source_url: 'https://samrakshane.karnataka.gov.in', source_type: 'official_portal', source_title: 'Karnataka Samrakshane Crop Insurance Portal', verified_date: '2026-10-14', verified_by: 'Agriculture Dept Karnataka' }
    ]
  },

  {
    id: '22222222-2222-4222-a222-222222222203',
    slug: 'krishi-bhagya-ganga-kalyana',
    level: 'karnataka',
    category: 'agriculture',
    sponsoring_agency: 'Department of Agriculture & Social Welfare, Govt of Karnataka',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Up to ₹3.5 Lakh to ₹4.0 Lakh full subsidy for individual borewell drilling, pump set & electrification',
    official_portal_url: 'https://kalyanakendra.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-10T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Karnataka Ganga Kalyana & Krishi Bhagya Scheme',
        short_description: 'Subsidized open-well/borewell drilling, solar pump sets, and farm ponds (Krishi Honda) for small/marginal farmers.',
        detailed_description: 'The Ganga Kalyana Scheme provides perennial irrigation facilities to small and marginal farmers belonging to SC, ST, Backward Classes, and Minorities by drilling individual or collective borewells, supplying submersible pumps, and facilitating BESCOM/HESCOM power connections with up to ₹4 Lakh subsidy per unit.',
        benefits_summary: '• 100% subsidy for individual borewell drilling in rural Karnataka\n• Free energization and pump installation by Escoms\n• Krishi Bhagya farm ponds (Krishi Honda) with polythene lining up to 80% subsidy',
        eligibility_summary: '• Small or marginal farmer in Karnataka holding between 1.20 acres and 5 acres of dry land\n• Family annual income must be ≤ ₹1.5 Lakh for rural areas; ≤ ₹2.0 Lakh for urban\n• No other family member should have availed the scheme benefit in the last 10 years\n• Land must not have existing permanent irrigation source',
        application_steps: [
          { step_number: 1, title: 'Check Community Corporation', description: 'Identify your corporation (Ambedkar, Valmiki, D. Devaraj Urs, or Minorities Development Corporation).' },
          { step_number: 2, title: 'Apply via Seva Sindhu', description: 'Submit online application with RTC, small farmer certificate, and caste/income RD numbers.' },
          { step_number: 3, title: 'Groundwater Survey & Drilling', description: 'Mines & Geology Department geologists conduct feasibility survey before spot drilling.' }
        ],
        faqs: [
          { question: 'What is the minimum land holding required?', answer: 'For individual borewell drilling, a minimum of 1.20 acres contiguous dry land is required.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಕರ್ನಾಟಕ ಗಂಗಾ ಕಲ್ಯಾಣ ಮತ್ತು ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆ',
        short_description: 'ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲು ಹಾಗೂ ಪಂಪ್‌ಸೆಟ್ ಅಳವಡಿಕೆಗೆ ₹೪ ಲಕ್ಷದವರೆಗೆ ಸಂಪೂರ್ಣ ಸಹಾಯಧನ.',
        detailed_description: 'ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆಯು ನೀರಾವರಿ ಸೌಲಭ್ಯವಿಲ್ಲದ ಒಣಭೂಮಿ ಹೊಂದಿರುವ ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ, ಹಿಂದುಳಿದ ವರ್ಗ ಹಾಗೂ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಣ್ಣ ರೈತರಿಗೆ ಕೊಳವೆಬಾವಿ ಕೊರೆದು, ಪಂಪ್‌ಸೆಟ್ ಅಳವಡಿಸಿ, ವಿದ್ಯುದ್ದೀಕರಣ ಕಲ್ಪಿಸುವ ಮೂಲಕ ಶಾಶ್ವತ ನೀರಾವರಿ ಒದಗಿಸುತ್ತದೆ.',
        benefits_summary: '• ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲು, ಪಂಪ್‌ಸೆಟ್ ಹಾಗೂ ಪೈಪ್‌ಲೈನ್‌ಗೆ ₹೩.೫ ಲಕ್ಷದಿಂದ ₹೪ ಲಕ್ಷದವರೆಗೆ ಪೂರ್ಣ ಸಹಾಯಧನ\n• ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆಯಡಿ ಕೃಷಿ ಹೊಂಡ ನಿರ್ಮಾಣಕ್ಕೆ ೮೦% ರಿಂದ ೯೦% ಸಬ್ಸಿಡಿ\n• ನಿರಂತರ ನೀರಾವರಿ ಮೂಲಕ ಕೃಷಿ ಆದಾಯ ದ್ವಿಗುಣಗೊಳಿಸುವ ಗುರಿ',
        eligibility_summary: '• ಅರ್ಜಿದಾರರು ಸಣ್ಣ ಅಥವಾ ಅತಿ ಸಣ್ಣ ರೈತರಾಗಿರಬೇಕು (ಕನಿಷ್ಠ ೧.೨೦ ಎಕರೆ, ಗರಿಷ್ಠ ೫ ಎಕರೆ ಒಣಭೂಮಿ)\n• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಗ್ರಾಮೀಣ ಪ್ರದೇಶದಲ್ಲಿ ₹೧.೫ ಲಕ್ಷದ ಒಳಗೆ ಇರಬೇಕು\n• ಕಳೆದ ೧೦ ವರ್ಷಗಳಲ್ಲಿ ಕುಟುಂಬದ ಯಾರೂ ಈ ಯೋಜನೆಯ ಪ್ರಯೋಜನ ಪಡೆದಿರಬಾರದು',
        application_steps: [
          { step_number: 1, title: 'ಅಭಿವೃದ್ಧಿ ನಿಗಮ ಆಯ್ಕೆ', description: 'ನಿಮ್ಮ ಜಾತಿಗೆ ಸಂಬಂಧಿಸಿದ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ (ಅಂಬೇಡ್ಕರ್, ದೇವರಾಜ ಅರಸು, ಇತ್ಯಾದಿ) ಪೋರ್ಟಲ್ ಆಯ್ಕೆ ಮಾಡಿ.' },
          { step_number: 2, title: 'ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ಅರ್ಜಿ', description: 'ಪಹಣಿ (RTC), ಸಣ್ಣ ರೈತರ ದೃಢೀಕರಣ ಪತ್ರ ಹಾಗೂ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 3, title: 'ಅಂತರ್ಜಲ ಇಲಾಖೆಯಿಂದ ಸ್ಥಳ ಪರಿಶೀಲನೆ', description: 'ತಜ್ಞರು ಸ್ಥಳ ಪರಿಶೀಲನೆ ನಡೆಸಿ ನೀರಿನ ಸೆಲೆ ಗುರುತಿಸಿದ ನಂತರ ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಉಚಿತವೇ?', answer: 'ಹೌದು, ಸ್ಥಳೀಯ ಎಸ್ಕಾಂ (ಬೆಸ್ಕಾಂ, ಹೆಸ್ಕಾಂ ಇತ್ಯಾದಿ) ಮೂಲಕ ಉಚಿತ ವಿದ್ಯುದ್ದೀಕರಣ ಮಾಡಲಾಗುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Farmer Status', rule_type: 'is_farmer', operator: 'bool_true', target_value: true, description_en: 'Must be an active landholding farmer.', description_kn: 'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Income Limit', rule_type: 'annual_income', operator: 'lte', target_value: 150000, description_en: 'Annual family income must not exceed ₹1,50,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೫೦,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Small / Marginal Farmer Certificate', document_name_kn: 'ಸಣ್ಣ / ಅತಿ ಸಣ್ಣ ರೈತರ ಪ್ರಮಾಣಪತ್ರ', document_type: 'small_farmer_cert', is_mandatory: true, issuance_authority: 'Tahsildar / Revenue Department' },
      { document_name_en: 'Land RTC (Showing minimum 1.20 acres dry land)', document_name_kn: 'ಕನಿಷ್ಠ ೧.೨೦ ಎಕರೆ ಒಣಭೂಮಿ ಪಹಣಿ', document_type: 'land_rtc', is_mandatory: true, issuance_authority: 'Bhoomi Karnataka' }
    ],
    sources: [
      { source_url: 'https://kalyanakendra.karnataka.gov.in', source_type: 'official_portal', source_title: 'Kalyana Kendra Karnataka Portal', verified_date: '2026-10-10', verified_by: 'Social Welfare Dept' }
    ]
  },

  // ============================================================================
  // 3. WOMEN & CHILD WELFARE (3 Schemes)
  // ============================================================================
  {
    id: '33333333-3333-4333-a333-333333333301',
    slug: 'gruha-lakshmi',
    level: 'karnataka',
    category: 'women_child',
    sponsoring_agency: 'Department of Women & Child Development, Govt of Karnataka',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹2,000 / month direct transfer to woman head of household (₹24,000/yr)',
    official_portal_url: 'https://sevasindhugs.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-15T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Gruha Lakshmi Scheme',
        short_description: 'Financial assistance of ₹2,000 per month for women heads of families in Karnataka.',
        detailed_description: 'Gruha Lakshmi is Karnataka\'s flagship Guarantee scheme providing direct financial empowerment to women heads of families listed on Antyodaya, BPL, and APL ration cards. The benefit is transferred directly via Aadhaar-seeded bank account (DBT).',
        benefits_summary: '• ₹2,000 monthly direct bank transfer\n• No intermediary fees or processing charges\n• Financial autonomy for household women',
        eligibility_summary: '• Woman must be listed as head of family on Ration Card (AAY, BPL, APL)\n• Woman or spouse must not pay Income Tax\n• Woman or spouse must not file GST returns\n• Resident of Karnataka',
        application_steps: [
          { step_number: 1, title: 'Check Ration Card Designation', description: 'Ensure the woman applicant is designated as the Head of the Family on the Ration Card.' },
          { step_number: 2, title: 'Aadhaar-Bank Seeding', description: 'Ensure bank account is active and seeded with Aadhaar via NPCI mapping.' },
          { step_number: 3, title: 'Apply on Seva Sindhu', description: 'Submit application online via Seva Sindhu or at Grama One/Karnataka One centers.' },
          { step_number: 4, title: 'Direct Credit', description: 'Receive ₹2,000 credited directly to your bank account every month.' }
        ],
        faqs: [
          { question: 'Can women from APL families apply?', answer: 'Yes, provided neither the woman nor her spouse pays Income Tax or files GST returns.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆ',
        short_description: 'ಕರ್ನಾಟಕದ ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹೨,೦೦೦ ನೇರ ಆರ್ಥಿಕ ನೆರವು.',
        detailed_description: 'ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆಯು ಮಹಿಳಾ ಸಬಲೀಕರಣಕ್ಕಾಗಿ ಜಾರಿಗೆ ತರಲಾದ ಪ್ರಮುಖ ಯೋಜನೆಯಾಗಿದ್ದು, ಬಿಪಿಎಲ್, ಎಪಿಎಲ್ ಹಾಗೂ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವ ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾಸಿಕ ₹೨,೦೦೦ ಜಮೆ ಮಾಡಲಾಗುತ್ತದೆ.',
        benefits_summary: '• ಪ್ರತಿ ತಿಂಗಳು ₹೨,೦೦೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ (ಡಿಬಿಟಿ)\n• ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ನೇರ ಖಾತೆಗೆ ಹಣ\n• ಕುಟುಂಬ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಆರ್ಥಿಕ ಸ್ವಾತಂತ್ರ್ಯ',
        eligibility_summary: '• ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಆಗಿರಬೇಕು\n• ಮಹಿಳೆ ಅಥವಾ ಪತಿ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಾಗಿರಬಾರದು\n• ಜಿಎಸ್‌ಟಿ ರಿಟರ್ನ್ ಸಲ್ಲಿಸುವವರಾಗಿರಬಾರದು\n• ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಪಡಿತರ ಚೀಟಿ ಪರಿಶೀಲನೆ', description: 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ಆಧಾರ್-ಬ್ಯಾಂಕ್ ಜೋಡಣೆ', description: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯು ಎನ್‌ಪಿಸಿಐ (NPCI) ಮೂಲಕ ಆಧಾರ್ ಜೊತೆ ಲಿಂಕ್ ಆಗಿರುವುದನ್ನು ಖಾತರಿಪಡಿಸಿ.' },
          { step_number: 3, title: 'ಅರ್ಜಿ ಸಲ್ಲಿಕೆ', description: 'ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅಥವಾ ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 4, title: 'ಖಾತೆಗೆ ಹಣ ಜಮೆ', description: 'ಅರ್ಜಿ ಅಂಗೀಕಾರವಾದ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ₹೨,೦೦೦ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವವರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?', answer: 'ಹೌದು, ಆದಾಯ ತೆರಿಗೆ ಅಥವಾ ಜಿಎಸ್‌ಟಿ ಪಾವತಿಸದ ಎಪಿಎಲ್ ಕುಟುಂಬದ ಮಹಿಳೆಯರು ಕೂಡ ಅರ್ಹರು.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Woman Head of Household', rule_type: 'is_woman_head', operator: 'bool_true', target_value: true, description_en: 'Woman must be recognized as head of household on ration card.', description_kn: 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Ration Card Requirement', rule_type: 'ration_card_type', operator: 'in', target_value: ['AAY', 'BPL', 'APL'], description_en: 'Must possess valid AAY, BPL, or APL card.', description_kn: 'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Karnataka Ration Card (AAY/BPL/APL)', document_name_kn: 'ಪಡಿತರ ಚೀಟಿ (ರೇಷನ್ ಕಾರ್ಡ್)', document_type: 'ration_card', is_mandatory: true, issuance_authority: 'Food & Civil Supplies Dept Karnataka', issuance_portal_url: 'https://ahara.kar.nic.in' },
      { document_name_en: 'Aadhaar Card linked to Bank Account (NPCI)', document_name_kn: 'ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', document_type: 'aadhaar_bank', is_mandatory: true, issuance_authority: 'UIDAI / Nationalized Bank' }
    ],
    sources: [
      { source_url: 'https://sevasindhugs.karnataka.gov.in', source_type: 'official_portal', source_title: 'Seva Sindhu Guarantee Scheme Portal', verified_date: '2026-10-15', verified_by: 'Govt of Karnataka' }
    ]
  },

  {
    id: '33333333-3333-4333-a333-333333333302',
    slug: 'shakti-scheme',
    level: 'karnataka',
    category: 'women_child',
    sponsoring_agency: 'Transport Department, Govt of Karnataka',
    benefit_type: 'subsidy',
    benefit_amount_desc: '100% free bus travel across Karnataka in KSRTC, BMTC, NWKRTC, and KKRTC ordinary/express buses',
    official_portal_url: 'https://sevasindhuservices.karnataka.gov.in',
    application_mode: 'hybrid',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-25T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Shakti Scheme – Free Bus Travel for Women',
        short_description: 'Free non-premium road transport bus travel across Karnataka for women and transgender citizens.',
        detailed_description: 'Under the Shakti Guarantee Scheme, all women domiciliaries of Karnataka, including female students and transgender persons, are entitled to 100% zero-fare bus travel in state-run road transport corporations (KSRTC, BMTC, NWKRTC, and KKRTC) within the state borders.',
        benefits_summary: '• 100% free travel in ordinary, express, and city buses\n• Covers intra-state travel up to 20 km border areas\n• Significant monthly transport savings for working women and students',
        eligibility_summary: '• Must be a woman or transgender resident of Karnataka\n• Must show any government photo ID with residential address (Aadhaar, Voter ID, Driving License)',
        application_steps: [
          { step_number: 1, title: 'Board Notified Bus', description: 'Board any ordinary, city, or express bus operated by BMTC, KSRTC, NWKRTC, or KKRTC.' },
          { step_number: 2, title: 'Show Karnataka Address ID', description: 'Display your Aadhaar card or government ID proving Karnataka domicile to the conductor.' },
          { step_number: 3, title: 'Receive Zero-Fare Ticket', description: 'Collect the printed zero-fare "Shakti Ticket" without paying any fare.' }
        ],
        faqs: [
          { question: 'Are luxury buses (Airavat, Flybus, Rajahamsa) covered?', answer: 'No, Shakti is valid on City, Ordinary, and Express buses only (Airavat, sleeper, and luxury buses are excluded).' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಶಕ್ತಿ ಯೋಜನೆ – ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ',
        short_description: 'ಕರ್ನಾಟಕದ ಮಹಿಳೆಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ರಾಜ್ಯ ರಸ್ತೆ ಸಾರಿಗೆ ಬಸ್‌ಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಪ್ರಯಾಣ.',
        detailed_description: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಯಾದ ಶಕ್ತಿ ಯೋಜನೆಯಡಿ ರಾಜ್ಯದ ಎಲ್ಲಾ ಮಹಿಳೆಯರು ಹಾಗೂ ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ, ವಾಯವ್ಯ ಹಾಗೂ ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ ಸಾರಿಗೆ ಸಂಸ್ಥೆಗಳ ಸಾಮಾನ್ಯ ಹಾಗೂ ವೇಗದೂತ ಬಸ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಪ್ರಯಾಣದ ಸೌಲಭ್ಯ ಕಲ್ಪಿಸಲಾಗಿದೆ.',
        benefits_summary: '• ನಗರ, ಸಾಮಾನ್ಯ ಮತ್ತು ವೇಗದೂತ ಬಸ್‌ಗಳಲ್ಲಿ ೧೦೦% ಉಚಿತ ಪ್ರಯಾಣ\n• ಕರ್ನಾಟಕದ ಗಡಿಯೊಳಗೆ ಯಾವುದೇ ಮಿತಿಯಿಲ್ಲದ ಪ್ರಯಾಣ\n• ಕೆಲಸಕ್ಕೆ ಹೋಗುವ ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಮಾಸಿಕ ಪ್ರಯಾಣ ವೆಚ್ಚ ಉಳಿತಾಯ',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆ ಅಥವಾ ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಾಗಿರಬೇಕು\n• ಕರ್ನಾಟಕದ ವಿಳಾಸವಿರುವ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್, ವೋಟರ್ ಐಡಿ, ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್) ಹೊಂದಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಬಸ್ ಹತ್ತಿ', description: 'ಯೋಜನೆ ಅನ್ವಯಿಸುವ ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ, ವಾಯವ್ಯ ಅಥವಾ ಕಲ್ಯಾಣ ಸಾರಿಗೆ ಬಸ್ ಹತ್ತಿ.' },
          { step_number: 2, title: 'ವಿಳಾಸವಿರುವ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಿ', description: 'ನಿರ್ವಾಹಕರಿಗೆ ನಿಮ್ಮ ಕರ್ನಾಟಕ ವಿಳಾಸ ಹೊಂದಿರುವ ಆಧಾರ್ ಕಾರ್ಡ್ ತೋರಿಸಿ.' },
          { step_number: 3, title: 'ಶೂನ್ಯ ಶುಲ್ಕದ ಟಿಕೆಟ್ ಪಡೆಯಿರಿ', description: 'ನಿರ್ವಾಹಕರಿಂದ ಉಚಿತ ಶಕ್ತಿ ಟಿಕೆಟ್ ಪಡೆದು ಸುರಕ್ಷಿತವಾಗಿ ಪ್ರಯಾಣಿಸಿ.' }
        ],
        faqs: [
          { question: 'ರಾಜಹಂಸ ಅಥವಾ ಐರಾವತ ಬಸ್‌ಗಳಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?', answer: 'ಇಲ್ಲ, ರಾಜಹಂಸ, ವೋಲ್ವೋ, ಐರಾವತ ಮತ್ತು ಸ್ಲೀಪರ್ ಐಷಾರಾಮಿ ಬಸ್‌ಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಸಾಮಾನ್ಯ ಬಸ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Gender Requirement', rule_type: 'gender', operator: 'in', target_value: ['female', 'transgender'], description_en: 'Must be female or transgender citizen.', description_kn: 'ಮಹಿಳೆ ಅಥವಾ ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must be a resident of Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Government Photo ID with Karnataka Address (Aadhaar / Voter ID)', document_name_kn: 'ಕರ್ನಾಟಕ ವಿಳಾಸವಿರುವ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ)', document_type: 'photo_id', is_mandatory: true, issuance_authority: 'Govt of India / Election Commission' }
    ],
    sources: [
      { source_url: 'https://ksrtc.karnataka.gov.in', source_type: 'official_portal', source_title: 'KSRTC Shakti Scheme Notification', verified_date: '2026-10-25', verified_by: 'Transport Dept Karnataka' }
    ]
  },

  {
    id: '33333333-3333-4333-a333-333333333303',
    slug: 'mathru-poorna',
    level: 'karnataka',
    category: 'women_child',
    sponsoring_agency: 'Department of Women & Child Development, Govt of Karnataka',
    benefit_type: 'in_kind',
    benefit_amount_desc: 'One wholesome hot cooked meal daily with boiled egg/milk + IFA tablets throughout pregnancy & lactation',
    official_portal_url: 'https://dwcd.karnataka.gov.in',
    application_mode: 'offline',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-11T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Mathru Poorna Pregnant & Lactating Mother Nutrition Scheme',
        short_description: 'Daily hot nutritious meal with boiled egg and milk at Anganwadi centers to combat maternal malnutrition.',
        detailed_description: 'Mathru Poorna is Karnataka\'s nutritional support program providing one full hot meal daily (rice, dal, green leafy vegetable sambar, boiled egg or sprouted gram, and 200 ml boiled milk) to pregnant women and lactating mothers for up to 6 months post-delivery at their neighborhood Anganwadi.',
        benefits_summary: '• 40-45% of daily calorie and 50% of daily protein intake provided free\n• Includes boiled egg 6 days a week (or sprouted pulses for non-egg consumers)\n• Regular maternal health checkups and Iron-Folic Acid (IFA) supplements',
        eligibility_summary: '• Pregnant women and lactating mothers (up to 6 months after childbirth) residing in Karnataka\n• Enrolled at the local Anganwadi center with Mother and Child Protection (Thayi) Card',
        application_steps: [
          { step_number: 1, title: 'Anganwadi Registration', description: 'Register pregnancy at the nearest village or ward Anganwadi center.' },
          { step_number: 2, title: 'Obtain Thayi Card', description: 'Receive the Mother and Child Tracking (Thayi) Card from the ASHA/Anganwadi worker.' },
          { step_number: 3, title: 'Avail Daily Hot Meal', description: 'Visit the Anganwadi center between 12:30 PM and 2:00 PM on all working days to receive the nutritious meal.' }
        ],
        faqs: [
          { question: 'Can food be taken home in a tiffin box?', answer: 'The meal is meant to be consumed at the Anganwadi center to ensure the beneficiary directly receives full nutritional value.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಮಾತೃಪೂರ್ಣ ಪೌಷ್ಟಿಕ ಆಹಾರ ಯೋಜನೆ',
        short_description: 'ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿಯರಿಗೆ ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ ಬಿಸಿ ಊಟ, ಮೊಟ್ಟೆ ಮತ್ತು ಹಾಲು ವಿತರಣೆ.',
        detailed_description: 'ಮಾತೃಪೂರ್ಣ ಯೋಜನೆಯು ಗರ್ಭಿಣಿಯರು ಮತ್ತು ೬ ತಿಂಗಳವರೆಗಿನ ಹಾಲುಣಿಸುವ ಬಾಣಂತಿಯರಲ್ಲಿ ರಕ್ತಹೀನತೆ ಹಾಗೂ ಅಪೌಷ್ಟಿಕತೆ ಹೋಗಲಾಡಿಸಲು ರೂಪಿಸಲಾದ ಯೋಜನೆಯಾಗಿದೆ. ಪ್ರತಿದಿನ ಅನ್ನ, ಸಾಂಬಾರ್, ತರಕಾರಿ, ಮೊಟ್ಟೆ ಹಾಗೂ ೨೦೦ ಮಿ.ಲೀ ಹಾಲನ್ನು ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಉಚಿತವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ.',
        benefits_summary: '• ಪ್ರತಿದಿನ ಸಮತೋಲಿತ ಪೌಷ್ಟಿಕ ಬಿಸಿ ಊಟ\n• ವಾರದಲ್ಲಿ ೬ ದಿನ ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ ಅಥವಾ ಕಾಳುಗಳು\n• ನಿಯಮಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮತ್ತು ಕಬ್ಬಿಣದ ಅಂಶವಿರುವ ಐಎಫ್‌ಎ ಮಾತ್ರೆಗಳು',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಗರ್ಭಿಣಿಯರು ಮತ್ತು ೬ ತಿಂಗಳವರೆಗಿನ ಬಾಣಂತಿಯರು\n• ಸ್ಥಳೀಯ ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ತಾಯಿ ಕಾರ್ಡ್ ಹೊಂದಿರುವವರು',
        application_steps: [
          { step_number: 1, title: 'ಅಂಗನವಾಡಿಯಲ್ಲಿ ನೋಂದಣಿ', description: 'ಗರ್ಭಧಾರಣೆಯಾದ ತಕ್ಷಣ ಹತ್ತಿರದ ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಹೆಸರು ನೋಂದಾಯಿಸಿ.' },
          { step_number: 2, title: 'ತಾಯಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ', description: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯಿಂದ ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.' },
          { step_number: 3, title: 'ದೈನಂದಿನ ಊಟ ಸ್ವೀಕರಿಸಿ', description: 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಮಧ್ಯಾಹ್ನ ೧೨:೩೦ ರಿಂದ ೨:೦೦ ಗಂಟೆಯ ಒಳಗೆ ಬಿಸಿ ಊಟ ಸೇವಿಸಿ.' }
        ],
        faqs: [
          { question: 'ಮನೆಗೆ ಊಟ ತೆಗೆದುಕೊಂಡು ಹೋಗಬಹುದೇ?', answer: 'ಗರ್ಭಿಣಿ ಮಹಿಳೆಯೇ ಪೌಷ್ಟಿಕ ಆಹಾರ ಸೇವಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಅಂಗನವಾಡಿಯಲ್ಲಿಯೇ ಊಟ ಮಾಡುವುದು ನಿಯಮ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Gender Requirement', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Must be female applicant.', description_kn: 'ಮಹಿಳೆಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Mother and Child Protection (Thayi) Card', document_name_kn: 'ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ (ತಾಯಿ) ಕಾರ್ಡ್', document_type: 'thayi_card', is_mandatory: true, issuance_authority: 'Health & Family Welfare Dept Karnataka' },
      { document_name_en: 'Aadhaar Card of Mother', document_name_kn: 'ತಾಯಿಯ ಆಧಾರ್ ಕಾರ್ಡ್', document_type: 'aadhaar_card', is_mandatory: true, issuance_authority: 'UIDAI' }
    ],
    sources: [
      { source_url: 'https://dwcd.karnataka.gov.in', source_type: 'official_portal', source_title: 'DWCD Karnataka Mathru Poorna Guidelines', verified_date: '2026-10-11', verified_by: 'Govt of Karnataka DWCD' }
    ]
  },

  // ============================================================================
  // 4. EMPLOYMENT & SKILLING (3 Schemes)
  // ============================================================================
  {
    id: '44444444-4444-4444-a444-444444444401',
    slug: 'yuva-nidhi',
    level: 'karnataka',
    category: 'employment',
    sponsoring_agency: 'Skill Development, Entrepreneurship and Livelihood Dept, Govt of Karnataka',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹3,000 / month for unemployed Graduates; ₹1,500 / month for Diploma holders up to 24 months',
    official_portal_url: 'https://sevasindhugs.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-18T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Yuva Nidhi Scheme',
        short_description: 'Unemployment allowance of ₹3,000/mo for Graduates and ₹1,500/mo for Diploma holders in Karnataka.',
        detailed_description: 'Yuva Nidhi is Karnataka\'s youth empowerment guarantee providing a financial cushion to educated youth who have passed degree/diploma courses and have remained unemployed for 180 days after graduation.',
        benefits_summary: '• ₹3,000 monthly allowance for degree holders\n• ₹1,500 monthly allowance for diploma holders\n• Paid up to 24 months or until gaining employment / self-employment\n• Integrated skill training & placement drives via Kaushalya Karnataka',
        eligibility_summary: '• Graduated from a recognized university/college situated in Karnataka\n• Must not have secured employment or self-employment after 180 days of graduation\n• Must not be enrolled in higher education programs\n• Domiciled in Karnataka for at least 6 years',
        application_steps: [
          { step_number: 1, title: 'Check Degree Verification', description: 'Ensure degree data is updated on the National Academic Depository (NAD) / university portal.' },
          { step_number: 2, title: 'Apply on Seva Sindhu', description: 'Log in to Seva Sindhu Guarantee portal and authenticate with Aadhaar.' },
          { step_number: 3, title: 'Self-Declaration of Unemployment', description: 'Submit monthly online self-declaration confirming non-employment status.' }
        ],
        faqs: [
          { question: 'What if I get a job during the 24 months?', answer: 'Beneficiaries must log into the portal and declare their employment status, upon which allowance stops without penalty.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಯುವನಿಧಿ ಯೋಜನೆ',
        short_description: 'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರಿಗೆ ಮಾಸಿಕ ₹೩,೦೦೦ ಹಾಗೂ ಡಿಪ್ಲೊಮಾ ಹೊಂದಿದವರಿಗೆ ₹೧,೫೦೦ ನಿರುದ್ಯೋಗ ಭತ್ಯೆ.',
        detailed_description: 'ಯುವನಿಧಿ ಯೋಜನೆಯು ಕರ್ನಾಟಕದ ಸುಶಿಕ್ಷಿತ ನಿರುದ್ಯೋಗಿ ಯುವಜನರಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡಿ, ಅವರ ಉದ್ಯೋಗಾವಕಾಶ ಹೆಚ್ಚಿಸಲು ಜಾರಿಗೆ ತರಲಾದ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಯಾಗಿದೆ. ಪದವಿ ಮುಗಿಸಿ ೧೮೦ ದಿನಗಳವರೆಗೆ ಉದ್ಯೋಗ ಸಿಗದ ಯುವಕ-ಯುವತಿಯರಿಗೆ ೨ ವರ್ಷಗಳವರೆಗೆ ಭತ್ಯೆ ನೀಡಲಾಗುತ್ತದೆ.',
        benefits_summary: '• ಪದವೀಧರರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹೩,೦೦೦ ಭತ್ಯೆ\n• ಡಿಪ್ಲೊಮಾ ಪಾಸಾದವರಿಗೆ ತಿಂಗಳಿಗೆ ₹೧,೫೦೦ ಭತ್ಯೆ\n• ಗರಿಷ್ಠ ೨೪ ತಿಂಗಳುಗಳವರೆಗೆ ಅಥವಾ ಉದ್ಯೋಗ ದೊರೆಯುವವರೆಗೆ ಡಿಬಿಟಿ ಮೂಲಕ ಜಮೆ\n• ಕೌಶಲ್ಯ ಕರ್ನಾಟಕದ ವತಿಯಿಂದ ಉಚಿತ ಉದ್ಯೋಗ ತರಬೇತಿ',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ವಿಶ್ವವಿದ್ಯಾಲಯ/ಕಾಲೇಜುಗಳಿಂದ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು\n• ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾಗಿ ಕನಿಷ್ಠ ೧೮೦ ದಿನಗಳಾದರೂ ಉದ್ಯೋಗ ದೊರೆತಿರಬಾರದು\n• ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ದಾಖಲಾಗಿರಬಾರದು\n• ಕನಿಷ್ಠ ೬ ವರ್ಷ ಕರ್ನಾಟಕದಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡಿದ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಪದವಿ ದಾಖಲೆ ಖಚಿತತೆ', description: 'ವಿಶ್ವವಿದ್ಯಾಲಯದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಡಿಜಿಟಲ್ ರೂಪದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.' },
          { step_number: 2, title: 'ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ಅರ್ಜಿ', description: 'ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಖಾತೆಯೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 3, title: 'ಮಾಸಿಕ ಸ್ವಯಂ ಘೋಷಣೆ', description: 'ಪ್ರತಿ ತಿಂಗಳ ೨೫ನೇ ತಾರೀಖಿನ ಒಳಗೆ ನಿರುದ್ಯೋಗಿ ಎಂದು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸ್ವಯಂ ಘೋಷಣೆ ಸಲ್ಲಿಸಬೇಕು.' }
        ],
        faqs: [
          { question: 'ಉದ್ಯೋಗ ಸಿಕ್ಕರೆ ಏನು ಮಾಡಬೇಕು?', answer: 'ಉದ್ಯೋಗ ದೊರೆತ ತಕ್ಷಣ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವಿವರ ದಾಖಲಿಸಬೇಕು, ನಂತರ ಭತ್ಯೆ ಪಾವತಿ ನಿಲ್ಲುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must have studied/resided in Karnataka for at least 6 years.', description_kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕನಿಷ್ಠ ೬ ವರ್ಷ ನೆಲೆಸಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Unemployed Status', rule_type: 'occupation', operator: 'neq', target_value: 'Employed', description_en: 'Must not be employed in government or private sectors.', description_kn: 'ಸರ್ಕಾರಿ ಅಥವಾ ಖಾಸಗಿ ಉದ್ಯೋಗದಲ್ಲಿರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Degree / Diploma Marks Cards & Convocation Certificate', document_name_kn: 'ಪದವಿ / ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ', document_type: 'degree_certificate', is_mandatory: true, issuance_authority: 'Recognized University / DTE Karnataka' },
      { document_name_en: 'Aadhaar Seeded Active Bank Account', document_name_kn: 'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', document_type: 'aadhaar_bank', is_mandatory: true, issuance_authority: 'Bank / NPCI' }
    ],
    sources: [
      { source_url: 'https://sevasindhugs.karnataka.gov.in', source_type: 'official_portal', source_title: 'Seva Sindhu Yuva Nidhi Desk', verified_date: '2026-10-18', verified_by: 'Govt of Karnataka' }
    ]
  },

  {
    id: '44444444-4444-4444-a444-444444444402',
    slug: 'pm-vishwakarma',
    level: 'central',
    category: 'employment',
    sponsoring_agency: 'Ministry of Micro, Small and Medium Enterprises (MSME), Govt of India',
    benefit_type: 'subsidy',
    benefit_amount_desc: '₹15,000 modern toolkit incentive + ₹500/day training stipend + up to ₹3 Lakh collateral-free loan at 5% interest',
    official_portal_url: 'https://pmvishwakarma.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-22T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'PM Vishwakarma Yojana',
        short_description: 'End-to-end holistic support for traditional artisans and craftspeople across 18 family-based trades.',
        detailed_description: 'PM Vishwakarma provides comprehensive institutional recognition, skill upgradation (5-7 days basic and 15 days advanced with ₹500/day stipend), ₹15,000 e-voucher toolkit grant, and collateral-free enterprise credit (Tranche 1: ₹1 Lakh, Tranche 2: ₹2 Lakh at 5% interest rate with 8% subvention by Central Govt).',
        benefits_summary: '• PM Vishwakarma Certificate & Identity Card\n• Free 5-day skill verification with ₹500/day stipend\n• ₹15,000 e-voucher grant for modern toolkits\n• Up to ₹3 Lakh collateral-free loan at 5% concessional interest rate\n• National marketing and e-commerce linkage support',
        eligibility_summary: '• An artisan or craftsperson working with hands and tools in one of the 18 notified traditional trades (Carpenters, Blacksmiths, Potters, Sculptors, Cobblers, Masons, Tailors, etc.)\n• Minimum age 18 years on date of application\n• Must not have availed PMEGP or PM Mudra loans in the last 5 years\n• Limited to one member per family',
        application_steps: [
          { step_number: 1, title: 'CSC Biometric Registration', description: 'Visit any Common Service Center (CSC) with Aadhaar and bank details for biometric verification.' },
          { step_number: 2, title: 'Three-Stage Verification', description: 'Application is verified by Gram Panchayat / Urban Local Body, District Implementation Committee (DIC), and Screening Committee.' },
          { step_number: 3, title: 'Basic Skill Training', description: 'Complete 5-day skill training at accredited training center and receive ₹500/day allowance.' },
          { step_number: 4, title: 'Toolkit & Loan Credit', description: 'Receive ₹15,000 digital toolkit voucher and access to Tranche-1 loan of ₹1,00,000.' }
        ],
        faqs: [
          { question: 'Which trades are covered under PM Vishwakarma?', answer: '18 traditional trades including Carpenter, Boat Maker, Blacksmith, Hammer & Tool Maker, Locksmith, Goldsmith, Potter, Sculptor, Cobbler, Mason, Basket/Mat/Broom Maker, Doll Maker, Barber, Garland Maker, Washerman, Tailor, and Fishing Net Maker.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ',
        short_description: '೧೮ ಸಾಂಪ್ರದಾಯಿಕ ಕುಲಕಸುಬುದಾರರಿಗೆ ₹೧೫,೦೦೦ ಆಧುನಿಕ ಟೂಲ್‌ಕಿಟ್ ಅನುದಾನ ಹಾಗೂ ೫% ಬಡ್ಡಿದರದಲ್ಲಿ ₹೩ ಲಕ್ಷದವರೆಗೆ ಸಾಲ.',
        detailed_description: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆಯು ಬಡಗಿ, ಕಮ್ಮಾರ, ಕುಂಬಾರ, ಶಿಲ್ಪಿ, ಕ್ಷೌರಿಕ, ಮಡಿವಾಳ ಹಾಗೂ ಟೈಲರ್ ಸೇರಿದಂತೆ ೧೮ ಬಗೆಯ ಕುಲಕಸುಬು ಮಾಡುವ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಮನ್ನಣೆ, ಆಧುನಿಕ ತರಬೇತಿ, ದಿನಕ್ಕೆ ₹೫೦೦ ಭತ್ಯೆ, ₹೧೫,೦೦೦ ಟೂಲ್‌ಕಿಟ್ ವೋಚರ್ ಹಾಗೂ ಯಾವುದೇ ಶ್ಯೂರಿಟಿ ಇಲ್ಲದೆ ಅತ್ಯಂತ ಕಡಿಮೆ ಬಡ್ಡಿಗೆ (೫%) ಸಾಲ ಒದಗಿಸುತ್ತದೆ.',
        benefits_summary: '• ಅಧಿಕೃತ ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಪ್ರಮಾಣಪತ್ರ ಹಾಗೂ ಡಿಜಿಟಲ್ ಗುರುತಿನ ಚೀಟಿ\n• ೫ ದಿನಗಳ ಉಚಿತ ತರಬೇತಿ ಹಾಗೂ ದಿನಕ್ಕೆ ₹೫೦೦ ಸ್ಟೈಫಂಡ್\n• ಸುಧಾರಿತ ಸಲಕರಣೆಗಳನ್ನು ಕೊಳ್ಳಲು ₹೧೫,೦೦೦ ಉಚಿತ ಇ-ವೋಚರ್\n• ಮೊದಲ ಹಂತದಲ್ಲಿ ₹೧ ಲಕ್ಷ, ಎರಡನೇ ಹಂತದಲ್ಲಿ ₹೨ ಲಕ್ಷದವರೆಗೆ ಜಾಮೀನು ರಹಿತ ೫% ರಿಯಾಯಿತಿ ಸಾಲ',
        eligibility_summary: '• ೧೮ ಸಾಂಪ್ರದಾಯಿಕ ಕಸುಬುಗಳಲ್ಲಿ ಸ್ವತಃ ಕೈಯಿಂದ ಕೆಲಸ ಮಾಡುವ ಕುಶಲಕರ್ಮಿಗಳು\n• ವಯಸ್ಸು ಕನಿಷ್ಠ ೧೮ ವರ್ಷ ತುಂಬಿರಬೇಕು\n• ಕುಟುಂಬದಲ್ಲಿ ಒಬ್ಬರಿಗೆ ಮಾತ್ರ ಯೋಜನೆ ಅನ್ವಯ\n• ಕಳೆದ ೫ ವರ್ಷಗಳಲ್ಲಿ ಪಿಎಂಇಜಿಪಿ ಅಥವಾ ಮುದ್ರಾ ಸಾಲ ಪಡೆದಿರಬಾರದು',
        application_steps: [
          { step_number: 1, title: 'ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರದಲ್ಲಿ ನೋಂದಣಿ', description: 'ಹತ್ತಿರದ ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ (CSC) ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಉಚಿತವಾಗಿ ನೋಂದಾಯಿಸಿ.' },
          { step_number: 2, title: 'ಪಂಚಾಯಿತಿ ಮಟ್ಟದ ಪರಿಶೀಲನೆ', description: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಅಧ್ಯಕ್ಷರು ಅಥವಾ ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಕಸುಬುದಾರರ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತವೆ.' },
          { step_number: 3, title: 'ಕೌಶಲ್ಯ ತರಬೇತಿ', description: '೫ ದಿನಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿಯಲ್ಲಿ ಭಾಗವಹಿಸಿ ದಿನಕ್ಕೆ ₹೫೦೦ ಭತ್ಯೆ ಪಡೆಯಿರಿ.' },
          { step_number: 4, title: 'ಟೂಲ್‌ಕಿಟ್ & ಸಾಲ ಸೌಲಭ್ಯ', description: '₹೧೫,೦೦೦ ಟೂಲ್‌ಕಿಟ್ ವೋಚರ್ ಬಳಸಿ ಆಧುನಿಕ ಉಪಕರಣಗಳನ್ನು ಖರೀದಿಸಿ ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' }
        ],
        faqs: [
          { question: 'ಯಾವ ಕಸುಬುದಾರರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು?', answer: 'ಬಡಗಿ, ಕಮ್ಮಾರ, ಬಂಗಾರದ ಕೆಲಸ ಮಾಡುವವರು, ಕುಂಬಾರ, ಚಮ್ಮಾರ, ಕಲ್ಲುಕುಟಿಗ, ಮೇಕಪ್-ಕ್ಷೌರಿಕ, ಟೈಲರ್, ದೋಣಿ ತಯಾರಕರು, ಮೇಸ್ತ್ರಿ ಸೇರಿದಂತೆ ೧೮ ವೃತ್ತಿಪರರು ಅರ್ಹರು.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Minimum Age', rule_type: 'age', operator: 'gte', target_value: 18, description_en: 'Must be at least 18 years of age.', description_kn: 'ಕನಿಷ್ಠ ೧೮ ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Aadhaar Card linked to Mobile', document_name_kn: 'ಆಧಾರ್ ಕಾರ್ಡ್', document_type: 'aadhaar_card', is_mandatory: true, issuance_authority: 'UIDAI' },
      { document_name_en: 'Bank Account Passbook / Cancelled Cheque', document_name_kn: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', document_type: 'bank_passbook', is_mandatory: true, issuance_authority: 'Scheduled Bank' },
      { document_name_en: 'Ration Card / Family Declaration', document_name_kn: 'ಪಡಿತರ ಚೀಟಿ', document_type: 'ration_card', is_mandatory: true, issuance_authority: 'Food & Civil Supplies Dept' }
    ],
    sources: [
      { source_url: 'https://pmvishwakarma.gov.in', source_type: 'official_portal', source_title: 'PM Vishwakarma Central Portal', verified_date: '2026-10-22', verified_by: 'Ministry of MSME GOI' }
    ]
  },

  {
    id: '44444444-4444-4444-a444-444444444403',
    slug: 'karnataka-udyogini',
    level: 'karnataka',
    category: 'employment',
    sponsoring_agency: 'Karnataka State Women\'s Development Corporation (KSWDC), Govt of Karnataka',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Up to 30% capital subsidy (up to ₹90,000 to ₹1,50,000) on micro-enterprise business loans up to ₹3,00,000',
    official_portal_url: 'https://kswdc.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-08T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Karnataka Udyogini Scheme for Women Entrepreneurs',
        short_description: 'Subsidized bank business loans of up to ₹3 Lakh for women starting small businesses and cottage industries.',
        detailed_description: 'The Udyogini Scheme assists aspiring women entrepreneurs in Karnataka to set up self-employment ventures in small trades, tailoring, bakeries, grocery stores, beauty parlors, and handicraft units. The corporation provides up to 30% capital subsidy directly to the lending bank.',
        benefits_summary: '• Loan assistance up to ₹3,00,000 from public and regional rural banks\n• 30% back-ended capital subsidy (up to ₹90,000 for General/OBC; 50% up to ₹1,50,000 for SC/ST)\n• No collateral security required for small loan tranches\n• EDP entrepreneurship training provided prior to sanction',
        eligibility_summary: '• Woman resident of Karnataka aged between 18 and 55 years\n• Annual family income must be ≤ ₹1,50,000 for General and OBC categories; no income limit for SC/ST\n• Must not be a defaulter with any commercial or cooperative financial institution',
        application_steps: [
          { step_number: 1, title: 'Prepare Project Profile', description: 'Prepare a simple business proposal indicating required machinery, stock, and working capital.' },
          { step_number: 2, title: 'Apply on Seva Sindhu', description: 'Submit Udyogini application online with project quotation and caste/income certificates.' },
          { step_number: 3, title: 'District Committee Interview', description: 'Attend the district selection committee interview chaired by the Deputy Director of Women & Child Development.' },
          { step_number: 4, title: 'Bank Loan Sanction & Subsidy', description: 'Bank sanctions loan and KSWDC releases the subsidy directly to the loan account.' }
        ],
        faqs: [
          { question: 'What businesses can be started under Udyogini?', answer: 'Over 88 small business activities including tailoring, catering, provisional stores, dairy farming, beauty clinics, agarbatti making, and cloth retail.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಕರ್ನಾಟಕ ಉದ್ಯೋಗಿನಿ ಯೋಜನೆ (ಮಹಿಳಾ ಉದ್ಯಮಶೀಲತೆ)',
        short_description: 'ಸ್ವಯಂ ಉದ್ಯೋಗ ಆರಂಭಿಸುವ ಮಹಿಳೆಯರಿಗೆ ₹೩ ಲಕ್ಷದವರೆಗೆ ಸಾಲ ಮತ್ತು ೩೦% ರಿಂದ ೫೦% ವರೆಗೆ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ.',
        detailed_description: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಮಹಿಳಾ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಉದ್ಯೋಗಿನಿ ಯೋಜನೆಯು ಮಹಿಳೆಯರು ಸ್ವಂತ ಉದ್ಯಮ, ಟೈಲರಿಂಗ್, ಬ್ಯೂಟಿ ಪಾರ್ಲರ್, ಬೇಕರಿ, ದಿನಸಿ ಅಂಗಡಿ ಅಥವಾ ಸಣ್ಣ ವ್ಯಾಪಾರ ಆರಂಭಿಸಲು ಬ್ಯಾಂಕ್ ಸಾಲ ಮತ್ತು ಗರಿಷ್ಠ ₹೧.೫ ಲಕ್ಷದವರೆಗೆ ಸಬ್ಸಿಡಿ ಒದಗಿಸುತ್ತದೆ.',
        benefits_summary: '• ₹೩,೦೦,೦೦೦ ವರೆಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಸೌಲಭ್ಯ\n• ಸಾಮಾನ್ಯ ಮತ್ತು ಒಬಿಸಿ ಮಹಿಳೆಯರಿಗೆ ೩೦% (ಗರಿಷ್ಠ ₹೯೦,೦೦೦) ಸಬ್ಸಿಡಿ\n• ಎಸ್‌ಸಿ ಮತ್ತು ಎಸ್‌ಟಿ ಮಹಿಳೆಯರಿಗೆ ೫೦% (ಗರಿಷ್ಠ ₹೧,೫೦,೦೦೦) ಸಬ್ಸಿಡಿ\n• ನಿಗಮದಿಂದ ಉಚಿತ ಉದ್ಯಮಶೀಲತಾ ತರಬೇತಿ (EDP)',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆಯಾಗಿರಬೇಕು (ವಯಸ್ಸು ೧೮ ರಿಂದ ೫೫ ವರ್ಷ)\n• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಸಾಮಾನ್ಯ/ಒಬಿಸಿ ವರ್ಗಕ್ಕೆ ₹೧.೫ ಲಕ್ಷ ಮೀರಿರಬಾರದು (ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿಗೆ ಆದಾಯ ಮಿತಿಯಿಲ್ಲ)\n• ಯಾವುದೇ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಸುಸ್ತಿದಾರರಾಗಿರಬಾರದು',
        application_steps: [
          { step_number: 1, title: 'ಯೋಜನಾ ವರದಿ ಸಿದ್ಧತೆ', description: 'ನೀವು ಆರಂಭಿಸಲಿರುವ ವ್ಯಾಪಾರದ ಪ್ರಾಜೆಕ್ಟ್ ರಿಪೋರ್ಟ್ ಹಾಗೂ ಕೊಟೇಶನ್ ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ಅರ್ಜಿ', description: 'ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಜಾತಿ, ಆದಾಯ ಮತ್ತು ವ್ಯಾಪಾರದ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 3, title: 'ಜಿಲ್ಲಾ ಸಮಿತಿ ಸಂದರ್ಶನ', description: 'ಮಹಿಳಾ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಜಿಲ್ಲಾ ಸಮಿತಿ ನಡೆಸುವ ಸಂದರ್ಶನಕ್ಕೆ ಹಾಜರಾಗಿ.' },
          { step_number: 4, title: 'ಬ್ಯಾಂಕ್ ಸಾಲ ಮಂಜೂರು', description: 'ಬ್ಯಾಂಕ್ ಸಾಲ ಮಂಜೂರು ಮಾಡಿದ ನಂತರ ಸರ್ಕಾರದ ಸಬ್ಸಿಡಿ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಯಾವ ವ್ಯಾಪಾರಗಳಿಗೆ ಸಾಲ ಸಿಗುತ್ತದೆ?', answer: 'ಟೈಲರಿಂಗ್, ಬ್ಯೂಟಿ ಪಾರ್ಲರ್, ಬೇಕರಿ, ಮೆಡಿಕಲ್ ಶಾಪ್, ಹೈನುಗಾರಿಕೆ, ದಿನಸಿ ಅಂಗಡಿ ಸೇರಿದಂತೆ ೮೮ ಬಗೆಯ ಉದ್ಯಮಗಳಿಗೆ ಸಾಲ ಲಭ್ಯವಿದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Gender Requirement', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Must be female applicant.', description_kn: 'ಮಹಿಳೆಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Age Range', rule_type: 'age', operator: 'gte', target_value: 18, description_en: 'Must be between 18 and 55 years of age.', description_kn: '೧೮ ರಿಂದ ೫೫ ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Income Limit', rule_type: 'annual_income', operator: 'lte', target_value: 150000, description_en: 'Annual family income must not exceed ₹1,50,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೫೦,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Project Proposal Quotation', document_name_kn: 'ಉದ್ದೇಶಿತ ಉದ್ಯಮದ ಪ್ರಾಜೆಕ್ಟ್ ರಿಪೋರ್ಟ್ & ಕೊಟೇಶನ್', document_type: 'project_report', is_mandatory: true, issuance_authority: 'Applicant / Equipment Vendor' },
      { document_name_en: 'Nadakacheri Caste & Income Certificate (RD)', document_name_kn: 'ನಾಡಕಚೇರಿ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', document_type: 'income_caste_cert', is_mandatory: true, issuance_authority: 'Revenue Dept Karnataka' }
    ],
    sources: [
      { source_url: 'https://kswdc.karnataka.gov.in', source_type: 'official_portal', source_title: 'Karnataka State Women Development Corporation', verified_date: '2026-10-08', verified_by: 'KSWDC Govt of Karnataka' }
    ]
  },

  // ============================================================================
  // 5. HEALTHCARE (3 Schemes)
  // ============================================================================
  {
    id: '55555555-5555-4555-a555-555555555501',
    slug: 'ayushman-bharat-arogya-karnataka',
    level: 'central',
    category: 'healthcare',
    sponsoring_agency: 'National Health Authority (GoI) & Suvarna Arogya Suraksha Trust (Karnataka)',
    benefit_type: 'insurance',
    benefit_amount_desc: '₹5,00,000 per family per year cashless treatment for secondary and tertiary healthcare',
    official_portal_url: 'https://arogya.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-16T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Ayushman Bharat – Arogya Karnataka (AB-ArK)',
        short_description: 'Annual cashless health cover of up to ₹5,00,000 for BPL families across thousands of empaneled hospitals.',
        detailed_description: 'AB-ArK is the co-branded universal health assurance initiative integrating PM-JAY and Karnataka\'s Arogya Karnataka. It provides free, cashless coverage for 1,650+ surgical and medical procedures in government and empaneled private hospitals.',
        benefits_summary: '• ₹5,00,000 per year per family for BPL / AAY cardholders (Eligible Category)\n• 30% co-payment coverage up to ₹1.5 Lakh for APL cardholders (General Category)\n• Over 1,650 medical packages covering oncology, cardiology, and neurosurgery\n• Cashless admissions, medicines, ICU, and diagnostics covered',
        eligibility_summary: '• Possessing valid Karnataka Ration Card (BPL, AAY, or APL)\n• Aadhaar card linked with family ID\n• Resident of Karnataka',
        application_steps: [
          { step_number: 1, title: 'Visit Public Health Center', description: 'Visit any Taluk Hospital or District Hospital or Ayushman Bharat Arogya Mandir.' },
          { step_number: 2, title: 'Generate Ayushman Card', description: 'Present Ration Card and Aadhaar at the Arogya Mitra counter to generate your co-branded Ayushman AB-ArK PVC card.' },
          { step_number: 3, title: 'Referral & Treatment', description: 'Obtain referral for empaneled private hospital treatment or directly access emergency healthcare.' }
        ],
        faqs: [
          { question: 'Is referral letter always required for private hospitals?', answer: 'In medical emergencies (heart attack, trauma, acute distress), no referral is needed and patient can walk into any empaneled hospital directly.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ (AB-ArK)',
        short_description: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೫ ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ.',
        detailed_description: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಯೋಜನೆಯು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳ ಸಹಭಾಗಿತ್ವದ ಮಹತ್ವಾಕಾಂಕ್ಷಿ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆಯಾಗಿದ್ದು, ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ೧,೬೫೦ಕ್ಕೂ ಹೆಚ್ಚು ರೋಗಗಳಿಗೆ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ ಒದಗಿಸುತ್ತದೆ.',
        benefits_summary: '• ಬಿಪಿಎಲ್ ಮತ್ತು ಅಂತ್ಯೋದಯ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ\n• ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ೩೦% ರಿಯಾಯಿತಿ ದರದಲ್ಲಿ (₹೧.೫ ಲಕ್ಷದವರೆಗೆ) ಚಿಕಿತ್ಸೆ\n• ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಔಷಧಿ, ಐಸಿಯು ಮತ್ತು ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಗಳು ಸಂಪೂರ್ಣ ಉಚಿತ\n• ರಾಜ್ಯದ ನೂರಾರು ಖಾಸಗಿ ಮತ್ತು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಅನ್ವಯ',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಪಡಿತರ ಚೀಟಿ (BPL/AAY/APL) ಹೊಂದಿರಬೇಕು\n• ಆಧಾರ್ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು\n• ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ', description: 'ಸರ್ಕಾರಿ ತಾಲೂಕು ಆಸ್ಪತ್ರೆ, ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಸುವರ್ಣ ಆರೋಗ್ಯ ಮಿತ್ರ ಕೌಂಟರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.' },
          { step_number: 2, title: 'ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ', description: 'ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಆಧಾರ್ ನೀಡಿ ಸ್ಥಳದಲ್ಲೇ ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.' },
          { step_number: 3, title: 'ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ', description: 'ದಾಖಲಾದ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಯಾವುದೇ ಹಣ ನೀಡದೆ ನಗದು ರಹಿತವಾಗಿ ಗುಣಮಟ್ಟದ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ.' }
        ],
        faqs: [
          { question: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ರೆಫರಲ್ ಬೇಕೇ?', answer: 'ತುರ್ತು ಚಿಕಿತ್ಸೆಗೆ (ಹೃದಯಾಘಾತ, ಅಪಘಾತ ಇತ್ಯಾದಿ) ಯಾವುದೇ ರೆಫರಲ್ ಅಗತ್ಯವಿಲ್ಲದೆ ನೇರವಾಗಿ ಖಾಸಗಿ ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾಗಬಹುದು.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Ration Card Requirement', rule_type: 'ration_card_type', operator: 'in', target_value: ['AAY', 'BPL', 'APL'], description_en: 'Must possess valid Karnataka Ration Card.', description_kn: 'ಕರ್ನಾಟಕದ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Karnataka Ration Card (BPL/AAY/APL)', document_name_kn: 'ಪಡಿತರ ಚೀಟಿ (BPL/AAY/APL)', document_type: 'ration_card', is_mandatory: true, issuance_authority: 'Food & Civil Supplies Dept' },
      { document_name_en: 'Aadhaar Card of all family members', document_name_kn: 'ಕುಟುಂಬದ ಎಲ್ಲರ ಆಧಾರ್ ಕಾರ್ಡ್', document_type: 'aadhaar_card', is_mandatory: true, issuance_authority: 'UIDAI' }
    ],
    sources: [
      { source_url: 'https://arogya.karnataka.gov.in', source_type: 'official_portal', source_title: 'Suvarna Arogya Suraksha Trust Karnataka', verified_date: '2026-10-16', verified_by: 'Health Dept Karnataka' }
    ]
  },

  {
    id: '55555555-5555-4555-a555-555555555502',
    slug: 'yeshasvini',
    level: 'karnataka',
    category: 'healthcare',
    sponsoring_agency: 'Department of Cooperation, Govt of Karnataka',
    benefit_type: 'insurance',
    benefit_amount_desc: 'Up to ₹5,00,000 cashless cover per family per year for surgical procedures',
    official_portal_url: 'https://yeshasvini.karnataka.gov.in',
    application_mode: 'hybrid',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-19T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Yeshasvini Cooperative Health Insurance Scheme',
        short_description: 'Subsidized health insurance for members of rural and urban cooperative societies in Karnataka.',
        detailed_description: 'Yeshasvini is Karnataka\'s historic cooperative healthcare scheme, revived to provide cashless surgical and medical treatment covering 1,650+ procedures for members of rural and urban cooperative societies and their families for a nominal annual member contribution.',
        benefits_summary: '• Cashless surgical cover up to ₹5 Lakh per family per annum\n• Low member contribution: ₹500/year (Rural) and ₹1,000/year (Urban) per family\n• Covers cardiac, orthopedic, neurological, and pediatric surgeries\n• Network of 700+ private and trust hospitals across Karnataka',
        eligibility_summary: '• Must be a member of any registered Cooperative Society in Karnataka for at least 3 months\n• Rural and urban cooperative society members and their immediate family members\n• No upper age limit for membership coverage',
        application_steps: [
          { step_number: 1, title: 'Visit Cooperative Society', description: 'Approach your primary agricultural credit cooperative society (PACS), milk union, or urban bank.' },
          { step_number: 2, title: 'Pay Annual Contribution', description: 'Submit family details and pay the prescribed annual fee (₹500 for rural, ₹1,000 for urban family).' },
          { step_number: 3, title: 'Obtain Yeshasvini UHID Card', description: 'Receive your unique Yeshasvini digital healthcare card for cashless admission at network hospitals.' }
        ],
        faqs: [
          { question: 'Can dairy cooperative (KMF milk producers) members join?', answer: 'Yes, members of dairy cooperative societies are actively covered under the rural category.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಯಶಸ್ವಿನಿ ಸಹಕಾರ ಆರೋಗ್ಯ ರಕ್ಷಣಾ ಯೋಜನೆ',
        short_description: 'ಕರ್ನಾಟಕದ ಸಹಕಾರಿ ಸಂಘಗಳ ಸದಸ್ಯರು ಮತ್ತು ಅವರ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹೫ ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
        detailed_description: 'ಯಶಸ್ವಿನಿ ಯೋಜನೆಯು ರಾಜ್ಯದ ಗ್ರಾಮೀಣ ಹಾಗೂ ನಗರ ಸಹಕಾರ ಸಂಘಗಳ, ಹಾಲು ಉತ್ಪಾದಕರ ಸಂಘಗಳ ಸದಸ್ಯರಿಗೆ ಕಡಿಮೆ ವಾರ್ಷಿಕ ವಂತಿಕೆಯಲ್ಲಿ ಅತ್ಯುನ್ನತ ಗುಣಮಟ್ಟದ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯ ಕಲ್ಪಿಸುವ ಸಹಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆಯಾಗಿದೆ.',
        benefits_summary: '• ವಾರ್ಷಿಕ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ರಕ್ಷಣೆ\n• ಅತೀ ಕಡಿಮೆ ವಂತಿಕೆ: ಗ್ರಾಮೀಣ ಕುಟುಂಬಕ್ಕೆ ₹೫೦೦/ವರ್ಷ; ನಗರ ಕುಟುಂಬಕ್ಕೆ ₹೧,೦೦೦/ವರ್ಷ\n• ಹೃದಯ, ಮೂಳೆ, ಕಣ್ಣು, ನರರೋಗ ಹಾಗೂ ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು ಉಚಿತ\n• ರಾಜ್ಯದ ೭೦೦ಕ್ಕೂ ಹೆಚ್ಚು ಪ್ರಮುಖ ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಅನ್ವಯ',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ಯಾವುದೇ ನೋಂದಾಯಿತ ಸಹಕಾರ ಸಂಘದಲ್ಲಿ ಕನಿಷ್ಠ ೩ ತಿಂಗಳಿಂದ ಸದಸ್ಯರಾಗಿರಬೇಕು\n• ಸಹಕಾರಿ ಸದಸ್ಯರು ಮತ್ತು ಅವರ ಪತಿ/ಪತ್ನಿ, ಮಕ್ಕಳು ಹಾಗೂ ಅವಲಂಬಿತ ಪೋಷಕರು\n• ಯಾವುದೇ ಗರಿಷ್ಠ ವಯೋಮಿತಿಯಿಲ್ಲ',
        application_steps: [
          { step_number: 1, title: 'ಸಹಕಾರ ಸಂಘಕ್ಕೆ ಭೇಟಿ', description: 'ನೀವು ಸದಸ್ಯರಾಗಿರುವ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ (PACS) ಅಥವಾ ಹಾಲು ಒಕ್ಕೂಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.' },
          { step_number: 2, title: 'ವಾರ್ಷಿಕ ಶುಲ್ಕ ಪಾವತಿ', description: 'ಕುಟುಂಬದ ಸದಸ್ಯರ ಆಧಾರ್ ವಿವರ ನೀಡಿ ವಾರ್ಷಿಕ ವಂತಿಕೆ ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ.' },
          { step_number: 3, title: 'ಯಶಸ್ವಿನಿ ಕಾರ್ಡ್ ಸ್ವೀಕರಿಸಿ', description: 'ಯುನಿಕ್ ಯಶಸ್ವಿನಿ ಹೆಲ್ತ್ ಕಾರ್ಡ್ ಪಡೆದು ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ.' }
        ],
        faqs: [
          { question: 'ಹಾಲು ಉತ್ಪಾದಕರ ಸಂಘದ ಸದಸ್ಯರು ಅರ್ಹರೇ?', answer: 'ಹೌದು, ಕೆಎಂಎಫ್ ಹಾಲು ಉತ್ಪಾದಕ ಸಂಘಗಳ ಸದಸ್ಯರು ಗ್ರಾಮೀಣ ದರದಲ್ಲಿ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದು.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Cooperative Society Membership Certificate / Passbook', document_name_kn: 'ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯತ್ವ ಪ್ರಮಾಣಪತ್ರ / ಪಾಸ್‌ಬುಕ್', document_type: 'coop_cert', is_mandatory: true, issuance_authority: 'Registered Cooperative Society / Milk Union' },
      { document_name_en: 'Aadhaar Card of all family members', document_name_kn: 'ಕುಟುಂಬದ ಎಲ್ಲರ ಆಧಾರ್ ಕಾರ್ಡ್', document_type: 'aadhaar_card', is_mandatory: true, issuance_authority: 'UIDAI' }
    ],
    sources: [
      { source_url: 'https://yeshasvini.karnataka.gov.in', source_type: 'official_portal', source_title: 'Yeshasvini Health Care Trust Portal', verified_date: '2026-10-19', verified_by: 'Cooperation Dept Karnataka' }
    ]
  },

  {
    id: '55555555-5555-4555-a555-555555555503',
    slug: 'janani-suraksha',
    level: 'central',
    category: 'healthcare',
    sponsoring_agency: 'Ministry of Health and Family Welfare, Govt of India',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹1,400 (Rural) / ₹1,000 (Urban) direct cash assistance for institutional delivery + free transport',
    official_portal_url: 'https://nhm.gov.in',
    application_mode: 'offline',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-09T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Janani Suraksha Yojana (JSY)',
        short_description: 'Direct financial incentive to promote institutional delivery among pregnant women in government health centers.',
        detailed_description: 'Janani Suraksha Yojana (JSY) under the National Health Mission is a safe motherhood intervention providing direct financial assistance to pregnant women delivering in public health facilities (PHC, CHC, Taluk/District Hospitals) to drastically reduce maternal and neo-natal mortality.',
        benefits_summary: '• ₹1,400 cash assistance for rural mothers delivering in government hospitals\n• ₹1,000 cash assistance for urban mothers\n• Free 108/102 ambulance transport for delivery and discharge\n• Zero user fees for medicines, consumables, and blood transfusions under JSSK',
        eligibility_summary: '• All pregnant women delivering in government health facilities or accredited private hospitals\n• Enrolled in Mother & Child Tracking System\n• No age limit or limit on number of children for SC/ST mothers',
        application_steps: [
          { step_number: 1, title: 'Antenatal Registration', description: 'Register with local ASHA or ANM worker during the first trimester.' },
          { step_number: 2, title: 'Institutional Delivery', description: 'Deliver baby at a government PHC, CHC, Taluk Hospital, or District Hospital.' },
          { step_number: 3, title: 'Discharge Direct Payment', description: 'Receive cash incentive credited directly to bank account at time of hospital discharge.' }
        ],
        faqs: [
          { question: 'Is BPL card required for SC/ST pregnant women?', answer: 'No, SC and ST women receive the cash benefit in all public facilities irrespective of their BPL/APL status.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆ (JSY)',
        short_description: 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಳ್ಳುವ ಬಾಣಂತಿಯರಿಗೆ ₹೧,೪೦೦ ನೇರ ನಗದು ಆರ್ಥಿಕ ಸಹಾಯ.',
        detailed_description: 'ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆಯು ತಾಯಿ ಮತ್ತು ನವಜಾತ ಶಿಶು ಮರಣ ಪ್ರಮಾಣವನ್ನು ತಗ್ಗಿಸಲು, ಗರ್ಭಿಣಿಯರು ಮನೆಯ ಬದಲಿಗೆ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಳ್ಳುವುದನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುವ ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಯೋಜನೆಯಾಗಿದೆ.',
        benefits_summary: '• ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ಬಾಣಂತಿಯರಿಗೆ ₹೧,೪೦೦ ನೇರ ನಗದು ನೆರವು\n• ನಗರ ಪ್ರದೇಶದ ಬಾಣಂತಿಯರಿಗೆ ₹೧,೦೦೦ ನೇರ ನಗದು ನೆರವು\n• ಉಚಿತ ಆಂಬ್ಯುಲೆನ್ಸ್ (೧೦೮/೧೦೨) ಸಾರಿಗೆ ಸೌಲಭ್ಯ\n• ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆ, ಔಷಧ, ಊಟ ಸಂಪೂರ್ಣ ಉಚಿತ',
        eligibility_summary: '• ಸರ್ಕಾರಿ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ, ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಅಥವಾ ತಾಲೂಕು ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಂಡ ಬಾಣಂತಿಯರು\n• ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ ಕಾರ್ಡ್ ಹೊಂದಿರುವವರು',
        application_steps: [
          { step_number: 1, title: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯ ಬಳಿ ನೋಂದಣಿ', description: 'ಗರ್ಭಿಣಿಯಾದ ಮೊದಲ ೩ ತಿಂಗಳಲ್ಲಿ ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಬಳಿ ಹೆಸರು ನೋಂದಾಯಿಸಿ ತಾಯಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.' },
          { step_number: 2, title: 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆ', description: 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ದಾಖಲಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 3, title: 'ಖಾತೆಗೆ ಪ್ರೋತ್ಸಾಹಧನ', description: 'ಆಸ್ಪತ್ರೆಯಿಂದ ಡಿಸ್ಚಾರ್ಜ್ ಆಗುವ ಸಮಯದಲ್ಲಿ ಪ್ರೋತ್ಸಾಹಧನ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಮಹಿಳೆಯರಿಗೆ ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ ಕಡ್ಡಾಯವೇ?', answer: 'ಇಲ್ಲ, ಪರಿಶಿಷ್ಟ ಜಾತಿ ಮತ್ತು ಪಂಗಡದ ಎಲ್ಲಾ ಮಹಿಳೆಯರಿಗೆ ಯಾವುದೇ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಧನಸಹಾಯ ಸಿಗುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Gender Requirement', rule_type: 'gender', operator: 'eq', target_value: 'female', description_en: 'Must be female applicant.', description_kn: 'ಮಹಿಳೆಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Mother and Child Protection (Thayi) Card', document_name_kn: 'ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ ಕಾರ್ಡ್', document_type: 'thayi_card', is_mandatory: true, issuance_authority: 'Health Dept' },
      { document_name_en: 'Hospital Delivery Certificate / Discharge Summary', document_name_kn: 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಹೆರಿಗೆ / ಡಿಸ್ಚಾರ್ಜ್ ಪ್ರಮಾಣಪತ್ರ', document_type: 'discharge_cert', is_mandatory: true, issuance_authority: 'Govt Hospital Medical Officer' }
    ],
    sources: [
      { source_url: 'https://nhm.gov.in', source_type: 'official_portal', source_title: 'National Health Mission JSY Guidelines', verified_date: '2026-10-09', verified_by: 'Ministry of Health GOI' }
    ]
  },

  // ============================================================================
  // 6. HOUSING (3 Schemes)
  // ============================================================================
  {
    id: '66666666-6666-4666-a666-666666666601',
    slug: 'pmay-housing',
    level: 'central',
    category: 'housing',
    sponsoring_agency: 'Ministry of Housing and Urban Affairs & Ministry of Rural Development, Govt of India',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Financial assistance of ₹1,20,000 (Gramin) to ₹2,50,000 (Urban) for constructing pucca house',
    official_portal_url: 'https://pmaymis.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-17T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Pradhan Mantri Awas Yojana (PMAY)',
        short_description: 'Direct financial subsidy to build pucca houses with clean cooking facility, electricity, and tap water.',
        detailed_description: 'Pradhan Mantri Awas Yojana (PMAY Gramin and Urban) provides financial assistance to houseless families and those living in kutcha or dilapidated houses to construct a permanent all-weather pucca house of minimum 25 sq.m with a dedicated hygienic kitchen and toilet.',
        benefits_summary: '• PMAY-Gramin: ₹1,20,000 unit assistance in plain areas + 90 days MGNREGA wages (approx ₹27,000)\n• Swachh Bharat toilet construction grant: ₹12,000\n• PMAY-Urban: Up to ₹2,50,000 interest subsidy under Credit Linked Subsidy (CLSS)\n• Geo-tagged milestone installments directly credited to bank account',
        eligibility_summary: '• Family must not own a pucca house anywhere in India\n• Listed in Socio-Economic Caste Census (SECC) or Awas+ survey list\n• Annual income: EWS up to ₹3 Lakh; LIG ₹3 to ₹6 Lakh',
        application_steps: [
          { step_number: 1, title: 'Survey Verification', description: 'Confirm inclusion in Gram Panchayat permanent waitlist (PWL) or PMAY-U demand survey.' },
          { step_number: 2, title: 'Geo-Tagging of Site', description: 'Officials conduct baseline geo-tagging of the vacant site / kutcha house.' },
          { step_number: 3, title: 'Stage-Wise Direct Transfers', description: 'Funds released in 4 stages: Plinth level, Lintel level, Roof completion, and Final occupancy.' }
        ],
        faqs: [
          { question: 'Can single women or widows apply?', answer: 'Yes, women, widows, and families with disabled members receive statutory priority.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (PMAY)',
        short_description: 'ಸ್ವಂತ ಸೂರು ಇಲ್ಲದ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ₹೧.೨ ಲಕ್ಷದಿಂದ ₹೨.೫ ಲಕ್ಷ ಸಹಾಯಧನ.',
        detailed_description: 'ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆಯು ಗ್ರಾಮೀಣ ಹಾಗೂ ನಗರ ಪ್ರದೇಶಗಳಲ್ಲಿ ಕಚ್ಚಾ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವ ಅಥವಾ ನಿವೇಶನ ಹೊಂದಿರುವ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಶೌಚಾಲಯ ಹಾಗೂ ಅಡುಗೆಮನೆ ಸಹಿತ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ಹಂತ-ಹಂತವಾಗಿ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತದೆ.',
        benefits_summary: '• ಗ್ರಾಮೀಣ ಪ್ರದೇಶದಲ್ಲಿ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ₹೧,೨೦,೦೦೦ ನೇರ ಸಹಾಯಧನ\n• ನರೇಗಾ ಯೋಜನೆಯಡಿ ೯೦ ದಿನಗಳ ಕೂಲಿ ಹಣ (ಸುಮಾರು ₹೨೭,೦೦೦)\n• ಸ್ವಚ್ಛ ಭಾರತ ಯೋಜನೆಯಡಿ ಶೌಚಾಲಯ ನಿರ್ಮಾಣಕ್ಕೆ ₹೧೨,೦೦೦ ಪ್ರತ್ಯೇಕ ಧನಸಹಾಯ\n• ಜಿಯೋ-ಟ್ಯಾಗ್ ಆಧಾರದ ಮೇಲೆ ೪ ಕಂತುಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಜಮೆ',
        eligibility_summary: '• ಭಾರತದ ಯಾವುದೇ ಭಾಗದಲ್ಲಿ ಸ್ವಂತ ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿರಬಾರದು\n• ಕಚ್ಚಾ ಮನೆ ಅಥವಾ ಸ್ವಂತ ನಿವೇಶನ ಹೊಂದಿರಬೇಕು\n• ಬಿಪಿಎಲ್ ಅಥವಾ ಎಸ್‌ಇಸಿಸಿ ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಪಟ್ಟಿ ಪರಿಶೀಲನೆ', description: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ ಆವಾಸ್+ ಕಾಯುವಿಕೆ ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರು ಇರುವುದನ್ನು ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ಜಿಯೋ-ಟ್ಯಾಗಿಂಗ್', description: 'ಅಧಿಕಾರಿಗಳು ಸ್ಥಳ ಪರಿಶೀಲನೆ ನಡೆಸಿ ಜಿಯೋ-ಟ್ಯಾಗ್ ಛಾಯಾಚಿತ್ರ ತೆಗೆಯುತ್ತಾರೆ.' },
          { step_number: 3, title: 'ಕಂತುಗಳಲ್ಲಿ ಹಣ ಬಿಡುಗಡೆ', description: 'ಅಡಿಪಾಯ, ಕಿಟಕಿ ಮಟ್ಟ, ಛಾವಣಿ ಹಾಗೂ ಪೂರ್ಣಗೊಂಡ ನಂತರ ನಾಲ್ಕು ಕಂತುಗಳಲ್ಲಿ ಹಣ ಜಮೆಯಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಮನೆ ಯಾರ ಹೆಸರಿಗೆ ಮಂಜೂರಾಗುತ್ತದೆ?', answer: 'ಮನೆಗಳನ್ನು ಕುಟುಂಬದ ಮಹಿಳಾ ಯಜಮಾನಿ ಹೆಸರಿಗೆ ಅಥವಾ ಪತಿ-ಪತ್ನಿ ಜಂಟಿ ಹೆಸರಿಗೆ ನೋಂದಾಯಿಸಲಾಗುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Income Limit', rule_type: 'annual_income', operator: 'lte', target_value: 300000, description_en: 'Annual family income must not exceed ₹3,00,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೩,೦೦,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Site Ownership Document / Hakku Patra', document_name_kn: 'ನಿವೇಶನದ ಹಕ್ಕುಪತ್ರ / ಮಾಲೀಕತ್ವ ದಾಖಲೆ', document_type: 'site_deed', is_mandatory: true, issuance_authority: 'Grama Panchayat / Urban Local Body' },
      { document_name_en: 'Ration Card (BPL/AAY)', document_name_kn: 'ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ', document_type: 'ration_card', is_mandatory: true, issuance_authority: 'Food & Civil Supplies Dept' }
    ],
    sources: [
      { source_url: 'https://pmaymis.gov.in', source_type: 'official_portal', source_title: 'PMAY Urban MIS Portal', verified_date: '2026-10-17', verified_by: 'MoHUA Govt of India' }
    ]
  },

  {
    id: '66666666-6666-4666-a666-666666666602',
    slug: 'basava-vasati',
    level: 'karnataka',
    category: 'housing',
    sponsoring_agency: 'Rajiv Gandhi Rural Housing Corporation Limited (RGRHCL), Govt of Karnataka',
    benefit_type: 'subsidy',
    benefit_amount_desc: '₹1,50,000 to ₹1,80,000 direct state grant for house construction',
    official_portal_url: 'https://ashraya.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-13T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Karnataka Basava Vasati Yojana',
        short_description: 'State housing grant of ₹1.5 Lakh for economically backward homeless rural families.',
        detailed_description: 'Basava Vasati Yojana, implemented by the Rajiv Gandhi Housing Corporation (Ashraya), provides financial grants of ₹1.50 Lakh (General/OBC) and ₹1.80 Lakh (SC/ST) to rural homeless beneficiaries who own a site to construct a permanent house.',
        benefits_summary: '• ₹1,50,000 direct grant from Karnataka Government\n• Released in 4 stages via Ashraya GPS mobile app validation\n• Free solar rooftop light installation option\n• No loan repayment burden (100% state grant)',
        eligibility_summary: '• Rural resident of Karnataka\n• Must not own a pucca house anywhere in the state\n• Must own a residential site or kutcha house site\n• Annual family income must not exceed ₹1,20,000',
        application_steps: [
          { step_number: 1, title: 'Apply on Ashraya Portal', description: 'Submit online application through Grama Panchayat or ashraya.karnataka.gov.in.' },
          { step_number: 2, title: 'Grama Sabha Selection', description: 'Beneficiary selection is approved in the statutory Grama Sabha.' },
          { step_number: 3, title: 'GPS Stage Uploads', description: 'Panchayat Development Officer (PDO) uploads GPS photos as foundation, walls, and roof are constructed.' }
        ],
        faqs: [
          { question: 'What is the minimum built-up area?', answer: 'The constructed house must have a minimum carpet area of 275 square feet.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಕರ್ನಾಟಕ ಬಸವ ವಸತಿ ಯೋಜನೆ (ಆಶ್ರಯ)',
        short_description: 'ಗ್ರಾಮೀಣ ಭಾಗದ ಬಡ ನಿವೇಶನದಾರರಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ₹೧.೫ ಲಕ್ಷ ಸಂಪೂರ್ಣ ಅನುದಾನ.',
        detailed_description: 'ರಾಜೀವ್ ಗಾಂಧಿ ಗ್ರಾಮೀಣ ವಸತಿ ನಿಗಮದ (ಆಶ್ರಯ) ವತಿಯಿಂದ ಬಸವ ವಸತಿ ಯೋಜನೆಯಡಿ ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ವಸತಿರಹಿತ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಸ್ವಂತ ನಿವೇಶನದಲ್ಲಿ ಸುಸಜ್ಜಿತ ಪಕ್ಕಾ ಮನೆ ಕಟ್ಟಿಕೊಳ್ಳಲು ₹೧,೫೦,೦೦೦ ದಿಂದ ₹೧,೮೦,೦೦೦ ವರೆಗೆ ಸರ್ಕಾರದ ಅನುದಾನ ನೀಡಲಾಗುತ್ತದೆ.',
        benefits_summary: '• ಸಾಮಾನ್ಯ ವರ್ಗಕ್ಕೆ ₹೧,೫೦,೦೦೦ ಹಾಗೂ ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ವರ್ಗಕ್ಕೆ ₹೧,೮೦,೦೦೦ ಉಚಿತ ಅನುದಾನ\n• ಮರುಪಾವತಿಸುವ ಅಗತ್ಯವಿಲ್ಲದ ನೂರು ಪ್ರತಿಶತ ಸರ್ಕಾರಿ ಗ್ರಾಂಟ್\n• ಆಶ್ರಯ ಮೊಬೈಲ್ ಆ್ಯಪ್ ಮೂಲಕ ಹಂತ-ಹಂತವಾಗಿ ನೇರ ಖಾತೆಗೆ ಜಮೆ',
        eligibility_summary: '• ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಭಾಗದ ನಿವಾಸಿಯಾಗಿರಬೇಕು\n• ಸ್ವಂತ ನಿವೇಶನ ಹೊಂದಿರಬೇಕು ಮತ್ತು ಯಾವುದೇ ಪಕ್ಕಾ ಮನೆ ಇರಬಾರದು\n• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೨೦,೦೦೦ ಮೀರಬಾರದು',
        application_steps: [
          { step_number: 1, title: 'ಆಶ್ರಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ', description: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಅಥವಾ ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ನಿವೇಶನದ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 2, title: 'ಗ್ರಾಮ ಸಭೆಯಲ್ಲಿ ಅನುಮೋದನೆ', description: 'ಗ್ರಾಮ ಸಭೆಯಲ್ಲಿ ಅರ್ಹ ಫಲಾನುಭವಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸಲಾಗುತ್ತದೆ.' },
          { step_number: 3, title: 'ಜಿಪಿಎಸ್ ಫೋಟೋ & ಜಮೆ', description: 'ಪಿಡಿಒ ಅವರು ಕಾಮಗಾರಿ ಪರಿಶೀಲಿಸಿ ಜಿಪಿಎಸ್ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದಂತೆ ನೇರವಾಗಿ ಖಾತೆಗೆ ಹಣ ಬರುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಅನುದಾನವನ್ನು ವಾಪಸ್ ಕಟ್ಟಬೇಕೇ?', answer: 'ಇಲ್ಲ, ಇದು ಸಂಪೂರ್ಣ ಉಚಿತ ಸರ್ಕಾರಿ ಅನುದಾನವಾಗಿದ್ದು, ಸಾಲವಲ್ಲ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Income Limit', rule_type: 'annual_income', operator: 'lte', target_value: 120000, description_en: 'Annual family income must not exceed ₹1,20,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೨೦,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Site Title Deed / Hakku Patra', document_name_kn: 'ನಿವೇಶನದ ಹಕ್ಕುಪತ್ರ', document_type: 'site_deed', is_mandatory: true, issuance_authority: 'Grama Panchayat / Revenue Department' },
      { document_name_en: 'Nadakacheri Income & Caste Certificate', document_name_kn: 'ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', document_type: 'income_caste_cert', is_mandatory: true, issuance_authority: 'Revenue Dept' }
    ],
    sources: [
      { source_url: 'https://ashraya.karnataka.gov.in', source_type: 'official_portal', source_title: 'Ashraya RGRHCL Karnataka Portal', verified_date: '2026-10-13', verified_by: 'RGRHCL Govt of Karnataka' }
    ]
  },

  {
    id: '66666666-6666-4666-a666-666666666603',
    slug: 'gruha-jyothi',
    level: 'karnataka',
    category: 'housing',
    sponsoring_agency: 'Energy Department, Govt of Karnataka',
    benefit_type: 'subsidy',
    benefit_amount_desc: 'Up to 200 units of free domestic electricity per month for all residential households',
    official_portal_url: 'https://sevasindhugs.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-21T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Gruha Jyothi Free Electricity Scheme',
        short_description: 'Zero electricity bill for up to 200 units of monthly domestic household power consumption.',
        detailed_description: 'Gruha Jyothi is Karnataka\'s flagship energy guarantee scheme providing free domestic power to all domestic consumers whose average monthly consumption plus 10% entitlement is under 200 units. Applicable across all 5 Escoms (BESCOM, MESCOM, HESCOM, GESCOM, CHESCOM).',
        benefits_summary: '• 100% zero electricity bill if consumption stays within entitled units (up to 200 units/mo)\n• Monthly household savings of ₹1,000 to ₹1,800\n• Both homeowners and registered tenant families are eligible\n• Automatic bill waiver credited each billing cycle',
        eligibility_summary: '• Domestic residential electricity consumer in Karnataka\n• Average 12-month consumption must be below 200 units\n• Applicable to one electricity meter account per family/residence\n• Commercial establishments excluded',
        application_steps: [
          { step_number: 1, title: 'Collect Account ID', description: 'Note down the 10-digit Account ID from your monthly electricity bill.' },
          { step_number: 2, title: 'Register on Seva Sindhu', description: 'Log in to sevasindhugs.karnataka.gov.in, select your Escom, enter Account ID and Aadhaar.' },
          { step_number: 3, title: 'Zero Bill Generation', description: 'From the next billing cycle, enjoy zero billing for consumption within your entitled quota.' }
        ],
        faqs: [
          { question: 'Can tenants living in rented houses apply?', answer: 'Yes, tenants can register using their Aadhaar and the rental house electricity Account ID.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ – ಉಚಿತ ವಿದ್ಯುತ್',
        short_description: 'ಪ್ರತಿ ಮನೆಗೆ ತಿಂಗಳಿಗೆ ೨೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ಗೃಹಬಳಕೆ ವಿದ್ಯುತ್ ಸೌಲಭ್ಯ.',
        detailed_description: 'ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆಯು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಗ್ಯಾರಂಟಿಗಳಲ್ಲಿ ಒಂದಾಗಿದ್ದು, ರಾಜ್ಯದ ಎಲ್ಲಾ ಗೃಹಬಳಕೆದಾರರಿಗೆ ಅವರ ಸರಾಸರಿ ಬಳಕೆಯ ಆಧಾರದಲ್ಲಿ ತಿಂಗಳಿಗೆ ಗರಿಷ್ಠ ೨೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಶೂನ್ಯ ವಿದ್ಯುತ್ ಬಿಲ್ ಸೌಲಭ್ಯವನ್ನು ಕಲ್ಪಿಸಿದೆ.',
        benefits_summary: '• ತಿಂಗಳಿಗೆ ೨೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ವಿದ್ಯುತ್\n• ಮಾಸಿಕ ₹೧,೦೦೦ ದಿಂದ ₹೧,೮೦೦ ರವರೆಗೆ ವಿದ್ಯುತ್ ಬಿಲ್ ಉಳಿತಾಯ\n• ಸ್ವಂತ ಮನೆ ಹಾಗೂ ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವ ಎಲ್ಲರಿಗೂ ಅನ್ವಯ\n• ಬೆಸ್ಕಾಂ, ಮೆಸ್ಕಾಂ, ಹೆಸ್ಕಾಂ, ಜೆಸ್ಕಾಂ, ಸೆಸ್ಕ್ ವ್ಯಾಪ್ತಿಯ ಎಲ್ಲಾ ಮನೆಗಳಿಗೆ ಅನ್ವಯ',
        eligibility_summary: '• ಕರ್ನಾಟಕದಲ್ಲಿ ಗೃಹಬಳಕೆ ವಿದ್ಯುತ್ ಮೀಟರ್ ಹೊಂದಿರುವ ಕುಟುಂಬಗಳು\n• ಹಿಂದಿನ ೧೨ ತಿಂಗಳ ಸರಾಸರಿ ಬಳಕೆ ೨೦೦ ಯೂನಿಟ್‌ಗಿಂತ ಕಡಿಮೆಯಿರಬೇಕು\n• ಒಂದು ಆಧಾರ್ ಕಾರ್ಡ್‌ಗೆ ಒಂದೇ ವಿದ್ಯುತ್ ಮೀಟರ್ ಜೋಡಣೆ',
        application_steps: [
          { step_number: 1, title: 'ಖಾತೆ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಿ', description: 'ನಿಮ್ಮ ವಿದ್ಯುತ್ ಬಿಲ್‌ನಲ್ಲಿರುವ ೧೦ ಅಂಕಿಯ ಅಕೌಂಟ್ ಐಡಿ (ಖಾತೆ ಸಂಖ್ಯೆ) ಗುರುತಿಸಿ.' },
          { step_number: 2, title: 'ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಣಿ', description: 'sevasindhugs.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ಅಕೌಂಟ್ ಐಡಿ ಮತ್ತು ಆಧಾರ್ ಲಿಂಕ್ ಮಾಡಿ.' },
          { step_number: 3, title: 'ಶೂನ್ಯ ಬಿಲ್ ಪಡೆಯಿರಿ', description: 'ಮುಂದಿನ ತಿಂಗಳಿನಿಂದ ನಿಗದಿತ ಯೂನಿಟ್ ಮಿತಿಯೊಳಗೆ ಶೂನ್ಯ ಮೊತ್ತದ ಬಿಲ್ ಬರುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಬಾಡಿಗೆದಾರರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?', answer: 'ಹೌದು, ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿರುವವರು ತಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಮನೆಯ ವಿದ್ಯುತ್ ಅಕೌಂಟ್ ಐಡಿ ಬಳಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Electricity Bill (Account ID / Connection ID)', document_name_kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ (ಅಕೌಂಟ್ ಐಡಿ)', document_type: 'electricity_bill', is_mandatory: true, issuance_authority: 'BESCOM / MESCOM / HESCOM / GESCOM / CHESCOM' },
      { document_name_en: 'Aadhaar Card of Consumer / Tenant', document_name_kn: 'ಆಧಾರ್ ಕಾರ್ಡ್', document_type: 'aadhaar_card', is_mandatory: true, issuance_authority: 'UIDAI' }
    ],
    sources: [
      { source_url: 'https://sevasindhugs.karnataka.gov.in', source_type: 'official_portal', source_title: 'Gruha Jyothi Guarantee Portal', verified_date: '2026-10-21', verified_by: 'Energy Dept Karnataka' }
    ]
  },

  // ============================================================================
  // 7. SOCIAL WELFARE (3 Schemes)
  // ============================================================================
  {
    id: '77777777-7777-4777-a777-777777777701',
    slug: 'sandhya-suraksha',
    level: 'karnataka',
    category: 'social_welfare',
    sponsoring_agency: 'Directorate of Social Security and Pensions, Revenue Dept, Govt of Karnataka',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹1,200 / month lifetime social security pension for senior citizens',
    official_portal_url: 'https://nadakacheri.karnataka.gov.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-24T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Sandhya Suraksha Senior Citizen Monthly Pension Scheme',
        short_description: 'Direct social security monthly pension of ₹1,200 for elderly citizens aged 65 and above in Karnataka.',
        detailed_description: 'Sandhya Suraksha Yojana provides dignified monthly financial support to destitute and poor senior citizens aged 65 years and older residing in Karnataka who lack adequate independent income or family financial protection.',
        benefits_summary: '• ₹1,200 monthly pension transferred directly via DBT to bank/post office account\n• Concessional bus travel pass across Karnataka road transport\n• Free healthcare checkups at government hospitals and dispensaries\n• Continuous pension until lifetime',
        eligibility_summary: '• Senior citizen aged 65 years or older\n• Combined annual income of applicant and spouse must be ≤ ₹32,000 for rural; ≤ ₹48,000 for urban areas\n• Must not be drawing any other government or private pension\n• Resident of Karnataka for at least 3 years',
        application_steps: [
          { step_number: 1, title: 'Obtain Age Proof & Income RD', description: 'Procure age certificate (Voter ID / Aadhaar) and Nadakacheri income certificate.' },
          { step_number: 2, title: 'Submit on Nadakacheri Portal', description: 'Apply online or at village Grama One / Nada Kacheri center.' },
          { step_number: 3, title: 'Revenue Inspector Verification', description: 'Village Administrative Officer (VAO) and RI conduct inquiry and Tahsildar issues sanction order.' }
        ],
        faqs: [
          { question: 'What is the qualifying age for Sandhya Suraksha?', answer: 'The applicant must have completed 65 years of age on the date of application.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಹಿರಿಯ ನಾಗರಿಕರ ಮಾಸಾಶನ ಯೋಜನೆ',
        short_description: '೬೫ ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಬಡ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹೧,೨೦೦ ಮಾಸಾಶನ.',
        detailed_description: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆಯು ಕರ್ನಾಟಕದ ೬೫ ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಗೌರವಯುತ ಜೀವನ ನಡೆಸಲು ಮಾಸಿಕ ₹೧,೨೦೦ ಪಿಂಚಣಿಯನ್ನು ನೇರವಾಗಿ ಅವರ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆಗೆ ಜಮೆ ಮಾಡುವ ಸಮಾಜ ಕಲ್ಯಾಣ ಯೋಜನೆಯಾಗಿದೆ.',
        benefits_summary: '• ಪ್ರತಿ ತಿಂಗಳು ₹೧,೨೦೦ ನೇರ ಮಾಸಾಶನ ಜಮೆ\n• ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಬಸ್‌ಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ದರದ ಪ್ರಯಾಣ ಪಾಸ್\n• ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಆದ್ಯತೆಯ ಉಚಿತ ಚಿಕಿತ್ಸೆ\n• ಆಜೀವ ಸಾಮಾಜಿಕ ಭದ್ರತೆ',
        eligibility_summary: '• ಕನಿಷ್ಠ ೬೫ ವರ್ಷ ವಯಸ್ಸು ಪೂರ್ಣಗೊಂಡಿರಬೇಕು\n• ದಂಪತಿಗಳ ವಾರ್ಷಿಕ ಆದಾಯ ಗ್ರಾಮೀಣದಲ್ಲಿ ₹೩೨,೦೦೦ ಮತ್ತು ನಗರದಲ್ಲಿ ₹೪೮,೦೦೦ ಮೀರಬಾರದು\n• ಯಾವುದೇ ಇತರ ಸರ್ಕಾರಿ ಅಥವಾ ಖಾಸಗಿ ಪಿಂಚಣಿ ಪಡೆಯುತ್ತಿರಬಾರದು\n• ಕನಿಷ್ಠ ೩ ವರ್ಷ ಕರ್ನಾಟಕದಲ್ಲಿ ನೆಲೆಸಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ದಾಖಲೆ ಸಿದ್ಧತೆ', description: 'ವಯಸ್ಸಿನ ದೃಢೀಕರಣ (ಆಧಾರ್/ವೋಟರ್ ಐಡಿ) ಹಾಗೂ ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 2, title: 'ನಾಡಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ', description: 'ಗ್ರಾಮ ಒನ್ ಅಥವಾ ನಾಡಕಚೇರಿ ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ.' },
          { step_number: 3, title: 'ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ', description: 'ಕಂದಾಯ ನಿರೀಕ್ಷಕರ ಸ್ಥಳ ತನಿಖೆಯ ನಂತರ ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ ಆದೇಶ ನೀಡಿ ಮಾಸಾಶನ ಆರಂಭವಾಗುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ವಯಸ್ಸು ೬೦ ವರ್ಷ ಆದವರು ಅರ್ಜಿ ಹಾಕಬಹುದೇ?', answer: 'ಇಲ್ಲ, ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆಗೆ ೬೫ ವರ್ಷ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು (೬೦ ವರ್ಷ ಆದವರಿಗೆ ಇಂದಿರಾಗಾಂಧಿ ವೃದ್ಧಾಪ್ಯ ವೇತನ ಅನ್ವಯ).' }
        ]
      }
    },
    rules: [
      { rule_name: 'Minimum Age Requirement', rule_type: 'age', operator: 'gte', target_value: 65, description_en: 'Must be at least 65 years of age.', description_kn: 'ಕನಿಷ್ಠ ೬೫ ವರ್ಷ ತುಂಬಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Income Limit', rule_type: 'annual_income', operator: 'lte', target_value: 48000, description_en: 'Annual income must not exceed ₹48,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೪೮,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true },
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Age Proof Document (Voter ID / Aadhaar / School Certificate)', document_name_kn: 'ವಯಸ್ಸಿನ ದೃಢೀಕರಣ ಪತ್ರ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ)', document_type: 'age_proof', is_mandatory: true, issuance_authority: 'Election Commission / UIDAI' },
      { document_name_en: 'Nadakacheri Income Certificate (≤ ₹48,000)', document_name_kn: 'ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', document_type: 'income_cert', is_mandatory: true, issuance_authority: 'Revenue Department' },
      { document_name_en: 'Bank / Post Office Passbook with Aadhaar Seeding', document_name_kn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಪಾಸ್‌ಬುಕ್', document_type: 'bank_passbook', is_mandatory: true, issuance_authority: 'Bank / India Post' }
    ],
    sources: [
      { source_url: 'https://nadakacheri.karnataka.gov.in', source_type: 'official_portal', source_title: 'Nadakacheri Social Security Portal', verified_date: '2026-10-24', verified_by: 'Revenue Dept Karnataka' }
    ]
  },

  {
    id: '77777777-7777-4777-a777-777777777702',
    slug: 'anna-bhagya',
    level: 'karnataka',
    category: 'social_welfare',
    sponsoring_agency: 'Food, Civil Supplies & Consumer Affairs Dept, Govt of Karnataka',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹170 / month per beneficiary (₹34/kg for 5kg extra foodgrains) direct cash transfer via DBT',
    official_portal_url: 'https://ahara.kar.nic.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-23T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Anna Bhagya DBT Food Security Scheme',
        short_description: 'Direct cash transfer of ₹170 per person per month in lieu of 5kg additional foodgrains for BPL/AAY cardholders.',
        detailed_description: 'Anna Bhagya is Karnataka\'s flagship food security guarantee ensuring 10kg of free foodgrains per person per month for Antyodaya and BPL families. Currently, 5kg is distributed as free physical rice, while the additional 5kg is provided as a direct cash transfer of ₹170 (at ₹34/kg) per person directly into the bank account of the family head.',
        benefits_summary: '• ₹170 per person per month direct bank transfer\n• A 4-member BPL family receives ₹680 cash directly every month\n• Free 5kg physical rice per person via Fair Price Shops (FPS)\n• Automatic monthly DBT without needing separate application',
        eligibility_summary: '• Active Antyodaya Anna Yojana (AAY) or BPL Priority Household (PHH) ration card\n• Head of family bank account must be seeded with Aadhaar via NPCI\n• Resident of Karnataka',
        application_steps: [
          { step_number: 1, title: 'Check Ration Card Status', description: 'Verify that your BPL/AAY ration card is active on ahara.kar.nic.in.' },
          { step_number: 2, title: 'Aadhaar-Bank Seeding', description: 'Ensure head of household bank account has NPCI Aadhaar payment bridge enabled.' },
          { step_number: 3, title: 'Automatic DBT Credit', description: 'Receive ₹170 per member directly in bank account every month.' }
        ],
        faqs: [
          { question: 'Why am I receiving money instead of rice?', answer: 'Due to national open-market rice procurement constraints, the Karnataka Government deposits cash at ₹34 per kg (₹170 per person) directly into beneficiary accounts.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆ (ಡಿಬಿಟಿ ನಗದು ವರ್ಗಾವಣೆ)',
        short_description: 'ಬಿಪಿಎಲ್/ಅಂತ್ಯೋದಯ ಪಡಿತರ ಕುಟುಂಬದ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ ೫ ಕೆಜಿ ಅಕ್ಕಿಯ ಬದಲಿಗೆ ₹೧೭೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ.',
        detailed_description: 'ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆಯಡಿ ಕರ್ನಾಟಕದ ಪ್ರತಿಯೊಬ್ಬ ಬಿಪಿಎಲ್ ಹಾಗೂ ಅಂತ್ಯೋದಯ ಫಲಾನುಭವಿಗೆ ತಿಂಗಳಿಗೆ ೧೦ ಕೆಜಿ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ ನೀಡುವ ಉದ್ದೇಶ ಹೊಂದಲಾಗಿದೆ. ಸದ್ಯ ೫ ಕೆಜಿ ಅಕ್ಕಿಯನ್ನು ಉಚಿತವಾಗಿ ವಿತರಿಸಿ, ಉಳಿದ ೫ ಕೆಜಿಗೆ ಪ್ರತಿ ಕೆಜಿಗೆ ₹೩೪ ರಂತೆ ತಲಾ ₹೧೭೦ ನಗದನ್ನು ನೇರವಾಗಿ ಕುಟುಂಬದ ಯಜಮಾನರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ ಮಾಡಲಾಗುತ್ತಿದೆ.',
        benefits_summary: '• ಕುಟುಂಬದ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ ₹೧೭೦ ನೇರ ಜಮೆ (೪ ಜನರ ಕುಟುಂಬಕ್ಕೆ ₹೬೮೦/ತಿಂಗಳು)\n• ೫ ಕೆಜಿ ಉಚಿತ ಅಕ್ಕಿ ವಿತರಣೆ ಯಥಾರೀತಿ ಮುಂದುವರಿಕೆ\n• ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವ ಎಲ್ಲರಿಗೂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನೇರ ಖಾತೆಗೆ ಹಣ\n• ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದ ಪಾರದರ್ಶಕ ವ್ಯವಸ್ಥೆ',
        eligibility_summary: '• ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬಿಪಿಎಲ್ (PHH) ಅಥವಾ ಅಂತ್ಯೋದಯ (AAY) ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು\n• ಕುಟುಂಬದ ಯಜಮಾನರ ಬ್ಯಾಂಕ್ ಖಾತೆ ಎನ್‌ಪಿಸಿಐ ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರಬೇಕು',
        application_steps: [
          { step_number: 1, title: 'ಪಡಿತರ ಚೀಟಿ ಪರಿಶೀಲನೆ', description: 'ಆಹಾರ ಇಲಾಖೆಯ ahara.kar.nic.in ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ರೇಷನ್ ಕಾರ್ಡ್ ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ನೋಡಿ.' },
          { step_number: 2, title: 'ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಲಿಂಕ್', description: 'ಕುಟುಂಬದ ಯಜಮಾನರ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಆಗಿರುವುದನ್ನು ಖಾತರಿಪಡಿಸಿಕೊಳ್ಳಿ.' },
          { step_number: 3, title: 'ಪ್ರತಿ ತಿಂಗಳು ಹಣ ಜಮೆ', description: 'ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಲಾ ₹೧೭೦ ರಂತೆ ಮಾಸಿಕ ಹಣ ನೇರವಾಗಿ ಖಾತೆಗೆ ಬರುತ್ತದೆ.' }
        ],
        faqs: [
          { question: 'ಅಕ್ಕಿ ಬದಲು ಹಣ ಏಕೆ ನೀಡಲಾಗುತ್ತಿದೆ?', answer: 'ಹೆಚ್ಚುವರಿ ಅಕ್ಕಿ ಲಭ್ಯವಾಗುವವರೆಗೆ ಪ್ರತಿ ಕೆಜಿಗೆ ₹೩೪ ರಂತೆ ಸರ್ಕಾರದ ವತಿಯಿಂದ ಹಣವನ್ನು ನೇರವಾಗಿ ಫಲಾನುಭವಿಗಳಿಗೆ ನೀಡಲಾಗುತ್ತಿದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Karnataka Domicile', rule_type: 'residence_state', operator: 'eq', target_value: 'Karnataka', description_en: 'Must reside in Karnataka.', description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', is_mandatory: true },
      { rule_name: 'Ration Card Requirement', rule_type: 'ration_card_type', operator: 'in', target_value: ['AAY', 'BPL'], description_en: 'Must hold active AAY or BPL ration card.', description_kn: 'ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Active Karnataka BPL / AAY Ration Card', document_name_kn: 'ಸಕ್ರಿಯ ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ', document_type: 'ration_card', is_mandatory: true, issuance_authority: 'Food & Civil Supplies Dept Karnataka' },
      { document_name_en: 'Aadhaar Seeded Bank Account of Family Head', document_name_kn: 'ಕುಟುಂಬದ ಯಜಮಾನರ ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಬ್ಯಾಂಕ್ ಖಾತೆ', document_type: 'aadhaar_bank', is_mandatory: true, issuance_authority: 'Bank / NPCI' }
    ],
    sources: [
      { source_url: 'https://ahara.kar.nic.in', source_type: 'official_portal', source_title: 'Karnataka Food and Civil Supplies Portal', verified_date: '2026-10-23', verified_by: 'Food Dept Karnataka' }
    ]
  },

  {
    id: '77777777-7777-4777-a777-777777777703',
    slug: 'indira-gandhi-pension',
    level: 'central',
    category: 'social_welfare',
    sponsoring_agency: 'Ministry of Rural Development (GoI) & Revenue Dept (Karnataka)',
    benefit_type: 'financial_direct_transfer',
    benefit_amount_desc: '₹1,400 / month lifetime disability and widow social security pension via DBT',
    official_portal_url: 'https://nsap.nic.in',
    application_mode: 'online',
    is_active: true,
    status: 'published',
    last_verified_at: '2026-10-14T10:00:00Z',
    translations: {
      en: {
        language: 'en',
        title: 'Indira Gandhi National Disability & Widow Pension Scheme (NSAP)',
        short_description: 'Monthly social security pension of ₹1,400 for persons with severe disabilities (75%+) and destitute widows.',
        detailed_description: 'Under the National Social Assistance Programme (NSAP) integrated with Karnataka\'s state top-up, widows and persons with severe disabilities living below the poverty line receive a guaranteed monthly direct pension of ₹1,400 credited to their bank accounts.',
        benefits_summary: '• ₹1,400 monthly lifetime pension directly to bank/post office account\n• Co-funded by Central Government and Government of Karnataka\n• Free assistive mobility aids (wheelchairs, tri-cycles, hearing aids)\n• Priority ration and housing allotments',
        eligibility_summary: '• Disability Pension: Person with severe disability (≥ 75% disability certified by medical board)\n• Widow Pension: Widowed woman aged 40 to 79 years living below poverty line\n• Family annual income must not exceed ₹32,000 for rural and ₹48,000 for urban areas',
        application_steps: [
          { step_number: 1, title: 'Obtain UDID / Medical Certificate', description: 'Obtain Unique Disability Identity Card (UDID) or death certificate of husband for widow pension.' },
          { step_number: 2, title: 'Apply on Nadakacheri Portal', description: 'Apply online or at Grama One / Nada Kacheri with income and residence certificates.' },
          { step_number: 3, title: 'Medical Assessment & Sanction', description: 'Tahsildar verifies documents and sanctions monthly pension order.' }
        ],
        faqs: [
          { question: 'Is UDID card mandatory for disability pension?', answer: 'UDID card or a certificate issued by a government district medical board confirming 75%+ disability is required.' }
        ]
      },
      kn: {
        language: 'kn',
        title: 'ಇಂದಿರಾಗಾಂಧಿ ಅಂಗವಿಕಲ ಹಾಗೂ ವಿಧವಾ ವೇತನ ಯೋಜನೆ (NSAP)',
        short_description: 'ತೀವ್ರ ಅಂಗವಿಕಲರು (೭೫%+) ಮತ್ತು ನಿರ್ಗತಿಕ ವಿಧವೆಯರಿಗೆ ಮಾಸಿಕ ₹೧,೪೦೦ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ.',
        detailed_description: 'ರಾಷ್ಟ್ರೀಯ ಸಾಮಾಜಿಕ ನೆರವು ಕಾರ್ಯಕ್ರಮದಡಿ (NSAP) ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಗಳು ಜಂಟಿಯಾಗಿ ೭೫% ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಗವಿಕಲತೆ ಹೊಂದಿರುವ ವ್ಯಕ್ತಿಗಳಿಗೆ ಹಾಗೂ ಬಿಪಿಎಲ್ ಕುಟುಂಬದ ವಿಧವೆಯರಿಗೆ ಗೌರವಾನ್ವಿತ ಜೀವನಕ್ಕಾಗಿ ಪ್ರತಿ ತಿಂಗಳು ₹೧,೪೦೦ ಮಾಸಾಶನ ನೀಡುತ್ತವೆ.',
        benefits_summary: '• ಪ್ರತಿ ತಿಂಗಳು ₹೧,೪೦೦ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ\n• ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳ ಸಹಭಾಗಿತ್ವದ ಪಿಂಚಣಿ\n• ಉಚಿತ ತ್ರಿಚಕ್ರ ವಾಹನ, ಶ್ರವಣ ಸಾಧನ ಹಾಗೂ ಸಲಕರಣೆಗಳ ವಿತರಣೆ\n• ಆಜೀವ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ರಕ್ಷಣೆ',
        eligibility_summary: '• ಅಂಗವಿಕಲ ವೇತನ: ವೈದ್ಯಕೀಯ ಮಂಡಳಿಯಿಂದ ೭೫% ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಅಂಗವಿಕಲತೆ ದೃಢೀಕರಣ ಪತ್ರ\n• ವಿಧವಾ ವೇತನ: ಪತಿಯ ಮರಣ ಹೊಂದಿದ ೪೦ ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಬಿಪಿಎಲ್ ಮಹಿಳೆಯರು\n• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಗ್ರಾಮೀಣದಲ್ಲಿ ₹೩೨,೦೦೦, ನಗರದಲ್ಲಿ ₹೪೮,೦೦೦ ಮೀರಬಾರದು',
        application_steps: [
          { step_number: 1, title: 'ಯುಡಿಐಡಿ / ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧತೆ', description: 'ಅಂಗವಿಕಲತೆಯ ಯುಡಿಐಡಿ ಕಾರ್ಡ್ ಅಥವಾ ಪತಿಯ ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ.' },
          { step_number: 2, title: 'ನಾಡಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ', description: 'ಗ್ರಾಮ ಒನ್ ಅಥವಾ ನಾಡಕಚೇರಿ ಮೂಲಕ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
          { step_number: 3, title: 'ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ', description: 'ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ತಹಶೀಲ್ದಾರ್ ಅವರು ಮಾಸಾಶನ ಆದೇಶ ಹೊರಡಿಸುತ್ತಾರೆ.' }
        ],
        faqs: [
          { question: 'ಮರುಮದುವೆಯಾದರೆ ವಿಧವಾ ವೇತನ ಮುಂದುವರಿಯುವುದೇ?', answer: 'ಇಲ್ಲ, ಮರುಮದುವೆಯಾದರೆ ಅಥವಾ ಉದ್ಯೋಗ ದೊರೆತರೆ ಈ ವೇತನ ರದ್ದಾಗುತ್ತದೆ.' }
        ]
      }
    },
    rules: [
      { rule_name: 'Income Limit', rule_type: 'annual_income', operator: 'lte', target_value: 48000, description_en: 'Family annual income must not exceed ₹48,000.', description_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೪೮,೦೦೦ ಮೀರಬಾರದು.', is_mandatory: true }
    ],
    documents: [
      { document_name_en: 'Unique Disability ID (UDID) / Husband Death Certificate', document_name_kn: 'ಯುಡಿಐಡಿ ಕಾರ್ಡ್ / ಪತಿಯ ಮರಣ ಪ್ರಮಾಣಪತ್ರ', document_type: 'special_cert', is_mandatory: true, issuance_authority: 'District Medical Board / Registrar of Deaths' },
      { document_name_en: 'Nadakacheri Income Certificate', document_name_kn: 'ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', document_type: 'income_cert', is_mandatory: true, issuance_authority: 'Revenue Department' },
      { document_name_en: 'Aadhaar Card and Bank Passbook', document_name_kn: 'ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', document_type: 'aadhaar_bank', is_mandatory: true, issuance_authority: 'UIDAI / Bank' }
    ],
    sources: [
      { source_url: 'https://nsap.nic.in', source_type: 'official_portal', source_title: 'National Social Assistance Programme Portal', verified_date: '2026-10-14', verified_by: 'Ministry of Rural Development GOI' }
    ]
  }
];

export const MOCK_SCHEMES: Scheme[] = [...ORIGINAL_21_SCHEMES, ...EXPANDED_SCHEMES];
