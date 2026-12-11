import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/components/ui/Toast';
import { Layout } from '@/components/layout/Layout';
import { LandingPage } from '@/pages/LandingPage';
import { SchemesPage } from '@/pages/SchemesPage';
import { SchemeDetailPage } from '@/pages/SchemeDetailPage';
import { AssistantPage } from '@/pages/AssistantPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { AuthPage } from '@/pages/AuthPage';
import { AdminPage } from '@/pages/AdminPage';

export function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <Layout>
              <Routes>
                {/* Home / Landing Page */}
                <Route path="/" element={<LandingPage />} />

                {/* Schemes Discovery & Filter */}
                <Route path="/schemes" element={<SchemesPage />} />

                {/* Single Scheme Detail & Checklist */}
                <Route path="/schemes/:slug" element={<SchemeDetailPage />} />

                {/* Bilingual AI Civic Assistant */}
                <Route path="/assistant" element={<AssistantPage />} />

                {/* Citizen Dashboard (Saved Schemes & Readiness) */}
                <Route path="/dashboard" element={<DashboardPage />} />

                {/* Citizen Authentication */}
                <Route path="/auth" element={<AuthPage />} />

                {/* Civic Verification Desk / Admin */}
                <Route path="/admin" element={<AdminPage />} />

                {/* Fallback to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
