import { CitizenProfile, EligibilityEvaluation, Language, Scheme } from '@/types';
import { MOCK_SCHEMES } from '@/data/mockSchemes';
import { applyStatutoryRuleAudit, evaluateEligibility } from '@/lib/eligibilityEngine';

export interface RankedSchemeHit {
  scheme: Scheme;
  cosineScore: number;
  eligibility: EligibilityEvaluation;
  combinedScore: number;
}

export interface GroundedRAGResult {
  reply: string;
  sources: Array<{
    title: string;
    url: string;
    verified_date?: string;
  }>;
  relatedSchemes: Array<{
    slug: string;
    title: string;
    score?: number;
    eligibilityStatus?: string;
  }>;
}

interface TfIdfIndex {
  schemes: Scheme[];
  idf: Map<string, number>;
  docVectors: Array<Map<string, number>>;
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'any', 'are', 'as', 'at', 'be', 'by', 'can', 'do', 'for',
  'from', 'get', 'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or',
  'our', 'scheme', 'schemes', 'tell', 'that', 'the', 'this', 'to', 'what',
  'which', 'who', 'will', 'with', 'you', 'your', 'yojana', 'need', 'want',
  'help', 'give', 'show', 'list', 'please', 'about', 'ಯಾವ', 'ನನ್ನ', 'ಮತ್ತು', 'ಬಗ್ಗೆ',
]);

// Cross-lingual English + Kannada synonym expansion map for civic/CSR domain concepts
const SYNONYM_MAP: Record<string, string[]> = {
  farmer: ['agriculture', 'kisan', 'crop', 'land', 'irrigation', 'bhagya', 'raitha', 'krishi', 'ರೈತ', 'ಕೃಷಿ'],
  agriculture: ['farmer', 'kisan', 'crop', 'irrigation', 'loan', 'subsidy', 'fasal', 'ಕೃಷಿ', 'ರೈತ'],
  crop: ['agriculture', 'farmer', 'fasal', 'bima', 'kisan', 'insurance', 'loan', 'ಬೆಳೆ'],
  drought: ['crop', 'agriculture', 'fasal', 'bima', 'insurance', 'kisan', 'irrigation'],
  student: ['education', 'scholarship', 'college', 'vidyasiri', 'hostel', 'stem', 'ssp', 'nsp', 'ವಿದ್ಯಾರ್ಥಿ'],
  scholarship: ['education', 'student', 'vidyasiri', 'infosys', 'tata', 'santoor', 'reliance', 'hdfc', 'ಪ್ರೋತ್ಸಾಹ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  college: ['education', 'student', 'scholarship', 'vidyasiri', 'post-matric', 'degree'],
  daughter: ['female', 'girl', 'women', 'stem', 'santoor', 'bhagyalakshmi', 'sukanya', 'education'],
  girl: ['female', 'women', 'stem', 'santoor', 'bhagyalakshmi', 'shakti', 'education'],
  woman: ['women_child', 'female', 'gruha', 'lakshmi', 'shakti', 'mathru', 'stree', 'uddyogini', 'ಮಹಿಳೆ'],
  women: ['women_child', 'female', 'gruha', 'lakshmi', 'shakti', 'mathru', 'stree', 'uddyogini', 'ಮಹಿಳೆ'],
  mother: ['mathru', 'poorna', 'maternity', 'pregnant', 'women_child', 'lakshmi', 'ತಾಯಿ'],
  unemployed: ['employment', 'yuva', 'nidhi', 'allowance', 'stipend', 'graduate', 'diploma', 'ನಿರುದ್ಯೋಗಿ'],
  job: ['employment', 'yuva', 'nidhi', 'skill', 'startup', 'elevate', 'vishwakarma', 'ಉದ್ಯೋಗ'],
  business: ['employment', 'loan', 'mudra', 'svanidhi', 'vishwakarma', 'startup', 'uddyogini', 'enterprise'],
  startup: ['employment', 'elevate', 'mudra', 'seed', 'innovation', 'grant'],
  health: ['healthcare', 'ayushman', 'arogya', 'yeshasvini', 'hospital', 'insurance', 'medical', 'dialysis', 'ಆರೋಗ್ಯ'],
  hospital: ['healthcare', 'ayushman', 'arogya', 'yeshasvini', 'cashless', 'treatment', 'medical'],
  medical: ['healthcare', 'ayushman', 'hospital', 'insurance', 'tata', 'biocon', 'treatment'],
  house: ['housing', 'pmay', 'basava', 'vasati', 'home', 'shelter', 'ಮನೆ', 'ವಸತಿ'],
  home: ['housing', 'pmay', 'basava', 'vasati', 'gruha', 'jyothi', 'solar'],
  solar: ['housing', 'surya', 'ghar', 'rooftop', 'electricity', 'subsidy', 'kw'],
  electricity: ['jyothi', 'gruha', 'solar', 'surya', 'ghar', 'power', 'free'],
  pension: ['social_welfare', 'senior', 'atal', 'apy', 'sandhya', 'widow', 'nsap', 'disability', 'ಪಿಂಚಣಿ'],
  old: ['senior', 'pension', 'sandhya', 'atal', 'nsap', 'social_welfare', 'elderly'],
  senior: ['pension', 'sandhya', 'suraksha', 'atal', 'social_welfare', 'ಹಿರಿಯ'],
  disabled: ['disability', 'udid', 'nsap', 'social_welfare', 'pension', 'ಅಂಗವಿಕಲ'],
  csr: ['private_csr', 'foundation', 'infosys', 'tata', 'azim', 'premji', 'reliance', 'hdfc', 'wipro', 'siemens'],
  private: ['private_csr', 'csr', 'foundation', 'corporate', 'infosys', 'tata', 'reliance'],
  foundation: ['private_csr', 'csr', 'infosys', 'tata', 'azim', 'premji', 'reliance', 'hdfc', 'wipro'],
  gruha: ['gruha', 'lakshmi', 'jyothi', 'ಗೃಹಲಕ್ಷ್ಮಿ', 'ಗೃಹಜ್ಯೋತಿ'],
  lakshmi: ['gruha-lakshmi', 'lakshmi', 'women_child', '2000', 'ಗೃಹಲಕ್ಷ್ಮಿ'],
  kisan: ['pm-kisan', 'kisan', 'farmer', 'agriculture', '6000', 'ಕಿಸಾನ್'],
  vidyasiri: ['vidyasiri', 'education', 'stipend', 'hostel', 'bcwd', 'ವಿದ್ಯಾಸಿರಿ'],
  // Kannada root triggers
  'ರೈತ': ['farmer', 'agriculture', 'kisan', 'crop', 'bima', 'raitha'],
  'ಕೃಷಿ': ['agriculture', 'farmer', 'kisan', 'crop', 'irrigation'],
  'ವಿದ್ಯಾರ್ಥಿ': ['student', 'education', 'scholarship', 'vidyasiri', 'stem'],
  'ವಿದ್ಯಾರ್ಥಿವೇತನ': ['scholarship', 'education', 'student', 'infosys', 'vidyasiri'],
  'ಮಹಿಳೆ': ['women_child', 'female', 'gruha', 'lakshmi', 'shakti'],
  'ಗೃಹಲಕ್ಷ್ಮಿ': ['gruha', 'lakshmi', 'gruha-lakshmi', 'women_child'],
  'ಯುವನಿಧಿ': ['yuva', 'nidhi', 'yuva-nidhi', 'unemployed', 'employment'],
  'ಆರೋಗ್ಯ': ['healthcare', 'ayushman', 'arogya', 'yeshasvini', 'medical'],
  'ಮನೆ': ['housing', 'pmay', 'basava', 'vasati', 'solar'],
  'ಪಿಂಚಣಿ': ['pension', 'social_welfare', 'senior', 'atal', 'nsap'],
  'ಸಿಎಸ್': ['private_csr', 'csr', 'foundation', 'infosys', 'tata'],
};

/**
 * Tokenizes English and Kannada Unicode strings cleanly.
 */
export function tokenizeText(text: string): string[] {
  if (!text) return [];
  // Include \p{M} combining marks so Kannada matras and virama/halant stay attached to words
  const matches = text.toLowerCase().match(/[\p{L}\p{M}\p{N}-]+/gu) || [];
  const tokens: string[] = [];
  for (const raw of matches) {
    // Split hyphenated slugs into both whole token and parts for higher recall
    if (raw.includes('-')) {
      tokens.push(raw);
      for (const sub of raw.split('-')) {
        if (sub.length > 1 && !STOP_WORDS.has(sub)) tokens.push(sub);
      }
      continue;
    }
    if (raw.length > 1 && !STOP_WORDS.has(raw)) {
      tokens.push(raw);
    }
  }
  return tokens;
}

/**
 * Expands query tokens using curated English/Kannada domain synonyms.
 */
export function expandQueryTerms(tokens: string[]): string[] {
  const expanded = [...tokens];
  for (const token of tokens) {
    const direct = SYNONYM_MAP[token];
    if (direct) expanded.push(...direct);
    for (const [key, syns] of Object.entries(SYNONYM_MAP)) {
      if (key.length > 2 && token.startsWith(key) && token !== key) {
        expanded.push(...syns);
      }
    }
  }
  return expanded;
}

function normalizeVector(vec: Map<string, number>): Map<string, number> {
  let sumSq = 0;
  for (const val of vec.values()) sumSq += val * val;
  if (sumSq === 0) return vec;
  const norm = Math.sqrt(sumSq);
  const out = new Map<string, number>();
  for (const [k, v] of vec.entries()) {
    out.set(k, v / norm);
  }
  return out;
}

function buildSchemeTextCorpus(scheme: Scheme): string {
  const en = scheme.translations?.en;
  const kn = scheme.translations?.kn;
  const sectorTokens = scheme.sector_type === 'Private_CSR' ? 'private_csr csr foundation corporate' : 'government govt public';

  // Weight titles 3x and structural taxonomy 2x to sharpen retrieval precision
  return [
    scheme.slug, scheme.slug, scheme.slug,
    en?.title, en?.title, en?.title,
    kn?.title, kn?.title, kn?.title,
    scheme.category, scheme.category,
    scheme.benefit_type, scheme.benefit_type,
    scheme.level, scheme.level,
    sectorTokens, sectorTokens,
    scheme.sponsoring_agency,
    scheme.benefit_amount_desc,
    en?.short_description,
    en?.detailed_description,
    en?.benefits_summary,
    en?.eligibility_summary,
    kn?.short_description,
    kn?.benefits_summary,
    ...(scheme.documents?.map((d) => `${d.document_name_en} ${d.document_name_kn} ${d.issuance_authority || ''}`) || []),
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Builds an L2-normalized TF-IDF vector index over the scheme catalog.
 */
export function buildTfIdfIndex(schemes: Scheme[] = MOCK_SCHEMES): TfIdfIndex {
  const auditedSchemes = schemes.map(applyStatutoryRuleAudit);
  const N = auditedSchemes.length;
  const docTermCounts: Array<Map<string, number>> = [];
  const df = new Map<string, number>();

  for (const scheme of auditedSchemes) {
    const tokens = tokenizeText(buildSchemeTextCorpus(scheme));
    const counts = new Map<string, number>();
    for (const tok of tokens) {
      counts.set(tok, (counts.get(tok) || 0) + 1);
    }
    docTermCounts.push(counts);
    for (const uniqueTok of counts.keys()) {
      df.set(uniqueTok, (df.get(uniqueTok) || 0) + 1);
    }
  }

  const idf = new Map<string, number>();
  for (const [term, freq] of df.entries()) {
    idf.set(term, Math.log((N + 1) / (freq + 1)) + 1);
  }

  const docVectors = docTermCounts.map((counts) => {
    const raw = new Map<string, number>();
    for (const [term, tf] of counts.entries()) {
      const weight = (1 + Math.log(tf)) * (idf.get(term) || 1);
      raw.set(term, weight);
    }
    return normalizeVector(raw);
  });

  return { schemes: auditedSchemes, idf, docVectors };
}

let cachedDefaultIndex: TfIdfIndex | null = null;
function getIndex(schemes: Scheme[]): TfIdfIndex {
  if (schemes === MOCK_SCHEMES) {
    if (!cachedDefaultIndex) cachedDefaultIndex = buildTfIdfIndex(MOCK_SCHEMES);
    return cachedDefaultIndex;
  }
  return buildTfIdfIndex(schemes);
}

/**
 * Retrieves and ranks schemes via TF-IDF Cosine Similarity boosted by deterministic eligibility.
 */
export function searchSchemesTfIdf(
  query: string,
  profile?: Partial<CitizenProfile> | null,
  topK: number = 3,
  schemes: Scheme[] = MOCK_SCHEMES
): RankedSchemeHit[] {
  const index = getIndex(schemes);
  const baseTokens = tokenizeText(query);
  if (baseTokens.length === 0) return [];

  const expandedTokens = expandQueryTerms(baseTokens);
  const qCounts = new Map<string, number>();
  // Give original user terms 2x weight relative to synonym expansions
  for (const t of baseTokens) qCounts.set(t, (qCounts.get(t) || 0) + 2);
  for (const t of expandedTokens) qCounts.set(t, (qCounts.get(t) || 0) + 1);

  const rawQVec = new Map<string, number>();
  for (const [term, tf] of qCounts.entries()) {
    const termIdf = index.idf.get(term);
    if (termIdf !== undefined) {
      rawQVec.set(term, (1 + Math.log(tf)) * termIdf);
    }
  }
  const qVec = normalizeVector(rawQVec);
  if (qVec.size === 0) return [];

  const scored: RankedSchemeHit[] = index.schemes.map((scheme, i) => {
    const docVec = index.docVectors[i];
    let cosine = 0;
    for (const [term, qWeight] of qVec.entries()) {
      const dWeight = docVec.get(term);
      if (dWeight !== undefined) {
        cosine += qWeight * dWeight;
      }
    }

    const eligibility = evaluateEligibility(scheme, profile);
    let eligibilityBoost = 0;
    if (cosine > 0.03) {
      if (eligibility.status === 'Potentially Eligible') eligibilityBoost = 0.14;
      else if (eligibility.status === 'More Information Required') eligibilityBoost = 0.04;
    }

    return {
      scheme,
      cosineScore: cosine,
      eligibility,
      combinedScore: cosine + eligibilityBoost,
    };
  });

  scored.sort((a, b) => b.combinedScore - a.combinedScore);
  return scored.filter((item) => item.cosineScore > 0.03).slice(0, topK);
}

function isEligibilityIntentQuery(query: string): boolean {
  const q = query.toLowerCase();
  const triggers = [
    'match my profile', 'eligible for', 'am i eligible', 'do i qualify',
    'what schemes apply', 'for me', 'my profile', 'ಅರ್ಹ', 'ಯಾವ ಯೋಜನೆ', 'ನನ್ನ ಪ್ರೊಫೈಲ್',
  ];
  return triggers.some((t) => q.includes(t));
}

/**
 * Generates a bilingual, citation-grounded RAG response powered by TF-IDF + Eligibility Engine.
 */
export function generateGroundedRAGResponse(
  query: string,
  language: Language,
  profile?: Partial<CitizenProfile> | null,
  schemes: Scheme[] = MOCK_SCHEMES
): GroundedRAGResult {
  const audited = schemes.map(applyStatutoryRuleAudit);

  // 1. Profile-Wide Eligibility Intent
  if (isEligibilityIntentQuery(query)) {
    const eligibleList = audited
      .map((s) => ({ scheme: s, ev: evaluateEligibility(s, profile) }))
      .filter((item) => item.ev.status === 'Potentially Eligible');

    if (eligibleList.length > 0) {
      const topSlice = eligibleList.slice(0, 4);
      const bullets = topSlice
        .map(({ scheme }) => {
          const title = scheme.translations?.[language]?.title || scheme.translations?.en?.title || scheme.slug;
          return `• **[${title}](/schemes/${scheme.slug})**: ${scheme.benefit_amount_desc}`;
        })
        .join('\n');

      const reply =
        language === 'kn'
          ? `ನಿಮ್ಮ ಪ್ರಸ್ತುತ ನಾಗರಿಕ ಪ್ರೊಫೈಲ್ ಪ್ರಕಾರ ನೀವು ಈ ಕೆಳಗಿನ **${eligibleList.length} ಯೋಜನೆಗಳಿಗೆ** ಸಂಭಾವ್ಯ ಅರ್ಹರಾಗಿದ್ದೀರಿ:\n\n${bullets}\n\nಇನ್ನಷ್ಟು ವಿವರಗಳಿಗಾಗಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಯೋಜನೆಯ ಹೆಸರಿನ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.`
          : `Based on your citizen profile parameters, our deterministic engine found **${eligibleList.length} potentially eligible programs**:\n\n${bullets}\n\nClick any scheme below to inspect verified documents and start the application tracker.`;

      return {
        reply,
        sources: topSlice.slice(0, 3).map(({ scheme }) => ({
          title: `${scheme.sponsoring_agency} Gazette Reference`,
          url: scheme.official_portal_url,
          verified_date: scheme.last_verified_at?.split('T')[0] || '2026-10-20',
        })),
        relatedSchemes: topSlice.map(({ scheme, ev }) => ({
          slug: scheme.slug,
          title: scheme.translations?.[language]?.title || scheme.translations?.en?.title || scheme.slug,
          eligibilityStatus: ev.status,
        })),
      };
    }
  }

  // 2. TF-IDF + Cosine Similarity Grounded Retrieval + Live Eligibility Boost
  const rankedHits = searchSchemesTfIdf(query, profile, 3, audited);
  if (rankedHits.length > 0) {
    const top = rankedHits[0];
    const primary = top.scheme;
    const trans = primary.translations?.[language] || primary.translations?.en;
    const simPct = Math.min(99, Math.max(15, Math.round(top.cosineScore * 100)));

    const docList =
      primary.documents
        ?.map((d) => `- ${language === 'kn' ? d.document_name_kn : d.document_name_en} (${d.issuance_authority || 'Govt Authority'})`)
        .join('\n') || 'Standard identity & domicile documentation';

    const ruleList =
      primary.rules
        ?.map((r) => `- ${language === 'kn' ? r.description_kn : r.description_en}`)
        .join('\n') || 'As per official government order / foundation charter';

    const reply =
      language === 'kn'
        ? `**${trans?.title}** (TF-IDF ಹೊಂದಾಣಿಕೆ: ${simPct}% • ಸ್ಥಿತಿ: ${top.eligibility.status}):\n\n` +
          `• **ಸೌಲಭ್ಯ:** ${primary.benefit_amount_desc}\n` +
          `• **ಅರ್ಹತಾ ನಿಯಮಗಳು:**\n${ruleList}\n\n` +
          `• **ಅಗತ್ಯ ದಾಖಲೆಗಳು:**\n${docList}\n\n` +
          `ಪೂರ್ಣ ವಿವರಗಳು ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಗಾಗಿ [ಯೋಜನೆಯ ವಿವರ ಪುಟವನ್ನು ನೋಡಿ](/schemes/${primary.slug}).`
        : `Verified guidance for **${trans?.title}** *(TF-IDF Match: ${simPct}% • Profile Status: ${top.eligibility.status})*:\n\n` +
          `• **Financial Benefit:** ${primary.benefit_amount_desc}\n` +
          `• **Statutory Eligibility Rules:**\n${ruleList}\n\n` +
          `• **Required Documents:**\n${docList}\n\n` +
          `Open the [Scheme Detail Page](/schemes/${primary.slug}) to track documents and launch the application.`;

    const sources = rankedHits.map(({ scheme }) => ({
      title: `${scheme.sponsoring_agency} Portal & Notification`,
      url: scheme.official_portal_url,
      verified_date: scheme.last_verified_at?.split('T')[0] || '2026-10-20',
    }));

    return {
      reply,
      sources,
      relatedSchemes: rankedHits.map(({ scheme, cosineScore, eligibility }) => ({
        slug: scheme.slug,
        title: scheme.translations?.[language]?.title || scheme.translations?.en?.title || scheme.slug,
        score: Math.min(99, Math.max(15, Math.round(cosineScore * 100))),
        eligibilityStatus: eligibility.status,
      })),
    };
  }

  // 3. Anti-Hallucination Grounded Fallback
  const fallbackReply =
    language === 'kn'
      ? 'ಕ್ಷಮಿಸಿ, ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಸಂಬಂಧಿಸಿದ ನೇರ ಗೆಜೆಟ್ ಮಾಹಿತಿ ಲಭ್ಯವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಯೋಜನೆಯ ಹೆಸರು ಅಥವಾ ವಿಭಾಗವನ್ನು (ಉದಾ: ಗೃಹಲಕ್ಷ್ಮಿ, ಕೃಷಿ ಸಬ್ಸಿಡಿ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಯುವನಿಧಿ) ನಮೂದಿಸಿ.'
      : 'I could not locate a verified scheme matching that query in the gazette registry. Try mentioning a sector, benefit type, or scheme name (e.g., crop loan, STEM scholarship, Gruha Lakshmi, or Yuva Nidhi).';

  return { reply: fallbackReply, sources: [], relatedSchemes: [] };
}
