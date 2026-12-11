import { describe, it, expect } from 'vitest';
import { MOCK_SCHEMES } from '@/data/mockSchemes';
import { evaluateEligibility, getAuditedRules } from '@/lib/eligibilityEngine';
import { searchSchemesTfIdf, generateGroundedRAGResponse } from '@/lib/aiEngine';
import { CitizenProfile, EligibilityRule, Scheme } from '@/types';

const findScheme = (slug: string): Scheme => {
  const s = MOCK_SCHEMES.find((item) => item.slug === slug);
  if (!s) throw new Error(`Missing scheme in catalog: ${slug}`);
  return s;
};

describe('Deterministic Eligibility Engine & Statutory Rule Audits', () => {
  it('enforces exact inclusive and strict boundary income checks', () => {
    const incomeRule: EligibilityRule[] = [
      {
        rule_name: 'Income Cap',
        rule_type: 'annual_income',
        operator: 'lte',
        target_value: 100000,
        description_en: 'Income <= 100000',
        description_kn: 'Income <= 100000',
        is_mandatory: true,
      },
    ];

    expect(evaluateEligibility(incomeRule, { state: 'Karnataka', annual_income: 100000 }).status).toBe(
      'Potentially Eligible'
    );
    expect(evaluateEligibility(incomeRule, { state: 'Karnataka', annual_income: 100001 }).status).toBe(
      'Criteria Not Matched'
    );
  });

  it('never falsely rejects when profile fields are missing, returning "More Information Required"', () => {
    const rules: EligibilityRule[] = [
      {
        rule_name: 'Karnataka Domicile',
        rule_type: 'residence_state',
        operator: 'eq',
        target_value: 'Karnataka',
        description_en: 'Karnataka resident',
        description_kn: 'Karnataka resident',
        is_mandatory: true,
      },
      {
        rule_name: 'Income Ceiling',
        rule_type: 'annual_income',
        operator: 'lte',
        target_value: 200000,
        description_en: 'Income <= 2L',
        description_kn: 'Income <= 2L',
        is_mandatory: true,
      },
    ];

    const emptyEval = evaluateEligibility(rules, {});
    expect(emptyEval.status).toBe('More Information Required');
    expect(emptyEval.missingFields.map((f) => f.field)).toEqual(['state', 'annual_income']);

    const partialEval = evaluateEligibility(rules, { state: 'Karnataka' });
    expect(partialEval.status).toBe('More Information Required');
    expect(partialEval.matchedRules).toHaveLength(1);
    expect(partialEval.missingFields.map((f) => f.field)).toEqual(['annual_income']);
  });

  it('evaluates `in`, `gte`, and `bool_true` operators deterministically', () => {
    const farmerSeniorRule: EligibilityRule[] = [
      {
        rule_name: 'Farmer Status',
        rule_type: 'is_farmer',
        operator: 'bool_true',
        target_value: true,
        description_en: 'Must be farmer',
        description_kn: 'Farmer',
        is_mandatory: true,
      },
      {
        rule_name: 'Senior Age',
        rule_type: 'age',
        operator: 'gte',
        target_value: 60,
        description_en: 'Age >= 60',
        description_kn: 'Age >= 60',
        is_mandatory: true,
      },
      {
        rule_name: 'Ration Card',
        rule_type: 'ration_card_type',
        operator: 'in',
        target_value: ['BPL', 'AAY'],
        description_en: 'BPL or AAY card',
        description_kn: 'BPL/AAY',
        is_mandatory: true,
      },
    ];

    const match = evaluateEligibility(farmerSeniorRule, {
      state: 'Karnataka',
      is_farmer: true,
      age: 60,
      ration_card_type: 'BPL',
    });
    expect(match.status).toBe('Potentially Eligible');
    expect(match.score).toBe(100);

    const underAge = evaluateEligibility(farmerSeniorRule, {
      state: 'Karnataka',
      is_farmer: true,
      age: 59,
      ration_card_type: 'AAY',
    });
    expect(underAge.status).toBe('Criteria Not Matched');
    expect(underAge.unmatchedRules[0].rule_name).toBe('Senior Age');
  });

  it('audits yuva-nidhi: accepts unemployed Karnataka Graduate with >= 180 days unemployment', () => {
    const yuvaNidhi = findScheme('yuva-nidhi');
    const qualifiedYouth: Partial<CitizenProfile> = {
      state: 'Karnataka',
      education_level: 'Graduate',
      unemployment_days: 180,
      is_student: false,
      occupation: 'Unemployed',
    };

    const res = evaluateEligibility(yuvaNidhi, qualifiedYouth);
    expect(res.status).toBe('Potentially Eligible');
    expect(res.score).toBe(100);
  });

  it('audits yuva-nidhi: rejects students, self-employed, <180 days, and non-Karnataka profiles', () => {
    const yuvaNidhi = findScheme('yuva-nidhi');

    expect(
      evaluateEligibility(yuvaNidhi, {
        state: 'Karnataka',
        education_level: 'Graduate',
        unemployment_days: 179,
        is_student: false,
        occupation: 'Unemployed',
      }).status
    ).toBe('Criteria Not Matched');

    expect(
      evaluateEligibility(yuvaNidhi, {
        state: 'Karnataka',
        education_level: 'Graduate',
        unemployment_days: 220,
        is_student: true,
        occupation: 'Unemployed',
      }).status
    ).toBe('Criteria Not Matched');

    expect(
      evaluateEligibility(yuvaNidhi, {
        state: 'Karnataka',
        education_level: 'Diploma',
        unemployment_days: 200,
        is_student: false,
        occupation: 'Self-Employed',
      }).status
    ).toBe('Criteria Not Matched');

    expect(
      evaluateEligibility(yuvaNidhi, {
        state: 'Tamil Nadu',
        education_level: 'Graduate',
        unemployment_days: 240,
        is_student: false,
        occupation: 'Unemployed',
      }).status
    ).toBe('Criteria Not Matched');
  });

  it('audits yuva-nidhi: flags missing 180-day window without false rejection', () => {
    const yuvaNidhi = findScheme('yuva-nidhi');
    const res = evaluateEligibility(yuvaNidhi, {
      state: 'Karnataka',
      education_level: 'Diploma',
      is_student: false,
      occupation: 'Unemployed',
    });

    expect(res.status).toBe('More Information Required');
    expect(res.missingFields.some((f) => f.field === 'unemployment_days')).toBe(true);
  });

  it('audits gruha-lakshmi: verifies woman head, ration card, gender, and taxpayer/GST exclusion', () => {
    const gruhaLakshmi = findScheme('gruha-lakshmi');

    // Demo BPL woman head qualifies cleanly
    expect(
      evaluateEligibility(gruhaLakshmi, {
        state: 'Karnataka',
        gender: 'female',
        is_woman_head: true,
        ration_card_type: 'BPL',
      }).status
    ).toBe('Potentially Eligible');

    // No ration card or explicit taxpayer/GST payer fails
    expect(
      evaluateEligibility(gruhaLakshmi, {
        state: 'Karnataka',
        gender: 'female',
        is_woman_head: true,
        ration_card_type: 'none',
        is_taxpayer: false,
      }).status
    ).toBe('Criteria Not Matched');

    expect(
      evaluateEligibility(gruhaLakshmi, {
        state: 'Karnataka',
        gender: 'female',
        is_woman_head: true,
        ration_card_type: 'APL',
        is_taxpayer: true,
      }).status
    ).toBe('Criteria Not Matched');

    // APL holder without declared IT/GST status asks for clarification
    const aplUnspecified = evaluateEligibility(gruhaLakshmi, {
      state: 'Karnataka',
      gender: 'female',
      is_woman_head: true,
      ration_card_type: 'APL',
    });
    expect(aplUnspecified.status).toBe('More Information Required');
    expect(aplUnspecified.missingFields.some((f) => f.field === 'is_taxpayer')).toBe(true);
  });

  it('audits vidyasiri: applies category-stratified income ceilings (OBC <= 1L, SC/ST <= 2.5L)', () => {
    const vidyasiri = findScheme('vidyasiri');

    // OBC student at Rs 1.5L exceeds statutory 1.0L OBC cap
    expect(
      evaluateEligibility(vidyasiri, {
        state: 'Karnataka',
        is_student: true,
        social_category: 'OBC',
        annual_income: 150000,
      }).status
    ).toBe('Criteria Not Matched');

    // OBC student at exact 1.0L ceiling passes
    expect(
      evaluateEligibility(vidyasiri, {
        state: 'Karnataka',
        is_student: true,
        social_category: 'OBC',
        annual_income: 100000,
      }).status
    ).toBe('Potentially Eligible');

    // SC student at 2.5L ceiling passes
    expect(
      evaluateEligibility(vidyasiri, {
        state: 'Karnataka',
        is_student: true,
        social_category: 'SC',
        annual_income: 250000,
      }).status
    ).toBe('Potentially Eligible');

    // General category student is ineligible
    expect(
      evaluateEligibility(vidyasiri, {
        state: 'Karnataka',
        is_student: true,
        social_category: 'General',
        annual_income: 80000,
      }).status
    ).toBe('Criteria Not Matched');

    // Does not mutate raw catalog array
    expect(getAuditedRules('vidyasiri', vidyasiri.rules, { social_category: 'OBC' })?.length).toBe(4);
  });
});

describe('TF-IDF + Cosine Similarity RAG Retrieval Engine', () => {
  it('retrieves relevant crop/farmer schemes from natural queries without exact title substrings', () => {
    const hits = searchSchemesTfIdf('financial aid for crop drought damage', {
      state: 'Karnataka',
      is_farmer: true,
      annual_income: 80000,
    });

    expect(hits.length).toBeGreaterThan(0);
    const slugs = hits.map((h) => h.scheme.slug);
    expect(slugs.some((s) => s.includes('kisan') || s.includes('fasal') || s.includes('krishi'))).toBe(true);
    expect(hits[0].cosineScore).toBeGreaterThan(0.03);
  });

  it('supports bilingual Kannada queries and returns grounded citations', () => {
    const res = generateGroundedRAGResponse('ವಿದ್ಯಾರ್ಥಿ ವಿದ್ಯಾರ್ಥಿವೇತನ', 'kn', {
      state: 'Karnataka',
      is_student: true,
      social_category: 'OBC',
      annual_income: 85000,
    });

    expect(res.relatedSchemes.length).toBeGreaterThan(0);
    expect(res.sources.length).toBeGreaterThan(0);
    expect(res.reply).toContain('TF-IDF');
  });
});

