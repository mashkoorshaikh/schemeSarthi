import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/Card';
import { SchemeSathiLogo } from '@/components/ui/SchemeSathiLogo';
import { useToast } from '@/components/ui/Toast';
import { ShieldCheck, Lock, Mail, ArrowRight, UserCheck, Sparkles } from 'lucide-react';

export function AuthPage() {
  const { language } = useLanguage();
  const { login, signup, resetPassword, demoLogin, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect to dashboard
  if (isAuthenticated && user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8B94A] text-black mx-auto shadow-sm">
          <UserCheck className="h-8 w-8 text-black" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#0A0A0A]">
          {language === 'kn' ? 'ನೀವು ಈಗಾಗಲೇ ಲಾಗಿನ್ ಆಗಿದ್ದೀರಿ' : 'You are currently signed in'}
        </h2>
        <p className="text-sm text-[#1E293B] font-semibold">
          Signed in as <span className="font-bold text-[#0A0A0A]">{user.full_name}</span> ({user.email})
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Button variant="primary" size="md" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
          <Button variant="secondary" size="md" onClick={() => navigate('/schemes')}>
            Explore Schemes
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        type: 'error',
        title: language === 'kn' ? 'ಇಮೇಲ್ ಅಗತ್ಯವಿದೆ' : 'Email Required',
        description: language === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ.' : 'Please enter your email address.',
      });
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
        toast({
          type: 'success',
          title: language === 'kn' ? 'ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ' : 'Signed In Successfully',
          description: language === 'kn' ? 'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಮರುನಿರ್ದೇಶಿಸಲಾಗುತ್ತಿದೆ.' : 'Redirecting to your citizen dashboard...',
        });
        navigate('/dashboard');
      } else if (mode === 'register') {
        if (!fullName) {
          toast({ type: 'error', title: 'Name Required', description: 'Please enter your full name.' });
          setIsLoading(false);
          return;
        }
        await signup(email, password, fullName);
        toast({
          type: 'success',
          title: language === 'kn' ? 'ಖಾತೆ ಸೃಷ್ಟಿಯಾಗಿದೆ' : 'Account Created',
          description: language === 'kn' ? 'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸ್ವಾಗತ.' : 'Welcome to SchemeSarthi citizen dashboard.',
        });
        navigate('/dashboard');
      } else if (mode === 'reset') {
        await resetPassword(email);
        toast({
          type: 'info',
          title: language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಕೆ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ' : 'Password Reset Email Sent',
          description: 'Instructions have been dispatched to your email.',
        });
        setMode('login');
      }
    } catch (err: any) {
      toast({
        type: 'error',
        title: 'Authentication Notice',
        description: err?.message || 'Unable to complete sign-in. You can use the Demo Citizen mode below.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    demoLogin();
    toast({
      type: 'success',
      title: language === 'kn' ? 'ಡೆಮೊ ಪ್ರೊಫೈಲ್ ಸಕ್ರಿಯಗೊಂಡಿದೆ!' : 'Demo Citizen Session Active!',
      description: language === 'kn' 
        ? 'ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮಿ ಗೌಡ (ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ, BPL) ಪ್ರೊಫೈಲ್‌ನೊಂದಿಗೆ ಲಾಗಿನ್ ಆಗಿದ್ದೀರಿ.' 
        : 'Logged in as Smt. Lakshmi Gowda (Karnataka Rural BPL, Farmer household).',
    });
    navigate('/schemes');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 text-left">
      <div className="text-center mb-6">
        <div className="inline-flex justify-center mb-3">
          <SchemeSathiLogo className="h-14 w-14" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A0A0A]">
          {mode === 'login'
            ? (language === 'kn' ? 'ನಾಗರಿಕ ಲಾಗಿನ್' : 'Citizen Login')
            : mode === 'register'
            ? (language === 'kn' ? 'ಹೊಸ ನಾಗರಿಕ ನೋಂದಣಿ' : 'Create Citizen Account')
            : (language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ' : 'Reset Password')}
        </h1>
        <p className="mt-1.5 text-xs text-[#334155] font-semibold">
          {language === 'kn'
            ? 'ದಾಖಲೆಗಳ ಸಿದ್ಧತೆ ಮತ್ತು ಉಳಿಸಿದ ಯೋಜನೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.'
            : 'Access your saved schemes, document checklists, and application tracker.'}
        </p>
      </div>

      {/* One-Click Instant Demo Access Box */}
      <div className="mb-6 p-4 rounded-2xl bg-[#FFE2C2] border-2 border-black/10 shadow-xs text-center space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-xs font-black text-[#17365D] uppercase tracking-wider">
          <Sparkles className="h-4 w-4 text-[#EA580C]" />
          <span>{language === 'kn' ? 'ತತ್‌ಕ್ಷಣ ಪರೀಕ್ಷಾರ್ಥ ಪ್ರವೇಶ' : 'Instant One-Click Demo Mode'}</span>
        </div>
        <p className="text-xs text-[#17365D] font-medium leading-relaxed">
          {language === 'kn'
            ? 'ಯಾವುದೇ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದೆ ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮಿ ಗೌಡ (ಕರ್ನಾಟಕ, ಬಿಪಿಎಲ್ ರೈತ ಕುಟುಂಬ) ಪ್ರೊಫೈಲ್ ಬಳಸಿ ತಕ್ಷಣ ಅರ್ಹತೆ ಪರೀಕ್ಷಿಸಿ.'
            : 'Skip password entry. Test eligibility instantly with a pre-configured Karnataka citizen profile (BPL, Farmer, Nelamangala).'}
        </p>
        <Button
          type="button"
          onClick={handleDemoLogin}
          variant="primary"
          size="sm"
          className="w-full bg-[#17365D] hover:bg-[#0F294A] text-white font-extrabold"
        >
          <UserCheck className="h-4 w-4 mr-1.5 text-[#EABF49]" />
          {language === 'kn' ? 'ಡೆಮೊ ಪ್ರೊಫೈಲ್‌ನೊಂದಿಗೆ ಲಾಗಿನ್ ಆಗಿ' : 'Launch Demo Citizen Session'}
        </Button>
      </div>

      <Card className="border-2 border-[#DED5C2] bg-[#FFFAF0] shadow-card">
        <CardHeader className="pb-3">
          <div className="flex border-b-2 border-[#DED5C2] pb-2">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 text-center py-2 text-sm font-extrabold transition-all cursor-pointer ${
                mode === 'login'
                  ? 'border-b-4 border-[#17365D] text-[#0A0A0A]'
                  : 'text-[#475569] hover:text-[#0A0A0A]'
              }`}
            >
              {language === 'kn' ? 'ಲಾಗಿನ್' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 text-center py-2 text-sm font-extrabold transition-all cursor-pointer ${
                mode === 'register'
                  ? 'border-b-4 border-[#17365D] text-[#0A0A0A]'
                  : 'text-[#475569] hover:text-[#0A0A0A]'
              }`}
            >
              {language === 'kn' ? 'ನೋಂದಣಿ' : 'Register'}
            </button>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 pt-2">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-black text-[#0A0A0A] mb-1.5 uppercase tracking-wider">
                  {language === 'kn' ? 'ಪೂರ್ಣ ಹೆಸರು' : 'Full Name'}
                </label>
                <Input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-black text-[#0A0A0A] mb-1.5 uppercase tracking-wider">
                {language === 'kn' ? 'ಇಮೇಲ್ ವಿಳಾಸ' : 'Email Address'}
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="citizen@example.com"
                icon={<Mail className="h-4 w-4" />}
                required
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-black text-[#0A0A0A] uppercase tracking-wider">
                    {language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್' : 'Password'}
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('reset')}
                      className="text-xs text-[#17365D] font-extrabold hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  icon={<Lock className="h-4 w-4" />}
                  required
                />
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full font-black text-sm mt-3 bg-[#0A0A0A] hover:bg-[#1F1F1F] text-white py-3"
              isLoading={isLoading}
            >
              <span>
                {mode === 'login'
                  ? (language === 'kn' ? 'ಲಾಗಿನ್ ಮಾಡಿ' : 'Sign In')
                  : mode === 'register'
                  ? (language === 'kn' ? 'ಖಾತೆ ಸೃಷ್ಟಿಸಿ' : 'Create Free Account')
                  : (language === 'kn' ? 'ಇಮೇಲ್ ಕಳುಹಿಸಿ' : 'Send Reset Link')}
              </span>
              <ArrowRight className="h-4 w-4 ml-1.5 text-[#EABF49]" />
            </Button>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full text-center text-xs text-[#17365D] font-bold hover:underline pt-2 block"
              >
                Back to Login
              </button>
            )}
          </CardContent>

          <CardFooter className="pt-2 pb-5 border-t-2 border-[#DED5C2] flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs text-[#0A0A0A] font-bold">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
              <span>Zero Sensitive Data Guarantee</span>
            </div>
            <p className="leading-relaxed text-[#475569] text-[11px] font-medium text-center">
              We never collect or store your Aadhaar number, PAN card, or bank account password.
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
