import {
  CitizenProfile,
  EligibilityRule,
  EligibilityEvaluation,
  MissingFieldItem,
  Scheme,
} from '@/types';

const FIELD_LABELS: Record<string, { en: string; kn: string }> = {
  age: { en: 'Age', kn: 'ವಯಸ್ಸು' },
  gender: { en: 'Gender', kn: 'ಲಿಂಗ' },
  state: { en: 'State / Domicile', kn: 'ವಾಸಸ್ಥಳ / ರಾಜ್ಯ' },
  district: { en: 'District', kn: 'ಜಿಲ್ಲೆ' },
  occupation: { en: 'Occupation', kn: 'ಉದ್ಯೋಗ / ಕಸುಬು' },
  education_level: { en: 'Education Level', kn: 'ಶಿಕ್ಷಣ ಮಟ್ಟ' },
  annual_income: { en: 'Annual Family Income', kn: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ' },
  ration_card_type: { en: 'Ration Card Type', kn: 'ಪಡಿತರ ಚೀಟಿ ಪ್ರಕಾರ' },
  is_farmer: { en: 'Farmer Landholder Status', kn: 'ಕೃಷಿ ಭೂಮಿ ಮಾಲೀಕತ್ವ' },
  is_woman_head: { en: 'Woman Head of Household', kn: 'ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆ' },
  social_category: { en: 'Social Category / Caste', kn: 'ಸಾಮಾಜಿಕ ಪ್ರವರ್ಗ / ಜಾತಿ' },
  is_student: { en: 'Student Status', kn: 'ವಿದ್ಯಾರ್ಥಿ ಸ್ಥಾನಮಾನ' },
  is_disabled: { en: 'Disability Status', kn: 'ಅಂಗವಿಕಲತೆ ಸ್ಥಿತಿ' },
  is_widow: { en: 'Widow Status', kn: 'ವಿಧವಾ ಸ್ಥಿತಿ' },
  is_senior_citizen: { en: 'Senior Citizen Status', kn: 'ಹಿರಿಯ ನಾಗರಿಕ ಸ್ಥಾನಮಾನ' },
  unemployment_days: {
    en: 'Days Unemployed Since Graduation (>= 180 days)',
    kn: 'ಪದವಿ ನಂತರದ ನಿರುದ್ಯೋಗ ದಿನಗಳು (>= 180 ದಿನಗಳು)',
  },
  is_taxpayer: {
    en: 'Income Tax / GST Return Payer Status',
    kn: 'ಆದಾಯ ತೆರಿಗೆ / ಜಿಎಸ್‌ಟಿ ಪಾವತಿ ಸ್ಥಿತಿ',
  },
};

const YUVA_NIDHI_QUALIFYING_EDUCATION = [
  'Diploma',
  'ITI/Diploma',
  'Graduate',
  'Undergraduate',
  'Post-Graduate',
  'Postgraduate',
  'Degree',
];

const YUVA_NIDHI_UNEMPLOYED_OCCUPATIONS = [
  'Unemployed',
  'Unemployed Graduate',
  'Job Seeker',
];

/**
 * Returns audited statutory eligibility rules for key schemes without mutating bundled catalogs.
 */
export function getAuditedRules(
  schemeSlug: string | undefined,
  baseRules: EligibilityRule[] | undefined,
  profile?: Partial<CitizenProfile> | null
): EligibilityRule[] | undefined {
  if (!schemeSlug) return baseRules;

  switch (schemeSlug) {
    case 'yuva-nidhi':
      return [
        {
          rule_name: 'Karnataka Domicile',
          rule_type: 'residence_state',
          operator: 'eq',
          target_value: 'Karnataka',
          description_en: 'Must have studied/resided in Karnataka for at least 6 years.',
          description_kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕನಿಷ್ಠ ೬ ವರ್ಷ ವ್ಯಾಸಂಗ/ವಾಸಸ್ಥಳ ಹೊಂದಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Degree / Diploma Completion',
          rule_type: 'education_level',
          operator: 'in',
          target_value: YUVA_NIDHI_QUALIFYING_EDUCATION,
          description_en: 'Must have passed a recognized Degree (Graduate/PG) or Diploma course.',
          description_kn: 'ಮಾನ್ಯತೆ ಪಡೆದ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಕೋರ್ಸ್ ಉತ್ತೀರ್ಣರಾಗಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: '180-Day Unemployment Window',
          rule_type: 'unemployment_days',
          operator: 'gte',
          target_value: 180,
          description_en: 'Must remain unemployed for at least 180 days after graduation.',
          description_kn: 'ಪದವಿ ಫಲಿತಾಂಶ ಪ್ರಕಟವಾಗಿ ಕನಿಷ್ಠ ೧೮೦ ದಿನಗಳವರೆಗೆ ಉದ್ಯೋಗ ದೊರೆತಿರಬಾರದು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Non-Student Status',
          rule_type: 'is_student',
          operator: 'bool_false',
          target_value: false,
          description_en: 'Must not be currently pursuing full-time higher education.',
          description_kn: 'ಪ್ರಸ್ತುತ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ದಾಖಲಾಗಿರಬಾರದು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Non-Employed & Non-Self-Employed Status',
          rule_type: 'occupation',
          operator: 'in',
          target_value: YUVA_NIDHI_UNEMPLOYED_OCCUPATIONS,
          description_en: 'Must not be salaried, employed, or engaged in self-employment.',
          description_kn: 'ಸರ್ಕಾರಿ, ಖಾಸಗಿ ಉದ್ಯೋಗ ಅಥವಾ ಸ್ವಯಂ ಉದ್ಯೋಗದಲ್ಲಿ ತೊಡಗಿರಬಾರದು.',
          is_mandatory: true,
        },
      ];

    case 'gruha-lakshmi':
      return [
        {
          rule_name: 'Karnataka Domicile',
          rule_type: 'residence_state',
          operator: 'eq',
          target_value: 'Karnataka',
          description_en: 'Must reside in Karnataka.',
          description_kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Female Applicant',
          rule_type: 'gender',
          operator: 'eq',
          target_value: 'female',
          description_en: 'Applicant must be a woman listed on the family ration card.',
          description_kn: 'ಅರ್ಜಿದಾರರು ಕುಟುಂಬದ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿನ ಮಹಿಳೆಯಾಗಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Woman Head of Household',
          rule_type: 'is_woman_head',
          operator: 'bool_true',
          target_value: true,
          description_en: 'Woman must be recognized as head of household on the ration card.',
          description_kn: 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಮಹಿಳೆಯು ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Ration Card Requirement',
          rule_type: 'ration_card_type',
          operator: 'in',
          target_value: ['AAY', 'BPL', 'APL'],
          description_en: 'Must possess valid AAY, BPL, or APL ration card.',
          description_kn: 'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Non-Taxpayer & Non-GST Filer',
          rule_type: 'is_taxpayer',
          operator: 'bool_false',
          target_value: false,
          description_en: 'Neither the woman applicant nor spouse may pay Income Tax or file GST returns.',
          description_kn: 'ಮಹಿಳೆ ಅಥವಾ ಪತಿ ಆದಾಯ ತೆರಿಗೆ ಅಥವಾ ಜಿಎಸ್‌ಟಿ ಪಾವತಿದಾರರಾಗಿರಬಾರದು.',
          is_mandatory: true,
        },
      ];

    case 'vidyasiri': {
      const cat = profile?.social_category?.trim().toUpperCase();
      // Statutory BCWD/Social Welfare ceiling: Rs 2.5L for SC/ST (and Cat-1), Rs 1.0L for OBC (2A/2B/3A/3B)/Minority
      const incomeCap = cat === 'OBC' || cat === 'MINORITY' ? 100000 : 250000;
      const capLabelEn = incomeCap === 100000 ? '₹1,00,000' : '₹2,50,000';
      const capLabelKn = incomeCap === 100000 ? '₹೧,೦೦,೦೦೦' : '₹೨,೫೦,೦೦೦';

      return [
        {
          rule_name: 'Karnataka Domicile',
          rule_type: 'residence_state',
          operator: 'eq',
          target_value: 'Karnataka',
          description_en: 'Applicant must be a permanent resident of Karnataka.',
          description_kn: 'ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Student Status',
          rule_type: 'is_student',
          operator: 'bool_true',
          target_value: true,
          description_en: 'Must be actively enrolled in a post-matric college course.',
          description_kn: 'ಮೆಟ್ರಿಕ್ ನಂತರದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.',
          is_mandatory: true,
        },
        {
          rule_name: 'Eligible Social Category',
          rule_type: 'social_category',
          operator: 'in',
          target_value: ['OBC', 'SC', 'ST', 'Minority'],
          description_en: 'Applicable to OBC (Cat-1/2A/2B/3A/3B), SC, ST, and Minority students.',
          description_kn: 'ಹಿಂದುಳಿದ ವರ್ಗ (OBC), ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ ಹಾಗೂ ಅಲ್ಪಸಂಖ್ಯಾತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅನ್ವಯ.',
          is_mandatory: true,
        },
        {
          rule_name: 'Category Income Ceiling',
          rule_type: 'annual_income',
          operator: 'lte',
          target_value: incomeCap,
          description_en: `Annual family income must be <= ${capLabelEn} (<= ₹2.5L for SC/ST; <= ₹1.0L for OBC/Minority).`,
          description_kn: `ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ${capLabelKn} ಮೀರಬಾರದು (SC/ST: ₹೨.೫ ಲಕ್ಷ; OBC/ಅಲ್ಪಸಂಖ್ಯಾತ: ₹೧.೦ ಲಕ್ಷ).`,
          is_mandatory: true,
        },
      ];
    }

    default:
      return baseRules;
  }
}

/**
 * Returns a shallow clone of a Scheme with audited rules applied.
 */
export function applyStatutoryRuleAudit(scheme: Scheme): Scheme {
  const audited = getAuditedRules(scheme.slug, scheme.rules);
  if (audited === scheme.rules) return scheme;
  return { ...scheme, rules: audited };
}

/**
 * Extracts the corresponding value from CitizenProfile for a given rule_type.
 */
function getProfileValue(profile: Partial<CitizenProfile>, ruleType: string): unknown {
  switch (ruleType) {
    case 'residence_state':
      return profile.state;
    case 'age':
      return profile.age;
    case 'gender':
      return profile.gender;
    case 'district':
      return profile.district;
    case 'occupation':
      return profile.occupation;
    case 'education_level':
      return profile.education_level;
    case 'annual_income':
      return profile.annual_income;
    case 'ration_card_type':
      return profile.ration_card_type;
    case 'is_farmer':
      return profile.is_farmer;
    case 'is_woman_head':
      return profile.is_woman_head;
    case 'social_category':
      return profile.social_category;
    case 'is_student':
      return profile.is_student;
    case 'is_disabled':
      return profile.is_disabled;
    case 'is_widow':
      return profile.is_widow;
    case 'is_senior_citizen':
      return profile.is_senior_citizen ?? (profile.age !== undefined ? profile.age >= 60 : undefined);
    case 'unemployment_days':
      return profile.unemployment_days;
    case 'is_taxpayer':
      // Priority BPL/AAY ration card households fall below the IT/GST threshold unless explicitly flagged
      if (profile.is_taxpayer !== undefined) return profile.is_taxpayer;
      if (profile.ration_card_type === 'BPL' || profile.ration_card_type === 'AAY') return false;
      return undefined;
    default:
      return (profile as Record<string, unknown>)[ruleType];
  }
}

/**
 * Evaluates whether a rule matches the given profile value.
 */
function evaluateOperator(operator: EligibilityRule['operator'], actual: unknown, target: unknown): boolean {
  switch (operator) {
    case 'eq':
      if (typeof actual === 'string' && typeof target === 'string') {
        return actual.trim().toLowerCase() === target.trim().toLowerCase();
      }
      return actual === target;

    case 'neq':
      if (typeof actual === 'string' && typeof target === 'string') {
        return actual.trim().toLowerCase() !== target.trim().toLowerCase();
      }
      return actual !== target;

    case 'gt':
      return Number(actual) > Number(target);

    case 'gte':
      return Number(actual) >= Number(target);

    case 'lt':
      return Number(actual) < Number(target);

    case 'lte':
      return Number(actual) <= Number(target);

    case 'in':
      if (Array.isArray(target)) {
        const actualStr = String(actual).trim().toLowerCase();
        return target.some((val) => String(val).trim().toLowerCase() === actualStr);
      }
      return false;

    case 'bool_true':
      return Boolean(actual) === true;

    case 'bool_false':
      return Boolean(actual) === false;

    default:
      return false;
  }
}

/**
 * Evaluates deterministic eligibility rules (or a Scheme) against a citizen profile.
 * Never rejects due to missing fields—flags "More Information Required" instead.
 */
export function evaluateEligibility(
  rulesOrScheme: EligibilityRule[] | Scheme | undefined,
  profile: Partial<CitizenProfile> | null | undefined,
  schemeSlug?: string
): EligibilityEvaluation {
  const isSchemeObj = Boolean(rulesOrScheme && !Array.isArray(rulesOrScheme) && 'slug' in rulesOrScheme);
  const resolvedSlug = schemeSlug ?? (isSchemeObj ? (rulesOrScheme as Scheme).slug : undefined);
  const rawRules = isSchemeObj ? (rulesOrScheme as Scheme).rules : (rulesOrScheme as EligibilityRule[] | undefined);
  const rules = getAuditedRules(resolvedSlug, rawRules, profile);

  if (!rules || rules.length === 0) {
    return {
      status: 'Potentially Eligible',
      score: 100,
      matchedRules: [],
      unmatchedRules: [],
      missingFields: [],
      verificationNotes: ['General public program. Subject to administrative department verification.'],
    };
  }

  if (!profile || Object.keys(profile).length === 0) {
    const missing: MissingFieldItem[] = [];
    rules.forEach((r) => {
      const fieldKey = r.rule_type === 'residence_state' ? 'state' : r.rule_type;
      const label = FIELD_LABELS[fieldKey] || { en: r.rule_name, kn: r.rule_name };
      if (!missing.some((m) => m.field === fieldKey)) {
        missing.push({ field: fieldKey, label_en: label.en, label_kn: label.kn });
      }
    });

    return {
      status: 'More Information Required',
      score: 0,
      matchedRules: [],
      unmatchedRules: [],
      missingFields: missing,
      verificationNotes: ['Complete your non-sensitive citizen profile to evaluate precise scheme eligibility.'],
    };
  }

  const matchedRules: EligibilityEvaluation['matchedRules'] = [];
  const unmatchedRules: EligibilityEvaluation['unmatchedRules'] = [];
  const missingFields: MissingFieldItem[] = [];
  const verificationNotes: string[] = [];

  for (const rule of rules) {
    const actualValue = getProfileValue(profile, rule.rule_type);

    if (actualValue === undefined || actualValue === null || actualValue === '') {
      const fieldKey = rule.rule_type === 'residence_state' ? 'state' : rule.rule_type;
      const label = FIELD_LABELS[fieldKey] || { en: rule.rule_name, kn: rule.rule_name };
      if (!missingFields.some((m) => m.field === fieldKey)) {
        missingFields.push({ field: fieldKey, label_en: label.en, label_kn: label.kn });
      }
      continue;
    }

    const isMatched = evaluateOperator(rule.operator, actualValue, rule.target_value);

    if (isMatched) {
      matchedRules.push({
        rule_name: rule.rule_name,
        description_en: rule.description_en,
        description_kn: rule.description_kn,
        target_value: rule.target_value,
      });
    } else {
      unmatchedRules.push({
        rule_name: rule.rule_name,
        description_en: rule.description_en,
        description_kn: rule.description_kn,
        target_value: rule.target_value,
        actual_value: actualValue,
      });
    }
  }

  if (rules.some((r) => r.rule_type === 'annual_income' || r.rule_type === 'social_category')) {
    verificationNotes.push('Requires official digital Income/Caste certificate from Nadakacheri (15-digit RD number).');
  }
  if (rules.some((r) => r.rule_type === 'is_farmer')) {
    verificationNotes.push('Requires verified agricultural landholding record from Bhoomi / FRUITS database.');
  }
  if (rules.some((r) => r.rule_type === 'ration_card_type' || r.rule_type === 'is_woman_head' || r.rule_type === 'is_taxpayer')) {
    verificationNotes.push('Family ration card and non-IT/non-GST status verified against Food & Civil Supplies & Revenue databases.');
  }
  if (rules.some((r) => r.rule_type === 'unemployment_days')) {
    verificationNotes.push('Requires monthly unemployment self-declaration and NAD degree/diploma verification.');
  }
  if (verificationNotes.length === 0) {
    verificationNotes.push('Self-declaration verified at the time of official application on government portal.');
  }

  let status: EligibilityEvaluation['status'];
  if (unmatchedRules.length > 0) {
    status = 'Criteria Not Matched';
  } else if (missingFields.length > 0) {
    status = 'More Information Required';
  } else {
    status = 'Potentially Eligible';
  }

  const totalEvaluated = matchedRules.length + unmatchedRules.length + missingFields.length;
  const score = totalEvaluated > 0 ? Math.round((matchedRules.length / totalEvaluated) * 100) : 0;

  return {
    status,
    score,
    matchedRules,
    unmatchedRules,
    missingFields,
    verificationNotes,
  };
}
