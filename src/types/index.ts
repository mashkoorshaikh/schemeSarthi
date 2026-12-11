export type Language = 'en' | 'kn';

export type SchemeCategory = 
  | 'education'
  | 'agriculture'
  | 'women_child'
  | 'employment'
  | 'healthcare'
  | 'housing'
  | 'social_welfare';

export type SchemeLevel = 'central' | 'karnataka' | 'state';

export type SectorType = 'Government' | 'Private_CSR';

export type BenefitType = 
  | 'financial_direct_transfer'
  | 'subsidy'
  | 'scholarship'
  | 'insurance'
  | 'in_kind'
  | 'training'
  | 'loan'
  | string;

export interface ApplicationStep {
  step_number: number;
  title: string;
  description: string;
}

export interface SchemeFAQ {
  question: string;
  answer: string;
}

export interface SchemeTranslation {
  id?: string;
  scheme_id?: string;
  language: Language;
  title: string;
  short_description: string;
  detailed_description: string;
  benefits_summary: string;
  eligibility_summary: string;
  application_steps: ApplicationStep[];
  faqs: SchemeFAQ[];
}

export interface EligibilityRule {
  id?: string;
  scheme_id?: string;
  rule_name: string;
  rule_type: string;
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'bool_true' | 'bool_false';
  target_value: unknown;
  description_en: string;
  description_kn: string;
  is_mandatory: boolean;
}

export interface SchemeDocument {
  id?: string;
  scheme_id?: string;
  document_name_en: string;
  document_name_kn: string;
  document_type: string;
  is_mandatory: boolean;
  issuance_authority?: string;
  issuance_portal_url?: string;
  notes_en?: string;
  notes_kn?: string;
}

export interface SchemeSource {
  id?: string;
  scheme_id?: string;
  source_url: string;
  source_type: 'official_portal' | 'government_order_pdf' | 'guidelines_doc' | 'gazette_notification' | 'press_release';
  source_title: string;
  verified_date: string;
  verified_by: string;
}

export interface Scheme {
  id: string;
  slug: string;
  level: SchemeLevel;
  sector_type?: SectorType;
  organization_type?: 'government' | 'csr_foundation' | string;
  category: SchemeCategory;
  sponsoring_agency: string;
  benefit_type: BenefitType;
  benefit_amount_desc: string;
  official_portal_url: string;
  application_mode: 'online' | 'offline' | 'hybrid';
  is_active: boolean;
  status: 'draft' | 'published' | 'archived';
  last_verified_at: string;
  translations?: Record<Language, SchemeTranslation>;
  rules?: EligibilityRule[];
  documents?: SchemeDocument[];
  sources?: SchemeSource[];
}

export interface CitizenProfile {
  id: string;
  full_name: string;
  email?: string;
  phone?: string;
  preferred_language: Language;
  age?: number;
  gender?: 'male' | 'female' | 'transgender' | 'other';
  state: string;
  district?: string;
  taluk?: string;
  area_type?: 'rural' | 'urban';
  social_category?: 'General' | 'OBC' | 'SC' | 'ST' | 'EWS' | 'Minority';
  annual_income?: number;
  occupation?: string;
  education_level?: string;
  is_student?: boolean;
  is_farmer?: boolean;
  land_holding_acres?: number;
  is_woman_head?: boolean;
  is_disabled?: boolean;
  disability_percentage?: number;
  is_widow?: boolean;
  is_senior_citizen?: boolean;
  ration_card_type?: 'none' | 'AAY' | 'BPL' | 'APL';
  unemployment_days?: number;
  is_taxpayer?: boolean;
}

export type EligibilityStatus = 
  | 'Potentially Eligible'
  | 'More Information Required'
  | 'Criteria Not Matched';

export interface MatchedRuleItem {
  rule_name: string;
  description_en: string;
  description_kn: string;
  target_value: unknown;
}

export interface UnmatchedRuleItem {
  rule_name: string;
  description_en: string;
  description_kn: string;
  target_value: unknown;
  actual_value?: unknown;
}

export interface MissingFieldItem {
  field: keyof CitizenProfile | string;
  label_en: string;
  label_kn: string;
}

export interface EligibilityEvaluation {
  status: EligibilityStatus;
  score: number; // percentage of criteria satisfied (0-100)
  matchedRules: MatchedRuleItem[];
  unmatchedRules: UnmatchedRuleItem[];
  missingFields: MissingFieldItem[];
  verificationNotes: string[];
}

export interface SavedScheme {
  id: string;
  user_id: string;
  scheme_id: string;
  saved_at: string;
  notes?: string;
  scheme?: Scheme;
}

export type TrackingStatus = 
  | 'interested'
  | 'preparing_documents'
  | 'ready_to_apply'
  | 'application_submitted'
  | 'awaiting_response'
  | 'completed';

export interface ApplicationTrackingItem {
  id: string;
  user_id: string;
  scheme_id: string;
  acknowledgment_no?: string;
  application_date: string;
  status: TrackingStatus | 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'disbursed';
  official_portal: string;
  portal_url?: string;
  notes?: string;
  scheme?: Scheme;
}

export interface DocumentChecklistItem {
  id: string;
  user_id: string;
  scheme_id: string;
  document_name: string;
  is_ready: boolean;
  updated_at: string;
}
