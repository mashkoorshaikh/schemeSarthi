-- ==============================================================================
-- SchemeSathi – Government Scheme Assistant
-- Normalized PostgreSQL Database Schema with pgvector, RLS & Civic Verification
-- ==============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 2. Clean Drop (if recreating)
-- DROP TABLE IF EXISTS admin_roles CASCADE;
-- DROP TABLE IF EXISTS chat_messages CASCADE;
-- DROP TABLE IF EXISTS chat_sessions CASCADE;
-- DROP TABLE IF EXISTS document_checklists CASCADE;
-- DROP TABLE IF EXISTS application_tracking CASCADE;
-- DROP TABLE IF EXISTS saved_schemes CASCADE;
-- DROP TABLE IF EXISTS scheme_sources CASCADE;
-- DROP TABLE IF EXISTS scheme_documents CASCADE;
-- DROP TABLE IF EXISTS eligibility_rules CASCADE;
-- DROP TABLE IF EXISTS scheme_translations CASCADE;
-- DROP TABLE IF EXISTS schemes CASCADE;
-- DROP TABLE IF EXISTS profiles CASCADE;

-- ==============================================================================
-- Table: profiles
-- Citizen non-sensitive profile attributes for deterministic eligibility evaluation
-- No Aadhaar, PAN, or financial account details stored.
-- ==============================================================================
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT,
    preferred_language VARCHAR(5) DEFAULT 'en' CHECK (preferred_language IN ('en', 'kn')),
    age INTEGER CHECK (age >= 0 AND age <= 125),
    gender TEXT CHECK (gender IN ('male', 'female', 'transgender', 'other')),
    state TEXT DEFAULT 'Karnataka',
    district TEXT,
    taluk TEXT,
    area_type TEXT CHECK (area_type IN ('rural', 'urban')),
    caste_category TEXT CHECK (caste_category IN ('General', 'OBC', 'SC', 'ST', 'EWS', 'Minority')),
    annual_income NUMERIC(12, 2) CHECK (annual_income >= 0),
    occupation TEXT,
    is_student BOOLEAN DEFAULT false,
    is_farmer BOOLEAN DEFAULT false,
    land_holding_acres NUMERIC(8, 2) DEFAULT 0 CHECK (land_holding_acres >= 0),
    is_disabled BOOLEAN DEFAULT false,
    disability_percentage INTEGER CHECK (disability_percentage >= 0 AND disability_percentage <= 100),
    is_widow BOOLEAN DEFAULT false,
    is_senior_citizen BOOLEAN DEFAULT false,
    ration_card_type TEXT CHECK (ration_card_type IN ('none', 'AAY', 'BPL', 'APL')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Table: admin_roles
-- Civic verifiers and government data administrators
-- ==============================================================================
CREATE TABLE IF NOT EXISTS admin_roles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'scheme_editor' CHECK (role IN ('super_admin', 'scheme_editor', 'verifier')),
    granted_at TIMESTAMPTZ DEFAULT NOW()
);

-- Helper function to check if current user is an admin
CREATE OR REPLACE FUNCTION is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM admin_roles WHERE admin_roles.user_id = user_id
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================================================
-- Table: schemes
-- Master scheme registry containing core deterministic metadata & vector embeddings
-- ==============================================================================
CREATE TABLE IF NOT EXISTS schemes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    level TEXT NOT NULL CHECK (level IN ('central', 'karnataka', 'state')),
    category TEXT NOT NULL CHECK (category IN (
        'education',
        'agriculture',
        'women_child',
        'employment',
        'healthcare',
        'housing',
        'social_welfare'
    )),
    sponsoring_agency TEXT NOT NULL,
    benefit_type TEXT NOT NULL CHECK (benefit_type IN (
        'financial_direct_transfer',
        'subsidy',
        'scholarship',
        'insurance',
        'in_kind',
        'training',
        'loan'
    )),
    benefit_amount_desc TEXT,
    official_portal_url TEXT NOT NULL,
    application_mode TEXT NOT NULL CHECK (application_mode IN ('online', 'offline', 'hybrid')),
    is_active BOOLEAN DEFAULT true,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
    last_verified_at TIMESTAMPTZ DEFAULT NOW(),
    embedding vector(1536), -- Open/Gemini text-embedding vector for semantic search
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Table: scheme_translations
-- High-fidelity English ('en') and Kannada ('kn') localized content
-- ==============================================================================
CREATE TABLE IF NOT EXISTS scheme_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    language VARCHAR(5) NOT NULL CHECK (language IN ('en', 'kn')),
    title TEXT NOT NULL,
    short_description TEXT NOT NULL,
    detailed_description TEXT NOT NULL,
    benefits_summary TEXT NOT NULL,
    eligibility_summary TEXT NOT NULL,
    application_steps JSONB DEFAULT '[]'::jsonb, -- Array of step objects: [{ "step_number": 1, "title": "...", "description": "..." }]
    faqs JSONB DEFAULT '[]'::jsonb, -- Array of FAQ objects: [{ "question": "...", "answer": "..." }]
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(scheme_id, language)
);

-- ==============================================================================
-- Table: eligibility_rules
-- Deterministic, rule-engine compatible predicates for instant citizen checks
-- ==============================================================================
CREATE TABLE IF NOT EXISTS eligibility_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    rule_name TEXT NOT NULL,
    rule_type TEXT NOT NULL, -- e.g. 'age_min', 'age_max', 'gender', 'income_max', 'caste_category', 'land_holding_acres_max', 'residence_state', 'is_student', 'is_farmer', 'ration_card_type'
    operator TEXT NOT NULL CHECK (operator IN ('eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'in', 'bool_true', 'bool_false')),
    target_value JSONB NOT NULL,
    description_en TEXT NOT NULL,
    description_kn TEXT NOT NULL,
    is_mandatory BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Table: scheme_documents
-- Authentic documents verified with government issuance authorities & portals
-- ==============================================================================
CREATE TABLE IF NOT EXISTS scheme_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    document_name_en TEXT NOT NULL,
    document_name_kn TEXT NOT NULL,
    document_type TEXT NOT NULL, -- 'identity', 'income_certificate', 'caste_certificate', 'ration_card', 'bank_passbook', 'land_records_rtc', 'marks_card', 'disability_certificate'
    is_mandatory BOOLEAN DEFAULT true,
    issuance_authority TEXT, -- e.g. 'Revenue Department (Nadakacheri / Seva Sindhu)'
    issuance_portal_url TEXT, -- e.g. 'https://nadakacheri.karnataka.gov.in'
    notes_en TEXT,
    notes_kn TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Table: scheme_sources
-- Civic trust audit trail verifying official .gov.in sources and gazette orders
-- ==============================================================================
CREATE TABLE IF NOT EXISTS scheme_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    source_url TEXT NOT NULL, -- Validated official .gov.in / .nic.in URL
    source_type TEXT NOT NULL CHECK (source_type IN (
        'official_portal',
        'government_order_pdf',
        'guidelines_doc',
        'gazette_notification',
        'press_release'
    )),
    source_title TEXT NOT NULL,
    verified_date DATE NOT NULL,
    verified_by TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Table: saved_schemes
-- Citizen bookmarking & quick access
-- ==============================================================================
CREATE TABLE IF NOT EXISTS saved_schemes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, scheme_id)
);

-- ==============================================================================
-- Table: application_tracking
-- Personal civic tracker for citizen application progress on official portals
-- ==============================================================================
CREATE TABLE IF NOT EXISTS application_tracking (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
    application_number TEXT,
    status TEXT NOT NULL DEFAULT 'preparing' CHECK (status IN (
        'preparing',
        'submitted',
        'in_review',
        'approved',
        'rejected',
        'disbursed'
    )),
    portal_used TEXT, -- e.g. 'Seva Sindhu', 'National Scholarship Portal', 'PM-KISAN'
    submission_date DATE,
    target_completion_date DATE,
    status_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Table: document_checklists
-- Citizen document readiness tracker
-- ==============================================================================
CREATE TABLE IF NOT EXISTS document_checklists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    scheme_document_id UUID NOT NULL REFERENCES scheme_documents(id) ON DELETE CASCADE,
    is_obtained BOOLEAN DEFAULT false,
    file_url TEXT, -- private storage reference if citizen chooses to attach
    notes TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, scheme_document_id)
);

-- ==============================================================================
-- Table: chat_sessions & chat_messages
-- Contextual scheme guidance & advisory history
-- ==============================================================================
CREATE TABLE IF NOT EXISTS chat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT DEFAULT 'Scheme Consultation',
    language VARCHAR(5) DEFAULT 'en' CHECK (language IN ('en', 'kn')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
    sender TEXT NOT NULL CHECK (sender IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    structured_data JSONB DEFAULT '{}'::jsonb, -- Recommended scheme IDs, checklist citations
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- Indexes for High Performance
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_schemes_category ON schemes(category);
CREATE INDEX IF NOT EXISTS idx_schemes_level ON schemes(level);
CREATE INDEX IF NOT EXISTS idx_schemes_status ON schemes(status);
CREATE INDEX IF NOT EXISTS idx_schemes_slug ON schemes(slug);
CREATE INDEX IF NOT EXISTS idx_scheme_translations_scheme ON scheme_translations(scheme_id, language);
CREATE INDEX IF NOT EXISTS idx_eligibility_scheme ON eligibility_rules(scheme_id);
CREATE INDEX IF NOT EXISTS idx_documents_scheme ON scheme_documents(scheme_id);
CREATE INDEX IF NOT EXISTS idx_sources_scheme ON scheme_sources(scheme_id);
CREATE INDEX IF NOT EXISTS idx_saved_schemes_user ON saved_schemes(user_id);
CREATE INDEX IF NOT EXISTS idx_app_tracking_user ON application_tracking(user_id);
CREATE INDEX IF NOT EXISTS idx_doc_checklists_user ON document_checklists(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session ON chat_messages(session_id);

-- Full-text search index on translations
CREATE INDEX IF NOT EXISTS idx_translations_fts_en ON scheme_translations 
    USING gin(to_tsvector('english', title || ' ' || short_description || ' ' || benefits_summary))
    WHERE language = 'en';

-- ==============================================================================
-- Row Level Security (RLS) Policies
-- ==============================================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE eligibility_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_checklists ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- 1. Schemes: Public can read published schemes. Admins can perform all actions.
CREATE POLICY "Public read published schemes"
    ON schemes FOR SELECT
    USING (status = 'published');

CREATE POLICY "Admins manage schemes"
    ON schemes FOR ALL
    USING (is_admin(auth.uid()));

-- 2. Scheme Translations: Public can read for published schemes. Admins can manage.
CREATE POLICY "Public read translations of published schemes"
    ON scheme_translations FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM schemes 
        WHERE schemes.id = scheme_translations.scheme_id 
        AND schemes.status = 'published'
    ));

CREATE POLICY "Admins manage scheme translations"
    ON scheme_translations FOR ALL
    USING (is_admin(auth.uid()));

-- 3. Eligibility Rules: Public can read for published schemes. Admins can manage.
CREATE POLICY "Public read eligibility rules of published schemes"
    ON eligibility_rules FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM schemes 
        WHERE schemes.id = eligibility_rules.scheme_id 
        AND schemes.status = 'published'
    ));

CREATE POLICY "Admins manage eligibility rules"
    ON eligibility_rules FOR ALL
    USING (is_admin(auth.uid()));

-- 4. Scheme Documents: Public can read for published schemes. Admins can manage.
CREATE POLICY "Public read documents of published schemes"
    ON scheme_documents FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM schemes 
        WHERE schemes.id = scheme_documents.scheme_id 
        AND schemes.status = 'published'
    ));

CREATE POLICY "Admins manage scheme documents"
    ON scheme_documents FOR ALL
    USING (is_admin(auth.uid()));

-- 5. Scheme Sources: Public can read for published schemes. Admins can manage.
CREATE POLICY "Public read sources of published schemes"
    ON scheme_sources FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM schemes 
        WHERE schemes.id = scheme_sources.scheme_id 
        AND schemes.status = 'published'
    ));

CREATE POLICY "Admins manage scheme sources"
    ON scheme_sources FOR ALL
    USING (is_admin(auth.uid()));

-- 6. Profiles: Users can select and update their own profile.
CREATE POLICY "Users view own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Users insert own profile"
    ON profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- 7. Saved Schemes: Users manage their own saved schemes.
CREATE POLICY "Users manage own saved schemes"
    ON saved_schemes FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 8. Application Tracking: Users manage their own application tracking.
CREATE POLICY "Users manage own application tracking"
    ON application_tracking FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 9. Document Checklists: Users manage their own checklists.
CREATE POLICY "Users manage own document checklists"
    ON document_checklists FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 10. Chat Sessions & Messages: Users manage their own chats.
CREATE POLICY "Users manage own chat sessions"
    ON chat_sessions FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own chat messages"
    ON chat_messages FOR ALL
    USING (EXISTS (
        SELECT 1 FROM chat_sessions 
        WHERE chat_sessions.id = chat_messages.session_id 
        AND chat_sessions.user_id = auth.uid()
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM chat_sessions 
        WHERE chat_sessions.id = chat_messages.session_id 
        AND chat_sessions.user_id = auth.uid()
    ));

-- 11. Admin Roles: Admins can view; Super Admins can manage.
CREATE POLICY "Users can check their own admin role"
    ON admin_roles FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Super admins manage admin roles"
    ON admin_roles FOR ALL
    USING (EXISTS (
        SELECT 1 FROM admin_roles WHERE user_id = auth.uid() AND role = 'super_admin'
    ));

-- ==============================================================================
-- Search Schemes Stored Procedure (RPC)
-- Supports keyword matching, category filtering, government level, and language fallback
-- ==============================================================================
CREATE OR REPLACE FUNCTION search_schemes(
    search_query TEXT DEFAULT NULL,
    filter_category TEXT DEFAULT NULL,
    filter_level TEXT DEFAULT NULL,
    lang VARCHAR(5) DEFAULT 'en'
)
RETURNS TABLE (
    id UUID,
    slug TEXT,
    level TEXT,
    category TEXT,
    sponsoring_agency TEXT,
    benefit_type TEXT,
    benefit_amount_desc TEXT,
    official_portal_url TEXT,
    application_mode TEXT,
    last_verified_at TIMESTAMPTZ,
    title TEXT,
    short_description TEXT,
    benefits_summary TEXT,
    eligibility_summary TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        s.id,
        s.slug,
        s.level,
        s.category,
        s.sponsoring_agency,
        s.benefit_type,
        s.benefit_amount_desc,
        s.official_portal_url,
        s.application_mode,
        s.last_verified_at,
        COALESCE(st.title, st_fallback.title) AS title,
        COALESCE(st.short_description, st_fallback.short_description) AS short_description,
        COALESCE(st.benefits_summary, st_fallback.benefits_summary) AS benefits_summary,
        COALESCE(st.eligibility_summary, st_fallback.eligibility_summary) AS eligibility_summary
    FROM schemes s
    LEFT JOIN scheme_translations st 
        ON st.scheme_id = s.id AND st.language = lang
    LEFT JOIN scheme_translations st_fallback 
        ON st_fallback.scheme_id = s.id AND st_fallback.language = 'en'
    WHERE s.status = 'published'
      AND s.is_active = true
      AND (filter_category IS NULL OR filter_category = '' OR s.category = filter_category)
      AND (filter_level IS NULL OR filter_level = '' OR s.level = filter_level)
      AND (
          search_query IS NULL OR search_query = '' 
          OR COALESCE(st.title, st_fallback.title) ILIKE '%' || search_query || '%'
          OR COALESCE(st.short_description, st_fallback.short_description) ILIKE '%' || search_query || '%'
          OR s.sponsoring_agency ILIKE '%' || search_query || '%'
          OR s.slug ILIKE '%' || search_query || '%'
      )
    ORDER BY s.last_verified_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

