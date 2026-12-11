import { Scheme, SchemeCategory, SchemeLevel, SectorType, ApplicationTrackingItem } from '@/types';
import { MOCK_SCHEMES } from '@/data/mockSchemes';
import { applyStatutoryRuleAudit } from './eligibilityEngine';
import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEY_SAVED = 'schemesathi_saved_schemes';
const STORAGE_KEY_TRACKING = 'schemesathi_application_tracking';
const STORAGE_KEY_CHECKLIST = 'schemesathi_doc_checklist';

export interface SchemeFilterOptions {
  query?: string;
  category?: SchemeCategory | 'all';
  level?: SchemeLevel | 'all';
  sector_type?: 'all' | SectorType;
  benefit_type?: string;
  occupation?: string;
  eligibilityStatus?: 'all' | 'potentially_eligible' | 'more_info';
  sort?: 'relevance' | 'recently_verified';
}

/**
 * Helper to match benefit categories
 */
export function matchesBenefitType(scheme: Scheme, filterType: string): boolean {
  if (!filterType || filterType === 'all') return true;
  const bDesc = (scheme.benefit_amount_desc || '').toLowerCase();
  const bType = scheme.benefit_type || '';
  const slug = scheme.slug.toLowerCase();

  switch (filterType) {
    case 'dbt':
      return bType === 'financial_direct_transfer' || bDesc.includes('dbt') || bDesc.includes('direct') || bDesc.includes('cash');
    case 'scholarship':
      return bType === 'scholarship' || bDesc.includes('scholarship') || bDesc.includes('stipend') || slug.includes('scholarship');
    case 'loan':
      return bType === 'loan' || bDesc.includes('loan') || bDesc.includes('interest');
    case 'healthcare':
      return scheme.category === 'healthcare' || bType === 'insurance' || bDesc.includes('health') || bDesc.includes('dialysis') || bDesc.includes('hospital');
    case 'housing_solar':
      return scheme.category === 'housing' || bDesc.includes('solar') || bDesc.includes('nivas') || bDesc.includes('house') || bDesc.includes('lpg');
    case 'startup_skill':
      return bType === 'training' || slug.includes('startup') || slug.includes('elevate') || slug.includes('employability') || slug.includes('navodyami') || bDesc.includes('seed');
    case 'pension':
      return slug.includes('pension') || slug.includes('apy') || slug.includes('maandhan') || (scheme.translations?.en?.title || '').toLowerCase().includes('pension');
    default:
      return bType === filterType || bDesc.toLowerCase().includes(filterType.toLowerCase());
  }
}

/**
 * Synchronously filter a pool of schemes by options
 */
export function filterSchemesPool(pool: Scheme[], options: SchemeFilterOptions = {}): Scheme[] {
  const { query, category = 'all', level = 'all', sector_type = 'all', benefit_type = 'all', sort = 'relevance' } = options;
  let result = pool;

  // Filter by Sector Type (Government vs Private_CSR)
  if (sector_type && sector_type !== 'all') {
    result = result.filter((s) => (s.sector_type || 'Government') === sector_type);
  }

  // Filter by Level
  if (level !== 'all') {
    result = result.filter((s) => s.level === level);
  }

  // Filter by Category
  if (category !== 'all') {
    result = result.filter((s) => s.category === category);
  }

  // Filter by Benefit Type
  if (benefit_type && benefit_type !== 'all') {
    result = result.filter((s) => matchesBenefitType(s, benefit_type));
  }

  // Filter by Search Query
  if (query && query.trim()) {
    const q = query.trim().toLowerCase();
    result = result.filter((s) => {
      const en = s.translations?.en;
      const kn = s.translations?.kn;
      return (
        s.slug.toLowerCase().includes(q) ||
        s.sponsoring_agency.toLowerCase().includes(q) ||
        en?.title.toLowerCase().includes(q) ||
        en?.short_description.toLowerCase().includes(q) ||
        kn?.title.toLowerCase().includes(q) ||
        kn?.short_description.toLowerCase().includes(q)
      );
    });
  }

  if (sort === 'recently_verified') {
    result.sort((a, b) => new Date(b.last_verified_at).getTime() - new Date(a.last_verified_at).getTime());
  }

  return result;
}

/**
 * Get schemes synchronously from bundled memory catalog for instant zero-latency render
 */
export function getInitialSchemes(options: SchemeFilterOptions = {}): Scheme[] {
  return filterSchemesPool(MOCK_SCHEMES.map(applyStatutoryRuleAudit), options);
}

/**
 * Synchronous lookup by slug from bundled catalog
 */
export function getSchemeBySlugSync(slug: string): Scheme | null {
  const found = MOCK_SCHEMES.find((s) => s.slug === slug);
  return found ? applyStatutoryRuleAudit(found) : null;
}

/**
 * Fetch list of published schemes with filtering and sorting
 */
export async function getSchemes(options: SchemeFilterOptions = {}): Promise<Scheme[]> {
  let pool: Scheme[] = MOCK_SCHEMES;

  // If Supabase is configured, try querying Supabase with a fast timeout (600ms)
  if (isSupabaseConfigured) {
    try {
      const supabaseQuery = supabase
        .from('schemes')
        .select(`
          *,
          translations:scheme_translations(*),
          rules:eligibility_rules(*),
          documents:scheme_documents(*),
          sources:scheme_sources(*)
        `)
        .eq('status', 'published')
        .eq('is_active', true);

      const timeoutPromise = new Promise<{ data: null; error: Error }>((_, reject) =>
        setTimeout(() => reject(new Error('Supabase query timeout')), 600)
      );

      const res: any = await Promise.race([supabaseQuery, timeoutPromise]);
      const data = res?.data;
      const error = res?.error;

      if (!error && Array.isArray(data) && data.length > 0) {
        // Transform Supabase structure to match frontend Scheme interface
        const dbSchemes = (data as any[]).map((s) => ({
          ...s,
          translations: s.translations?.reduce((acc: any, t: any) => {
            acc[t.language] = t;
            return acc;
          }, {}) || {}
        }));

        // Merge Supabase schemes with MOCK_SCHEMES ensuring any mock schemes not yet in DB are present
        const dbIds = new Set(dbSchemes.map((s) => s.id));
        const extraMocks = MOCK_SCHEMES.filter((s) => !dbIds.has(s.id));
        pool = [...dbSchemes, ...extraMocks];
      }
    } catch {
      // Fallback cleanly to in-memory MOCK_SCHEMES on timeout or network error
      pool = MOCK_SCHEMES;
    }
  }

  return filterSchemesPool(pool.map(applyStatutoryRuleAudit), options);
}

/**
 * Fetch single scheme by slug
 */
export async function getSchemeBySlug(slug: string): Promise<Scheme | null> {
  const localMatch = getSchemeBySlugSync(slug);
  if (localMatch) {
    return localMatch;
  }

  if (isSupabaseConfigured) {
    try {
      const supabaseQuery = supabase
        .from('schemes')
        .select(`
          *,
          translations:scheme_translations(*),
          rules:eligibility_rules(*),
          documents:scheme_documents(*),
          sources:scheme_sources(*)
        `)
        .eq('slug', slug)
        .eq('status', 'published')
        .single();

      const timeoutPromise = new Promise<{ data: null; error: Error }>((_, reject) =>
        setTimeout(() => reject(new Error('Supabase query timeout')), 600)
      );

      const res: any = await Promise.race([supabaseQuery, timeoutPromise]);
      const data = res?.data;
      const error = res?.error;

      if (!error && data) {
        return applyStatutoryRuleAudit({
          ...data,
          translations: data.translations?.reduce((acc: any, t: any) => {
            acc[t.language] = t;
            return acc;
          }, {}) || {}
        } as Scheme);
      }
    } catch {
      // Graceful fallback
    }
  }

  return null;
}

/**
 * Get IDs of schemes saved by the user
 */
export function getSavedSchemeIds(userId?: string): string[] {
  const key = `${STORAGE_KEY_SAVED}_${userId || 'guest'}`;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Toggle saved status for a scheme
 */
export function toggleSaveScheme(schemeId: string, userId?: string): boolean {
  const key = `${STORAGE_KEY_SAVED}_${userId || 'guest'}`;
  const current = getSavedSchemeIds(userId);
  const exists = current.includes(schemeId);

  const updated = exists
    ? current.filter((id) => id !== schemeId)
    : [...current, schemeId];

  localStorage.setItem(key, JSON.stringify(updated));
  return !exists;
}

/**
 * Get active application tracking items
 */
export function getApplicationTracking(userId?: string): ApplicationTrackingItem[] {
  const key = `${STORAGE_KEY_TRACKING}_${userId || 'guest'}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {}

  // Initial simulated tracking item for demo
  const initial: ApplicationTrackingItem[] = [
    {
      id: 'trk-1',
      user_id: userId || 'demo-citizen',
      scheme_id: '33333333-3333-4333-a333-333333333301', // Gruha Lakshmi
      acknowledgment_no: 'KAR-GL-2026-9812',
      application_date: '2026-10-15',
      status: 'under_review',
      official_portal: 'Seva Sindhu Grama One',
      portal_url: 'https://sevasindhugs.karnataka.gov.in',
      notes: 'Submitted via Grama One Center. Under Revenue Inspector verification.'
    }
  ];

  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

/**
 * Save or update an application tracking record
 */
export function addApplicationTracking(item: Omit<ApplicationTrackingItem, 'id'>, userId?: string): ApplicationTrackingItem {
  const key = `${STORAGE_KEY_TRACKING}_${userId || 'guest'}`;
  const current = getApplicationTracking(userId);

  const existingIndex = current.findIndex(t => t.scheme_id === item.scheme_id);
  if (existingIndex >= 0) {
    const updatedItem: ApplicationTrackingItem = {
      ...current[existingIndex],
      ...item,
    };
    current[existingIndex] = updatedItem;
    localStorage.setItem(key, JSON.stringify(current));

    if (isSupabaseConfigured && userId && !userId.startsWith('demo')) {
      supabase.from('application_tracking').upsert({
        id: updatedItem.id,
        user_id: userId,
        scheme_id: updatedItem.scheme_id,
        application_number: updatedItem.acknowledgment_no,
        status: updatedItem.status,
        portal_used: updatedItem.official_portal,
        status_notes: updatedItem.notes,
        updated_at: new Date().toISOString()
      }).then();
    }
    return updatedItem;
  }

  const newItem: ApplicationTrackingItem = {
    ...item,
    id: `trk-${Date.now()}`,
  };

  const updated = [newItem, ...current];
  localStorage.setItem(key, JSON.stringify(updated));

  if (isSupabaseConfigured && userId && !userId.startsWith('demo')) {
    supabase.from('application_tracking').insert({
      id: newItem.id,
      user_id: userId,
      scheme_id: newItem.scheme_id,
      application_number: newItem.acknowledgment_no,
      status: newItem.status,
      portal_used: newItem.official_portal,
      status_notes: newItem.notes,
    }).then();
  }

  return newItem;
}

/**
 * Update existing tracking item
 */
export function updateApplicationTracking(item: ApplicationTrackingItem, userId?: string): ApplicationTrackingItem {
  const key = `${STORAGE_KEY_TRACKING}_${userId || 'guest'}`;
  const current = getApplicationTracking(userId);
  const updated = current.map(t => t.id === item.id ? item : t);
  localStorage.setItem(key, JSON.stringify(updated));

  if (isSupabaseConfigured && userId && !userId.startsWith('demo')) {
    supabase.from('application_tracking').update({
      application_number: item.acknowledgment_no,
      status: item.status,
      portal_used: item.official_portal,
      status_notes: item.notes,
      updated_at: new Date().toISOString()
    }).eq('id', item.id).then();
  }

  return item;
}

/**
 * Delete tracking item
 */
export function deleteApplicationTracking(trackingId: string, userId?: string): void {
  const key = `${STORAGE_KEY_TRACKING}_${userId || 'guest'}`;
  const current = getApplicationTracking(userId);
  const updated = current.filter(t => t.id !== trackingId);
  localStorage.setItem(key, JSON.stringify(updated));

  if (isSupabaseConfigured && userId && !userId.startsWith('demo')) {
    supabase.from('application_tracking').delete().eq('id', trackingId).then();
  }
}

/**
 * Get document checklist state for a scheme
 */
export function getDocumentChecklist(schemeId: string, userId?: string): Record<string, boolean> {
  const key = `${STORAGE_KEY_CHECKLIST}_${userId || 'guest'}_${schemeId}`;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Toggle document checklist item
 */
export function toggleChecklistDoc(schemeId: string, docName: string, userId?: string): boolean {
  const key = `${STORAGE_KEY_CHECKLIST}_${userId || 'guest'}_${schemeId}`;
  const current = getDocumentChecklist(schemeId, userId);
  const updatedState = !current[docName];

  current[docName] = updatedState;
  localStorage.setItem(key, JSON.stringify(current));

  if (isSupabaseConfigured && userId && !userId.startsWith('demo')) {
    supabase.from('document_checklists').upsert({
      user_id: userId,
      scheme_document_id: schemeId,
      is_obtained: updatedState,
      notes: docName,
      updated_at: new Date().toISOString()
    }).then();
  }

  return updatedState;
}

/**
 * Set document checklist item state explicitly
 */
export function setChecklistDoc(schemeId: string, docName: string, isReady: boolean, userId?: string): boolean {
  const key = `${STORAGE_KEY_CHECKLIST}_${userId || 'guest'}_${schemeId}`;
  const current = getDocumentChecklist(schemeId, userId);
  current[docName] = isReady;
  localStorage.setItem(key, JSON.stringify(current));

  if (isSupabaseConfigured && userId && !userId.startsWith('demo')) {
    supabase.from('document_checklists').upsert({
      user_id: userId,
      scheme_document_id: schemeId,
      is_obtained: isReady,
      notes: docName,
      updated_at: new Date().toISOString()
    }).then();
  }

  return isReady;
}

