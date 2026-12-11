import { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { CitizenProfile, Scheme } from '@/types';
import { evaluateEligibility } from '@/lib/eligibilityEngine';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import {
  User,
  Save,
  RotateCcw,
  Sparkles
} from 'lucide-react';

export const KARNATAKA_DISTRICTS = [
  'Bagalkote',
  'Ballari',
  'Belagavi',
  'Bengaluru Rural',
  'Bengaluru Urban',
  'Bidar',
  'Chamarajanagar',
  'Chikkaballapura',
  'Chikkamagaluru',
  'Chitradurga',
  'Dakshina Kannada',
  'Davanagere',
  'Dharwad',
  'Gadag',
  'Hassan',
  'Haveri',
  'Kalaburagi',
  'Kodagu',
  'Kolar',
  'Koppal',
  'Mandya',
  'Mysuru',
  'Raichur',
  'Ramanagara',
  'Shivamogga',
  'Tumakuru',
  'Udupi',
  'Uttara Kannada',
  'Vijayanagara',
  'Vijayapura',
  'Yadgir'
];

interface ProfileEditorProps {
  allSchemes: Scheme[];
  onProfileUpdated?: (newProfile: CitizenProfile) => void;
}

export function ProfileEditor({ allSchemes, onProfileUpdated }: ProfileEditorProps) {
  const { language } = useLanguage();
  const { profile, updateProfile, user } = useAuth();
  const { toast } = useToast();

  const [formData, setFormData] = useState<CitizenProfile>(() => {
    return profile || {
      id: user?.id || 'citizen-profile',
      full_name: user?.full_name || 'Citizen',
      preferred_language: language,
      state: 'Karnataka',
      district: 'Bengaluru Rural',
      age: 42,
      gender: 'female',
      occupation: 'farmer',
      education_level: 'SSLC',
      annual_income: 85000,
      ration_card_type: 'BPL',
      social_category: 'OBC',
      is_farmer: true,
      land_holding_acres: 2.5,
      is_woman_head: true,
      is_student: false,
    };
  });

  // Calculate live matching against all 21 schemes on every form change
  const matchSummary = useMemo(() => {
    let eligibleCount = 0;
    let moreInfoCount = 0;
    let notMatchedCount = 0;

    allSchemes.forEach((scheme) => {
      const evaluation = evaluateEligibility(scheme, formData);
      if (evaluation.status === 'Potentially Eligible') {
        eligibleCount++;
      } else if (evaluation.status === 'More Information Required') {
        moreInfoCount++;
      } else {
        notMatchedCount++;
      }
    });

    return {
      eligibleCount,
      moreInfoCount,
      notMatchedCount,
      total: allSchemes.length
    };
  }, [allSchemes, formData]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);

    toast({
      type: 'success',
      title: language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ' : 'Profile Updated & Recalculated',
      description: language === 'kn'
        ? `ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಆಧಾರದ ಮೇಲೆ ${matchSummary.eligibleCount} ಯೋಜನೆಗಳು ಅರ್ಹವಾಗಿವೆ.`
        : `Recalculated matching: ${matchSummary.eligibleCount} of ${matchSummary.total} schemes potentially eligible!`
    });

    if (onProfileUpdated) {
      onProfileUpdated(formData);
    }
  };

  const handleResetToDemo = () => {
    const demoProfile: CitizenProfile = {
      id: user?.id || 'demo-citizen-id',
      full_name: 'Smt. Lakshmi Gowda',
      preferred_language: 'kn',
      state: 'Karnataka',
      district: 'Bengaluru Rural',
      taluk: 'Nelamangala',
      area_type: 'rural',
      social_category: 'OBC',
      annual_income: 85000,
      occupation: 'farmer',
      education_level: 'SSLC',
      age: 42,
      gender: 'female',
      is_student: false,
      is_farmer: true,
      land_holding_acres: 2.5,
      is_woman_head: true,
      ration_card_type: 'BPL',
    };
    setFormData(demoProfile);
    updateProfile(demoProfile);
    toast({
      type: 'info',
      title: language === 'kn' ? 'ಡೆಮೊ ಪ್ರೊಫೈಲ್‌ಗೆ ಮರುಹೊಂದಿಸಲಾಗಿದೆ' : 'Reset to Demo Profile',
      description: 'Loaded Smt. Lakshmi Gowda demographic profile.'
    });
  };

  return (
    <div className="space-y-6 text-left">
      {/* Live Eligibility Impact Bar */}
      <div className="p-5 rounded-2xl bg-[#FFE2C2] border-2 border-[#E8B94A] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#17365D]" />
            <h4 className="font-extrabold text-base text-[#17365D]">
              {language === 'kn' ? 'ನೈಜ-ಸಮಯದ ಅರ್ಹತಾ ಲೆಕ್ಕಾಚಾರ' : 'Instant 21-Scheme Match Impact'}
            </h4>
          </div>
          <p className="text-xs text-[#1E293B] font-medium">
            {language === 'kn'
              ? 'ಕೆಳಗಿನ ನಿಯತಾಂಕಗಳನ್ನು ಬದಲಾಯಿಸಿದಾಗ ಎಲ್ಲಾ ೨೧ ಯೋಜನೆಗಳ ಅರ್ಹತೆ ತಕ್ಷಣ ಮರುಲೆಕ್ಕಾಚಾರವಾಗುತ್ತದೆ.'
              : 'As you adjust your attributes below, eligibility is deterministically recalculated in real time.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center px-3.5 py-1.5 rounded-xl bg-white border border-[#DED5C2]">
            <span className="text-[10px] font-black uppercase text-[#16A34A] block">
              {language === 'kn' ? 'ಅರ್ಹ' : 'ELIGIBLE'}
            </span>
            <span className="text-lg font-black font-mono text-[#16A34A]">
              {matchSummary.eligibleCount}
            </span>
          </div>

          <div className="text-center px-3.5 py-1.5 rounded-xl bg-white border border-[#DED5C2]">
            <span className="text-[10px] font-black uppercase text-[#D97706] block">
              {language === 'kn' ? 'ಮಾಹಿತಿ ಬೇಕು' : 'MORE INFO'}
            </span>
            <span className="text-lg font-black font-mono text-[#D97706]">
              {matchSummary.moreInfoCount}
            </span>
          </div>

          <div className="text-center px-3.5 py-1.5 rounded-xl bg-white border border-[#DED5C2]">
            <span className="text-[10px] font-black uppercase text-[#64748B] block">
              {language === 'kn' ? 'ಹೊಂದಿಕೆಯಾಗದು' : 'NOT MATCHED'}
            </span>
            <span className="text-lg font-black font-mono text-[#64748B]">
              {matchSummary.notMatchedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Editor Form Card */}
      <Card className="border-2 border-[#DED5C2] bg-[#FFFAF0] shadow-card">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DED5C2] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-[#17365D]" />
              <CardTitle className="text-lg font-extrabold text-[#0A0A0A]">
                {language === 'kn' ? 'ಅರ್ಹತಾ ನಿಯತಾಂಕಗಳ ನಿರ್ವಹಣೆ' : 'Civic Eligibility Profile'}
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-[#1E293B] font-medium mt-1">
              {language === 'kn'
                ? 'ವೈಯಕ್ತಿಕವಲ್ಲದ ವಿವರಗಳು. ಆಧಾರ್ ಸಂಖ್ಯೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಎಂದಿಗೂ ಕೇಳಲಾಗುವುದಿಲ್ಲ.'
                : 'Strictly non-sensitive demographic parameters. Zero Aadhaar numbers or banking credentials stored.'}
            </CardDescription>
          </div>

          <Button
            variant="secondary"
            size="sm"
            type="button"
            onClick={handleResetToDemo}
            className="bg-[#FAF5E8] border border-[#DED5C2] text-xs font-bold text-[#0A0A0A] hover:bg-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1" />
            {language === 'kn' ? 'ಡೆಮೊ ಪ್ರೊಫೈಲ್‌ಗೆ ಮರುಹೊಂದಿಸಿ' : 'Reset to Lakshmi Demo'}
          </Button>
        </CardHeader>

        <CardContent className="p-5 sm:p-6">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. State */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ರಾಜ್ಯ / ವಾಸಸ್ಥಳ' : 'State / Domicile'}
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  <option value="Karnataka">Karnataka (ಕರ್ನಾಟಕ)</option>
                  <option value="Other">Other State</option>
                </select>
              </div>

              {/* 2. District (All 31 Karnataka Districts) */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ಜಿಲ್ಲೆ (District)' : 'District (31 Districts)'}
                </label>
                <select
                  value={formData.district || 'Bengaluru Rural'}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  {KARNATAKA_DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Occupation */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ಮುಖ್ಯ ಉದ್ಯೋಗ' : 'Primary Occupation'}
                </label>
                <select
                  value={formData.occupation || 'farmer'}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  <option value="farmer">Farmer / Agriculture (ರೈತ / ಕೃಷಿ)</option>
                  <option value="student">Student (ವಿದ್ಯಾರ್ಥಿ)</option>
                  <option value="unemployed">Unemployed Graduate / Diploma (ನಿರುದ್ಯೋಗಿ)</option>
                  <option value="artisan">Artisan / Traditional Craftsman (ಕುಶಲಕರ್ಮಿ)</option>
                  <option value="self_employed">Self Employed / Micro-entrepreneur (ಸ್ವಯಂ ಉದ್ಯೋಗಿ)</option>
                  <option value="daily_wage">Daily Wage Worker (ದೈನಂದಿನ ಕೂಲಿ ಕಾರ್ಮಿಕ)</option>
                  <option value="private_job">Private Employee (ಖಾಸಗಿ ನೌಕರ)</option>
                  <option value="homemaker">Homemaker (ಗೃಹಿಣಿ)</option>
                  <option value="other">Other (ಇತರೆ)</option>
                </select>
              </div>

              {/* 4. Education Level */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ಶಿಕ್ಷಣ ಮಟ್ಟ' : 'Education Level'}
                </label>
                <select
                  value={formData.education_level || 'SSLC'}
                  onChange={(e) => setFormData({ ...formData, education_level: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  <option value="Below 10th">Below 10th / Primary</option>
                  <option value="SSLC">SSLC / 10th Standard</option>
                  <option value="PUC">PUC / 12th Standard</option>
                  <option value="Diploma">Diploma / ITI</option>
                  <option value="Graduate">Undergraduate Degree (BA/BSc/BCom/BE)</option>
                  <option value="Post-Graduate">Post-Graduate Degree</option>
                </select>
              </div>

              {/* 5. Ration Card Type */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ಪಡಿತರ ಚೀಟಿ ಪ್ರಕಾರ' : 'Ration Card Category'}
                </label>
                <select
                  value={formData.ration_card_type || 'BPL'}
                  onChange={(e) => setFormData({ ...formData, ration_card_type: e.target.value as any })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  <option value="BPL">BPL (Priority Household - PHH)</option>
                  <option value="AAY">AAY (Antyodaya Anna Yojana - Poorest)</option>
                  <option value="APL">APL (Non-Priority Household - NPHH)</option>
                  <option value="none">No Ration Card</option>
                </select>
              </div>

              {/* 6. Annual Family Income */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ (₹)' : 'Annual Family Income (₹)'}
                </label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={formData.annual_income || 0}
                    onChange={(e) => setFormData({ ...formData, annual_income: Number(e.target.value) })}
                    className="h-10 text-xs font-mono font-bold bg-white border-2 border-[#DED5C2]"
                  />
                  <select
                    onChange={(e) => {
                      if (e.target.value) setFormData({ ...formData, annual_income: Number(e.target.value) });
                    }}
                    className="h-10 px-2 rounded-xl border-2 border-[#DED5C2] bg-[#FAF5E8] text-[11px] font-bold text-[#0A0A0A]"
                    defaultValue=""
                  >
                    <option value="" disabled>Presets</option>
                    <option value="45000">₹45,000</option>
                    <option value="85000">₹85,000</option>
                    <option value="120000">₹1,20,000</option>
                    <option value="200000">₹2,00,000</option>
                    <option value="350000">₹3,50,000</option>
                  </select>
                </div>
              </div>

              {/* 7. Social Category / Caste */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ಸಾಮಾಜಿಕ ಪ್ರವರ್ಗ' : 'Social Category / Caste'}
                </label>
                <select
                  value={formData.social_category || 'OBC'}
                  onChange={(e) => setFormData({ ...formData, social_category: e.target.value as any })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  <option value="OBC">OBC (Cat-1, 2A, 2B, 3A, 3B)</option>
                  <option value="SC">SC (Scheduled Caste)</option>
                  <option value="ST">ST (Scheduled Tribe)</option>
                  <option value="Minority">Minority (Muslim, Christian, Jain, etc.)</option>
                  <option value="EWS">EWS (Economically Weaker Section)</option>
                  <option value="General">General / Other</option>
                </select>
              </div>

              {/* 8. Age */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ವಯಸ್ಸು (ವರ್ಷಗಳು)' : 'Age (Years)'}
                </label>
                <Input
                  type="number"
                  value={formData.age || 0}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  className="h-10 text-xs font-mono font-bold bg-white border-2 border-[#DED5C2]"
                />
              </div>

              {/* 9. Gender */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A] mb-1.5">
                  {language === 'kn' ? 'ಲಿಂಗ' : 'Gender'}
                </label>
                <select
                  value={formData.gender || 'female'}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full h-10 px-3 rounded-xl border-2 border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A] focus:outline-none focus:border-black"
                >
                  <option value="female">Female (ಮಹಿಳೆ)</option>
                  <option value="male">Male (ಪುರುಷ)</option>
                  <option value="transgender">Transgender (ತೃತೀಯ ಲಿಂಗಿ)</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Special Civic Flags (Farmer Landholder & Woman Head) */}
            <div className="p-4 rounded-xl bg-[#FAF5E8] border-2 border-[#DED5C2] space-y-3">
              <span className="text-xs font-black text-[#0A0A0A] uppercase tracking-wider block">
                {language === 'kn' ? 'ವಿಶೇಷ ಅರ್ಹತಾ ಮಾನದಂಡಗಳು' : 'Special Statutory Status Flags'}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-start gap-3 p-3 rounded-lg bg-white border border-[#DED5C2] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_farmer || false}
                    onChange={(e) => setFormData({ ...formData, is_farmer: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded text-black focus:ring-black border-[#DED5C2]"
                  />
                  <div>
                    <span className="text-xs font-extrabold text-[#0A0A0A] block">
                      {language === 'kn' ? 'ಕೃಷಿ ಭೂಮಿ ಮಾಲೀಕರು (Farmer Landholder)' : 'Agricultural Landowner'}
                    </span>
                    <span className="text-[11px] text-[#475569] font-medium block">
                      {language === 'kn'
                        ? 'ಪಹಣಿ/ಆರ್‌ಟಿಸಿ ಹೊಂದಿರುವ ರೈತರು (PM-KISAN, ಕೃಷಿ ಭಾಗ್ಯಕ್ಕೆ ಅಗತ್ಯ)'
                        : 'Owns cultivable farmland verified via Bhoomi/FRUITS (for PM-KISAN, Krishi Bhagya).'}
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 rounded-lg bg-white border border-[#DED5C2] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_woman_head || false}
                    onChange={(e) => setFormData({ ...formData, is_woman_head: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded text-black focus:ring-black border-[#DED5C2]"
                  />
                  <div>
                    <span className="text-xs font-extrabold text-[#0A0A0A] block">
                      {language === 'kn' ? 'ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆ (Woman Head)' : 'Designated Woman Head of Family'}
                    </span>
                    <span className="text-[11px] text-[#475569] font-medium block">
                      {language === 'kn'
                        ? 'ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಯಜಮಾನಿ ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ (ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆಗೆ ಅಗತ್ಯ)'
                        : 'Listed as Head of Family on Ration Card (required for Gruha Lakshmi ₹2,000/mo).'}
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Form Footer Save Action */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-[#475569] font-medium">
                Saving updates your session and recalculates matches immediately.
              </span>
              <Button
                variant="primary"
                size="md"
                type="submit"
                className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs cursor-pointer shadow-sm"
              >
                <Save className="h-4 w-4 mr-1.5" />
                {language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ & ಮರುಲೆಕ್ಕಾಚಾರ' : 'Save Profile & Recalculate'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
