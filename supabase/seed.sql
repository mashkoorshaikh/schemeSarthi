-- ==============================================================================
-- SchemeSathi – Government Scheme Assistant
-- Seed Data: 21 Authentic Central & Karnataka Government Welfare Schemes
-- Complete with High-Fidelity English & Kannada Translations, Rules, Documents & Sources
-- (3 Schemes Per Category Across All 7 Civic Sectors - Standard Hex UUIDs)
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Vidyasiri – Food & Accommodation Scheme (ವಿದ್ಯಾಸಿರಿ – ಊಟ ಮತ್ತು ವಸತಿ ಸಹಾಯ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '11111111-1111-4111-a111-111111111101',
    'vidyasiri',
    'karnataka',
    'education',
    'Department of Backward Classes Welfare, Govt of Karnataka',
    'scholarship',
    '₹1,500 / month food & accommodation stipend for 10 months (₹15,000/yr)',
    'https://karepass.cgg.gov.in',
    'online',
    true,
    'published',
    '2026-10-15T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '11111111-1111-4111-a111-111111111101',
    'en',
    'Vidyasiri – Food & Accommodation Scheme',
    'Monthly stipend of ₹1,500 for post-matric OBC/SC/ST students who did not get government hostel seats.',
    'Vidyasiri (Karepass) is a welfare scholarship scheme by the Government of Karnataka for post-matric students belonging to backward classes, SC, ST, and minority communities who reside in rural areas and pursue higher education in urban centers without departmental hostel accommodations.',
    '• ₹1,500 monthly stipend credited directly for 10 academic months (Total: ₹15,000/year)
• Direct Benefit Transfer (DBT) via Aadhaar-linked bank accounts
• Supports post-matric, degree, and postgraduate students',
    '• Must be a resident of Karnataka
• Annual family income must be ≤ ₹2.5 Lakh for Category-1, SC, ST; ≤ ₹1.0 Lakh for 2A, 2B, 3A, 3B
• Must have at least 75% student attendance
• Distance between residence and college must be > 5 km
• Must NOT be admitted to any government hostel',
    '[{"step_number":1,"title":"Check Post-Matric Admission","description":"Ensure successful enrollment in a recognized post-matric degree or diploma college in Karnataka."},{"step_number":2,"title":"Procure RD Certificates","description":"Obtain digital Income and Caste certificates from Nadakacheri portal with valid 15-digit RD numbers."},{"step_number":3,"title":"Submit on SSP/Karepass","description":"Log in to Karnataka State Scholarship Portal (SSP) and submit application with college admission number."},{"step_number":4,"title":"College e-Attestation & DBT","description":"Complete college verification and receive monthly ₹1,500 direct bank transfer."}]'::jsonb,
    '[{"question":"Can students staying in private paying guest (PG) accommodations apply?","answer":"Yes, any student who did not receive admission into a government BCM/Social Welfare hostel is eligible."},{"question":"Is day-scholar travel eligible?","answer":"Yes, if the student resides beyond 5 kilometers from the college campus."}]'::jsonb
), (
    '11111111-1111-4111-a111-111111111101',
    'kn',
    'ವಿದ್ಯಾಸಿರಿ – ಊಟ ಮತ್ತು ವಸತಿ ಸಹಾಯ ಯೋಜನೆ',
    'ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಸಿಗದ ಹಿಂದುಳಿದ ವರ್ಗ ಹಾಗೂ ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾಸಿಕ ₹೧,೫೦೦ ಸಹಾಯಧನ.',
    'ವಿದ್ಯಾಸಿರಿ (ಕಾರೆಪಾಸ್) ಯೋಜನೆಯು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಕಲ್ಯಾಣ ಇಲಾಖೆಯ ವತಿಯಿಂದ ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೋರ್ಸ್‌ಗಳಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಹಾಗೂ ಸರ್ಕಾರಿ ವಸತಿ ನಿಲಯಗಳಲ್ಲಿ ಪ್ರವೇಶ ಸಿಗದ ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಊಟ ಮತ್ತು ವಸತಿ ವೆಚ್ಚಕ್ಕಾಗಿ ಮಾಸಿಕ ₹೧,೫೦೦ ಆರ್ಥಿಕ ನೆರವು ಒದಗಿಸುತ್ತದೆ.',
    '• ೧೦ ಶೈಕ್ಷಣಿಕ ತಿಂಗಳುಗಳಿಗೆ ಮಾಸಿಕ ₹೧,೫೦೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ (ಒಟ್ಟು ₹೧೫,೦೦೦/ವರ್ಷ)
• ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಜಮೆ
• ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ ಹಾಗೂ ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅನ್ವಯ',
    '• ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು
• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ: ಪ್ರವರ್ಗ-೧, ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿಗೆ ≤ ₹೨.೫ ಲಕ್ಷ; ೨ಎ, ೨ಬಿ, ೩ಎ, ೩ಬಿಗೆ ≤ ₹೧.೦ ಲಕ್ಷ
• ಕಾಲೇಜಿನಲ್ಲಿ ಕನಿಷ್ಠ ೭೫% ಹಾಜರಾತಿ ಹೊಂದಿರಬೇಕು
• ಸ್ವಂತ ಊರು ಮತ್ತು ಕಾಲೇಜಿನ ನಡುವಿನ ಅಂತರ ೫ ಕಿ.ಮೀ ಗಿಂತ ಹೆಚ್ಚಿರಬೇಕು
• ಯಾವುದೇ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆದಿರಬಾರದು',
    '[{"step_number":1,"title":"ಕಾಲೇಜು ಪ್ರವೇಶ ಪರಿಶೀಲನೆ","description":"ಮಾನ್ಯತೆ ಪಡೆದ ಮೆಟ್ರಿಕ್ ನಂತರದ ಕಾಲೇಜಿನಲ್ಲಿ ಪ್ರವೇಶ ಪಡೆದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":2,"title":"ಆರ್‌ಡಿ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧತೆ","description":"ನಾಡಕಚೇರಿಯಿಂದ ೧೫ ಅಂಕಿಯ ಆರ್‌ಡಿ ಸಂಖ್ಯೆ ಹೊಂದಿರುವ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ."},{"step_number":3,"title":"ಎಸ್‌ಎಸ್‌ಪಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ","description":"ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP) ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":4,"title":"ಇ-ದೃಢೀಕರಣ ಮತ್ತು ಜಮೆ","description":"ಕಾಲೇಜು ಪರಿಶೀಲನೆ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ₹೧,೫೦೦ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಪಿಜಿ ಅಥವಾ ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ಇರುವ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?","answer":"ಹೌದು, ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಪ್ರವೇಶ ಪಡೆಯದ ಎಲ್ಲಾ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು."},{"question":"ಹಾಜರಾತಿ ಕಡ್ಡಾಯವೇ?","answer":"ಹೌದು, ಕಾಲೇಜಿನಲ್ಲಿ ಕನಿಷ್ಠ ೭೫% ಹಾಜರಾತಿ ಕಡ್ಡಾಯವಾಗಿರುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '11111111-1111-4111-a111-111111111101';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('11111111-1111-4111-a111-111111111101', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Applicant must be a permanent resident of Karnataka.', 'ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('11111111-1111-4111-a111-111111111101', 'Student Status', 'is_student', 'bool_true', 'true'::jsonb, 'Must be actively enrolled in a post-matric college course.', 'ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.', true),
('11111111-1111-4111-a111-111111111101', 'Income Ceiling', 'annual_income', 'lte', '250000'::jsonb, 'Annual family income must not exceed ₹2,50,000.', 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹೨,೫೦,೦೦೦ ಮೀರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '11111111-1111-4111-a111-111111111101';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('11111111-1111-4111-a111-111111111101', 'Nadakacheri Caste & Income Certificate (RD)', 'ನಾಡಕಚೇರಿ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD)', 'income_caste_cert', true, 'Revenue Department, Karnataka', 'https://nadakacheri.karnataka.gov.in', '', ''),
('11111111-1111-4111-a111-111111111101', 'College Bonafide / Admission Receipt', 'ಕಾಲೇಜು ಪ್ರವೇಶ ರಶೀದಿ / ಬೋನಫೈಡ್ ಪ್ರಮಾಣಪತ್ರ', 'admission_proof', true, 'Admitted College', '', '', ''),
('11111111-1111-4111-a111-111111111101', 'Hostel Non-Allotment Certificate', 'ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಹಂಚಿಕೆಯಾಗದ ದೃಢೀಕರಣ ಪತ್ರ', 'hostel_cert', false, 'BCM / Social Welfare Dept', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '11111111-1111-4111-a111-111111111101';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('11111111-1111-4111-a111-111111111101', 'https://karepass.cgg.gov.in', 'official_portal', 'Karepass BCWD Portal', '2026-10-15', 'Govt of Karnataka BCWD');

-- ------------------------------------------------------------------------------
-- 2. Chief Minister Raitha Vidya Nidhi Scholarship (ಮುಖ್ಯಮಂತ್ರಿ ರೈತ ವಿದ್ಯಾ ನಿಧಿ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '11111111-1111-4111-a111-111111111102',
    'cm-raitha-vidya-nidhi',
    'karnataka',
    'education',
    'Department of Agriculture, Govt of Karnataka',
    'scholarship',
    '₹2,000 to ₹11,000 / year annual scholarship directly to farmer children',
    'https://ssp.postmatric.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-18T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '11111111-1111-4111-a111-111111111102',
    'en',
    'Chief Minister Raitha Vidya Nidhi Scholarship',
    'Annual educational scholarship ranging from ₹2,000 to ₹11,000 for children of farmers in Karnataka.',
    'The Chief Minister Raitha Vidya Nidhi scheme encourages higher education among the children of registered farmers in Karnataka. Disbursed directly through the State Scholarship Portal (SSP), the assistance is credited into students'' accounts without requiring income certificates.',
    '• PUC / ITI / Diploma: ₹2,500 (Boys) / ₹3,000 (Girls) per year
• BA / BSc / BCom: ₹5,000 (Boys) / ₹5,500 (Girls) per year
• LLB / B.Pharm / Nursing: ₹7,500 (Boys) / ₹8,000 (Girls) per year
• MBBS / BE / Post-Graduate: ₹10,000 (Boys) / ₹11,000 (Girls) per year',
    '• Parent must be a registered agricultural landholder in Karnataka (verified via FRUITS/FID)
• Student must have completed SSLC and enrolled in higher education
• Must be a resident of Karnataka',
    '[{"step_number":1,"title":"Obtain Parent FRUITS ID","description":"Ensure the farmer parent has an active Farmer Registration and Unified Beneficiary Information System (FRUITS) ID."},{"step_number":2,"title":"Apply on SSP Portal","description":"Log in to SSP Post-Matric with Student SATS/Aadhaar and link the parent''s FID number."},{"step_number":3,"title":"Verification & Direct Credit","description":"Automatic departmental verification via Bhoomi database and annual DBT credit."}]'::jsonb,
    '[{"question":"Is an income certificate required for Raitha Vidya Nidhi?","answer":"No income certificate is needed; eligibility is determined solely by the parent''s farmer landholder status."}]'::jsonb
), (
    '11111111-1111-4111-a111-111111111102',
    'kn',
    'ಮುಖ್ಯಮಂತ್ರಿ ರೈತ ವಿದ್ಯಾ ನಿಧಿ ಯೋಜನೆ',
    'ಕರ್ನಾಟಕದ ರೈತರ ಮಕ್ಕಳಿಗೆ ವಾರ್ಷಿಕ ₹೨,೦೦೦ ದಿಂದ ₹೧೧,೦೦೦ ವರೆಗಿನ ಶೈಕ್ಷಣಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    'ರೈತ ಕುಟುಂಬಗಳ ಮಕ್ಕಳು ಉನ್ನತ ಶಿಕ್ಷಣದಿಂದ ವಂಚಿತರಾಗಬಾರದು ಎಂಬ ಉದ್ದೇಶದಿಂದ ಕರ್ನಾಟಕ ಸರ್ಕಾರವು ರೈತ ವಿದ್ಯಾ ನಿಧಿ ಯೋಜನೆಯನ್ನು ಜಾರಿಗೆ ತಂದಿದೆ. ಎಸ್‌ಎಸ್‌ಪಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪಿಯುಸಿ, ಐಟಿಐ, ಪದವಿ ಹಾಗೂ ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ಧನಸಹಾಯ ನೀಡಲಾಗುತ್ತದೆ.',
    '• ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ: ಬಾಲಕರಿಗೆ ₹೨,೫೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೩,೦೦೦
• ಸಾಮಾನ್ಯ ಪದವಿ: ಬಾಲಕರಿಗೆ ₹೫,೦೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೫,೫೦೦
• ಎಲ್ಎಲ್‌ಬಿ, ನರ್ಸಿಂಗ್: ಬಾಲಕರಿಗೆ ₹೭,೫೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೮,೦೦೦
• ಮೆಡಿಕಲ್, ಇಂಜಿನಿಯರಿಂಗ್, ಪಿಜಿ: ಬಾಲಕರಿಗೆ ₹೧೦,೦೦೦ / ಬಾಲಕಿಯರಿಗೆ ₹೧೧,೦೦೦',
    '• ಪೋಷಕರು ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ನೋಂದಾಯಿತ ರೈತರಾಗಿರಬೇಕು (FRUITS ID)
• ವಿದ್ಯಾರ್ಥಿಯು ಎಸ್ಎಸ್ಎಲ್‌ಸಿ ಉತ್ತೀರ್ಣರಾಗಿ ಮುಂದಿನ ವ್ಯಾಸಂಗದಲ್ಲಿರಬೇಕು
• ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು',
    '[{"step_number":1,"title":"ರೈತರ ಫ್ರೂಟ್ಸ್ ಐಡಿ ಖಚಿತಪಡಿಸಿ","description":"ಪೋಷಕರ ಭೂ ದಾಖಲೆಗಳು ಫ್ರೂಟ್ಸ್ (FRUITS) ತಂತ್ರಾಂಶದಲ್ಲಿ ನೋಂದಣಿಯಾಗಿರಬೇಕು."},{"step_number":2,"title":"ಎಸ್‌ಎಸ್‌ಪಿಯಲ್ಲಿ ಅರ್ಜಿ","description":"ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆ ತೆರೆದು ಪೋಷಕರ ಎಫ್‌ಐಡಿ ನಮೂದಿಸಿ."},{"step_number":3,"title":"ನೇರ ನಗದು ಜಮೆ","description":"ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ವಿದ್ಯಾರ್ಥಿಯ ಖಾತೆಗೆ ನೇರವಾಗಿ ಡಿಬಿಟಿ ಮೂಲಕ ಹಣ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಇದಕ್ಕೆ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಬೇಕೇ?","answer":"ಇಲ್ಲ, ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರ ಮಕ್ಕಳಿಗೆ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಈ ಸೌಲಭ್ಯ ದೊರೆಯುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '11111111-1111-4111-a111-111111111102';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('11111111-1111-4111-a111-111111111102', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Applicant must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('11111111-1111-4111-a111-111111111102', 'Farmer Parent Status', 'is_farmer', 'bool_true', 'true'::jsonb, 'Student parent must own agricultural land in Karnataka.', 'ಪೋಷಕರು ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರಬೇಕು.', true),
('11111111-1111-4111-a111-111111111102', 'Student Enrollment', 'is_student', 'bool_true', 'true'::jsonb, 'Must be actively enrolled in post-SSLC course.', 'ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '11111111-1111-4111-a111-111111111102';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('11111111-1111-4111-a111-111111111102', 'Parent FRUITS ID / Farmer Land Record', 'ಪೋಷಕರ ಫ್ರೂಟ್ಸ್ ಐಡಿ / ಪಹಣಿ (RTC)', 'fruits_id', true, 'Agriculture & Revenue Dept Karnataka', 'https://fruits.karnataka.gov.in', '', ''),
('11111111-1111-4111-a111-111111111102', 'Student College ID & Marksheet', 'ವಿದ್ಯಾರ್ಥಿ ಕಾಲೇಜು ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಅಂಕಪಟ್ಟಿ', 'student_proof', true, 'College / PUE Board', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '11111111-1111-4111-a111-111111111102';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('11111111-1111-4111-a111-111111111102', 'https://ssp.postmatric.karnataka.gov.in', 'official_portal', 'State Scholarship Portal Karnataka', '2026-10-18', 'Agriculture Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 3. National Scholarship Portal (NSP) Post-Matric Scholarship (ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ಮೆಟ್ರಿಕ್ ನಂತರದ ಸ್ಕಾಲರ್‌ಶಿಪ್) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '11111111-1111-4111-a111-111111111103',
    'nsp-post-matric',
    'central',
    'education',
    'Ministry of Social Justice & Empowerment / Minority Affairs, Govt of India',
    'scholarship',
    'Full course fee reimbursement + monthly maintenance allowance up to ₹13,500/yr',
    'https://scholarships.gov.in',
    'online',
    true,
    'published',
    '2026-10-12T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '11111111-1111-4111-a111-111111111103',
    'en',
    'National Scholarship Portal (NSP) Post-Matric Scholarship',
    'Centrally sponsored tuition fee reimbursement and maintenance allowance for SC, ST, and Minority students.',
    'The National Scholarship Portal (NSP) central post-matric scheme ensures financial assistance for students belonging to Scheduled Castes, Scheduled Tribes, and recognized minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) pursuing Class 11 through doctoral studies in recognized institutions across India.',
    '• 100% non-refundable compulsory course fee reimbursement
• Monthly maintenance allowance of ₹550 to ₹1,350/month
• Additional book allowances and disability study allowances',
    '• Belongs to SC, ST, or notified Minority community
• Annual family income from all sources ≤ ₹2,50,000 for SC/ST; ≤ ₹2,00,000 for Minorities
• Secured at least 50% marks in the previous final examination
• Regular full-time student in an AICTE/UGC recognized college',
    '[{"step_number":1,"title":"One-Time Registration (OTR)","description":"Create an OTR profile on scholarships.gov.in using Aadhaar face-authentication or biometric e-KYC."},{"step_number":2,"title":"Fill Application & Upload Docs","description":"Fill institutional and academic details and upload income certificate and previous year marksheet."},{"step_number":3,"title":"Institute & State Verification","description":"Application is verified online by the institute nodal officer (INO) and state nodal officer (SNO)."},{"step_number":4,"title":"PFMS Disbursal","description":"Scholarship amount disbursed directly to Aadhaar-seeded bank account via Public Financial Management System (PFMS)."}]'::jsonb,
    '[{"question":"Can I apply for both State and Central scholarships?","answer":"A student can receive only one scholarship benefit from the government for the same academic year."}]'::jsonb
), (
    '11111111-1111-4111-a111-111111111103',
    'kn',
    'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ಮೆಟ್ರಿಕ್ ನಂತರದ ಸ್ಕಾಲರ್‌ಶಿಪ್',
    'ಪರಿಶಿಷ್ಟ ಜಾತಿ, ಪಂಗಡ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಂಪೂರ್ಣ ಬೋಧನಾ ಶುಲ್ಕ ಮತ್ತು ನಿರ್ವಹಣಾ ಭತ್ಯೆ.',
    'ಕೇಂದ್ರ ಸರ್ಕಾರದ ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (NSP) ಮೂಲಕ ಪಿಯುಸಿ, ಪದವಿ, ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ ಹಾಗೂ ಸಂಶೋಧನಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಡ್ಡಾಯ ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ಮಾಸಿಕ ನಿರ್ವಹಣಾ ಭತ್ಯೆಯನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೀಡಲಾಗುತ್ತದೆ.',
    '• ಕಾಲೇಜಿನ ಸಂಪೂರ್ಣ ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ
• ತಿಂಗಳಿಗೆ ₹೫೫೦ ರಿಂದ ₹೧,೩೫೦ ವರೆಗೆ ಹಾಸ್ಟೆಲ್/ದೈನಂದಿನ ನಿರ್ವಹಣಾ ವೆಚ್ಚ
• ಪಿಎಫ್‌ಎಂಎಸ್ ಮೂಲಕ ನೇರ ನಗದು ವರ್ಗಾವಣೆ',
    '• ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ ಅಥವಾ ಅಧಿಸೂಚಿತ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿದವರಾಗಿರಬೇಕು
• ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ ₹೨.೫ ಲಕ್ಷದ ಒಳಗೆ ಇರಬೇಕು
• ಹಿಂದಿನ ತರಗತಿಯಲ್ಲಿ ಕನಿಷ್ಠ ೫೦% ಅಂಕಗಳನ್ನು ಪಡೆದಿರಬೇಕು',
    '[{"step_number":1,"title":"ಒಟಿಆರ್ ನೋಂದಣಿ","description":"scholarships.gov.in ನಲ್ಲಿ ಆಧಾರ್ ಆಧಾರಿತ ಒನ್-ಟೈಮ್ ರಿಜಿಸ್ಟ್ರೇಷನ್ ಪೂರ್ಣಗೊಳಿಸಿ."},{"step_number":2,"title":"ಅರ್ಜಿ ನಮೂನೆ ಭರ್ತಿ","description":"ಕಾಲೇಜು ಹಾಗೂ ಅಂಕಗಳ ವಿವರಗಳನ್ನು ದಾಖಲಿಸಿ ಅಗತ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ."},{"step_number":3,"title":"ಕಾಲೇಜು ಪರಿಶೀಲನೆ","description":"ನಿಮ್ಮ ವಿದ್ಯಾಸಂಸ್ಥೆಯ ನೋಡಲ್ ಅಧಿಕಾರಿಯು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ."},{"step_number":4,"title":"ನೇರ ಖಾತೆಗೆ ಹಣ","description":"ಪಿಎಫ್‌ಎಂಎಸ್ ವ್ಯವಸ್ಥೆಯ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಖಾಸಗಿ ಕಾಲೇಜುಗಳಲ್ಲಿ ಓದುವವರಿಗೂ ಇದು ಅನ್ವಯಿಸುವುದೇ?","answer":"ಹೌದು, ಯುಜಿಸಿ/ಎಐಸಿಟಿಇ ಮಾನ್ಯತೆ ಪಡೆದ ಕಾಲೇಜುಗಳಲ್ಲಿ ಓದುವ ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '11111111-1111-4111-a111-111111111103';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('11111111-1111-4111-a111-111111111103', 'Social Category', 'social_category', 'in', '["SC","ST","Minority","OBC"]'::jsonb, 'Must belong to SC, ST, OBC, or Minority community.', 'ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ, ಒಬಿಸಿ ಅಥವಾ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿರಬೇಕು.', true),
('11111111-1111-4111-a111-111111111103', 'Income Ceiling', 'annual_income', 'lte', '250000'::jsonb, 'Family annual income must not exceed ₹2,50,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೨,೫೦,೦೦೦ ಮೀರಬಾರದು.', true),
('11111111-1111-4111-a111-111111111103', 'Student Status', 'is_student', 'bool_true', 'true'::jsonb, 'Must be enrolled in recognized post-matric education.', 'ಮೆಟ್ರಿಕ್ ನಂತರದ ಶಿಕ್ಷಣದಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '11111111-1111-4111-a111-111111111103';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('11111111-1111-4111-a111-111111111103', 'Caste / Minority Community Certificate', 'ಜಾತಿ / ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'caste_cert', true, 'Revenue Department', '', '', ''),
('11111111-1111-4111-a111-111111111103', 'Official Income Certificate', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'income_cert', true, 'Tahsildar / Nadakacheri', '', '', ''),
('11111111-1111-4111-a111-111111111103', 'Previous Year Marksheet & Fee Receipt', 'ಹಿಂದಿನ ಸಾಲಿನ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಶುಲ್ಕ ರಶೀದಿ', 'marksheet', true, 'College / Examination Board', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '11111111-1111-4111-a111-111111111103';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('11111111-1111-4111-a111-111111111103', 'https://scholarships.gov.in', 'official_portal', 'National Scholarship Portal GOI', '2026-10-12', 'Ministry of Social Justice & Empowerment');

-- ------------------------------------------------------------------------------
-- 4. PM-KISAN Samman Nidhi (ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '22222222-2222-4222-a222-222222222201',
    'pm-kisan',
    'central',
    'agriculture',
    'Ministry of Agriculture and Farmers Welfare, Govt of India',
    'financial_direct_transfer',
    '₹6,000 per year paid in 3 equal installments of ₹2,000 via DBT',
    'https://pmkisan.gov.in',
    'online',
    true,
    'published',
    '2026-10-20T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '22222222-2222-4222-a222-222222222201',
    'en',
    'PM-KISAN Samman Nidhi',
    'Direct income support of ₹6,000 per year in three installments for all landholding farmer families.',
    'Pradhan Mantri Kisan Samman Nidhi is a central sector scheme providing supplementary income to landholder farmer families to procure agricultural inputs and manage domestic needs.',
    '• ₹6,000 annually credited in 3 tranches of ₹2,000 every 4 months
• 100% centrally funded direct bank transfer
• Automatic biometric e-KYC integration',
    '• Farmer family holding cultivable agricultural land in their name
• Not an institutional landholder
• Applicant or family member must not be Income Tax payer or high-salary government servant',
    '[{"step_number":1,"title":"Land Record Verification","description":"Ensure your land records (RTC/Pahani) are updated in the state land database (Bhoomi in Karnataka)."},{"step_number":2,"title":"Self-Registration or CSC","description":"Register via pmkisan.gov.in Farmers Corner or visit a local Common Service Center (CSC)."},{"step_number":3,"title":"Complete e-KYC","description":"Complete mandatory Aadhaar OTP-based or biometric e-KYC on the portal."},{"step_number":4,"title":"Direct Benefit Transfer","description":"₹2,000 per installment is credited automatically to Aadhaar-seeded account."}]'::jsonb,
    '[{"question":"Is e-KYC mandatory for receiving installments?","answer":"Yes, mandatory biometric or OTP-based e-KYC is required to receive PM-KISAN benefits."}]'::jsonb
), (
    '22222222-2222-4222-a222-222222222201',
    'kn',
    'ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ',
    'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹೬,೦೦೦ ನೇರ ಆರ್ಥಿಕ ಬೆಂಬಲ.',
    'ಪ್ರಧಾನಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ ಯೋಜನೆಯು ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ರಸಗೊಬ್ಬರ, ಬೀಜ ಹಾಗೂ ಕೃಷಿ ವೆಚ್ಚಗಳಿಗಾಗಿ ವಾರ್ಷಿಕ ₹೬,೦೦೦ ಮೊತ್ತವನ್ನು ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ (ಪ್ರತಿ ಕಂತಿಗೆ ₹೨,೦೦೦) ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೀಡುವ ಯೋಜನೆಯಾಗಿದೆ.',
    '• ಪ್ರತಿ ೪ ತಿಂಗಳಿಗೊಮ್ಮೆ ₹೨,೦೦೦ ದಂತೆ ವರ್ಷಕ್ಕೆ ₹೬,೦೦೦ ನೇರ ಜಮೆ
• ನೂರು ಪ್ರತಿಶತ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಧನಸಹಾಯ
• ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ಆಧಾರ್ ಆಧಾರಿತ ಡಿಬಿಟಿ ವರ್ಗಾವಣೆ',
    '• ತಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಸಾಗುವಳಿ ಮಾಡಬಹುದಾದ ಕೃಷಿ ಭೂಮಿಯ ಪಹಣಿ (RTC) ಹೊಂದಿರುವ ರೈತರು
• ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಅಥವಾ ಸಾಂವಿಧಾನಿಕ ಹುದ್ದೆ ಹೊಂದಿರುವವರು ಅರ್ಹರಲ್ಲ
• ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಹಾಗೂ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿರಬೇಕು',
    '[{"step_number":1,"title":"ಭೂ ದಾಖಲೆ ಪರಿಶೀಲನೆ","description":"ಕರ್ನಾಟಕದ ಭೂಮಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಆರ್‌ಟಿಸಿ ಇರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":2,"title":"ಆನ್‌ಲೈನ್ ನೋಂದಣಿ","description":"pmkisan.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ \"ನ್ಯೂ ಫಾರ್ಮರ್ ರಿಜಿಸ್ಟ್ರೇಷನ್\" ಮೂಲಕ ವಿವರ ನಮೂದಿಸಿ."},{"step_number":3,"title":"ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ","description":"ಆಧಾರ್ ಒಟಿಪಿ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಇ-ಕೆವೈಸಿ ಮಾಡಿ."},{"step_number":4,"title":"ಖಾತೆಗೆ ಕಂತಿನ ಹಣ","description":"ಪರಿಶೀಲನೆ ನಂತರ ಪ್ರತಿ ಕಂತಿನ ₹೨,೦೦೦ ಹಣ ನೇರವಾಗಿ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಇ-ಕೆವೈಸಿ ಕಡ್ಡಾಯವೇ?","answer":"ಹೌದು, ಕಂತಿನ ಹಣ ಪಡೆಯಲು ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಕಡ್ಡಾಯವಾಗಿರುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '22222222-2222-4222-a222-222222222201';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('22222222-2222-4222-a222-222222222201', 'Farmer Land Ownership', 'is_farmer', 'bool_true', 'true'::jsonb, 'Must own cultivable agricultural land registered in Bhoomi.', 'ತಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಸಾಗುವಳಿ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '22222222-2222-4222-a222-222222222201';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('22222222-2222-4222-a222-222222222201', 'Record of Rights, Tenancy and Crops (RTC / Pahani)', 'ಪಹಣಿ ಪತ್ರಿಕೆ (ಆರ್‌ಟಿಸಿ)', 'land_rtc', true, 'Revenue Dept (Bhoomi Karnataka)', 'https://landrecords.karnataka.gov.in', '', ''),
('22222222-2222-4222-a222-222222222201', 'Aadhaar Card with linked Mobile for e-KYC', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'aadhaar_card', true, 'UIDAI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '22222222-2222-4222-a222-222222222201';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('22222222-2222-4222-a222-222222222201', 'https://pmkisan.gov.in', 'official_portal', 'PM-KISAN Official Portal', '2026-10-20', 'Ministry of Agriculture GOI');

-- ------------------------------------------------------------------------------
-- 5. Pradhan Mantri Fasal Bima Yojana (PMFBY) (ಪ್ರಧಾನಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '22222222-2222-4222-a222-222222222202',
    'pm-fasal-bima',
    'central',
    'agriculture',
    'Ministry of Agriculture & Farmers Welfare, Govt of India',
    'insurance',
    'Comprehensive crop insurance claim settlement based on notified area yield losses',
    'https://pmfby.gov.in',
    'online',
    true,
    'published',
    '2026-10-14T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '22222222-2222-4222-a222-222222222202',
    'en',
    'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    'Low-premium crop insurance protecting farmers against non-preventable natural risks, drought, and pest attacks.',
    'PMFBY provides comprehensive insurance coverage for food crops, oilseeds, and annual commercial/horticultural crops against adverse weather conditions (drought, flood, unseasonal rains, and localized pest calamities) at nominal premium rates (1.5% for Rabi, 2% for Kharif, 5% for commercial).',
    '• Minimal farmer premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial crops
• Balance premium subsidized by Central & Karnataka Governments
• Covers prevented sowing, mid-season adversity, and post-harvest losses up to 14 days
• Fast settlement through Samrakshane Karnataka portal integration',
    '• All farmers growing notified crops in notified areas (loanee and non-loanee, sharecroppers, tenant farmers)
• Must have insurable interest in the cultivated crop',
    '[{"step_number":1,"title":"Check Crop Calendar","description":"Confirm that your crop and hobli/panchayat are notified for the current season on the Samrakshane portal."},{"step_number":2,"title":"Submit Proposal Form","description":"Apply via bank branch, CSC center, or pmfby.gov.in with land RTC and sowing certificate."},{"step_number":3,"title":"Pay Nominal Premium","description":"Pay the farmer share of 1.5% to 2% premium before the cutoff date."},{"step_number":4,"title":"Automatic Claim Settlement","description":"Claims are calculated using Crop Cutting Experiments (CCE) and directly credited to bank accounts."}]'::jsonb,
    '[{"question":"What is the cutoff date for Kharif crop insurance?","answer":"Cutoff dates are notified season-wise by the Agriculture Department, typically July 31st for Kharif."}]'::jsonb
), (
    '22222222-2222-4222-a222-222222222202',
    'kn',
    'ಪ್ರಧಾನಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)',
    'ಬರ, ನೆರೆ ಹಾಗೂ ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಂದ ಬೆಳೆ ನಷ್ಟವಾದರೆ ರೈತರಿಗೆ ಸಮಗ್ರ ವಿಮಾ ಪರಿಹಾರ.',
    'ಪ್ರಧಾನಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆಯು (ಕರ್ನಾಟಕದಲ್ಲಿ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್) ರೈತರು ಬೆಳೆಯುವ ಆಹಾರ ಧಾನ್ಯ, ಎಣ್ಣೆಕಾಳು ಹಾಗೂ ವಾಣಿಜ್ಯ ಬೆಳೆಗಳಿಗೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ ದರದಲ್ಲಿ ವಿಮಾ ರಕ್ಷಣೆ ಒದಗಿಸುತ್ತದೆ. ಹವಾಮಾನ ವೈಪರೀತ್ಯ ಹಾಗೂ ಅಕಾಲಿಕ ಮಳೆಯಿಂದ ಬೆಳೆ ನಷ್ಟವಾದರೆ ಪರಿಹಾರ ದೊರೆಯುತ್ತದೆ.',
    '• ರೈತರು ಪಾವತಿಸಬೇಕಾದದ್ದು ಅತೀ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ: ಮುಂಗಾರು ಬೆಳೆಗೆ ೨%, ಹಿಂಗಾರು ಬೆಳೆಗೆ ೧.೫%
• ಉಳಿದ ಬೃಹತ್ ಮೊತ್ತವನ್ನು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳೇ ಭರಿಸುತ್ತವೆ
• ಬಿತ್ತನೆ ವಿಫಲತೆ, ನಿಂತ ಬೆಳೆ ಹಾನಿ ಹಾಗೂ ಕಟಾವಿನ ನಂತರದ ಹಾನಿಗೂ ರಕ್ಷಣೆ
• ಕರ್ನಾಟಕದ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್ ಮೂಲಕ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ',
    '• ಅಧಿಸೂಚಿತ ಪ್ರದೇಶದಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು (ಸಾಲ ಪಡೆದವರು ಮತ್ತು ಸಾಲ ಪಡೆಯದವರು)
• ಕೃಷಿ ಭೂಮಿಯ ಪಹಣಿ ಹಾಗೂ ಬಿತ್ತನೆ ದೃಢೀಕರಣ ಪತ್ರ ಹೊಂದಿರಬೇಕು',
    '[{"step_number":1,"title":"ಬೆಳೆ ಅಧಿಸೂಚನೆ ಪರಿಶೀಲನೆ","description":"ನಿಮ್ಮ ಹೋಬಳಿ ಅಥವಾ ಗ್ರಾಮಕ್ಕೆ ಬೆಳೆ ವಿಮೆ ಅಧಿಸೂಚನೆ ಆಗಿರುವುದನ್ನು ಪರಿಶೀಲಿಸಿ."},{"step_number":2,"title":"ಅರ್ಜಿ ಸಲ್ಲಿಕೆ","description":"ಗ್ರಾಮ ಒನ್, ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮೂಲಕ ನಿಗದಿತ ದಿನಾಂಕದೊಳಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":3,"title":"ಕನಿಷ್ಠ ಪ್ರೀಮಿಯಂ ಪಾವತಿ","description":"ಸರ್ಕಾರ ನಿಗದಿಪಡಿಸಿದ ೧.೫% ರಿಂದ ೨% ರವರೆಗಿನ ಪ್ರೀಮಿಯಂ ಮೊತ್ತ ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ."},{"step_number":4,"title":"ಪರಿಹಾರ ಜಮೆ","description":"ಬೆಳೆ ಸಮೀಕ್ಷೆ ಹಾಗೂ ಕಟಾವು ಪ್ರಯೋಗಗಳ ಆಧಾರದ ಮೇಲೆ ನಷ್ಟ ಪರಿಹಾರ ನೇರವಾಗಿ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಬೆಳೆ ಹಾನಿಯಾದರೆ ಯಾರನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು?","answer":"ಸ್ಥಳೀಯ ಹಾನಿಯಾದರೆ ೭೨ ಗಂಟೆಗಳ ಒಳಗೆ ಕೃಷಿ ಇಲಾಖೆ ಅಥವಾ ವಿಮಾ ಕಂಪನಿಯ ಟೋಲ್ ಫ್ರೀ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಮಾಹಿತಿ ನೀಡಬೇಕು."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '22222222-2222-4222-a222-222222222202';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('22222222-2222-4222-a222-222222222202', 'Farmer Land Cultivator', 'is_farmer', 'bool_true', 'true'::jsonb, 'Must be actively cultivating agricultural crops.', 'ಕೃಷಿ ಬೆಳೆಗಳನ್ನು ಸಾಗುವಳಿ ಮಾಡುತ್ತಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '22222222-2222-4222-a222-222222222202';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('22222222-2222-4222-a222-222222222202', 'Current Season Land RTC / Pahani', 'ಚಾಲ್ತಿ ಸಾಲಿನ ಪಹಣಿ (RTC)', 'land_rtc', true, 'Revenue Dept (Bhoomi)', '', '', ''),
('22222222-2222-4222-a222-222222222202', 'Sowing Certificate / Self-Declaration', 'ಬಿತ್ತನೆ ದೃಢೀಕರಣ ಪತ್ರ / ಬೆಳೆ ದರ್ಶಕ್ ದೃಢೀಕರಣ', 'sowing_cert', true, 'Village Administrative Officer / Farmer Self', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '22222222-2222-4222-a222-222222222202';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('22222222-2222-4222-a222-222222222202', 'https://samrakshane.karnataka.gov.in', 'official_portal', 'Karnataka Samrakshane Crop Insurance Portal', '2026-10-14', 'Agriculture Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 6. Karnataka Ganga Kalyana & Krishi Bhagya Scheme (ಕರ್ನಾಟಕ ಗಂಗಾ ಕಲ್ಯಾಣ ಮತ್ತು ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '22222222-2222-4222-a222-222222222203',
    'krishi-bhagya-ganga-kalyana',
    'karnataka',
    'agriculture',
    'Department of Agriculture & Social Welfare, Govt of Karnataka',
    'subsidy',
    'Up to ₹3.5 Lakh to ₹4.0 Lakh full subsidy for individual borewell drilling, pump set & electrification',
    'https://kalyanakendra.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-10T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '22222222-2222-4222-a222-222222222203',
    'en',
    'Karnataka Ganga Kalyana & Krishi Bhagya Scheme',
    'Subsidized open-well/borewell drilling, solar pump sets, and farm ponds (Krishi Honda) for small/marginal farmers.',
    'The Ganga Kalyana Scheme provides perennial irrigation facilities to small and marginal farmers belonging to SC, ST, Backward Classes, and Minorities by drilling individual or collective borewells, supplying submersible pumps, and facilitating BESCOM/HESCOM power connections with up to ₹4 Lakh subsidy per unit.',
    '• 100% subsidy for individual borewell drilling in rural Karnataka
• Free energization and pump installation by Escoms
• Krishi Bhagya farm ponds (Krishi Honda) with polythene lining up to 80% subsidy',
    '• Small or marginal farmer in Karnataka holding between 1.20 acres and 5 acres of dry land
• Family annual income must be ≤ ₹1.5 Lakh for rural areas; ≤ ₹2.0 Lakh for urban
• No other family member should have availed the scheme benefit in the last 10 years
• Land must not have existing permanent irrigation source',
    '[{"step_number":1,"title":"Check Community Corporation","description":"Identify your corporation (Ambedkar, Valmiki, D. Devaraj Urs, or Minorities Development Corporation)."},{"step_number":2,"title":"Apply via Seva Sindhu","description":"Submit online application with RTC, small farmer certificate, and caste/income RD numbers."},{"step_number":3,"title":"Groundwater Survey & Drilling","description":"Mines & Geology Department geologists conduct feasibility survey before spot drilling."}]'::jsonb,
    '[{"question":"What is the minimum land holding required?","answer":"For individual borewell drilling, a minimum of 1.20 acres contiguous dry land is required."}]'::jsonb
), (
    '22222222-2222-4222-a222-222222222203',
    'kn',
    'ಕರ್ನಾಟಕ ಗಂಗಾ ಕಲ್ಯಾಣ ಮತ್ತು ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆ',
    'ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲು ಹಾಗೂ ಪಂಪ್‌ಸೆಟ್ ಅಳವಡಿಕೆಗೆ ₹೪ ಲಕ್ಷದವರೆಗೆ ಸಂಪೂರ್ಣ ಸಹಾಯಧನ.',
    'ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆಯು ನೀರಾವರಿ ಸೌಲಭ್ಯವಿಲ್ಲದ ಒಣಭೂಮಿ ಹೊಂದಿರುವ ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ, ಹಿಂದುಳಿದ ವರ್ಗ ಹಾಗೂ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಣ್ಣ ರೈತರಿಗೆ ಕೊಳವೆಬಾವಿ ಕೊರೆದು, ಪಂಪ್‌ಸೆಟ್ ಅಳವಡಿಸಿ, ವಿದ್ಯುದ್ದೀಕರಣ ಕಲ್ಪಿಸುವ ಮೂಲಕ ಶಾಶ್ವತ ನೀರಾವರಿ ಒದಗಿಸುತ್ತದೆ.',
    '• ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲು, ಪಂಪ್‌ಸೆಟ್ ಹಾಗೂ ಪೈಪ್‌ಲೈನ್‌ಗೆ ₹೩.೫ ಲಕ್ಷದಿಂದ ₹೪ ಲಕ್ಷದವರೆಗೆ ಪೂರ್ಣ ಸಹಾಯಧನ
• ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆಯಡಿ ಕೃಷಿ ಹೊಂಡ ನಿರ್ಮಾಣಕ್ಕೆ ೮೦% ರಿಂದ ೯೦% ಸಬ್ಸಿಡಿ
• ನಿರಂತರ ನೀರಾವರಿ ಮೂಲಕ ಕೃಷಿ ಆದಾಯ ದ್ವಿಗುಣಗೊಳಿಸುವ ಗುರಿ',
    '• ಅರ್ಜಿದಾರರು ಸಣ್ಣ ಅಥವಾ ಅತಿ ಸಣ್ಣ ರೈತರಾಗಿರಬೇಕು (ಕನಿಷ್ಠ ೧.೨೦ ಎಕರೆ, ಗರಿಷ್ಠ ೫ ಎಕರೆ ಒಣಭೂಮಿ)
• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಗ್ರಾಮೀಣ ಪ್ರದೇಶದಲ್ಲಿ ₹೧.೫ ಲಕ್ಷದ ಒಳಗೆ ಇರಬೇಕು
• ಕಳೆದ ೧೦ ವರ್ಷಗಳಲ್ಲಿ ಕುಟುಂಬದ ಯಾರೂ ಈ ಯೋಜನೆಯ ಪ್ರಯೋಜನ ಪಡೆದಿರಬಾರದು',
    '[{"step_number":1,"title":"ಅಭಿವೃದ್ಧಿ ನಿಗಮ ಆಯ್ಕೆ","description":"ನಿಮ್ಮ ಜಾತಿಗೆ ಸಂಬಂಧಿಸಿದ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ (ಅಂಬೇಡ್ಕರ್, ದೇವರಾಜ ಅರಸು, ಇತ್ಯಾದಿ) ಪೋರ್ಟಲ್ ಆಯ್ಕೆ ಮಾಡಿ."},{"step_number":2,"title":"ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ಅರ್ಜಿ","description":"ಪಹಣಿ (RTC), ಸಣ್ಣ ರೈತರ ದೃಢೀಕರಣ ಪತ್ರ ಹಾಗೂ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":3,"title":"ಅಂತರ್ಜಲ ಇಲಾಖೆಯಿಂದ ಸ್ಥಳ ಪರಿಶೀಲನೆ","description":"ತಜ್ಞರು ಸ್ಥಳ ಪರಿಶೀಲನೆ ನಡೆಸಿ ನೀರಿನ ಸೆಲೆ ಗುರುತಿಸಿದ ನಂತರ ಕೊಳವೆಬಾವಿ ಕೊರೆಯಲಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಉಚಿತವೇ?","answer":"ಹೌದು, ಸ್ಥಳೀಯ ಎಸ್ಕಾಂ (ಬೆಸ್ಕಾಂ, ಹೆಸ್ಕಾಂ ಇತ್ಯಾದಿ) ಮೂಲಕ ಉಚಿತ ವಿದ್ಯುದ್ದೀಕರಣ ಮಾಡಲಾಗುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '22222222-2222-4222-a222-222222222203';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('22222222-2222-4222-a222-222222222203', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('22222222-2222-4222-a222-222222222203', 'Farmer Status', 'is_farmer', 'bool_true', 'true'::jsonb, 'Must be an active landholding farmer.', 'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರಾಗಿರಬೇಕು.', true),
('22222222-2222-4222-a222-222222222203', 'Income Limit', 'annual_income', 'lte', '150000'::jsonb, 'Annual family income must not exceed ₹1,50,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೫೦,೦೦೦ ಮೀರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '22222222-2222-4222-a222-222222222203';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('22222222-2222-4222-a222-222222222203', 'Small / Marginal Farmer Certificate', 'ಸಣ್ಣ / ಅತಿ ಸಣ್ಣ ರೈತರ ಪ್ರಮಾಣಪತ್ರ', 'small_farmer_cert', true, 'Tahsildar / Revenue Department', '', '', ''),
('22222222-2222-4222-a222-222222222203', 'Land RTC (Showing minimum 1.20 acres dry land)', 'ಕನಿಷ್ಠ ೧.೨೦ ಎಕರೆ ಒಣಭೂಮಿ ಪಹಣಿ', 'land_rtc', true, 'Bhoomi Karnataka', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '22222222-2222-4222-a222-222222222203';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('22222222-2222-4222-a222-222222222203', 'https://kalyanakendra.karnataka.gov.in', 'official_portal', 'Kalyana Kendra Karnataka Portal', '2026-10-10', 'Social Welfare Dept');

-- ------------------------------------------------------------------------------
-- 7. Gruha Lakshmi Scheme (ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '33333333-3333-4333-a333-333333333301',
    'gruha-lakshmi',
    'karnataka',
    'women_child',
    'Department of Women & Child Development, Govt of Karnataka',
    'financial_direct_transfer',
    '₹2,000 / month direct transfer to woman head of household (₹24,000/yr)',
    'https://sevasindhugs.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-15T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '33333333-3333-4333-a333-333333333301',
    'en',
    'Gruha Lakshmi Scheme',
    'Financial assistance of ₹2,000 per month for women heads of families in Karnataka.',
    'Gruha Lakshmi is Karnataka''s flagship Guarantee scheme providing direct financial empowerment to women heads of families listed on Antyodaya, BPL, and APL ration cards. The benefit is transferred directly via Aadhaar-seeded bank account (DBT).',
    '• ₹2,000 monthly direct bank transfer
• No intermediary fees or processing charges
• Financial autonomy for household women',
    '• Woman must be listed as head of family on Ration Card (AAY, BPL, APL)
• Woman or spouse must not pay Income Tax
• Woman or spouse must not file GST returns
• Resident of Karnataka',
    '[{"step_number":1,"title":"Check Ration Card Designation","description":"Ensure the woman applicant is designated as the Head of the Family on the Ration Card."},{"step_number":2,"title":"Aadhaar-Bank Seeding","description":"Ensure bank account is active and seeded with Aadhaar via NPCI mapping."},{"step_number":3,"title":"Apply on Seva Sindhu","description":"Submit application online via Seva Sindhu or at Grama One/Karnataka One centers."},{"step_number":4,"title":"Direct Credit","description":"Receive ₹2,000 credited directly to your bank account every month."}]'::jsonb,
    '[{"question":"Can women from APL families apply?","answer":"Yes, provided neither the woman nor her spouse pays Income Tax or files GST returns."}]'::jsonb
), (
    '33333333-3333-4333-a333-333333333301',
    'kn',
    'ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆ',
    'ಕರ್ನಾಟಕದ ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹೨,೦೦೦ ನೇರ ಆರ್ಥಿಕ ನೆರವು.',
    'ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆಯು ಮಹಿಳಾ ಸಬಲೀಕರಣಕ್ಕಾಗಿ ಜಾರಿಗೆ ತರಲಾದ ಪ್ರಮುಖ ಯೋಜನೆಯಾಗಿದ್ದು, ಬಿಪಿಎಲ್, ಎಪಿಎಲ್ ಹಾಗೂ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವ ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾಸಿಕ ₹೨,೦೦೦ ಜಮೆ ಮಾಡಲಾಗುತ್ತದೆ.',
    '• ಪ್ರತಿ ತಿಂಗಳು ₹೨,೦೦೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ (ಡಿಬಿಟಿ)
• ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ನೇರ ಖಾತೆಗೆ ಹಣ
• ಕುಟುಂಬ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಆರ್ಥಿಕ ಸ್ವಾತಂತ್ರ್ಯ',
    '• ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಆಗಿರಬೇಕು
• ಮಹಿಳೆ ಅಥವಾ ಪತಿ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಾಗಿರಬಾರದು
• ಜಿಎಸ್‌ಟಿ ರಿಟರ್ನ್ ಸಲ್ಲಿಸುವವರಾಗಿರಬಾರದು
• ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು',
    '[{"step_number":1,"title":"ಪಡಿತರ ಚೀಟಿ ಪರಿಶೀಲನೆ","description":"ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":2,"title":"ಆಧಾರ್-ಬ್ಯಾಂಕ್ ಜೋಡಣೆ","description":"ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯು ಎನ್‌ಪಿಸಿಐ (NPCI) ಮೂಲಕ ಆಧಾರ್ ಜೊತೆ ಲಿಂಕ್ ಆಗಿರುವುದನ್ನು ಖಾತರಿಪಡಿಸಿ."},{"step_number":3,"title":"ಅರ್ಜಿ ಸಲ್ಲಿಕೆ","description":"ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅಥವಾ ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":4,"title":"ಖಾತೆಗೆ ಹಣ ಜಮೆ","description":"ಅರ್ಜಿ ಅಂಗೀಕಾರವಾದ ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ₹೨,೦೦೦ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವವರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?","answer":"ಹೌದು, ಆದಾಯ ತೆರಿಗೆ ಅಥವಾ ಜಿಎಸ್‌ಟಿ ಪಾವತಿಸದ ಎಪಿಎಲ್ ಕುಟುಂಬದ ಮಹಿಳೆಯರು ಕೂಡ ಅರ್ಹರು."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '33333333-3333-4333-a333-333333333301';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('33333333-3333-4333-a333-333333333301', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('33333333-3333-4333-a333-333333333301', 'Woman Head of Household', 'is_woman_head', 'bool_true', 'true'::jsonb, 'Woman must be recognized as head of household on ration card.', 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರಬೇಕು.', true),
('33333333-3333-4333-a333-333333333301', 'Ration Card Requirement', 'ration_card_type', 'in', '["AAY","BPL","APL"]'::jsonb, 'Must possess valid AAY, BPL, or APL card.', 'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '33333333-3333-4333-a333-333333333301';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('33333333-3333-4333-a333-333333333301', 'Karnataka Ration Card (AAY/BPL/APL)', 'ಪಡಿತರ ಚೀಟಿ (ರೇಷನ್ ಕಾರ್ಡ್)', 'ration_card', true, 'Food & Civil Supplies Dept Karnataka', 'https://ahara.kar.nic.in', '', ''),
('33333333-3333-4333-a333-333333333301', 'Aadhaar Card linked to Bank Account (NPCI)', 'ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'aadhaar_bank', true, 'UIDAI / Nationalized Bank', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '33333333-3333-4333-a333-333333333301';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('33333333-3333-4333-a333-333333333301', 'https://sevasindhugs.karnataka.gov.in', 'official_portal', 'Seva Sindhu Guarantee Scheme Portal', '2026-10-15', 'Govt of Karnataka');

-- ------------------------------------------------------------------------------
-- 8. Shakti Scheme – Free Bus Travel for Women (ಶಕ್ತಿ ಯೋಜನೆ – ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '33333333-3333-4333-a333-333333333302',
    'shakti-scheme',
    'karnataka',
    'women_child',
    'Transport Department, Govt of Karnataka',
    'subsidy',
    '100% free bus travel across Karnataka in KSRTC, BMTC, NWKRTC, and KKRTC ordinary/express buses',
    'https://sevasindhuservices.karnataka.gov.in',
    'hybrid',
    true,
    'published',
    '2026-10-25T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '33333333-3333-4333-a333-333333333302',
    'en',
    'Shakti Scheme – Free Bus Travel for Women',
    'Free non-premium road transport bus travel across Karnataka for women and transgender citizens.',
    'Under the Shakti Guarantee Scheme, all women domiciliaries of Karnataka, including female students and transgender persons, are entitled to 100% zero-fare bus travel in state-run road transport corporations (KSRTC, BMTC, NWKRTC, and KKRTC) within the state borders.',
    '• 100% free travel in ordinary, express, and city buses
• Covers intra-state travel up to 20 km border areas
• Significant monthly transport savings for working women and students',
    '• Must be a woman or transgender resident of Karnataka
• Must show any government photo ID with residential address (Aadhaar, Voter ID, Driving License)',
    '[{"step_number":1,"title":"Board Notified Bus","description":"Board any ordinary, city, or express bus operated by BMTC, KSRTC, NWKRTC, or KKRTC."},{"step_number":2,"title":"Show Karnataka Address ID","description":"Display your Aadhaar card or government ID proving Karnataka domicile to the conductor."},{"step_number":3,"title":"Receive Zero-Fare Ticket","description":"Collect the printed zero-fare \"Shakti Ticket\" without paying any fare."}]'::jsonb,
    '[{"question":"Are luxury buses (Airavat, Flybus, Rajahamsa) covered?","answer":"No, Shakti is valid on City, Ordinary, and Express buses only (Airavat, sleeper, and luxury buses are excluded)."}]'::jsonb
), (
    '33333333-3333-4333-a333-333333333302',
    'kn',
    'ಶಕ್ತಿ ಯೋಜನೆ – ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ',
    'ಕರ್ನಾಟಕದ ಮಹಿಳೆಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ರಾಜ್ಯ ರಸ್ತೆ ಸಾರಿಗೆ ಬಸ್‌ಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಪ್ರಯಾಣ.',
    'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಯಾದ ಶಕ್ತಿ ಯೋಜನೆಯಡಿ ರಾಜ್ಯದ ಎಲ್ಲಾ ಮಹಿಳೆಯರು ಹಾಗೂ ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ, ವಾಯವ್ಯ ಹಾಗೂ ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ ಸಾರಿಗೆ ಸಂಸ್ಥೆಗಳ ಸಾಮಾನ್ಯ ಹಾಗೂ ವೇಗದೂತ ಬಸ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಪ್ರಯಾಣದ ಸೌಲಭ್ಯ ಕಲ್ಪಿಸಲಾಗಿದೆ.',
    '• ನಗರ, ಸಾಮಾನ್ಯ ಮತ್ತು ವೇಗದೂತ ಬಸ್‌ಗಳಲ್ಲಿ ೧೦೦% ಉಚಿತ ಪ್ರಯಾಣ
• ಕರ್ನಾಟಕದ ಗಡಿಯೊಳಗೆ ಯಾವುದೇ ಮಿತಿಯಿಲ್ಲದ ಪ್ರಯಾಣ
• ಕೆಲಸಕ್ಕೆ ಹೋಗುವ ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಮಾಸಿಕ ಪ್ರಯಾಣ ವೆಚ್ಚ ಉಳಿತಾಯ',
    '• ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆ ಅಥವಾ ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಾಗಿರಬೇಕು
• ಕರ್ನಾಟಕದ ವಿಳಾಸವಿರುವ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್, ವೋಟರ್ ಐಡಿ, ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್) ಹೊಂದಿರಬೇಕು',
    '[{"step_number":1,"title":"ಬಸ್ ಹತ್ತಿ","description":"ಯೋಜನೆ ಅನ್ವಯಿಸುವ ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ, ವಾಯವ್ಯ ಅಥವಾ ಕಲ್ಯಾಣ ಸಾರಿಗೆ ಬಸ್ ಹತ್ತಿ."},{"step_number":2,"title":"ವಿಳಾಸವಿರುವ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಿ","description":"ನಿರ್ವಾಹಕರಿಗೆ ನಿಮ್ಮ ಕರ್ನಾಟಕ ವಿಳಾಸ ಹೊಂದಿರುವ ಆಧಾರ್ ಕಾರ್ಡ್ ತೋರಿಸಿ."},{"step_number":3,"title":"ಶೂನ್ಯ ಶುಲ್ಕದ ಟಿಕೆಟ್ ಪಡೆಯಿರಿ","description":"ನಿರ್ವಾಹಕರಿಂದ ಉಚಿತ ಶಕ್ತಿ ಟಿಕೆಟ್ ಪಡೆದು ಸುರಕ್ಷಿತವಾಗಿ ಪ್ರಯಾಣಿಸಿ."}]'::jsonb,
    '[{"question":"ರಾಜಹಂಸ ಅಥವಾ ಐರಾವತ ಬಸ್‌ಗಳಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?","answer":"ಇಲ್ಲ, ರಾಜಹಂಸ, ವೋಲ್ವೋ, ಐರಾವತ ಮತ್ತು ಸ್ಲೀಪರ್ ಐಷಾರಾಮಿ ಬಸ್‌ಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಸಾಮಾನ್ಯ ಬಸ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '33333333-3333-4333-a333-333333333302';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('33333333-3333-4333-a333-333333333302', 'Gender Requirement', 'gender', 'in', '["female","transgender"]'::jsonb, 'Must be female or transgender citizen.', 'ಮಹಿಳೆ ಅಥವಾ ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರಾಗಿರಬೇಕು.', true),
('33333333-3333-4333-a333-333333333302', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must be a resident of Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '33333333-3333-4333-a333-333333333302';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('33333333-3333-4333-a333-333333333302', 'Government Photo ID with Karnataka Address (Aadhaar / Voter ID)', 'ಕರ್ನಾಟಕ ವಿಳಾಸವಿರುವ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ)', 'photo_id', true, 'Govt of India / Election Commission', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '33333333-3333-4333-a333-333333333302';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('33333333-3333-4333-a333-333333333302', 'https://ksrtc.karnataka.gov.in', 'official_portal', 'KSRTC Shakti Scheme Notification', '2026-10-25', 'Transport Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 9. Mathru Poorna Pregnant & Lactating Mother Nutrition Scheme (ಮಾತೃಪೂರ್ಣ ಪೌಷ್ಟಿಕ ಆಹಾರ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '33333333-3333-4333-a333-333333333303',
    'mathru-poorna',
    'karnataka',
    'women_child',
    'Department of Women & Child Development, Govt of Karnataka',
    'in_kind',
    'One wholesome hot cooked meal daily with boiled egg/milk + IFA tablets throughout pregnancy & lactation',
    'https://dwcd.karnataka.gov.in',
    'offline',
    true,
    'published',
    '2026-10-11T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '33333333-3333-4333-a333-333333333303',
    'en',
    'Mathru Poorna Pregnant & Lactating Mother Nutrition Scheme',
    'Daily hot nutritious meal with boiled egg and milk at Anganwadi centers to combat maternal malnutrition.',
    'Mathru Poorna is Karnataka''s nutritional support program providing one full hot meal daily (rice, dal, green leafy vegetable sambar, boiled egg or sprouted gram, and 200 ml boiled milk) to pregnant women and lactating mothers for up to 6 months post-delivery at their neighborhood Anganwadi.',
    '• 40-45% of daily calorie and 50% of daily protein intake provided free
• Includes boiled egg 6 days a week (or sprouted pulses for non-egg consumers)
• Regular maternal health checkups and Iron-Folic Acid (IFA) supplements',
    '• Pregnant women and lactating mothers (up to 6 months after childbirth) residing in Karnataka
• Enrolled at the local Anganwadi center with Mother and Child Protection (Thayi) Card',
    '[{"step_number":1,"title":"Anganwadi Registration","description":"Register pregnancy at the nearest village or ward Anganwadi center."},{"step_number":2,"title":"Obtain Thayi Card","description":"Receive the Mother and Child Tracking (Thayi) Card from the ASHA/Anganwadi worker."},{"step_number":3,"title":"Avail Daily Hot Meal","description":"Visit the Anganwadi center between 12:30 PM and 2:00 PM on all working days to receive the nutritious meal."}]'::jsonb,
    '[{"question":"Can food be taken home in a tiffin box?","answer":"The meal is meant to be consumed at the Anganwadi center to ensure the beneficiary directly receives full nutritional value."}]'::jsonb
), (
    '33333333-3333-4333-a333-333333333303',
    'kn',
    'ಮಾತೃಪೂರ್ಣ ಪೌಷ್ಟಿಕ ಆಹಾರ ಯೋಜನೆ',
    'ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿಯರಿಗೆ ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ ಬಿಸಿ ಊಟ, ಮೊಟ್ಟೆ ಮತ್ತು ಹಾಲು ವಿತರಣೆ.',
    'ಮಾತೃಪೂರ್ಣ ಯೋಜನೆಯು ಗರ್ಭಿಣಿಯರು ಮತ್ತು ೬ ತಿಂಗಳವರೆಗಿನ ಹಾಲುಣಿಸುವ ಬಾಣಂತಿಯರಲ್ಲಿ ರಕ್ತಹೀನತೆ ಹಾಗೂ ಅಪೌಷ್ಟಿಕತೆ ಹೋಗಲಾಡಿಸಲು ರೂಪಿಸಲಾದ ಯೋಜನೆಯಾಗಿದೆ. ಪ್ರತಿದಿನ ಅನ್ನ, ಸಾಂಬಾರ್, ತರಕಾರಿ, ಮೊಟ್ಟೆ ಹಾಗೂ ೨೦೦ ಮಿ.ಲೀ ಹಾಲನ್ನು ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಉಚಿತವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ.',
    '• ಪ್ರತಿದಿನ ಸಮತೋಲಿತ ಪೌಷ್ಟಿಕ ಬಿಸಿ ಊಟ
• ವಾರದಲ್ಲಿ ೬ ದಿನ ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ ಅಥವಾ ಕಾಳುಗಳು
• ನಿಯಮಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮತ್ತು ಕಬ್ಬಿಣದ ಅಂಶವಿರುವ ಐಎಫ್‌ಎ ಮಾತ್ರೆಗಳು',
    '• ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಗರ್ಭಿಣಿಯರು ಮತ್ತು ೬ ತಿಂಗಳವರೆಗಿನ ಬಾಣಂತಿಯರು
• ಸ್ಥಳೀಯ ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ತಾಯಿ ಕಾರ್ಡ್ ಹೊಂದಿರುವವರು',
    '[{"step_number":1,"title":"ಅಂಗನವಾಡಿಯಲ್ಲಿ ನೋಂದಣಿ","description":"ಗರ್ಭಧಾರಣೆಯಾದ ತಕ್ಷಣ ಹತ್ತಿರದ ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಹೆಸರು ನೋಂದಾಯಿಸಿ."},{"step_number":2,"title":"ತಾಯಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ","description":"ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯಿಂದ ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ."},{"step_number":3,"title":"ದೈನಂದಿನ ಊಟ ಸ್ವೀಕರಿಸಿ","description":"ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಮಧ್ಯಾಹ್ನ ೧೨:೩೦ ರಿಂದ ೨:೦೦ ಗಂಟೆಯ ಒಳಗೆ ಬಿಸಿ ಊಟ ಸೇವಿಸಿ."}]'::jsonb,
    '[{"question":"ಮನೆಗೆ ಊಟ ತೆಗೆದುಕೊಂಡು ಹೋಗಬಹುದೇ?","answer":"ಗರ್ಭಿಣಿ ಮಹಿಳೆಯೇ ಪೌಷ್ಟಿಕ ಆಹಾರ ಸೇವಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಅಂಗನವಾಡಿಯಲ್ಲಿಯೇ ಊಟ ಮಾಡುವುದು ನಿಯಮ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '33333333-3333-4333-a333-333333333303';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('33333333-3333-4333-a333-333333333303', 'Gender Requirement', 'gender', 'eq', '"female"'::jsonb, 'Must be female applicant.', 'ಮಹಿಳೆಯಾಗಿರಬೇಕು.', true),
('33333333-3333-4333-a333-333333333303', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '33333333-3333-4333-a333-333333333303';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('33333333-3333-4333-a333-333333333303', 'Mother and Child Protection (Thayi) Card', 'ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ (ತಾಯಿ) ಕಾರ್ಡ್', 'thayi_card', true, 'Health & Family Welfare Dept Karnataka', '', '', ''),
('33333333-3333-4333-a333-333333333303', 'Aadhaar Card of Mother', 'ತಾಯಿಯ ಆಧಾರ್ ಕಾರ್ಡ್', 'aadhaar_card', true, 'UIDAI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '33333333-3333-4333-a333-333333333303';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('33333333-3333-4333-a333-333333333303', 'https://dwcd.karnataka.gov.in', 'official_portal', 'DWCD Karnataka Mathru Poorna Guidelines', '2026-10-11', 'Govt of Karnataka DWCD');

-- ------------------------------------------------------------------------------
-- 10. Yuva Nidhi Scheme (ಯುವನಿಧಿ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '44444444-4444-4444-a444-444444444401',
    'yuva-nidhi',
    'karnataka',
    'employment',
    'Skill Development, Entrepreneurship and Livelihood Dept, Govt of Karnataka',
    'financial_direct_transfer',
    '₹3,000 / month for unemployed Graduates; ₹1,500 / month for Diploma holders up to 24 months',
    'https://sevasindhugs.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-18T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '44444444-4444-4444-a444-444444444401',
    'en',
    'Yuva Nidhi Scheme',
    'Unemployment allowance of ₹3,000/mo for Graduates and ₹1,500/mo for Diploma holders in Karnataka.',
    'Yuva Nidhi is Karnataka''s youth empowerment guarantee providing a financial cushion to educated youth who have passed degree/diploma courses and have remained unemployed for 180 days after graduation.',
    '• ₹3,000 monthly allowance for degree holders
• ₹1,500 monthly allowance for diploma holders
• Paid up to 24 months or until gaining employment / self-employment
• Integrated skill training & placement drives via Kaushalya Karnataka',
    '• Graduated from a recognized university/college situated in Karnataka
• Must not have secured employment or self-employment after 180 days of graduation
• Must not be enrolled in higher education programs
• Domiciled in Karnataka for at least 6 years',
    '[{"step_number":1,"title":"Check Degree Verification","description":"Ensure degree data is updated on the National Academic Depository (NAD) / university portal."},{"step_number":2,"title":"Apply on Seva Sindhu","description":"Log in to Seva Sindhu Guarantee portal and authenticate with Aadhaar."},{"step_number":3,"title":"Self-Declaration of Unemployment","description":"Submit monthly online self-declaration confirming non-employment status."}]'::jsonb,
    '[{"question":"What if I get a job during the 24 months?","answer":"Beneficiaries must log into the portal and declare their employment status, upon which allowance stops without penalty."}]'::jsonb
), (
    '44444444-4444-4444-a444-444444444401',
    'kn',
    'ಯುವನಿಧಿ ಯೋಜನೆ',
    'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರಿಗೆ ಮಾಸಿಕ ₹೩,೦೦೦ ಹಾಗೂ ಡಿಪ್ಲೊಮಾ ಹೊಂದಿದವರಿಗೆ ₹೧,೫೦೦ ನಿರುದ್ಯೋಗ ಭತ್ಯೆ.',
    'ಯುವನಿಧಿ ಯೋಜನೆಯು ಕರ್ನಾಟಕದ ಸುಶಿಕ್ಷಿತ ನಿರುದ್ಯೋಗಿ ಯುವಜನರಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡಿ, ಅವರ ಉದ್ಯೋಗಾವಕಾಶ ಹೆಚ್ಚಿಸಲು ಜಾರಿಗೆ ತರಲಾದ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಯಾಗಿದೆ. ಪದವಿ ಮುಗಿಸಿ ೧೮೦ ದಿನಗಳವರೆಗೆ ಉದ್ಯೋಗ ಸಿಗದ ಯುವಕ-ಯುವತಿಯರಿಗೆ ೨ ವರ್ಷಗಳವರೆಗೆ ಭತ್ಯೆ ನೀಡಲಾಗುತ್ತದೆ.',
    '• ಪದವೀಧರರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹೩,೦೦೦ ಭತ್ಯೆ
• ಡಿಪ್ಲೊಮಾ ಪಾಸಾದವರಿಗೆ ತಿಂಗಳಿಗೆ ₹೧,೫೦೦ ಭತ್ಯೆ
• ಗರಿಷ್ಠ ೨೪ ತಿಂಗಳುಗಳವರೆಗೆ ಅಥವಾ ಉದ್ಯೋಗ ದೊರೆಯುವವರೆಗೆ ಡಿಬಿಟಿ ಮೂಲಕ ಜಮೆ
• ಕೌಶಲ್ಯ ಕರ್ನಾಟಕದ ವತಿಯಿಂದ ಉಚಿತ ಉದ್ಯೋಗ ತರಬೇತಿ',
    '• ಕರ್ನಾಟಕದ ಮಾನ್ಯತೆ ಪಡೆದ ವಿಶ್ವವಿದ್ಯಾಲಯ/ಕಾಲೇಜುಗಳಿಂದ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು
• ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾಗಿ ಕನಿಷ್ಠ ೧೮೦ ದಿನಗಳಾದರೂ ಉದ್ಯೋಗ ದೊರೆತಿರಬಾರದು
• ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ದಾಖಲಾಗಿರಬಾರದು
• ಕನಿಷ್ಠ ೬ ವರ್ಷ ಕರ್ನಾಟಕದಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡಿದ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರಬೇಕು',
    '[{"step_number":1,"title":"ಪದವಿ ದಾಖಲೆ ಖಚಿತತೆ","description":"ವಿಶ್ವವಿದ್ಯಾಲಯದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಡಿಜಿಟಲ್ ರೂಪದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."},{"step_number":2,"title":"ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ಅರ್ಜಿ","description":"ಸೇವಾ ಸಿಂಧು ಗ್ಯಾರಂಟಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಖಾತೆಯೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":3,"title":"ಮಾಸಿಕ ಸ್ವಯಂ ಘೋಷಣೆ","description":"ಪ್ರತಿ ತಿಂಗಳ ೨೫ನೇ ತಾರೀಖಿನ ಒಳಗೆ ನಿರುದ್ಯೋಗಿ ಎಂದು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸ್ವಯಂ ಘೋಷಣೆ ಸಲ್ಲಿಸಬೇಕು."}]'::jsonb,
    '[{"question":"ಉದ್ಯೋಗ ಸಿಕ್ಕರೆ ಏನು ಮಾಡಬೇಕು?","answer":"ಉದ್ಯೋಗ ದೊರೆತ ತಕ್ಷಣ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವಿವರ ದಾಖಲಿಸಬೇಕು, ನಂತರ ಭತ್ಯೆ ಪಾವತಿ ನಿಲ್ಲುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '44444444-4444-4444-a444-444444444401';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('44444444-4444-4444-a444-444444444401', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must have studied/resided in Karnataka for at least 6 years.', 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕನಿಷ್ಠ ೬ ವರ್ಷ ನೆಲೆಸಿರಬೇಕು.', true),
('44444444-4444-4444-a444-444444444401', 'Unemployed Status', 'occupation', 'neq', '"Employed"'::jsonb, 'Must not be employed in government or private sectors.', 'ಸರ್ಕಾರಿ ಅಥವಾ ಖಾಸಗಿ ಉದ್ಯೋಗದಲ್ಲಿರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '44444444-4444-4444-a444-444444444401';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('44444444-4444-4444-a444-444444444401', 'Degree / Diploma Marks Cards & Convocation Certificate', 'ಪದವಿ / ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ', 'degree_certificate', true, 'Recognized University / DTE Karnataka', '', '', ''),
('44444444-4444-4444-a444-444444444401', 'Aadhaar Seeded Active Bank Account', 'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'aadhaar_bank', true, 'Bank / NPCI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '44444444-4444-4444-a444-444444444401';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('44444444-4444-4444-a444-444444444401', 'https://sevasindhugs.karnataka.gov.in', 'official_portal', 'Seva Sindhu Yuva Nidhi Desk', '2026-10-18', 'Govt of Karnataka');

-- ------------------------------------------------------------------------------
-- 11. PM Vishwakarma Yojana (ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '44444444-4444-4444-a444-444444444402',
    'pm-vishwakarma',
    'central',
    'employment',
    'Ministry of Micro, Small and Medium Enterprises (MSME), Govt of India',
    'subsidy',
    '₹15,000 modern toolkit incentive + ₹500/day training stipend + up to ₹3 Lakh collateral-free loan at 5% interest',
    'https://pmvishwakarma.gov.in',
    'online',
    true,
    'published',
    '2026-10-22T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '44444444-4444-4444-a444-444444444402',
    'en',
    'PM Vishwakarma Yojana',
    'End-to-end holistic support for traditional artisans and craftspeople across 18 family-based trades.',
    'PM Vishwakarma provides comprehensive institutional recognition, skill upgradation (5-7 days basic and 15 days advanced with ₹500/day stipend), ₹15,000 e-voucher toolkit grant, and collateral-free enterprise credit (Tranche 1: ₹1 Lakh, Tranche 2: ₹2 Lakh at 5% interest rate with 8% subvention by Central Govt).',
    '• PM Vishwakarma Certificate & Identity Card
• Free 5-day skill verification with ₹500/day stipend
• ₹15,000 e-voucher grant for modern toolkits
• Up to ₹3 Lakh collateral-free loan at 5% concessional interest rate
• National marketing and e-commerce linkage support',
    '• An artisan or craftsperson working with hands and tools in one of the 18 notified traditional trades (Carpenters, Blacksmiths, Potters, Sculptors, Cobblers, Masons, Tailors, etc.)
• Minimum age 18 years on date of application
• Must not have availed PMEGP or PM Mudra loans in the last 5 years
• Limited to one member per family',
    '[{"step_number":1,"title":"CSC Biometric Registration","description":"Visit any Common Service Center (CSC) with Aadhaar and bank details for biometric verification."},{"step_number":2,"title":"Three-Stage Verification","description":"Application is verified by Gram Panchayat / Urban Local Body, District Implementation Committee (DIC), and Screening Committee."},{"step_number":3,"title":"Basic Skill Training","description":"Complete 5-day skill training at accredited training center and receive ₹500/day allowance."},{"step_number":4,"title":"Toolkit & Loan Credit","description":"Receive ₹15,000 digital toolkit voucher and access to Tranche-1 loan of ₹1,00,000."}]'::jsonb,
    '[{"question":"Which trades are covered under PM Vishwakarma?","answer":"18 traditional trades including Carpenter, Boat Maker, Blacksmith, Hammer & Tool Maker, Locksmith, Goldsmith, Potter, Sculptor, Cobbler, Mason, Basket/Mat/Broom Maker, Doll Maker, Barber, Garland Maker, Washerman, Tailor, and Fishing Net Maker."}]'::jsonb
), (
    '44444444-4444-4444-a444-444444444402',
    'kn',
    'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ',
    '೧೮ ಸಾಂಪ್ರದಾಯಿಕ ಕುಲಕಸುಬುದಾರರಿಗೆ ₹೧೫,೦೦೦ ಆಧುನಿಕ ಟೂಲ್‌ಕಿಟ್ ಅನುದಾನ ಹಾಗೂ ೫% ಬಡ್ಡಿದರದಲ್ಲಿ ₹೩ ಲಕ್ಷದವರೆಗೆ ಸಾಲ.',
    'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆಯು ಬಡಗಿ, ಕಮ್ಮಾರ, ಕುಂಬಾರ, ಶಿಲ್ಪಿ, ಕ್ಷೌರಿಕ, ಮಡಿವಾಳ ಹಾಗೂ ಟೈಲರ್ ಸೇರಿದಂತೆ ೧೮ ಬಗೆಯ ಕುಲಕಸುಬು ಮಾಡುವ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಮನ್ನಣೆ, ಆಧುನಿಕ ತರಬೇತಿ, ದಿನಕ್ಕೆ ₹೫೦೦ ಭತ್ಯೆ, ₹೧೫,೦೦೦ ಟೂಲ್‌ಕಿಟ್ ವೋಚರ್ ಹಾಗೂ ಯಾವುದೇ ಶ್ಯೂರಿಟಿ ಇಲ್ಲದೆ ಅತ್ಯಂತ ಕಡಿಮೆ ಬಡ್ಡಿಗೆ (೫%) ಸಾಲ ಒದಗಿಸುತ್ತದೆ.',
    '• ಅಧಿಕೃತ ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಪ್ರಮಾಣಪತ್ರ ಹಾಗೂ ಡಿಜಿಟಲ್ ಗುರುತಿನ ಚೀಟಿ
• ೫ ದಿನಗಳ ಉಚಿತ ತರಬೇತಿ ಹಾಗೂ ದಿನಕ್ಕೆ ₹೫೦೦ ಸ್ಟೈಫಂಡ್
• ಸುಧಾರಿತ ಸಲಕರಣೆಗಳನ್ನು ಕೊಳ್ಳಲು ₹೧೫,೦೦೦ ಉಚಿತ ಇ-ವೋಚರ್
• ಮೊದಲ ಹಂತದಲ್ಲಿ ₹೧ ಲಕ್ಷ, ಎರಡನೇ ಹಂತದಲ್ಲಿ ₹೨ ಲಕ್ಷದವರೆಗೆ ಜಾಮೀನು ರಹಿತ ೫% ರಿಯಾಯಿತಿ ಸಾಲ',
    '• ೧೮ ಸಾಂಪ್ರದಾಯಿಕ ಕಸುಬುಗಳಲ್ಲಿ ಸ್ವತಃ ಕೈಯಿಂದ ಕೆಲಸ ಮಾಡುವ ಕುಶಲಕರ್ಮಿಗಳು
• ವಯಸ್ಸು ಕನಿಷ್ಠ ೧೮ ವರ್ಷ ತುಂಬಿರಬೇಕು
• ಕುಟುಂಬದಲ್ಲಿ ಒಬ್ಬರಿಗೆ ಮಾತ್ರ ಯೋಜನೆ ಅನ್ವಯ
• ಕಳೆದ ೫ ವರ್ಷಗಳಲ್ಲಿ ಪಿಎಂಇಜಿಪಿ ಅಥವಾ ಮುದ್ರಾ ಸಾಲ ಪಡೆದಿರಬಾರದು',
    '[{"step_number":1,"title":"ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರದಲ್ಲಿ ನೋಂದಣಿ","description":"ಹತ್ತಿರದ ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ (CSC) ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಉಚಿತವಾಗಿ ನೋಂದಾಯಿಸಿ."},{"step_number":2,"title":"ಪಂಚಾಯಿತಿ ಮಟ್ಟದ ಪರಿಶೀಲನೆ","description":"ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಅಧ್ಯಕ್ಷರು ಅಥವಾ ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ಕಸುಬುದಾರರ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತವೆ."},{"step_number":3,"title":"ಕೌಶಲ್ಯ ತರಬೇತಿ","description":"೫ ದಿನಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿಯಲ್ಲಿ ಭಾಗವಹಿಸಿ ದಿನಕ್ಕೆ ₹೫೦೦ ಭತ್ಯೆ ಪಡೆಯಿರಿ."},{"step_number":4,"title":"ಟೂಲ್‌ಕಿಟ್ & ಸಾಲ ಸೌಲಭ್ಯ","description":"₹೧೫,೦೦೦ ಟೂಲ್‌ಕಿಟ್ ವೋಚರ್ ಬಳಸಿ ಆಧುನಿಕ ಉಪಕರಣಗಳನ್ನು ಖರೀದಿಸಿ ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."}]'::jsonb,
    '[{"question":"ಯಾವ ಕಸುಬುದಾರರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು?","answer":"ಬಡಗಿ, ಕಮ್ಮಾರ, ಬಂಗಾರದ ಕೆಲಸ ಮಾಡುವವರು, ಕುಂಬಾರ, ಚಮ್ಮಾರ, ಕಲ್ಲುಕುಟಿಗ, ಮೇಕಪ್-ಕ್ಷೌರಿಕ, ಟೈಲರ್, ದೋಣಿ ತಯಾರಕರು, ಮೇಸ್ತ್ರಿ ಸೇರಿದಂತೆ ೧೮ ವೃತ್ತಿಪರರು ಅರ್ಹರು."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '44444444-4444-4444-a444-444444444402';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('44444444-4444-4444-a444-444444444402', 'Minimum Age', 'age', 'gte', '18'::jsonb, 'Must be at least 18 years of age.', 'ಕನಿಷ್ಠ ೧೮ ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '44444444-4444-4444-a444-444444444402';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('44444444-4444-4444-a444-444444444402', 'Aadhaar Card linked to Mobile', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'aadhaar_card', true, 'UIDAI', '', '', ''),
('44444444-4444-4444-a444-444444444402', 'Bank Account Passbook / Cancelled Cheque', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'bank_passbook', true, 'Scheduled Bank', '', '', ''),
('44444444-4444-4444-a444-444444444402', 'Ration Card / Family Declaration', 'ಪಡಿತರ ಚೀಟಿ', 'ration_card', true, 'Food & Civil Supplies Dept', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '44444444-4444-4444-a444-444444444402';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('44444444-4444-4444-a444-444444444402', 'https://pmvishwakarma.gov.in', 'official_portal', 'PM Vishwakarma Central Portal', '2026-10-22', 'Ministry of MSME GOI');

-- ------------------------------------------------------------------------------
-- 12. Karnataka Udyogini Scheme for Women Entrepreneurs (ಕರ್ನಾಟಕ ಉದ್ಯೋಗಿನಿ ಯೋಜನೆ (ಮಹಿಳಾ ಉದ್ಯಮಶೀಲತೆ)) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '44444444-4444-4444-a444-444444444403',
    'karnataka-udyogini',
    'karnataka',
    'employment',
    'Karnataka State Women''s Development Corporation (KSWDC), Govt of Karnataka',
    'subsidy',
    'Up to 30% capital subsidy (up to ₹90,000 to ₹1,50,000) on micro-enterprise business loans up to ₹3,00,000',
    'https://kswdc.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-08T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '44444444-4444-4444-a444-444444444403',
    'en',
    'Karnataka Udyogini Scheme for Women Entrepreneurs',
    'Subsidized bank business loans of up to ₹3 Lakh for women starting small businesses and cottage industries.',
    'The Udyogini Scheme assists aspiring women entrepreneurs in Karnataka to set up self-employment ventures in small trades, tailoring, bakeries, grocery stores, beauty parlors, and handicraft units. The corporation provides up to 30% capital subsidy directly to the lending bank.',
    '• Loan assistance up to ₹3,00,000 from public and regional rural banks
• 30% back-ended capital subsidy (up to ₹90,000 for General/OBC; 50% up to ₹1,50,000 for SC/ST)
• No collateral security required for small loan tranches
• EDP entrepreneurship training provided prior to sanction',
    '• Woman resident of Karnataka aged between 18 and 55 years
• Annual family income must be ≤ ₹1,50,000 for General and OBC categories; no income limit for SC/ST
• Must not be a defaulter with any commercial or cooperative financial institution',
    '[{"step_number":1,"title":"Prepare Project Profile","description":"Prepare a simple business proposal indicating required machinery, stock, and working capital."},{"step_number":2,"title":"Apply on Seva Sindhu","description":"Submit Udyogini application online with project quotation and caste/income certificates."},{"step_number":3,"title":"District Committee Interview","description":"Attend the district selection committee interview chaired by the Deputy Director of Women & Child Development."},{"step_number":4,"title":"Bank Loan Sanction & Subsidy","description":"Bank sanctions loan and KSWDC releases the subsidy directly to the loan account."}]'::jsonb,
    '[{"question":"What businesses can be started under Udyogini?","answer":"Over 88 small business activities including tailoring, catering, provisional stores, dairy farming, beauty clinics, agarbatti making, and cloth retail."}]'::jsonb
), (
    '44444444-4444-4444-a444-444444444403',
    'kn',
    'ಕರ್ನಾಟಕ ಉದ್ಯೋಗಿನಿ ಯೋಜನೆ (ಮಹಿಳಾ ಉದ್ಯಮಶೀಲತೆ)',
    'ಸ್ವಯಂ ಉದ್ಯೋಗ ಆರಂಭಿಸುವ ಮಹಿಳೆಯರಿಗೆ ₹೩ ಲಕ್ಷದವರೆಗೆ ಸಾಲ ಮತ್ತು ೩೦% ರಿಂದ ೫೦% ವರೆಗೆ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ.',
    'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಮಹಿಳಾ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಉದ್ಯೋಗಿನಿ ಯೋಜನೆಯು ಮಹಿಳೆಯರು ಸ್ವಂತ ಉದ್ಯಮ, ಟೈಲರಿಂಗ್, ಬ್ಯೂಟಿ ಪಾರ್ಲರ್, ಬೇಕರಿ, ದಿನಸಿ ಅಂಗಡಿ ಅಥವಾ ಸಣ್ಣ ವ್ಯಾಪಾರ ಆರಂಭಿಸಲು ಬ್ಯಾಂಕ್ ಸಾಲ ಮತ್ತು ಗರಿಷ್ಠ ₹೧.೫ ಲಕ್ಷದವರೆಗೆ ಸಬ್ಸಿಡಿ ಒದಗಿಸುತ್ತದೆ.',
    '• ₹೩,೦೦,೦೦೦ ವರೆಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಸೌಲಭ್ಯ
• ಸಾಮಾನ್ಯ ಮತ್ತು ಒಬಿಸಿ ಮಹಿಳೆಯರಿಗೆ ೩೦% (ಗರಿಷ್ಠ ₹೯೦,೦೦೦) ಸಬ್ಸಿಡಿ
• ಎಸ್‌ಸಿ ಮತ್ತು ಎಸ್‌ಟಿ ಮಹಿಳೆಯರಿಗೆ ೫೦% (ಗರಿಷ್ಠ ₹೧,೫೦,೦೦೦) ಸಬ್ಸಿಡಿ
• ನಿಗಮದಿಂದ ಉಚಿತ ಉದ್ಯಮಶೀಲತಾ ತರಬೇತಿ (EDP)',
    '• ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆಯಾಗಿರಬೇಕು (ವಯಸ್ಸು ೧೮ ರಿಂದ ೫೫ ವರ್ಷ)
• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಸಾಮಾನ್ಯ/ಒಬಿಸಿ ವರ್ಗಕ್ಕೆ ₹೧.೫ ಲಕ್ಷ ಮೀರಿರಬಾರದು (ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿಗೆ ಆದಾಯ ಮಿತಿಯಿಲ್ಲ)
• ಯಾವುದೇ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಸುಸ್ತಿದಾರರಾಗಿರಬಾರದು',
    '[{"step_number":1,"title":"ಯೋಜನಾ ವರದಿ ಸಿದ್ಧತೆ","description":"ನೀವು ಆರಂಭಿಸಲಿರುವ ವ್ಯಾಪಾರದ ಪ್ರಾಜೆಕ್ಟ್ ರಿಪೋರ್ಟ್ ಹಾಗೂ ಕೊಟೇಶನ್ ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":2,"title":"ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ಅರ್ಜಿ","description":"ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಜಾತಿ, ಆದಾಯ ಮತ್ತು ವ್ಯಾಪಾರದ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":3,"title":"ಜಿಲ್ಲಾ ಸಮಿತಿ ಸಂದರ್ಶನ","description":"ಮಹಿಳಾ ಅಭಿವೃದ್ಧಿ ನಿಗಮದ ಜಿಲ್ಲಾ ಸಮಿತಿ ನಡೆಸುವ ಸಂದರ್ಶನಕ್ಕೆ ಹಾಜರಾಗಿ."},{"step_number":4,"title":"ಬ್ಯಾಂಕ್ ಸಾಲ ಮಂಜೂರು","description":"ಬ್ಯಾಂಕ್ ಸಾಲ ಮಂಜೂರು ಮಾಡಿದ ನಂತರ ಸರ್ಕಾರದ ಸಬ್ಸಿಡಿ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಯಾವ ವ್ಯಾಪಾರಗಳಿಗೆ ಸಾಲ ಸಿಗುತ್ತದೆ?","answer":"ಟೈಲರಿಂಗ್, ಬ್ಯೂಟಿ ಪಾರ್ಲರ್, ಬೇಕರಿ, ಮೆಡಿಕಲ್ ಶಾಪ್, ಹೈನುಗಾರಿಕೆ, ದಿನಸಿ ಅಂಗಡಿ ಸೇರಿದಂತೆ ೮೮ ಬಗೆಯ ಉದ್ಯಮಗಳಿಗೆ ಸಾಲ ಲಭ್ಯವಿದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '44444444-4444-4444-a444-444444444403';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('44444444-4444-4444-a444-444444444403', 'Gender Requirement', 'gender', 'eq', '"female"'::jsonb, 'Must be female applicant.', 'ಮಹಿಳೆಯಾಗಿರಬೇಕು.', true),
('44444444-4444-4444-a444-444444444403', 'Age Range', 'age', 'gte', '18'::jsonb, 'Must be between 18 and 55 years of age.', '೧೮ ರಿಂದ ೫೫ ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು.', true),
('44444444-4444-4444-a444-444444444403', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('44444444-4444-4444-a444-444444444403', 'Income Limit', 'annual_income', 'lte', '150000'::jsonb, 'Annual family income must not exceed ₹1,50,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೫೦,೦೦೦ ಮೀರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '44444444-4444-4444-a444-444444444403';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('44444444-4444-4444-a444-444444444403', 'Project Proposal Quotation', 'ಉದ್ದೇಶಿತ ಉದ್ಯಮದ ಪ್ರಾಜೆಕ್ಟ್ ರಿಪೋರ್ಟ್ & ಕೊಟೇಶನ್', 'project_report', true, 'Applicant / Equipment Vendor', '', '', ''),
('44444444-4444-4444-a444-444444444403', 'Nadakacheri Caste & Income Certificate (RD)', 'ನಾಡಕಚೇರಿ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'income_caste_cert', true, 'Revenue Dept Karnataka', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '44444444-4444-4444-a444-444444444403';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('44444444-4444-4444-a444-444444444403', 'https://kswdc.karnataka.gov.in', 'official_portal', 'Karnataka State Women Development Corporation', '2026-10-08', 'KSWDC Govt of Karnataka');

-- ------------------------------------------------------------------------------
-- 13. Ayushman Bharat – Arogya Karnataka (AB-ArK) (ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ (AB-ArK)) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '55555555-5555-4555-a555-555555555501',
    'ayushman-bharat-arogya-karnataka',
    'central',
    'healthcare',
    'National Health Authority (GoI) & Suvarna Arogya Suraksha Trust (Karnataka)',
    'insurance',
    '₹5,00,000 per family per year cashless treatment for secondary and tertiary healthcare',
    'https://arogya.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-16T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '55555555-5555-4555-a555-555555555501',
    'en',
    'Ayushman Bharat – Arogya Karnataka (AB-ArK)',
    'Annual cashless health cover of up to ₹5,00,000 for BPL families across thousands of empaneled hospitals.',
    'AB-ArK is the co-branded universal health assurance initiative integrating PM-JAY and Karnataka''s Arogya Karnataka. It provides free, cashless coverage for 1,650+ surgical and medical procedures in government and empaneled private hospitals.',
    '• ₹5,00,000 per year per family for BPL / AAY cardholders (Eligible Category)
• 30% co-payment coverage up to ₹1.5 Lakh for APL cardholders (General Category)
• Over 1,650 medical packages covering oncology, cardiology, and neurosurgery
• Cashless admissions, medicines, ICU, and diagnostics covered',
    '• Possessing valid Karnataka Ration Card (BPL, AAY, or APL)
• Aadhaar card linked with family ID
• Resident of Karnataka',
    '[{"step_number":1,"title":"Visit Public Health Center","description":"Visit any Taluk Hospital or District Hospital or Ayushman Bharat Arogya Mandir."},{"step_number":2,"title":"Generate Ayushman Card","description":"Present Ration Card and Aadhaar at the Arogya Mitra counter to generate your co-branded Ayushman AB-ArK PVC card."},{"step_number":3,"title":"Referral & Treatment","description":"Obtain referral for empaneled private hospital treatment or directly access emergency healthcare."}]'::jsonb,
    '[{"question":"Is referral letter always required for private hospitals?","answer":"In medical emergencies (heart attack, trauma, acute distress), no referral is needed and patient can walk into any empaneled hospital directly."}]'::jsonb
), (
    '55555555-5555-4555-a555-555555555501',
    'kn',
    'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ (AB-ArK)',
    'ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹೫ ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ.',
    'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಯೋಜನೆಯು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳ ಸಹಭಾಗಿತ್ವದ ಮಹತ್ವಾಕಾಂಕ್ಷಿ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆಯಾಗಿದ್ದು, ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ೧,೬೫೦ಕ್ಕೂ ಹೆಚ್ಚು ರೋಗಗಳಿಗೆ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ ಒದಗಿಸುತ್ತದೆ.',
    '• ಬಿಪಿಎಲ್ ಮತ್ತು ಅಂತ್ಯೋದಯ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ
• ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ೩೦% ರಿಯಾಯಿತಿ ದರದಲ್ಲಿ (₹೧.೫ ಲಕ್ಷದವರೆಗೆ) ಚಿಕಿತ್ಸೆ
• ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಔಷಧಿ, ಐಸಿಯು ಮತ್ತು ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಗಳು ಸಂಪೂರ್ಣ ಉಚಿತ
• ರಾಜ್ಯದ ನೂರಾರು ಖಾಸಗಿ ಮತ್ತು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಅನ್ವಯ',
    '• ಕರ್ನಾಟಕದ ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಪಡಿತರ ಚೀಟಿ (BPL/AAY/APL) ಹೊಂದಿರಬೇಕು
• ಆಧಾರ್ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು
• ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು',
    '[{"step_number":1,"title":"ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ","description":"ಸರ್ಕಾರಿ ತಾಲೂಕು ಆಸ್ಪತ್ರೆ, ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಸುವರ್ಣ ಆರೋಗ್ಯ ಮಿತ್ರ ಕೌಂಟರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ."},{"step_number":2,"title":"ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ","description":"ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಆಧಾರ್ ನೀಡಿ ಸ್ಥಳದಲ್ಲೇ ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ."},{"step_number":3,"title":"ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ","description":"ದಾಖಲಾದ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಯಾವುದೇ ಹಣ ನೀಡದೆ ನಗದು ರಹಿತವಾಗಿ ಗುಣಮಟ್ಟದ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ."}]'::jsonb,
    '[{"question":"ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ರೆಫರಲ್ ಬೇಕೇ?","answer":"ತುರ್ತು ಚಿಕಿತ್ಸೆಗೆ (ಹೃದಯಾಘಾತ, ಅಪಘಾತ ಇತ್ಯಾದಿ) ಯಾವುದೇ ರೆಫರಲ್ ಅಗತ್ಯವಿಲ್ಲದೆ ನೇರವಾಗಿ ಖಾಸಗಿ ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗೆ ದಾಖಲಾಗಬಹುದು."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '55555555-5555-4555-a555-555555555501';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('55555555-5555-4555-a555-555555555501', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('55555555-5555-4555-a555-555555555501', 'Ration Card Requirement', 'ration_card_type', 'in', '["AAY","BPL","APL"]'::jsonb, 'Must possess valid Karnataka Ration Card.', 'ಕರ್ನಾಟಕದ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '55555555-5555-4555-a555-555555555501';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('55555555-5555-4555-a555-555555555501', 'Karnataka Ration Card (BPL/AAY/APL)', 'ಪಡಿತರ ಚೀಟಿ (BPL/AAY/APL)', 'ration_card', true, 'Food & Civil Supplies Dept', '', '', ''),
('55555555-5555-4555-a555-555555555501', 'Aadhaar Card of all family members', 'ಕುಟುಂಬದ ಎಲ್ಲರ ಆಧಾರ್ ಕಾರ್ಡ್', 'aadhaar_card', true, 'UIDAI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '55555555-5555-4555-a555-555555555501';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('55555555-5555-4555-a555-555555555501', 'https://arogya.karnataka.gov.in', 'official_portal', 'Suvarna Arogya Suraksha Trust Karnataka', '2026-10-16', 'Health Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 14. Yeshasvini Cooperative Health Insurance Scheme (ಯಶಸ್ವಿನಿ ಸಹಕಾರ ಆರೋಗ್ಯ ರಕ್ಷಣಾ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '55555555-5555-4555-a555-555555555502',
    'yeshasvini',
    'karnataka',
    'healthcare',
    'Department of Cooperation, Govt of Karnataka',
    'insurance',
    'Up to ₹5,00,000 cashless cover per family per year for surgical procedures',
    'https://yeshasvini.karnataka.gov.in',
    'hybrid',
    true,
    'published',
    '2026-10-19T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '55555555-5555-4555-a555-555555555502',
    'en',
    'Yeshasvini Cooperative Health Insurance Scheme',
    'Subsidized health insurance for members of rural and urban cooperative societies in Karnataka.',
    'Yeshasvini is Karnataka''s historic cooperative healthcare scheme, revived to provide cashless surgical and medical treatment covering 1,650+ procedures for members of rural and urban cooperative societies and their families for a nominal annual member contribution.',
    '• Cashless surgical cover up to ₹5 Lakh per family per annum
• Low member contribution: ₹500/year (Rural) and ₹1,000/year (Urban) per family
• Covers cardiac, orthopedic, neurological, and pediatric surgeries
• Network of 700+ private and trust hospitals across Karnataka',
    '• Must be a member of any registered Cooperative Society in Karnataka for at least 3 months
• Rural and urban cooperative society members and their immediate family members
• No upper age limit for membership coverage',
    '[{"step_number":1,"title":"Visit Cooperative Society","description":"Approach your primary agricultural credit cooperative society (PACS), milk union, or urban bank."},{"step_number":2,"title":"Pay Annual Contribution","description":"Submit family details and pay the prescribed annual fee (₹500 for rural, ₹1,000 for urban family)."},{"step_number":3,"title":"Obtain Yeshasvini UHID Card","description":"Receive your unique Yeshasvini digital healthcare card for cashless admission at network hospitals."}]'::jsonb,
    '[{"question":"Can dairy cooperative (KMF milk producers) members join?","answer":"Yes, members of dairy cooperative societies are actively covered under the rural category."}]'::jsonb
), (
    '55555555-5555-4555-a555-555555555502',
    'kn',
    'ಯಶಸ್ವಿನಿ ಸಹಕಾರ ಆರೋಗ್ಯ ರಕ್ಷಣಾ ಯೋಜನೆ',
    'ಕರ್ನಾಟಕದ ಸಹಕಾರಿ ಸಂಘಗಳ ಸದಸ್ಯರು ಮತ್ತು ಅವರ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹೫ ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.',
    'ಯಶಸ್ವಿನಿ ಯೋಜನೆಯು ರಾಜ್ಯದ ಗ್ರಾಮೀಣ ಹಾಗೂ ನಗರ ಸಹಕಾರ ಸಂಘಗಳ, ಹಾಲು ಉತ್ಪಾದಕರ ಸಂಘಗಳ ಸದಸ್ಯರಿಗೆ ಕಡಿಮೆ ವಾರ್ಷಿಕ ವಂತಿಕೆಯಲ್ಲಿ ಅತ್ಯುನ್ನತ ಗುಣಮಟ್ಟದ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯ ಕಲ್ಪಿಸುವ ಸಹಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆಯಾಗಿದೆ.',
    '• ವಾರ್ಷಿಕ ₹೫,೦೦,೦೦೦ ವರೆಗೆ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ರಕ್ಷಣೆ
• ಅತೀ ಕಡಿಮೆ ವಂತಿಕೆ: ಗ್ರಾಮೀಣ ಕುಟುಂಬಕ್ಕೆ ₹೫೦೦/ವರ್ಷ; ನಗರ ಕುಟುಂಬಕ್ಕೆ ₹೧,೦೦೦/ವರ್ಷ
• ಹೃದಯ, ಮೂಳೆ, ಕಣ್ಣು, ನರರೋಗ ಹಾಗೂ ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು ಉಚಿತ
• ರಾಜ್ಯದ ೭೦೦ಕ್ಕೂ ಹೆಚ್ಚು ಪ್ರಮುಖ ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಅನ್ವಯ',
    '• ಕರ್ನಾಟಕದ ಯಾವುದೇ ನೋಂದಾಯಿತ ಸಹಕಾರ ಸಂಘದಲ್ಲಿ ಕನಿಷ್ಠ ೩ ತಿಂಗಳಿಂದ ಸದಸ್ಯರಾಗಿರಬೇಕು
• ಸಹಕಾರಿ ಸದಸ್ಯರು ಮತ್ತು ಅವರ ಪತಿ/ಪತ್ನಿ, ಮಕ್ಕಳು ಹಾಗೂ ಅವಲಂಬಿತ ಪೋಷಕರು
• ಯಾವುದೇ ಗರಿಷ್ಠ ವಯೋಮಿತಿಯಿಲ್ಲ',
    '[{"step_number":1,"title":"ಸಹಕಾರ ಸಂಘಕ್ಕೆ ಭೇಟಿ","description":"ನೀವು ಸದಸ್ಯರಾಗಿರುವ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ (PACS) ಅಥವಾ ಹಾಲು ಒಕ್ಕೂಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ."},{"step_number":2,"title":"ವಾರ್ಷಿಕ ಶುಲ್ಕ ಪಾವತಿ","description":"ಕುಟುಂಬದ ಸದಸ್ಯರ ಆಧಾರ್ ವಿವರ ನೀಡಿ ವಾರ್ಷಿಕ ವಂತಿಕೆ ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ."},{"step_number":3,"title":"ಯಶಸ್ವಿನಿ ಕಾರ್ಡ್ ಸ್ವೀಕರಿಸಿ","description":"ಯುನಿಕ್ ಯಶಸ್ವಿನಿ ಹೆಲ್ತ್ ಕಾರ್ಡ್ ಪಡೆದು ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ."}]'::jsonb,
    '[{"question":"ಹಾಲು ಉತ್ಪಾದಕರ ಸಂಘದ ಸದಸ್ಯರು ಅರ್ಹರೇ?","answer":"ಹೌದು, ಕೆಎಂಎಫ್ ಹಾಲು ಉತ್ಪಾದಕ ಸಂಘಗಳ ಸದಸ್ಯರು ಗ್ರಾಮೀಣ ದರದಲ್ಲಿ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದು."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '55555555-5555-4555-a555-555555555502';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('55555555-5555-4555-a555-555555555502', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '55555555-5555-4555-a555-555555555502';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('55555555-5555-4555-a555-555555555502', 'Cooperative Society Membership Certificate / Passbook', 'ಸಹಕಾರ ಸಂಘದ ಸದಸ್ಯತ್ವ ಪ್ರಮಾಣಪತ್ರ / ಪಾಸ್‌ಬುಕ್', 'coop_cert', true, 'Registered Cooperative Society / Milk Union', '', '', ''),
('55555555-5555-4555-a555-555555555502', 'Aadhaar Card of all family members', 'ಕುಟುಂಬದ ಎಲ್ಲರ ಆಧಾರ್ ಕಾರ್ಡ್', 'aadhaar_card', true, 'UIDAI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '55555555-5555-4555-a555-555555555502';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('55555555-5555-4555-a555-555555555502', 'https://yeshasvini.karnataka.gov.in', 'official_portal', 'Yeshasvini Health Care Trust Portal', '2026-10-19', 'Cooperation Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 15. Janani Suraksha Yojana (JSY) (ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆ (JSY)) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '55555555-5555-4555-a555-555555555503',
    'janani-suraksha',
    'central',
    'healthcare',
    'Ministry of Health and Family Welfare, Govt of India',
    'financial_direct_transfer',
    '₹1,400 (Rural) / ₹1,000 (Urban) direct cash assistance for institutional delivery + free transport',
    'https://nhm.gov.in',
    'offline',
    true,
    'published',
    '2026-10-09T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '55555555-5555-4555-a555-555555555503',
    'en',
    'Janani Suraksha Yojana (JSY)',
    'Direct financial incentive to promote institutional delivery among pregnant women in government health centers.',
    'Janani Suraksha Yojana (JSY) under the National Health Mission is a safe motherhood intervention providing direct financial assistance to pregnant women delivering in public health facilities (PHC, CHC, Taluk/District Hospitals) to drastically reduce maternal and neo-natal mortality.',
    '• ₹1,400 cash assistance for rural mothers delivering in government hospitals
• ₹1,000 cash assistance for urban mothers
• Free 108/102 ambulance transport for delivery and discharge
• Zero user fees for medicines, consumables, and blood transfusions under JSSK',
    '• All pregnant women delivering in government health facilities or accredited private hospitals
• Enrolled in Mother & Child Tracking System
• No age limit or limit on number of children for SC/ST mothers',
    '[{"step_number":1,"title":"Antenatal Registration","description":"Register with local ASHA or ANM worker during the first trimester."},{"step_number":2,"title":"Institutional Delivery","description":"Deliver baby at a government PHC, CHC, Taluk Hospital, or District Hospital."},{"step_number":3,"title":"Discharge Direct Payment","description":"Receive cash incentive credited directly to bank account at time of hospital discharge."}]'::jsonb,
    '[{"question":"Is BPL card required for SC/ST pregnant women?","answer":"No, SC and ST women receive the cash benefit in all public facilities irrespective of their BPL/APL status."}]'::jsonb
), (
    '55555555-5555-4555-a555-555555555503',
    'kn',
    'ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆ (JSY)',
    'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಳ್ಳುವ ಬಾಣಂತಿಯರಿಗೆ ₹೧,೪೦೦ ನೇರ ನಗದು ಆರ್ಥಿಕ ಸಹಾಯ.',
    'ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆಯು ತಾಯಿ ಮತ್ತು ನವಜಾತ ಶಿಶು ಮರಣ ಪ್ರಮಾಣವನ್ನು ತಗ್ಗಿಸಲು, ಗರ್ಭಿಣಿಯರು ಮನೆಯ ಬದಲಿಗೆ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಳ್ಳುವುದನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುವ ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಯೋಜನೆಯಾಗಿದೆ.',
    '• ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ಬಾಣಂತಿಯರಿಗೆ ₹೧,೪೦೦ ನೇರ ನಗದು ನೆರವು
• ನಗರ ಪ್ರದೇಶದ ಬಾಣಂತಿಯರಿಗೆ ₹೧,೦೦೦ ನೇರ ನಗದು ನೆರವು
• ಉಚಿತ ಆಂಬ್ಯುಲೆನ್ಸ್ (೧೦೮/೧೦೨) ಸಾರಿಗೆ ಸೌಲಭ್ಯ
• ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆ, ಔಷಧ, ಊಟ ಸಂಪೂರ್ಣ ಉಚಿತ',
    '• ಸರ್ಕಾರಿ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ, ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಅಥವಾ ತಾಲೂಕು ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಂಡ ಬಾಣಂತಿಯರು
• ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ ಕಾರ್ಡ್ ಹೊಂದಿರುವವರು',
    '[{"step_number":1,"title":"ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯ ಬಳಿ ನೋಂದಣಿ","description":"ಗರ್ಭಿಣಿಯಾದ ಮೊದಲ ೩ ತಿಂಗಳಲ್ಲಿ ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಬಳಿ ಹೆಸರು ನೋಂದಾಯಿಸಿ ತಾಯಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ."},{"step_number":2,"title":"ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹೆರಿಗೆ","description":"ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ದಾಖಲಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಹೆರಿಗೆ ಮಾಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":3,"title":"ಖಾತೆಗೆ ಪ್ರೋತ್ಸಾಹಧನ","description":"ಆಸ್ಪತ್ರೆಯಿಂದ ಡಿಸ್ಚಾರ್ಜ್ ಆಗುವ ಸಮಯದಲ್ಲಿ ಪ್ರೋತ್ಸಾಹಧನ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಮಹಿಳೆಯರಿಗೆ ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ ಕಡ್ಡಾಯವೇ?","answer":"ಇಲ್ಲ, ಪರಿಶಿಷ್ಟ ಜಾತಿ ಮತ್ತು ಪಂಗಡದ ಎಲ್ಲಾ ಮಹಿಳೆಯರಿಗೆ ಯಾವುದೇ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಧನಸಹಾಯ ಸಿಗುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '55555555-5555-4555-a555-555555555503';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('55555555-5555-4555-a555-555555555503', 'Gender Requirement', 'gender', 'eq', '"female"'::jsonb, 'Must be female applicant.', 'ಮಹಿಳೆಯಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '55555555-5555-4555-a555-555555555503';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('55555555-5555-4555-a555-555555555503', 'Mother and Child Protection (Thayi) Card', 'ತಾಯಿ-ಮಗು ಸಂರಕ್ಷಣಾ ಕಾರ್ಡ್', 'thayi_card', true, 'Health Dept', '', '', ''),
('55555555-5555-4555-a555-555555555503', 'Hospital Delivery Certificate / Discharge Summary', 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಹೆರಿಗೆ / ಡಿಸ್ಚಾರ್ಜ್ ಪ್ರಮಾಣಪತ್ರ', 'discharge_cert', true, 'Govt Hospital Medical Officer', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '55555555-5555-4555-a555-555555555503';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('55555555-5555-4555-a555-555555555503', 'https://nhm.gov.in', 'official_portal', 'National Health Mission JSY Guidelines', '2026-10-09', 'Ministry of Health GOI');

-- ------------------------------------------------------------------------------
-- 16. Pradhan Mantri Awas Yojana (PMAY) (ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (PMAY)) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '66666666-6666-4666-a666-666666666601',
    'pmay-housing',
    'central',
    'housing',
    'Ministry of Housing and Urban Affairs & Ministry of Rural Development, Govt of India',
    'subsidy',
    'Financial assistance of ₹1,20,000 (Gramin) to ₹2,50,000 (Urban) for constructing pucca house',
    'https://pmaymis.gov.in',
    'online',
    true,
    'published',
    '2026-10-17T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '66666666-6666-4666-a666-666666666601',
    'en',
    'Pradhan Mantri Awas Yojana (PMAY)',
    'Direct financial subsidy to build pucca houses with clean cooking facility, electricity, and tap water.',
    'Pradhan Mantri Awas Yojana (PMAY Gramin and Urban) provides financial assistance to houseless families and those living in kutcha or dilapidated houses to construct a permanent all-weather pucca house of minimum 25 sq.m with a dedicated hygienic kitchen and toilet.',
    '• PMAY-Gramin: ₹1,20,000 unit assistance in plain areas + 90 days MGNREGA wages (approx ₹27,000)
• Swachh Bharat toilet construction grant: ₹12,000
• PMAY-Urban: Up to ₹2,50,000 interest subsidy under Credit Linked Subsidy (CLSS)
• Geo-tagged milestone installments directly credited to bank account',
    '• Family must not own a pucca house anywhere in India
• Listed in Socio-Economic Caste Census (SECC) or Awas+ survey list
• Annual income: EWS up to ₹3 Lakh; LIG ₹3 to ₹6 Lakh',
    '[{"step_number":1,"title":"Survey Verification","description":"Confirm inclusion in Gram Panchayat permanent waitlist (PWL) or PMAY-U demand survey."},{"step_number":2,"title":"Geo-Tagging of Site","description":"Officials conduct baseline geo-tagging of the vacant site / kutcha house."},{"step_number":3,"title":"Stage-Wise Direct Transfers","description":"Funds released in 4 stages: Plinth level, Lintel level, Roof completion, and Final occupancy."}]'::jsonb,
    '[{"question":"Can single women or widows apply?","answer":"Yes, women, widows, and families with disabled members receive statutory priority."}]'::jsonb
), (
    '66666666-6666-4666-a666-666666666601',
    'kn',
    'ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (PMAY)',
    'ಸ್ವಂತ ಸೂರು ಇಲ್ಲದ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ₹೧.೨ ಲಕ್ಷದಿಂದ ₹೨.೫ ಲಕ್ಷ ಸಹಾಯಧನ.',
    'ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆಯು ಗ್ರಾಮೀಣ ಹಾಗೂ ನಗರ ಪ್ರದೇಶಗಳಲ್ಲಿ ಕಚ್ಚಾ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವ ಅಥವಾ ನಿವೇಶನ ಹೊಂದಿರುವ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಶೌಚಾಲಯ ಹಾಗೂ ಅಡುಗೆಮನೆ ಸಹಿತ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ಹಂತ-ಹಂತವಾಗಿ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತದೆ.',
    '• ಗ್ರಾಮೀಣ ಪ್ರದೇಶದಲ್ಲಿ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ₹೧,೨೦,೦೦೦ ನೇರ ಸಹಾಯಧನ
• ನರೇಗಾ ಯೋಜನೆಯಡಿ ೯೦ ದಿನಗಳ ಕೂಲಿ ಹಣ (ಸುಮಾರು ₹೨೭,೦೦೦)
• ಸ್ವಚ್ಛ ಭಾರತ ಯೋಜನೆಯಡಿ ಶೌಚಾಲಯ ನಿರ್ಮಾಣಕ್ಕೆ ₹೧೨,೦೦೦ ಪ್ರತ್ಯೇಕ ಧನಸಹಾಯ
• ಜಿಯೋ-ಟ್ಯಾಗ್ ಆಧಾರದ ಮೇಲೆ ೪ ಕಂತುಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಜಮೆ',
    '• ಭಾರತದ ಯಾವುದೇ ಭಾಗದಲ್ಲಿ ಸ್ವಂತ ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿರಬಾರದು
• ಕಚ್ಚಾ ಮನೆ ಅಥವಾ ಸ್ವಂತ ನಿವೇಶನ ಹೊಂದಿರಬೇಕು
• ಬಿಪಿಎಲ್ ಅಥವಾ ಎಸ್‌ಇಸಿಸಿ ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರಿರಬೇಕು',
    '[{"step_number":1,"title":"ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಪಟ್ಟಿ ಪರಿಶೀಲನೆ","description":"ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯ ಆವಾಸ್+ ಕಾಯುವಿಕೆ ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರು ಇರುವುದನ್ನು ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":2,"title":"ಜಿಯೋ-ಟ್ಯಾಗಿಂಗ್","description":"ಅಧಿಕಾರಿಗಳು ಸ್ಥಳ ಪರಿಶೀಲನೆ ನಡೆಸಿ ಜಿಯೋ-ಟ್ಯಾಗ್ ಛಾಯಾಚಿತ್ರ ತೆಗೆಯುತ್ತಾರೆ."},{"step_number":3,"title":"ಕಂತುಗಳಲ್ಲಿ ಹಣ ಬಿಡುಗಡೆ","description":"ಅಡಿಪಾಯ, ಕಿಟಕಿ ಮಟ್ಟ, ಛಾವಣಿ ಹಾಗೂ ಪೂರ್ಣಗೊಂಡ ನಂತರ ನಾಲ್ಕು ಕಂತುಗಳಲ್ಲಿ ಹಣ ಜಮೆಯಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಮನೆ ಯಾರ ಹೆಸರಿಗೆ ಮಂಜೂರಾಗುತ್ತದೆ?","answer":"ಮನೆಗಳನ್ನು ಕುಟುಂಬದ ಮಹಿಳಾ ಯಜಮಾನಿ ಹೆಸರಿಗೆ ಅಥವಾ ಪತಿ-ಪತ್ನಿ ಜಂಟಿ ಹೆಸರಿಗೆ ನೋಂದಾಯಿಸಲಾಗುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '66666666-6666-4666-a666-666666666601';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('66666666-6666-4666-a666-666666666601', 'Income Limit', 'annual_income', 'lte', '300000'::jsonb, 'Annual family income must not exceed ₹3,00,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೩,೦೦,೦೦೦ ಮೀರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '66666666-6666-4666-a666-666666666601';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('66666666-6666-4666-a666-666666666601', 'Site Ownership Document / Hakku Patra', 'ನಿವೇಶನದ ಹಕ್ಕುಪತ್ರ / ಮಾಲೀಕತ್ವ ದಾಖಲೆ', 'site_deed', true, 'Grama Panchayat / Urban Local Body', '', '', ''),
('66666666-6666-4666-a666-666666666601', 'Ration Card (BPL/AAY)', 'ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ', 'ration_card', true, 'Food & Civil Supplies Dept', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '66666666-6666-4666-a666-666666666601';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('66666666-6666-4666-a666-666666666601', 'https://pmaymis.gov.in', 'official_portal', 'PMAY Urban MIS Portal', '2026-10-17', 'MoHUA Govt of India');

-- ------------------------------------------------------------------------------
-- 17. Karnataka Basava Vasati Yojana (ಕರ್ನಾಟಕ ಬಸವ ವಸತಿ ಯೋಜನೆ (ಆಶ್ರಯ)) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '66666666-6666-4666-a666-666666666602',
    'basava-vasati',
    'karnataka',
    'housing',
    'Rajiv Gandhi Rural Housing Corporation Limited (RGRHCL), Govt of Karnataka',
    'subsidy',
    '₹1,50,000 to ₹1,80,000 direct state grant for house construction',
    'https://ashraya.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-13T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '66666666-6666-4666-a666-666666666602',
    'en',
    'Karnataka Basava Vasati Yojana',
    'State housing grant of ₹1.5 Lakh for economically backward homeless rural families.',
    'Basava Vasati Yojana, implemented by the Rajiv Gandhi Housing Corporation (Ashraya), provides financial grants of ₹1.50 Lakh (General/OBC) and ₹1.80 Lakh (SC/ST) to rural homeless beneficiaries who own a site to construct a permanent house.',
    '• ₹1,50,000 direct grant from Karnataka Government
• Released in 4 stages via Ashraya GPS mobile app validation
• Free solar rooftop light installation option
• No loan repayment burden (100% state grant)',
    '• Rural resident of Karnataka
• Must not own a pucca house anywhere in the state
• Must own a residential site or kutcha house site
• Annual family income must not exceed ₹1,20,000',
    '[{"step_number":1,"title":"Apply on Ashraya Portal","description":"Submit online application through Grama Panchayat or ashraya.karnataka.gov.in."},{"step_number":2,"title":"Grama Sabha Selection","description":"Beneficiary selection is approved in the statutory Grama Sabha."},{"step_number":3,"title":"GPS Stage Uploads","description":"Panchayat Development Officer (PDO) uploads GPS photos as foundation, walls, and roof are constructed."}]'::jsonb,
    '[{"question":"What is the minimum built-up area?","answer":"The constructed house must have a minimum carpet area of 275 square feet."}]'::jsonb
), (
    '66666666-6666-4666-a666-666666666602',
    'kn',
    'ಕರ್ನಾಟಕ ಬಸವ ವಸತಿ ಯೋಜನೆ (ಆಶ್ರಯ)',
    'ಗ್ರಾಮೀಣ ಭಾಗದ ಬಡ ನಿವೇಶನದಾರರಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ₹೧.೫ ಲಕ್ಷ ಸಂಪೂರ್ಣ ಅನುದಾನ.',
    'ರಾಜೀವ್ ಗಾಂಧಿ ಗ್ರಾಮೀಣ ವಸತಿ ನಿಗಮದ (ಆಶ್ರಯ) ವತಿಯಿಂದ ಬಸವ ವಸತಿ ಯೋಜನೆಯಡಿ ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ವಸತಿರಹಿತ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಸ್ವಂತ ನಿವೇಶನದಲ್ಲಿ ಸುಸಜ್ಜಿತ ಪಕ್ಕಾ ಮನೆ ಕಟ್ಟಿಕೊಳ್ಳಲು ₹೧,೫೦,೦೦೦ ದಿಂದ ₹೧,೮೦,೦೦೦ ವರೆಗೆ ಸರ್ಕಾರದ ಅನುದಾನ ನೀಡಲಾಗುತ್ತದೆ.',
    '• ಸಾಮಾನ್ಯ ವರ್ಗಕ್ಕೆ ₹೧,೫೦,೦೦೦ ಹಾಗೂ ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ವರ್ಗಕ್ಕೆ ₹೧,೮೦,೦೦೦ ಉಚಿತ ಅನುದಾನ
• ಮರುಪಾವತಿಸುವ ಅಗತ್ಯವಿಲ್ಲದ ನೂರು ಪ್ರತಿಶತ ಸರ್ಕಾರಿ ಗ್ರಾಂಟ್
• ಆಶ್ರಯ ಮೊಬೈಲ್ ಆ್ಯಪ್ ಮೂಲಕ ಹಂತ-ಹಂತವಾಗಿ ನೇರ ಖಾತೆಗೆ ಜಮೆ',
    '• ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಭಾಗದ ನಿವಾಸಿಯಾಗಿರಬೇಕು
• ಸ್ವಂತ ನಿವೇಶನ ಹೊಂದಿರಬೇಕು ಮತ್ತು ಯಾವುದೇ ಪಕ್ಕಾ ಮನೆ ಇರಬಾರದು
• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೨೦,೦೦೦ ಮೀರಬಾರದು',
    '[{"step_number":1,"title":"ಆಶ್ರಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ","description":"ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಅಥವಾ ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ನಿವೇಶನದ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":2,"title":"ಗ್ರಾಮ ಸಭೆಯಲ್ಲಿ ಅನುಮೋದನೆ","description":"ಗ್ರಾಮ ಸಭೆಯಲ್ಲಿ ಅರ್ಹ ಫಲಾನುಭವಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸಲಾಗುತ್ತದೆ."},{"step_number":3,"title":"ಜಿಪಿಎಸ್ ಫೋಟೋ & ಜಮೆ","description":"ಪಿಡಿಒ ಅವರು ಕಾಮಗಾರಿ ಪರಿಶೀಲಿಸಿ ಜಿಪಿಎಸ್ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದಂತೆ ನೇರವಾಗಿ ಖಾತೆಗೆ ಹಣ ಬರುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಅನುದಾನವನ್ನು ವಾಪಸ್ ಕಟ್ಟಬೇಕೇ?","answer":"ಇಲ್ಲ, ಇದು ಸಂಪೂರ್ಣ ಉಚಿತ ಸರ್ಕಾರಿ ಅನುದಾನವಾಗಿದ್ದು, ಸಾಲವಲ್ಲ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '66666666-6666-4666-a666-666666666602';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('66666666-6666-4666-a666-666666666602', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('66666666-6666-4666-a666-666666666602', 'Income Limit', 'annual_income', 'lte', '120000'::jsonb, 'Annual family income must not exceed ₹1,20,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೧,೨೦,೦೦೦ ಮೀರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '66666666-6666-4666-a666-666666666602';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('66666666-6666-4666-a666-666666666602', 'Site Title Deed / Hakku Patra', 'ನಿವೇಶನದ ಹಕ್ಕುಪತ್ರ', 'site_deed', true, 'Grama Panchayat / Revenue Department', '', '', ''),
('66666666-6666-4666-a666-666666666602', 'Nadakacheri Income & Caste Certificate', 'ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', 'income_caste_cert', true, 'Revenue Dept', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '66666666-6666-4666-a666-666666666602';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('66666666-6666-4666-a666-666666666602', 'https://ashraya.karnataka.gov.in', 'official_portal', 'Ashraya RGRHCL Karnataka Portal', '2026-10-13', 'RGRHCL Govt of Karnataka');

-- ------------------------------------------------------------------------------
-- 18. Gruha Jyothi Free Electricity Scheme (ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ – ಉಚಿತ ವಿದ್ಯುತ್) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '66666666-6666-4666-a666-666666666603',
    'gruha-jyothi',
    'karnataka',
    'housing',
    'Energy Department, Govt of Karnataka',
    'subsidy',
    'Up to 200 units of free domestic electricity per month for all residential households',
    'https://sevasindhugs.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-21T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '66666666-6666-4666-a666-666666666603',
    'en',
    'Gruha Jyothi Free Electricity Scheme',
    'Zero electricity bill for up to 200 units of monthly domestic household power consumption.',
    'Gruha Jyothi is Karnataka''s flagship energy guarantee scheme providing free domestic power to all domestic consumers whose average monthly consumption plus 10% entitlement is under 200 units. Applicable across all 5 Escoms (BESCOM, MESCOM, HESCOM, GESCOM, CHESCOM).',
    '• 100% zero electricity bill if consumption stays within entitled units (up to 200 units/mo)
• Monthly household savings of ₹1,000 to ₹1,800
• Both homeowners and registered tenant families are eligible
• Automatic bill waiver credited each billing cycle',
    '• Domestic residential electricity consumer in Karnataka
• Average 12-month consumption must be below 200 units
• Applicable to one electricity meter account per family/residence
• Commercial establishments excluded',
    '[{"step_number":1,"title":"Collect Account ID","description":"Note down the 10-digit Account ID from your monthly electricity bill."},{"step_number":2,"title":"Register on Seva Sindhu","description":"Log in to sevasindhugs.karnataka.gov.in, select your Escom, enter Account ID and Aadhaar."},{"step_number":3,"title":"Zero Bill Generation","description":"From the next billing cycle, enjoy zero billing for consumption within your entitled quota."}]'::jsonb,
    '[{"question":"Can tenants living in rented houses apply?","answer":"Yes, tenants can register using their Aadhaar and the rental house electricity Account ID."}]'::jsonb
), (
    '66666666-6666-4666-a666-666666666603',
    'kn',
    'ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ – ಉಚಿತ ವಿದ್ಯುತ್',
    'ಪ್ರತಿ ಮನೆಗೆ ತಿಂಗಳಿಗೆ ೨೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ಗೃಹಬಳಕೆ ವಿದ್ಯುತ್ ಸೌಲಭ್ಯ.',
    'ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆಯು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಗ್ಯಾರಂಟಿಗಳಲ್ಲಿ ಒಂದಾಗಿದ್ದು, ರಾಜ್ಯದ ಎಲ್ಲಾ ಗೃಹಬಳಕೆದಾರರಿಗೆ ಅವರ ಸರಾಸರಿ ಬಳಕೆಯ ಆಧಾರದಲ್ಲಿ ತಿಂಗಳಿಗೆ ಗರಿಷ್ಠ ೨೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಶೂನ್ಯ ವಿದ್ಯುತ್ ಬಿಲ್ ಸೌಲಭ್ಯವನ್ನು ಕಲ್ಪಿಸಿದೆ.',
    '• ತಿಂಗಳಿಗೆ ೨೦೦ ಯೂನಿಟ್‌ವರೆಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ವಿದ್ಯುತ್
• ಮಾಸಿಕ ₹೧,೦೦೦ ದಿಂದ ₹೧,೮೦೦ ರವರೆಗೆ ವಿದ್ಯುತ್ ಬಿಲ್ ಉಳಿತಾಯ
• ಸ್ವಂತ ಮನೆ ಹಾಗೂ ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವ ಎಲ್ಲರಿಗೂ ಅನ್ವಯ
• ಬೆಸ್ಕಾಂ, ಮೆಸ್ಕಾಂ, ಹೆಸ್ಕಾಂ, ಜೆಸ್ಕಾಂ, ಸೆಸ್ಕ್ ವ್ಯಾಪ್ತಿಯ ಎಲ್ಲಾ ಮನೆಗಳಿಗೆ ಅನ್ವಯ',
    '• ಕರ್ನಾಟಕದಲ್ಲಿ ಗೃಹಬಳಕೆ ವಿದ್ಯುತ್ ಮೀಟರ್ ಹೊಂದಿರುವ ಕುಟುಂಬಗಳು
• ಹಿಂದಿನ ೧೨ ತಿಂಗಳ ಸರಾಸರಿ ಬಳಕೆ ೨೦೦ ಯೂನಿಟ್‌ಗಿಂತ ಕಡಿಮೆಯಿರಬೇಕು
• ಒಂದು ಆಧಾರ್ ಕಾರ್ಡ್‌ಗೆ ಒಂದೇ ವಿದ್ಯುತ್ ಮೀಟರ್ ಜೋಡಣೆ',
    '[{"step_number":1,"title":"ಖಾತೆ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಿ","description":"ನಿಮ್ಮ ವಿದ್ಯುತ್ ಬಿಲ್‌ನಲ್ಲಿರುವ ೧೦ ಅಂಕಿಯ ಅಕೌಂಟ್ ಐಡಿ (ಖಾತೆ ಸಂಖ್ಯೆ) ಗುರುತಿಸಿ."},{"step_number":2,"title":"ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಣಿ","description":"sevasindhugs.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ಅಕೌಂಟ್ ಐಡಿ ಮತ್ತು ಆಧಾರ್ ಲಿಂಕ್ ಮಾಡಿ."},{"step_number":3,"title":"ಶೂನ್ಯ ಬಿಲ್ ಪಡೆಯಿರಿ","description":"ಮುಂದಿನ ತಿಂಗಳಿನಿಂದ ನಿಗದಿತ ಯೂನಿಟ್ ಮಿತಿಯೊಳಗೆ ಶೂನ್ಯ ಮೊತ್ತದ ಬಿಲ್ ಬರುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಬಾಡಿಗೆದಾರರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?","answer":"ಹೌದು, ಬಾಡಿಗೆ ಮನೆಯಲ್ಲಿರುವವರು ತಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಮನೆಯ ವಿದ್ಯುತ್ ಅಕೌಂಟ್ ಐಡಿ ಬಳಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '66666666-6666-4666-a666-666666666603';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('66666666-6666-4666-a666-666666666603', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '66666666-6666-4666-a666-666666666603';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('66666666-6666-4666-a666-666666666603', 'Electricity Bill (Account ID / Connection ID)', 'ವಿದ್ಯುತ್ ಬಿಲ್ (ಅಕೌಂಟ್ ಐಡಿ)', 'electricity_bill', true, 'BESCOM / MESCOM / HESCOM / GESCOM / CHESCOM', '', '', ''),
('66666666-6666-4666-a666-666666666603', 'Aadhaar Card of Consumer / Tenant', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'aadhaar_card', true, 'UIDAI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '66666666-6666-4666-a666-666666666603';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('66666666-6666-4666-a666-666666666603', 'https://sevasindhugs.karnataka.gov.in', 'official_portal', 'Gruha Jyothi Guarantee Portal', '2026-10-21', 'Energy Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 19. Sandhya Suraksha Senior Citizen Monthly Pension Scheme (ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಹಿರಿಯ ನಾಗರಿಕರ ಮಾಸಾಶನ ಯೋಜನೆ) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '77777777-7777-4777-a777-777777777701',
    'sandhya-suraksha',
    'karnataka',
    'social_welfare',
    'Directorate of Social Security and Pensions, Revenue Dept, Govt of Karnataka',
    'financial_direct_transfer',
    '₹1,200 / month lifetime social security pension for senior citizens',
    'https://nadakacheri.karnataka.gov.in',
    'online',
    true,
    'published',
    '2026-10-24T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '77777777-7777-4777-a777-777777777701',
    'en',
    'Sandhya Suraksha Senior Citizen Monthly Pension Scheme',
    'Direct social security monthly pension of ₹1,200 for elderly citizens aged 65 and above in Karnataka.',
    'Sandhya Suraksha Yojana provides dignified monthly financial support to destitute and poor senior citizens aged 65 years and older residing in Karnataka who lack adequate independent income or family financial protection.',
    '• ₹1,200 monthly pension transferred directly via DBT to bank/post office account
• Concessional bus travel pass across Karnataka road transport
• Free healthcare checkups at government hospitals and dispensaries
• Continuous pension until lifetime',
    '• Senior citizen aged 65 years or older
• Combined annual income of applicant and spouse must be ≤ ₹32,000 for rural; ≤ ₹48,000 for urban areas
• Must not be drawing any other government or private pension
• Resident of Karnataka for at least 3 years',
    '[{"step_number":1,"title":"Obtain Age Proof & Income RD","description":"Procure age certificate (Voter ID / Aadhaar) and Nadakacheri income certificate."},{"step_number":2,"title":"Submit on Nadakacheri Portal","description":"Apply online or at village Grama One / Nada Kacheri center."},{"step_number":3,"title":"Revenue Inspector Verification","description":"Village Administrative Officer (VAO) and RI conduct inquiry and Tahsildar issues sanction order."}]'::jsonb,
    '[{"question":"What is the qualifying age for Sandhya Suraksha?","answer":"The applicant must have completed 65 years of age on the date of application."}]'::jsonb
), (
    '77777777-7777-4777-a777-777777777701',
    'kn',
    'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಹಿರಿಯ ನಾಗರಿಕರ ಮಾಸಾಶನ ಯೋಜನೆ',
    '೬೫ ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಬಡ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹೧,೨೦೦ ಮಾಸಾಶನ.',
    'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆಯು ಕರ್ನಾಟಕದ ೬೫ ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಗೌರವಯುತ ಜೀವನ ನಡೆಸಲು ಮಾಸಿಕ ₹೧,೨೦೦ ಪಿಂಚಣಿಯನ್ನು ನೇರವಾಗಿ ಅವರ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆಗೆ ಜಮೆ ಮಾಡುವ ಸಮಾಜ ಕಲ್ಯಾಣ ಯೋಜನೆಯಾಗಿದೆ.',
    '• ಪ್ರತಿ ತಿಂಗಳು ₹೧,೨೦೦ ನೇರ ಮಾಸಾಶನ ಜಮೆ
• ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಬಸ್‌ಗಳಲ್ಲಿ ರಿಯಾಯಿತಿ ದರದ ಪ್ರಯಾಣ ಪಾಸ್
• ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಆದ್ಯತೆಯ ಉಚಿತ ಚಿಕಿತ್ಸೆ
• ಆಜೀವ ಸಾಮಾಜಿಕ ಭದ್ರತೆ',
    '• ಕನಿಷ್ಠ ೬೫ ವರ್ಷ ವಯಸ್ಸು ಪೂರ್ಣಗೊಂಡಿರಬೇಕು
• ದಂಪತಿಗಳ ವಾರ್ಷಿಕ ಆದಾಯ ಗ್ರಾಮೀಣದಲ್ಲಿ ₹೩೨,೦೦೦ ಮತ್ತು ನಗರದಲ್ಲಿ ₹೪೮,೦೦೦ ಮೀರಬಾರದು
• ಯಾವುದೇ ಇತರ ಸರ್ಕಾರಿ ಅಥವಾ ಖಾಸಗಿ ಪಿಂಚಣಿ ಪಡೆಯುತ್ತಿರಬಾರದು
• ಕನಿಷ್ಠ ೩ ವರ್ಷ ಕರ್ನಾಟಕದಲ್ಲಿ ನೆಲೆಸಿರಬೇಕು',
    '[{"step_number":1,"title":"ದಾಖಲೆ ಸಿದ್ಧತೆ","description":"ವಯಸ್ಸಿನ ದೃಢೀಕರಣ (ಆಧಾರ್/ವೋಟರ್ ಐಡಿ) ಹಾಗೂ ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":2,"title":"ನಾಡಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ","description":"ಗ್ರಾಮ ಒನ್ ಅಥವಾ ನಾಡಕಚೇರಿ ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ."},{"step_number":3,"title":"ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ","description":"ಕಂದಾಯ ನಿರೀಕ್ಷಕರ ಸ್ಥಳ ತನಿಖೆಯ ನಂತರ ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ ಆದೇಶ ನೀಡಿ ಮಾಸಾಶನ ಆರಂಭವಾಗುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ವಯಸ್ಸು ೬೦ ವರ್ಷ ಆದವರು ಅರ್ಜಿ ಹಾಕಬಹುದೇ?","answer":"ಇಲ್ಲ, ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆಗೆ ೬೫ ವರ್ಷ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು (೬೦ ವರ್ಷ ಆದವರಿಗೆ ಇಂದಿರಾಗಾಂಧಿ ವೃದ್ಧಾಪ್ಯ ವೇತನ ಅನ್ವಯ)."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '77777777-7777-4777-a777-777777777701';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('77777777-7777-4777-a777-777777777701', 'Minimum Age Requirement', 'age', 'gte', '65'::jsonb, 'Must be at least 65 years of age.', 'ಕನಿಷ್ಠ ೬೫ ವರ್ಷ ತುಂಬಿರಬೇಕು.', true),
('77777777-7777-4777-a777-777777777701', 'Income Limit', 'annual_income', 'lte', '48000'::jsonb, 'Annual income must not exceed ₹48,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೪೮,೦೦೦ ಮೀರಬಾರದು.', true),
('77777777-7777-4777-a777-777777777701', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '77777777-7777-4777-a777-777777777701';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('77777777-7777-4777-a777-777777777701', 'Age Proof Document (Voter ID / Aadhaar / School Certificate)', 'ವಯಸ್ಸಿನ ದೃಢೀಕರಣ ಪತ್ರ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ)', 'age_proof', true, 'Election Commission / UIDAI', '', '', ''),
('77777777-7777-4777-a777-777777777701', 'Nadakacheri Income Certificate (≤ ₹48,000)', 'ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'income_cert', true, 'Revenue Department', '', '', ''),
('77777777-7777-4777-a777-777777777701', 'Bank / Post Office Passbook with Aadhaar Seeding', 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಪಾಸ್‌ಬುಕ್', 'bank_passbook', true, 'Bank / India Post', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '77777777-7777-4777-a777-777777777701';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('77777777-7777-4777-a777-777777777701', 'https://nadakacheri.karnataka.gov.in', 'official_portal', 'Nadakacheri Social Security Portal', '2026-10-24', 'Revenue Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 20. Anna Bhagya DBT Food Security Scheme (ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆ (ಡಿಬಿಟಿ ನಗದು ವರ್ಗಾವಣೆ)) - KARNATAKA
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '77777777-7777-4777-a777-777777777702',
    'anna-bhagya',
    'karnataka',
    'social_welfare',
    'Food, Civil Supplies & Consumer Affairs Dept, Govt of Karnataka',
    'financial_direct_transfer',
    '₹170 / month per beneficiary (₹34/kg for 5kg extra foodgrains) direct cash transfer via DBT',
    'https://ahara.kar.nic.in',
    'online',
    true,
    'published',
    '2026-10-23T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '77777777-7777-4777-a777-777777777702',
    'en',
    'Anna Bhagya DBT Food Security Scheme',
    'Direct cash transfer of ₹170 per person per month in lieu of 5kg additional foodgrains for BPL/AAY cardholders.',
    'Anna Bhagya is Karnataka''s flagship food security guarantee ensuring 10kg of free foodgrains per person per month for Antyodaya and BPL families. Currently, 5kg is distributed as free physical rice, while the additional 5kg is provided as a direct cash transfer of ₹170 (at ₹34/kg) per person directly into the bank account of the family head.',
    '• ₹170 per person per month direct bank transfer
• A 4-member BPL family receives ₹680 cash directly every month
• Free 5kg physical rice per person via Fair Price Shops (FPS)
• Automatic monthly DBT without needing separate application',
    '• Active Antyodaya Anna Yojana (AAY) or BPL Priority Household (PHH) ration card
• Head of family bank account must be seeded with Aadhaar via NPCI
• Resident of Karnataka',
    '[{"step_number":1,"title":"Check Ration Card Status","description":"Verify that your BPL/AAY ration card is active on ahara.kar.nic.in."},{"step_number":2,"title":"Aadhaar-Bank Seeding","description":"Ensure head of household bank account has NPCI Aadhaar payment bridge enabled."},{"step_number":3,"title":"Automatic DBT Credit","description":"Receive ₹170 per member directly in bank account every month."}]'::jsonb,
    '[{"question":"Why am I receiving money instead of rice?","answer":"Due to national open-market rice procurement constraints, the Karnataka Government deposits cash at ₹34 per kg (₹170 per person) directly into beneficiary accounts."}]'::jsonb
), (
    '77777777-7777-4777-a777-777777777702',
    'kn',
    'ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆ (ಡಿಬಿಟಿ ನಗದು ವರ್ಗಾವಣೆ)',
    'ಬಿಪಿಎಲ್/ಅಂತ್ಯೋದಯ ಪಡಿತರ ಕುಟುಂಬದ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ ೫ ಕೆಜಿ ಅಕ್ಕಿಯ ಬದಲಿಗೆ ₹೧೭೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ.',
    'ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆಯಡಿ ಕರ್ನಾಟಕದ ಪ್ರತಿಯೊಬ್ಬ ಬಿಪಿಎಲ್ ಹಾಗೂ ಅಂತ್ಯೋದಯ ಫಲಾನುಭವಿಗೆ ತಿಂಗಳಿಗೆ ೧೦ ಕೆಜಿ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ ನೀಡುವ ಉದ್ದೇಶ ಹೊಂದಲಾಗಿದೆ. ಸದ್ಯ ೫ ಕೆಜಿ ಅಕ್ಕಿಯನ್ನು ಉಚಿತವಾಗಿ ವಿತರಿಸಿ, ಉಳಿದ ೫ ಕೆಜಿಗೆ ಪ್ರತಿ ಕೆಜಿಗೆ ₹೩೪ ರಂತೆ ತಲಾ ₹೧೭೦ ನಗದನ್ನು ನೇರವಾಗಿ ಕುಟುಂಬದ ಯಜಮಾನರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ ಮಾಡಲಾಗುತ್ತಿದೆ.',
    '• ಕುಟುಂಬದ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ ₹೧೭೦ ನೇರ ಜಮೆ (೪ ಜನರ ಕುಟುಂಬಕ್ಕೆ ₹೬೮೦/ತಿಂಗಳು)
• ೫ ಕೆಜಿ ಉಚಿತ ಅಕ್ಕಿ ವಿತರಣೆ ಯಥಾರೀತಿ ಮುಂದುವರಿಕೆ
• ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವ ಎಲ್ಲರಿಗೂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನೇರ ಖಾತೆಗೆ ಹಣ
• ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದ ಪಾರದರ್ಶಕ ವ್ಯವಸ್ಥೆ',
    '• ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬಿಪಿಎಲ್ (PHH) ಅಥವಾ ಅಂತ್ಯೋದಯ (AAY) ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು
• ಕುಟುಂಬದ ಯಜಮಾನರ ಬ್ಯಾಂಕ್ ಖಾತೆ ಎನ್‌ಪಿಸಿಐ ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರಬೇಕು',
    '[{"step_number":1,"title":"ಪಡಿತರ ಚೀಟಿ ಪರಿಶೀಲನೆ","description":"ಆಹಾರ ಇಲಾಖೆಯ ahara.kar.nic.in ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ರೇಷನ್ ಕಾರ್ಡ್ ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ನೋಡಿ."},{"step_number":2,"title":"ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಲಿಂಕ್","description":"ಕುಟುಂಬದ ಯಜಮಾನರ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಆಗಿರುವುದನ್ನು ಖಾತರಿಪಡಿಸಿಕೊಳ್ಳಿ."},{"step_number":3,"title":"ಪ್ರತಿ ತಿಂಗಳು ಹಣ ಜಮೆ","description":"ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಲಾ ₹೧೭೦ ರಂತೆ ಮಾಸಿಕ ಹಣ ನೇರವಾಗಿ ಖಾತೆಗೆ ಬರುತ್ತದೆ."}]'::jsonb,
    '[{"question":"ಅಕ್ಕಿ ಬದಲು ಹಣ ಏಕೆ ನೀಡಲಾಗುತ್ತಿದೆ?","answer":"ಹೆಚ್ಚುವರಿ ಅಕ್ಕಿ ಲಭ್ಯವಾಗುವವರೆಗೆ ಪ್ರತಿ ಕೆಜಿಗೆ ₹೩೪ ರಂತೆ ಸರ್ಕಾರದ ವತಿಯಿಂದ ಹಣವನ್ನು ನೇರವಾಗಿ ಫಲಾನುಭವಿಗಳಿಗೆ ನೀಡಲಾಗುತ್ತಿದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '77777777-7777-4777-a777-777777777702';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('77777777-7777-4777-a777-777777777702', 'Karnataka Domicile', 'residence_state', 'eq', '"Karnataka"'::jsonb, 'Must reside in Karnataka.', 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.', true),
('77777777-7777-4777-a777-777777777702', 'Ration Card Requirement', 'ration_card_type', 'in', '["AAY","BPL"]'::jsonb, 'Must hold active AAY or BPL ration card.', 'ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '77777777-7777-4777-a777-777777777702';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('77777777-7777-4777-a777-777777777702', 'Active Karnataka BPL / AAY Ration Card', 'ಸಕ್ರಿಯ ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ', 'ration_card', true, 'Food & Civil Supplies Dept Karnataka', '', '', ''),
('77777777-7777-4777-a777-777777777702', 'Aadhaar Seeded Bank Account of Family Head', 'ಕುಟುಂಬದ ಯಜಮಾನರ ಆಧಾರ್ ಲಿಂಕ್ಡ್ ಬ್ಯಾಂಕ್ ಖಾತೆ', 'aadhaar_bank', true, 'Bank / NPCI', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '77777777-7777-4777-a777-777777777702';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('77777777-7777-4777-a777-777777777702', 'https://ahara.kar.nic.in', 'official_portal', 'Karnataka Food and Civil Supplies Portal', '2026-10-23', 'Food Dept Karnataka');

-- ------------------------------------------------------------------------------
-- 21. Indira Gandhi National Disability & Widow Pension Scheme (NSAP) (ಇಂದಿರಾಗಾಂಧಿ ಅಂಗವಿಕಲ ಹಾಗೂ ವಿಧವಾ ವೇತನ ಯೋಜನೆ (NSAP)) - CENTRAL
-- ------------------------------------------------------------------------------
INSERT INTO schemes (
    id, slug, level, category, sponsoring_agency, benefit_type, benefit_amount_desc,
    official_portal_url, application_mode, is_active, status, last_verified_at
) VALUES (
    '77777777-7777-4777-a777-777777777703',
    'indira-gandhi-pension',
    'central',
    'social_welfare',
    'Ministry of Rural Development (GoI) & Revenue Dept (Karnataka)',
    'financial_direct_transfer',
    '₹1,400 / month lifetime disability and widow social security pension via DBT',
    'https://nsap.nic.in',
    'online',
    true,
    'published',
    '2026-10-14T10:00:00Z'
) ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    level = EXCLUDED.level,
    category = EXCLUDED.category,
    sponsoring_agency = EXCLUDED.sponsoring_agency,
    benefit_type = EXCLUDED.benefit_type,
    benefit_amount_desc = EXCLUDED.benefit_amount_desc,
    official_portal_url = EXCLUDED.official_portal_url,
    application_mode = EXCLUDED.application_mode,
    is_active = EXCLUDED.is_active,
    status = EXCLUDED.status,
    last_verified_at = EXCLUDED.last_verified_at;

INSERT INTO scheme_translations (
    scheme_id, language, title, short_description, detailed_description,
    benefits_summary, eligibility_summary, application_steps, faqs
) VALUES (
    '77777777-7777-4777-a777-777777777703',
    'en',
    'Indira Gandhi National Disability & Widow Pension Scheme (NSAP)',
    'Monthly social security pension of ₹1,400 for persons with severe disabilities (75%+) and destitute widows.',
    'Under the National Social Assistance Programme (NSAP) integrated with Karnataka''s state top-up, widows and persons with severe disabilities living below the poverty line receive a guaranteed monthly direct pension of ₹1,400 credited to their bank accounts.',
    '• ₹1,400 monthly lifetime pension directly to bank/post office account
• Co-funded by Central Government and Government of Karnataka
• Free assistive mobility aids (wheelchairs, tri-cycles, hearing aids)
• Priority ration and housing allotments',
    '• Disability Pension: Person with severe disability (≥ 75% disability certified by medical board)
• Widow Pension: Widowed woman aged 40 to 79 years living below poverty line
• Family annual income must not exceed ₹32,000 for rural and ₹48,000 for urban areas',
    '[{"step_number":1,"title":"Obtain UDID / Medical Certificate","description":"Obtain Unique Disability Identity Card (UDID) or death certificate of husband for widow pension."},{"step_number":2,"title":"Apply on Nadakacheri Portal","description":"Apply online or at Grama One / Nada Kacheri with income and residence certificates."},{"step_number":3,"title":"Medical Assessment & Sanction","description":"Tahsildar verifies documents and sanctions monthly pension order."}]'::jsonb,
    '[{"question":"Is UDID card mandatory for disability pension?","answer":"UDID card or a certificate issued by a government district medical board confirming 75%+ disability is required."}]'::jsonb
), (
    '77777777-7777-4777-a777-777777777703',
    'kn',
    'ಇಂದಿರಾಗಾಂಧಿ ಅಂಗವಿಕಲ ಹಾಗೂ ವಿಧವಾ ವೇತನ ಯೋಜನೆ (NSAP)',
    'ತೀವ್ರ ಅಂಗವಿಕಲರು (೭೫%+) ಮತ್ತು ನಿರ್ಗತಿಕ ವಿಧವೆಯರಿಗೆ ಮಾಸಿಕ ₹೧,೪೦೦ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ.',
    'ರಾಷ್ಟ್ರೀಯ ಸಾಮಾಜಿಕ ನೆರವು ಕಾರ್ಯಕ್ರಮದಡಿ (NSAP) ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಗಳು ಜಂಟಿಯಾಗಿ ೭೫% ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಗವಿಕಲತೆ ಹೊಂದಿರುವ ವ್ಯಕ್ತಿಗಳಿಗೆ ಹಾಗೂ ಬಿಪಿಎಲ್ ಕುಟುಂಬದ ವಿಧವೆಯರಿಗೆ ಗೌರವಾನ್ವಿತ ಜೀವನಕ್ಕಾಗಿ ಪ್ರತಿ ತಿಂಗಳು ₹೧,೪೦೦ ಮಾಸಾಶನ ನೀಡುತ್ತವೆ.',
    '• ಪ್ರತಿ ತಿಂಗಳು ₹೧,೪೦೦ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ
• ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳ ಸಹಭಾಗಿತ್ವದ ಪಿಂಚಣಿ
• ಉಚಿತ ತ್ರಿಚಕ್ರ ವಾಹನ, ಶ್ರವಣ ಸಾಧನ ಹಾಗೂ ಸಲಕರಣೆಗಳ ವಿತರಣೆ
• ಆಜೀವ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ರಕ್ಷಣೆ',
    '• ಅಂಗವಿಕಲ ವೇತನ: ವೈದ್ಯಕೀಯ ಮಂಡಳಿಯಿಂದ ೭೫% ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಅಂಗವಿಕಲತೆ ದೃಢೀಕರಣ ಪತ್ರ
• ವಿಧವಾ ವೇತನ: ಪತಿಯ ಮರಣ ಹೊಂದಿದ ೪೦ ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಬಿಪಿಎಲ್ ಮಹಿಳೆಯರು
• ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಗ್ರಾಮೀಣದಲ್ಲಿ ₹೩೨,೦೦೦, ನಗರದಲ್ಲಿ ₹೪೮,೦೦೦ ಮೀರಬಾರದು',
    '[{"step_number":1,"title":"ಯುಡಿಐಡಿ / ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧತೆ","description":"ಅಂಗವಿಕಲತೆಯ ಯುಡಿಐಡಿ ಕಾರ್ಡ್ ಅಥವಾ ಪತಿಯ ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ."},{"step_number":2,"title":"ನಾಡಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ","description":"ಗ್ರಾಮ ಒನ್ ಅಥವಾ ನಾಡಕಚೇರಿ ಮೂಲಕ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."},{"step_number":3,"title":"ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ","description":"ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ತಹಶೀಲ್ದಾರ್ ಅವರು ಮಾಸಾಶನ ಆದೇಶ ಹೊರಡಿಸುತ್ತಾರೆ."}]'::jsonb,
    '[{"question":"ಮರುಮದುವೆಯಾದರೆ ವಿಧವಾ ವೇತನ ಮುಂದುವರಿಯುವುದೇ?","answer":"ಇಲ್ಲ, ಮರುಮದುವೆಯಾದರೆ ಅಥವಾ ಉದ್ಯೋಗ ದೊರೆತರೆ ಈ ವೇತನ ರದ್ದಾಗುತ್ತದೆ."}]'::jsonb
) ON CONFLICT (scheme_id, language) DO UPDATE 
SET 
    title = EXCLUDED.title, 
    short_description = EXCLUDED.short_description,
    detailed_description = EXCLUDED.detailed_description,
    benefits_summary = EXCLUDED.benefits_summary,
    eligibility_summary = EXCLUDED.eligibility_summary,
    application_steps = EXCLUDED.application_steps,
    faqs = EXCLUDED.faqs;

DELETE FROM eligibility_rules WHERE scheme_id = '77777777-7777-4777-a777-777777777703';
INSERT INTO eligibility_rules (
    scheme_id, rule_name, rule_type, operator, target_value, description_en, description_kn, is_mandatory
) VALUES 
('77777777-7777-4777-a777-777777777703', 'Income Limit', 'annual_income', 'lte', '48000'::jsonb, 'Family annual income must not exceed ₹48,000.', 'ವಾರ್ಷಿಕ ಆದಾಯ ₹೪೮,೦೦೦ ಮೀರಬಾರದು.', true);

DELETE FROM scheme_documents WHERE scheme_id = '77777777-7777-4777-a777-777777777703';
INSERT INTO scheme_documents (
    scheme_id, document_name_en, document_name_kn, document_type, is_mandatory, issuance_authority, issuance_portal_url, notes_en, notes_kn
) VALUES 
('77777777-7777-4777-a777-777777777703', 'Unique Disability ID (UDID) / Husband Death Certificate', 'ಯುಡಿಐಡಿ ಕಾರ್ಡ್ / ಪತಿಯ ಮರಣ ಪ್ರಮಾಣಪತ್ರ', 'special_cert', true, 'District Medical Board / Registrar of Deaths', '', '', ''),
('77777777-7777-4777-a777-777777777703', 'Nadakacheri Income Certificate', 'ನಾಡಕಚೇರಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'income_cert', true, 'Revenue Department', '', '', ''),
('77777777-7777-4777-a777-777777777703', 'Aadhaar Card and Bank Passbook', 'ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'aadhaar_bank', true, 'UIDAI / Bank', '', '', '');

DELETE FROM scheme_sources WHERE scheme_id = '77777777-7777-4777-a777-777777777703';
INSERT INTO scheme_sources (
    scheme_id, source_url, source_type, source_title, verified_date, verified_by
) VALUES 
('77777777-7777-4777-a777-777777777703', 'https://nsap.nic.in', 'official_portal', 'National Social Assistance Programme Portal', '2026-10-14', 'Ministry of Rural Development GOI');

