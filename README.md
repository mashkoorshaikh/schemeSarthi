# SchemeSathi – Civic-Tech Welfare Discovery Portal
### Bilingual Welfare Scheme Assistant for Karnataka & Central Government Schemes

> **100% Free • Open Source • Non-Sensitive • Bilingual (English & ಕನ್ನಡ)**

SchemeSathi is a civic-tech web portal engineered to empower citizens across Karnataka and India to discover, evaluate eligibility for, and navigate government welfare schemes without intermediaries or algorithmic bias. 

---

## 🏛️ Key Features

1. **21 Authentic Central & Karnataka Schemes Catalog**:
   - Covers 3 verified schemes per category across all 7 civic sectors: Education, Agriculture, Women & Child Welfare, Employment & Skilling, Healthcare, Housing, and Social Welfare.
   - 100% bilingual metadata (English & Kannada) with official `.gov.in` source references and audit dates.

2. **Deterministic Statutory Eligibility Engine**:
   - Pure TypeScript rule evaluator matching schema operators (`eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `in`, `bool_true`, `bool_false`) against non-sensitive profile parameters.
   - Returns structured `Potentially Eligible`, `More Information Required`, or `Criteria Not Matched` evaluations without penalizing citizens for missing fields.

3. **Collapsible Quick Eligibility Simulator**:
   - Test eligibility live on `/schemes` without logging in by selecting State, Occupation, Gender, or Income bracket.

4. **Personalized Document Readiness Checklist**:
   - Groups certificates into **Common Identity Documents** (Aadhaar, Ration Card, Bank Passbook) vs. **Scheme-Specific Documents** (RTC/Pahani, SSP Student ID, Nadakacheri 15-digit RD certificates).
   - Real-time progress bar with direct "Procure Online" links to Nadakacheri, Bhoomi, and Seva Sindhu.

5. **6-Stage Application Progress Tracker**:
   - Interactive Stepper and Kanban views supporting:
     `Interested` → `Preparing Documents` → `Ready to Apply` → `Application Submitted` → `Awaiting Response` → `Completed`.
   - Store acknowledgement numbers and personal application notes.

6. **Secure Server-Side RAG AI Assistant (`supabase/functions/scheme-assistant`)**:
   - Supabase Edge Function running Deno TypeScript.
   - Enforces strict civic grounding: answers ONLY from verified scheme records with `.gov.in` citations, refuses to hallucinate unverified deadlines or benefits.
   - In-app fallback RAG engine ensures continuous availability even when offline.

7. **Protected Civic Verification Desk (`/admin`)**:
   - Administrative portal with live metrics, scheme editor, publish/archive controls, and a broken link auditor.

8. **Zero PII Privacy Guarantee**:
   - Zero Aadhaar numbers, PAN cards, phone numbers, or banking passwords collected or stored.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite 6, TypeScript 5.7, React Router 6
- **Styling**: Tailwind CSS 3.4, Lucide Icons
- **Backend / Database**: Supabase PostgreSQL with Row Level Security (RLS)
- **Serverless**: Deno Supabase Edge Functions (`/functions/v1/scheme-assistant`)
- **State & Storage**: React Context, LocalStorage fallback with transparent offline demo mode

---

## 🚀 Quickstart & Local Setup

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/schemesathi.git
cd schemesathi
npm install
```

### 2. Environment Configuration
Copy the template to `.env`:
```bash
cp .env.example .env
```
*(Optional)* Set your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```
> **Note**: If left unset or blank, SchemeSathi runs in **Instant Demo Citizen Mode** serving all 21 schemes, full bilingual search, checklists, and trackers from memory/localStorage.

### 3. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🗄️ Supabase Database & Edge Function Setup

### Run Database Migrations
1. Open your Supabase project dashboard -> **SQL Editor**.
2. Run `supabase/schema.sql` to initialize tables, relational foreign keys, and RLS policies.
3. Run `supabase/seed.sql` to seed all 21 authentic Central and Karnataka schemes with translations, eligibility rules, required documents, and verified `.gov.in` sources.

### Deploy the AI Edge Function
Ensure you have the Supabase CLI installed and linked to your project:
```bash
# Link your project
supabase link --project-ref your-project-id

# Set optional LLM secrets (OpenAI or Google Gemini)
supabase secrets set OPENAI_API_KEY=sk-...
supabase secrets set GEMINI_API_KEY=AIzaSy...

# Deploy the function
supabase functions deploy scheme-assistant
```

---

## 📜 Scheme Catalog (21 Verified Schemes)

| Sector | Schemes Included | Level |
| :--- | :--- | :--- |
| **Education** | Vidyasiri Food & Accommodation, CM Raitha Vidya Nidhi, NSP Post-Matric | Karnataka / Central |
| **Agriculture** | PM-KISAN Samman Nidhi, PM Fasal Bima Yojana, Krishi Bhagya / Ganga Kalyana | Central / Karnataka |
| **Women & Child** | Gruha Lakshmi (₹2,000/mo), Shakti Free Bus Travel, Sukanya Samriddhi | Karnataka / Central |
| **Employment** | Yuva Nidhi Unemployment Allowance, PM Vishwakarma, Karnataka Udyogini | Karnataka / Central |
| **Healthcare** | Ayushman Bharat – Arogya Karnataka, Yeshasvini Scheme, Janani Suraksha | Central / Karnataka |
| **Housing** | PM Awas Yojana (PMAY), Basava Vasati Yojana, Gruha Jyothi Free Electricity | Central / Karnataka |
| **Social Welfare** | Sandhya Suraksha Pension, Anna Bhagya DBT, Indira Gandhi Disability Pension | Karnataka / Central |

---

## 🔒 Civic Privacy Guarantee

SchemeSathi adheres to a cryptographic zero-knowledge contract regarding citizen credentials:
- **No Aadhaar Numbers** are ever requested or stored.
- **No PAN Cards** or bank login credentials are ever touched.
- All eligibility evaluation is calculated locally or using non-sensitive demographic attributes (e.g., district, income bracket, occupation).

---

## 📄 License
Released under the **MIT License**. Free for public civic use, open-source welfare navigation, and non-profit public service.

