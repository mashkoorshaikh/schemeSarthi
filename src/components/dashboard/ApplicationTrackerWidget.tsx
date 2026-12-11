import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Scheme, ApplicationTrackingItem, TrackingStatus } from '@/types';
import { 
  updateApplicationTracking, 
  deleteApplicationTracking, 
  addApplicationTracking 
} from '@/lib/schemeService';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import {
  Clock,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Trash2,
  Edit2,
  Save,
  X,
  Plus,
  Layers,
  ListOrdered,
  Printer
} from 'lucide-react';

interface ApplicationTrackerWidgetProps {
  trackedApps: ApplicationTrackingItem[];
  savedSchemes?: Scheme[];
  allSchemes: Scheme[];
  onTrackerChange?: () => void;
  onPrintSlip?: (scheme: Scheme) => void;
}

const STAGES: Array<{ key: TrackingStatus; labelEn: string; labelKn: string; step: number; color: string }> = [
  { key: 'interested', labelEn: 'Interested', labelKn: 'ಆಸಕ್ತಿ ಇದೆ', step: 1, color: '#64748B' },
  { key: 'preparing_documents', labelEn: 'Preparing Documents', labelKn: 'ದಾಖಲೆಗಳ ಸಿದ್ಧತೆ', step: 2, color: '#D97706' },
  { key: 'ready_to_apply', labelEn: 'Ready to Apply', labelKn: 'ಅರ್ಜಿಗೆ ಸಿದ್ಧ', step: 3, color: '#2563EB' },
  { key: 'application_submitted', labelEn: 'Application Submitted', labelKn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ', step: 4, color: '#7C3AED' },
  { key: 'awaiting_response', labelEn: 'Awaiting Response', labelKn: 'ಪ್ರತಿಕ್ರಿಯೆ ನಿರೀಕ್ಷೆಯಲ್ಲಿ', step: 5, color: '#EA580C' },
  { key: 'completed', labelEn: 'Completed', labelKn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', step: 6, color: '#16A34A' },
];

function normalizeStatus(rawStatus: string): TrackingStatus {
  switch (rawStatus) {
    case 'interested':
      return 'interested';
    case 'preparing':
    case 'preparing_documents':
      return 'preparing_documents';
    case 'ready_to_apply':
      return 'ready_to_apply';
    case 'submitted':
    case 'application_submitted':
      return 'application_submitted';
    case 'in_review':
    case 'under_review':
    case 'awaiting_response':
      return 'awaiting_response';
    case 'approved':
    case 'disbursed':
    case 'completed':
      return 'completed';
    default:
      return 'preparing_documents';
  }
}

export function ApplicationTrackerWidget({
  trackedApps,
  allSchemes,
  onTrackerChange,
  onPrintSlip
}: ApplicationTrackerWidgetProps) {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();

  const [viewMode, setViewMode] = useState<'stepper' | 'kanban'>('stepper');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRefNumber, setEditRefNumber] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState<TrackingStatus>('interested');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedSchemeToAdd, setSelectedSchemeToAdd] = useState<string>('');

  const startEdit = (app: ApplicationTrackingItem) => {
    setEditingId(app.id);
    setEditRefNumber(app.acknowledgment_no || '');
    setEditNotes(app.notes || '');
    setEditStatus(normalizeStatus(app.status));
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = (app: ApplicationTrackingItem) => {
    updateApplicationTracking(
      {
        ...app,
        acknowledgment_no: editRefNumber.trim() || undefined,
        notes: editNotes.trim() || undefined,
        status: editStatus,
      },
      user?.id
    );

    setEditingId(null);
    toast({
      type: 'success',
      title: language === 'kn' ? 'ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ' : 'Tracking Updated',
      description: language === 'kn' ? 'ಅರ್ಜಿಯ ಪ್ರಗತಿ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಣಗೊಂಡಿದೆ.' : 'Application tracker record has been updated.'
    });

    if (onTrackerChange) onTrackerChange();
  };

  const handleStatusChange = (app: ApplicationTrackingItem, newStatus: TrackingStatus) => {
    updateApplicationTracking(
      {
        ...app,
        status: newStatus,
      },
      user?.id
    );

    const stageLabel = STAGES.find(s => s.key === newStatus)?.labelEn || newStatus;
    toast({
      type: 'info',
      title: language === 'kn' ? 'ಸ್ಥಿತಿ ಬದಲಾಗಿದೆ' : 'Status Changed',
      description: `Moved to: ${stageLabel}`
    });

    if (onTrackerChange) onTrackerChange();
  };

  const handleDelete = (appId: string, schemeTitle: string) => {
    deleteApplicationTracking(appId, user?.id);
    toast({
      type: 'info',
      title: language === 'kn' ? 'ಟ್ರ್ಯಾಕರ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ' : 'Tracker Removed',
      description: `${schemeTitle} tracking record removed.`
    });

    if (onTrackerChange) onTrackerChange();
  };

  const handleAddNewTracker = () => {
    if (!selectedSchemeToAdd) return;
    const scheme = allSchemes.find(s => s.id === selectedSchemeToAdd);
    if (!scheme) return;

    addApplicationTracking(
      {
        user_id: user?.id || 'demo-citizen',
        scheme_id: scheme.id,
        application_date: new Date().toISOString().split('T')[0],
        status: 'interested',
        official_portal: scheme.sponsoring_agency,
        portal_url: scheme.official_portal_url,
        notes: 'Added from citizen dashboard.'
      },
      user?.id
    );

    setIsAddModalOpen(false);
    setSelectedSchemeToAdd('');
    toast({
      type: 'success',
      title: language === 'kn' ? 'ಟ್ರ್ಯಾಕರ್ ಸೇರಿಸಲಾಗಿದೆ' : 'Scheme Added to Tracker',
      description: `${scheme.translations?.[language]?.title || scheme.slug} added.`
    });

    if (onTrackerChange) onTrackerChange();
  };

  return (
    <div className="space-y-6 text-left">
      {/* Prominent Citizen-Maintained Notice Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] flex items-start gap-3.5 shadow-2xs">
        <ShieldAlert className="h-6 w-6 text-[#B45309] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-extrabold text-sm sm:text-base text-[#92400E]">
            {language === 'kn'
              ? 'ನಾಗರಿಕ ಸ್ವಯಂ-ನಿರ್ವಹಣೆ ಸೂಚನೆ (Civic Self-Maintained Notice)'
              : 'Citizen-Maintained Organization Tracker'}
          </h4>
          <p className="text-xs text-[#78350F] leading-relaxed font-medium">
            {language === 'kn'
              ? 'ಈ ಸ್ಥಿತಿಗಳು ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಗಳು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಸಿದ್ಧತೆ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್‌ಗಾಗಿ ಮಾತ್ರ. ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಅನುಮೋದನೆ ಮತ್ತು ನೇರ ನಗದು ವರ್ಗಾವಣೆ (DBT) ನಿರ್ಧಾರಗಳು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ (ಸೇವಾ ಸಿಂಧು, ಪಿಎಂ-ಕಿಸಾನ್, ಇತ್ಯಾದಿ) ಮೂಲಕವೇ ನಡೆಯುತ್ತವೆ.'
              : 'These tracking steps and acknowledgement numbers are maintained by you to organize your civic applications. Official approvals, field verifications, and DBT disbursements are determined solely on authorized government portals (.gov.in).'}
          </p>
        </div>
      </div>

      {/* Action Header & View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DED5C2] pb-4">
        <div>
          <h3 className="text-xl font-extrabold text-[#0A0A0A]">
            {language === 'kn' ? 'ಸಕ್ರಿಯ ಯೋಜನೆಗಳ ಪ್ರಗತಿ' : 'Active Scheme Application Tracker'}
          </h3>
          <p className="text-xs text-[#334155] font-medium mt-0.5">
            {language === 'kn'
              ? '೬ ಹಂತಗಳ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಜಿಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.'
              : 'Track your application status across the 6-stage lifecycle.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex rounded-xl border-2 border-[#DED5C2] bg-[#FAF5E8] p-1 text-xs font-bold">
            <button
              onClick={() => setViewMode('stepper')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'stepper' ? 'bg-[#0A0A0A] text-white shadow-xs font-extrabold' : 'text-[#0A0A0A]'
              }`}
            >
              <ListOrdered className="h-3.5 w-3.5" />
              <span>{language === 'kn' ? 'ಹಂತಗಳ ವೀಕ್ಷಣೆ' : 'Stepper'}</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'kanban' ? 'bg-[#0A0A0A] text-white shadow-xs font-extrabold' : 'text-[#0A0A0A]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{language === 'kn' ? 'ಕಾನ್ಬಾನ್ ಬೋರ್ಡ್' : 'Kanban'}</span>
            </button>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#0A0A0A] hover:bg-[#1F1F1F] text-white text-xs font-extrabold cursor-pointer"
          >
            <Plus className="h-4 w-4 mr-1 text-[#EABF49]" />
            <span>{language === 'kn' ? 'ಯೋಜನೆ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ' : 'Track Scheme'}</span>
          </Button>
        </div>
      </div>

      {/* Add Scheme Tracker Modal / Form */}
      {isAddModalOpen && (
        <Card className="border-2 border-[#0A0A0A] bg-[#FFE2C2] p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-extrabold text-sm text-[#17365D]">
              {language === 'kn' ? 'ಹೊಸ ಯೋಜನೆಯನ್ನು ಟ್ರ್ಯಾಕರ್‌ಗೆ ಸೇರಿಸಿ' : 'Add Scheme to Application Tracker'}
            </h4>
            <button onClick={() => setIsAddModalOpen(false)} className="text-[#17365D] hover:text-black">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={selectedSchemeToAdd}
              onChange={(e) => setSelectedSchemeToAdd(e.target.value)}
              className="flex-1 h-10 px-3 rounded-xl border-2 border-black/20 bg-white text-xs font-bold text-[#0A0A0A]"
            >
              <option value="">-- {language === 'kn' ? 'ಯೋಜನೆಯನ್ನು ಆರಿಸಿ' : 'Select a Scheme to Track'} --</option>
              {allSchemes.map((scheme) => (
                <option key={scheme.id} value={scheme.id}>
                  {scheme.translations?.[language]?.title || scheme.translations?.en?.title} ({scheme.level.toUpperCase()})
                </option>
              ))}
            </select>
            <Button
              variant="primary"
              size="sm"
              onClick={handleAddNewTracker}
              disabled={!selectedSchemeToAdd}
              className="bg-[#17365D] hover:bg-[#0F294A] text-white font-extrabold text-xs cursor-pointer"
            >
              <Save className="h-4 w-4 mr-1 text-[#EABF49]" />
              {language === 'kn' ? 'ಸೇರಿಸಿ' : 'Add to Tracker'}
            </Button>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {trackedApps.length === 0 ? (
        <Card className="border-2 border-dashed border-[#DED5C2] bg-[#FFFAF0] text-center p-8">
          <Clock className="h-10 w-10 text-[#64748B] mx-auto mb-3" />
          <h3 className="text-base font-extrabold text-[#0A0A0A]">
            {language === 'kn' ? 'ಯಾವುದೇ ಸಕ್ರಿಯ ಅರ್ಜಿಗಳಿಲ್ಲ' : 'No Applications Currently Tracked'}
          </h3>
          <p className="text-xs text-[#334155] font-medium mt-1 max-w-md mx-auto">
            {language === 'kn'
              ? 'ಯಾವುದಾದರೂ ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ "Track Scheme" ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಯೋಜನೆ ವಿವರ ಪುಟದಲ್ಲಿ ಅರ್ಜಿ ಟ್ರ್ಯಾಕರ್ ಪ್ರಾರಂಭಿಸಿ.'
              : 'Click "Track Scheme" above or visit any scheme detail page to begin step-by-step application monitoring.'}
          </p>
        </Card>
      ) : viewMode === 'stepper' ? (
        /* STEPPER VIEW */
        <div className="space-y-4">
          {trackedApps.map((app) => {
            const scheme = allSchemes.find(s => s.id === app.scheme_id);
            const schemeTitle = scheme?.translations?.[language]?.title 
              || scheme?.translations?.en?.title 
              || 'Government Scheme';

            const currentNormalized = normalizeStatus(app.status);
            const currentStageObj = STAGES.find(s => s.key === currentNormalized) || STAGES[0];
            const currentStep = currentStageObj.step;
            const isEditing = editingId === app.id;

            return (
              <div key={app.id} className="rounded-xl border border-slate-200 bg-white shadow-2xs p-5 sm:p-6 space-y-4 text-left">
                {/* Scheme Title & Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                        {scheme?.category.replace('_', ' ') || 'CIVIC'}
                      </span>
                      {scheme && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                          {scheme.level.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mt-1 leading-snug">
                      {scheme ? (
                        <Link to={`/schemes/${scheme.slug}`} className="hover:text-teal-700 hover:underline">
                          {schemeTitle}
                        </Link>
                      ) : (
                        schemeTitle
                      )}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    {!isEditing && (
                      <button
                        onClick={() => startEdit(app)}
                        className="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 cursor-pointer shadow-2xs"
                        title="Edit reference number or notes"
                      >
                        <Edit2 className="h-3.5 w-3.5 text-slate-500" />
                        <span>Edit</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(app.id, schemeTitle)}
                      className="p-1.5 rounded-md border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                      title="Remove from tracking"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* 6-Stage Visual Stepper */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                    Milestone Progress:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                    {STAGES.map((stage) => {
                      const isPast = stage.step < currentStep;
                      const isCurrent = stage.step === currentStep;

                      return (
                        <button
                          key={stage.key}
                          type="button"
                          onClick={() => handleStatusChange(app, stage.key)}
                          className={`p-2.5 rounded-lg text-left border transition-all cursor-pointer ${
                            isCurrent
                              ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                              : isPast
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                              : 'border-slate-200 bg-slate-50/70 text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono mb-1 font-semibold">
                            <span>STAGE {stage.step}</span>
                            {isPast && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                            {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />}
                          </div>
                          <p className={`text-[11px] font-bold leading-tight ${isCurrent ? 'text-white' : 'text-slate-900'}`}>
                            {language === 'kn' ? stage.labelKn : stage.labelEn}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Reference Number & Details Row */}
                {isEditing ? (
                  <div className="p-4 rounded-xl bg-[#FAF5E8] border-2 border-[#DED5C2] space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#0A0A0A] mb-1">
                          {language === 'kn' ? 'ಸ್ವೀಕೃತಿ / ಅರ್ಜಿ ಸಂಖ್ಯೆ' : 'Application Ref / Acknowledgement No'}
                        </label>
                        <Input
                          value={editRefNumber}
                          onChange={(e) => setEditRefNumber(e.target.value)}
                          placeholder="e.g. KAR-GL-2026-9812"
                          className="h-9 text-xs font-mono font-bold bg-white border border-[#DED5C2]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0A0A0A] mb-1">
                          {language === 'kn' ? 'ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ' : 'Update Status'}
                        </label>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as TrackingStatus)}
                          className="w-full h-9 px-3 rounded-lg border border-[#DED5C2] bg-white text-xs font-bold text-[#0A0A0A]"
                        >
                          {STAGES.map((s) => (
                            <option key={s.key} value={s.key}>
                              Stage {s.step}: {s.labelEn}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0A0A0A] mb-1">
                        {language === 'kn' ? 'ಟಿಪ್ಪಣಿಗಳು' : 'Personal Status Notes'}
                      </label>
                      <Input
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder="e.g. Submitted at Grama One center, awaiting RI physical inspection"
                        className="h-9 text-xs font-medium bg-white border border-[#DED5C2]"
                      />
                    </div>
                    <div className="flex items-center gap-2 justify-end pt-1">
                      <Button variant="secondary" size="sm" onClick={cancelEdit} className="text-xs font-bold bg-white">
                        <X className="h-3.5 w-3.5 mr-1" />
                        Cancel
                      </Button>
                      <Button variant="primary" size="sm" onClick={() => saveEdit(app)} className="text-xs font-extrabold bg-[#16A34A] text-white">
                        <Save className="h-3.5 w-3.5 mr-1" />
                        Save Changes
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-medium text-[11px] uppercase tracking-wider">
                          {language === 'kn' ? 'ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ:' : 'Ref / Ack No:'}
                        </span>
                        <span className="font-mono tabular-nums font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200 text-xs shadow-2xs">
                          {app.acknowledgment_no || (language === 'kn' ? 'ದಾಖಲಾಗಿಲ್ಲ (None entered)' : 'Not entered yet')}
                        </span>
                      </div>
                      {app.notes && (
                        <p className="text-slate-600 font-normal text-xs">
                          Note: {app.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {scheme && onPrintSlip && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onPrintSlip(scheme)}
                          className="bg-slate-900 border border-slate-900 text-xs font-semibold text-white hover:bg-slate-800 rounded-md shadow-2xs h-7 px-2.5 gap-1"
                        >
                          <Printer className="h-3 w-3 text-amber-400" />
                          <span>{language === 'kn' ? 'ಮುದ್ರಣ ಚೀಟಿ' : 'Print Slip'}</span>
                        </Button>
                      )}
                      {app.portal_url && (
                        <a
                          href={app.portal_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-shrink-0"
                        >
                          <Button variant="secondary" size="sm" className="bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-md shadow-2xs h-7 px-2.5">
                            <span>{language === 'kn' ? 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ' : 'Verify on Official Portal'}</span>
                            <ExternalLink className="h-3 w-3 ml-1 text-slate-400" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* KANBAN BOARD VIEW */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {STAGES.map((stage) => {
            const appsInStage = trackedApps.filter(a => normalizeStatus(a.status) === stage.key);

            return (
              <div key={stage.key} className="rounded-2xl border-2 border-[#DED5C2] bg-[#FAF5E8] p-3 space-y-3 min-h-[350px] flex flex-col">
                {/* Column Header */}
                <div className="border-b border-[#DED5C2] pb-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black text-[#475569] block">
                      STAGE {stage.step}
                    </span>
                    <h5 className="font-extrabold text-xs text-[#0A0A0A]">
                      {language === 'kn' ? stage.labelKn : stage.labelEn}
                    </h5>
                  </div>
                  <span className="h-5 w-5 rounded-full bg-[#0A0A0A] text-white text-[10px] font-black flex items-center justify-center">
                    {appsInStage.length}
                  </span>
                </div>

                {/* Cards in Column */}
                <div className="space-y-2 flex-1 overflow-y-auto">
                  {appsInStage.length === 0 ? (
                    <div className="h-24 flex items-center justify-center text-center p-2 rounded-xl border border-dashed border-[#DED5C2] text-[11px] text-[#64748B] font-medium">
                      No schemes
                    </div>
                  ) : (
                    appsInStage.map((app) => {
                      const scheme = allSchemes.find(s => s.id === app.scheme_id);
                      const schemeTitle = scheme?.translations?.[language]?.title 
                        || scheme?.translations?.en?.title 
                        || 'Scheme';

                      return (
                        <div key={app.id} className="p-2.5 rounded-xl border-2 border-[#DED5C2] bg-white shadow-2xs space-y-1.5 text-left">
                          <h6 className="font-bold text-xs text-[#0A0A0A] line-clamp-2">
                            {schemeTitle}
                          </h6>
                          {app.acknowledgment_no && (
                            <span className="text-[10px] font-mono font-bold text-[#17365D] block truncate">
                              #{app.acknowledgment_no}
                            </span>
                          )}

                          {/* Quick stage mover controls */}
                          <div className="pt-1 flex items-center justify-between border-t border-[#DED5C2]">
                            <select
                              value={stage.key}
                              onChange={(e) => handleStatusChange(app, e.target.value as TrackingStatus)}
                              className="text-[10px] font-bold bg-[#FAF5E8] rounded px-1.5 py-0.5 border border-[#DED5C2] text-[#0A0A0A]"
                            >
                              {STAGES.map(s => (
                                <option key={s.key} value={s.key}>
                                  Move to: {s.labelEn}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
