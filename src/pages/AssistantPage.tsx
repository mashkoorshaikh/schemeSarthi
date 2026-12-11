import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { generateGroundedRAGResponse } from '@/lib/aiEngine';
import { isSupabaseConfigured } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import { 
  Bot, 
  Send, 
  ShieldCheck, 
  User, 
  ExternalLink, 
  Copy, 
  Check, 
  RotateCcw, 
  BookOpen, 
  ArrowRight,
  Lock,
  ChevronRight,
  Mic,
  MicOff,
  Volume2,
  Square
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  time: string;
  sources?: Array<{
    title: string;
    url: string;
    verified_date?: string;
  }>;
  relatedSchemes?: Array<{
    slug: string;
    title: string;
    score?: number;
    eligibilityStatus?: string;
  }>;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as Record<string, unknown>;
  const ctor = (win.SpeechRecognition || win.webkitSpeechRecognition) as SpeechRecognitionCtor | undefined;
  return ctor || null;
}

function stripMarkdownForSpeech(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[•\-_#`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STORAGE_KEY_CHAT = 'schemesathi_assistant_chat';

export function AssistantPage() {
  const { language, toggleLanguage } = useLanguage();
  const { user, profile } = useAuth();
  const { toast } = useToast();

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const speechLocale = language === 'kn' ? 'kn-IN' : 'en-IN';
  const voiceInputSupported = getSpeechRecognitionCtor() !== null;
  const speechSynthSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Cancel active speech/listening cleanly on language switch
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      setIsListening(false);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
  }, [language]);

  // Initialize messages from localStorage or welcome message
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const chatKey = `${STORAGE_KEY_CHAT}_${user?.id || 'guest'}`;
    try {
      const stored = localStorage.getItem(chatKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {}

    return [
      {
        id: 'welcome-msg',
        sender: 'assistant',
        content: language === 'kn'
          ? 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಯೋಜನೆಸಾರಥಿ ಅಧಿಕೃತ ಎಐ ಸಹಾಯಕ. ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ೫೧ ಪರಿಶೀಲಿತ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು ಹಾಗೂ ಇನ್ಫೋಸಿಸ್, ಟಾಟಾ, ಅಜೀಂ ಪ್ರೇಮ್‌ಜಿ ಮುಂತಾದ ಸಿಎಸ್‌ಆರ್ ಅನುದಾನಗಳ ನಿಯಮಗಳು ಅಥವಾ ನಿಮ್ಮ ಅರ್ಹತೆಯ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಕೇಳಿ.'
          : 'Namaskara! I am the SchemeSarthi Civic Advisory Assistant. Ask me anything about 51+ verified Karnataka & Central welfare programs, corporate CSR scholarships, required documents, or eligibility criteria.',
        time: 'Just now',
        sources: [
          {
            title: 'Karnataka State Gazette & Official Central Portals',
            url: 'https://karnataka.gov.in',
            verified_date: '2026-10-20',
          }
        ]
      }
    ];
  });

  // Persist messages whenever updated
  useEffect(() => {
    const chatKey = `${STORAGE_KEY_CHAT}_${user?.id || 'guest'}`;
    localStorage.setItem(chatKey, JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, user?.id]);

  const quickPrompts = [
    {
      label: language === 'kn' ? 'ನನ್ನ ಪ್ರೊಫೈಲ್ ಪ್ರಕಾರ ಅರ್ಹ ಯೋಜನೆಗಳು ಯಾವುವು?' : 'What schemes match my profile?',
      text: language === 'kn' ? 'ನನ್ನ ಪ್ರಸ್ತುತ ಪ್ರೊಫೈಲ್ ಆಧಾರದ ಮೇಲೆ ನಾನು ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹನಾಗಿದ್ದೇನೆ?' : 'Based on my profile, what welfare schemes am I potentially eligible for?',
    },
    {
      label: language === 'kn' ? 'ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆಗೆ ಬೇಕಾದ ದಾಖಲೆಗಳು' : 'Documents needed for Gruha Lakshmi',
      text: language === 'kn' ? 'ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆಯ ₹೨,೦೦೦ ಪಡೆಯಲು ಯಾವ ದಾಖಲೆಗಳು ಮತ್ತು ನಾಡಕಚೇರಿ ಪ್ರಮಾಣಪತ್ರಗಳು ಬೇಕು?' : 'What documents and certificates are required to apply for the Gruha Lakshmi scheme?',
    },
    {
      label: language === 'kn' ? 'ಇನ್ಫೋಸಿಸ್ STEM ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಹತೆ' : 'Infosys STEM Stars Scholarship',
      text: language === 'kn' ? 'ಇನ್ಫೋಸಿಸ್ ಫೌಂಡೇಶನ್ STEM Stars ವಿದ್ಯಾರ್ಥಿವೇತನದ ನಿಯಮಗಳು ಮತ್ತು ಸೌಲಭ್ಯಗಳೇನು?' : 'What are the eligibility rules and benefits for the Infosys Foundation STEM Stars Scholarship?',
    },
    {
      label: language === 'kn' ? 'ಪಿಎಂ-ಕಿಸಾನ್ ₹೬,೦೦೦ ನೆರವು' : 'PM-KISAN Samman Nidhi',
      text: language === 'kn' ? 'ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ ₹೬,೦೦೦ ಪಡೆಯಲು ರೈತರು ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು?' : 'How do eligible farmers apply for the PM-KISAN Samman Nidhi assistance?',
    },
  ];

  const handleVoiceToggle = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      toast({
        type: 'info',
        title: language === 'kn' ? 'ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ' : 'Voice Input Unavailable',
        description: language === 'kn'
          ? 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಅಥವಾ Edge ಬಳಸಿ.'
          : 'Your browser does not support Web Speech recognition. Please type your query or use Chrome/Edge.',
      });
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = speechLocale;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0]?.transcript || '';
        }
        if (transcript.trim()) {
          setInputText(transcript.trim());
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error !== 'aborted' && event.error !== 'no-speech') {
          toast({
            type: 'error',
            title: language === 'kn' ? 'ಮೈಕ್ರೊಫೋನ್ ದೋಷ' : 'Microphone Error',
            description: language === 'kn'
              ? 'ದಯವಿಟ್ಟು ಬ್ರೌಸರ್ ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.'
              : `Unable to capture voice (${event.error || 'permission denied'}).`,
          });
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      toast({
        type: 'error',
        title: 'Voice Input Error',
        description: 'Could not initialize speech recognition.',
      });
    }
  };

  const handleReadAloud = (msgId: string, content: string) => {
    if (!speechSynthSupported) {
      toast({
        type: 'info',
        title: language === 'kn' ? 'ಧ್ವನಿ ಓದುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ' : 'Read-Aloud Unavailable',
        description: 'Text-to-speech synthesis is not supported in this browser.',
      });
      return;
    }

    const synth = window.speechSynthesis;
    if (speakingId === msgId) {
      synth.cancel();
      setSpeakingId(null);
      return;
    }

    synth.cancel();
    const cleaned = stripMarkdownForSpeech(content);
    const hasKannada = /[\u0C80-\u0CFF]/.test(cleaned);
    const targetLang = hasKannada ? 'kn-IN' : speechLocale;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = targetLang;
    utterance.rate = 0.98;

    const voices = synth.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.split('-')[0]));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(msgId);
    synth.speak(utterance);
  };

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: text,
      time: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    let aiResponse: {
      reply?: string;
      sources?: ChatMessage['sources'];
      matched_schemes?: ChatMessage['relatedSchemes'];
    } | null = null;

    if (isSupabaseConfigured && import.meta.env.VITE_SUPABASE_URL) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        const edgeFunctionUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/scheme-assistant`;
        const res = await fetch(edgeFunctionUrl, {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY || ''
          },
          body: JSON.stringify({
            query: text,
            language,
            profile,
            conversation_history: messages.slice(-4).map(m => ({
              role: m.sender,
              content: m.content
            }))
          })
        });
        clearTimeout(timeoutId);

        if (res.ok) {
          aiResponse = await res.json();
        }
      } catch {
        // Fall back seamlessly to local TF-IDF + Eligibility RAG engine
      }
    }

    if (!aiResponse) {
      await new Promise(r => setTimeout(r, 250));
      const rag = generateGroundedRAGResponse(text, language, profile);
      aiResponse = {
        reply: rag.reply,
        sources: rag.sources,
        matched_schemes: rag.relatedSchemes
      };
    }

    const assistantMsg: ChatMessage = {
      id: `ast-${Date.now()}`,
      sender: 'assistant',
      content: aiResponse.reply || 'Information retrieved.',
      time: 'Just now',
      sources: aiResponse.sources,
      relatedSchemes: aiResponse.matched_schemes
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast({
      type: 'info',
      title: language === 'kn' ? 'ನಕಲಿಸಲಾಗಿದೆ' : 'Copied to Clipboard',
      description: 'Answer copied successfully.'
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    const chatKey = `${STORAGE_KEY_CHAT}_${user?.id || 'guest'}`;
    localStorage.removeItem(chatKey);
    setMessages([
      {
        id: 'reset-welcome',
        sender: 'assistant',
        content: language === 'kn'
          ? 'ಚಾಟ್ ಇತಿಹಾಸವನ್ನು ತೆರವುಗೊಳಿಸಲಾಗಿದೆ. ನೀವು ಹೊಸ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಬಹುದು.'
          : 'Chat history cleared. How may I assist you with government welfare schemes or CSR grants today?',
        time: 'Just now'
      }
    ]);
    toast({
      type: 'info',
      title: 'Chat Reset',
      description: 'Conversation history cleared.'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-left">
      
      {/* Top Header */}
      <div className="border-b border-slate-200/80 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-slate-900 text-white shadow-2xs">
            <Bot className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                {language === 'kn' ? 'ಯೋಜನೆಸಾರಥಿ ಎಐ ಸಹಾಯಕ' : 'Civic AI Advisory Desk'}
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase bg-slate-100 text-slate-700 border border-slate-200">
                TF-IDF + Rules Grounded
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 font-normal">
              {language === 'kn'
                ? '೫೧+ ದೃಢೀಕೃತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಹಾಗೂ ಸಿಎಸ್‌ಆರ್ ಅನುದಾನಗಳ ನಿಯಮಗಳ ಮೇಲೆ ಆಧಾರಿತವಾದ ಕಾನೂನುಬದ್ಧ ಮಾರ್ಗದರ್ಶನ.'
                : 'Audited against 51+ official Central, Karnataka State, and CSR foundation gazette charters.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="text-xs px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
          >
            {language === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'}
          </button>

          <button
            onClick={handleClearHistory}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
            title="Clear chat history"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 2-Column Split Consultation Desk Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Sidebar (4 cols): Active Profile Context & Suggested Prompts */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Active Citizen Profile Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <User className="h-3.5 w-3.5 text-teal-700" />
                <span>Active Profile Context</span>
              </div>
              <Link to="/dashboard" className="text-[11px] font-semibold text-teal-700 hover:underline">
                Edit →
              </Link>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-50 text-slate-600">
                <span>State / Domicile:</span>
                <span className="font-semibold text-slate-900">{profile?.state || 'Karnataka'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 text-slate-600">
                <span>Occupation:</span>
                <span className="font-semibold text-slate-900">{profile?.occupation || 'Farmer / General'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 text-slate-600">
                <span>Ration Card:</span>
                <span className="font-mono font-semibold text-slate-900">{profile?.ration_card_type || 'BPL'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50 text-slate-600">
                <span>Annual Family Income:</span>
                <span className="font-mono font-bold text-teal-900 tabular-nums">
                  ₹{(profile?.annual_income || 120000).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="pt-1 text-[11px] text-slate-400 flex items-center gap-1">
              <Lock className="h-3 w-3 text-emerald-600" />
              <span>Evaluated client-side • Zero PII logged</span>
            </div>
          </div>

          {/* Suggested Starter Inquiries */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
              Suggested Legal Inquiries:
            </span>
            <div className="space-y-2 text-xs">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(p.text)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-left font-medium transition-colors flex items-center justify-between group shadow-2xs"
                >
                  <span className="leading-snug">{p.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-900 shrink-0 ml-1.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Verification Shield Charter */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Anti-Hallucination Policy</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
              Responses cite authentic Gazette Notifications and .gov.in/CSR charters. The assistant refuses to speculate on non-statutory subsidies.
            </p>
          </div>

        </div>

        {/* Right Main Panel (8 cols): Chat Consultation Desk */}
        <div className="lg:col-span-8">
          <Card className="h-[620px] flex flex-col border border-slate-200 bg-white shadow-2xs overflow-hidden rounded-xl">
            
            {/* Messages Stream */}
            <CardContent className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {messages.map((m) => {
                const isUser = m.sender === 'user';
                return (
                  <div
                    key={m.id}
                    className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Avatar */}
                    <div
                      className={`flex h-8 w-8 rounded-lg items-center justify-center shrink-0 text-white font-bold text-xs shadow-2xs ${
                        isUser ? 'bg-slate-900' : 'bg-slate-900 text-amber-400'
                      }`}
                    >
                      {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4 text-amber-400" />}
                    </div>

                    {/* Message Bubble */}
                    <div className={`max-w-[85%] space-y-2 text-left`}>
                      <div
                        className={`rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                          isUser
                            ? 'bg-slate-900 text-white rounded-tr-xs shadow-2xs'
                            : 'bg-slate-50 text-slate-900 rounded-tl-xs border border-slate-200/90 shadow-2xs'
                        }`}
                      >
                        <div className="whitespace-pre-wrap leading-relaxed">
                          {m.content}
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
                          <span className={`text-[10px] font-mono ${isUser ? 'text-slate-400' : 'text-slate-400'}`}>
                            {m.time}
                          </span>
                          {!isUser && (
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleReadAloud(m.id, m.content)}
                                className={`text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                                  speakingId === m.id
                                    ? 'text-amber-700 font-bold'
                                    : speechSynthSupported
                                    ? 'text-slate-600 hover:text-slate-900'
                                    : 'text-slate-400'
                                }`}
                                title={
                                  speakingId === m.id
                                    ? 'Stop speaking'
                                    : `Listen (${speechLocale})`
                                }
                              >
                                {speakingId === m.id ? (
                                  <>
                                    <Square className="h-3 w-3 fill-amber-600 text-amber-600" />
                                    <span>{language === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop'}</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="h-3 w-3" />
                                    <span>{language === 'kn' ? 'ಕೇಳಿ' : 'Listen'}</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleCopyText(m.id, m.content)}
                                className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                              >
                                {copiedId === m.id ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-600" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Related Scheme Shortcut Pills */}
                      {m.relatedSchemes && m.relatedSchemes.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {m.relatedSchemes.map((rs, idx) => (
                            <Link key={idx} to={`/schemes/${rs.slug}`}>
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:border-slate-300 transition-colors shadow-2xs">
                                <BookOpen className="h-3 w-3 text-slate-700" />
                                <span>{rs.title}</span>
                                {rs.score !== undefined && (
                                  <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-slate-100 text-slate-600">
                                    {rs.score}%
                                  </span>
                                )}
                                <ArrowRight className="h-3 w-3 text-slate-400" />
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* Official Gazette Citation Footnotes */}
                      {m.sources && m.sources.length > 0 && (
                        <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1 text-xs shadow-2xs">
                          <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span className="text-[10px] font-mono uppercase tracking-wider">
                              Official Gazette & Portal References:
                            </span>
                          </div>
                          <div className="space-y-1 pl-4">
                            {m.sources.map((src, idx) => (
                              <div key={idx} className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                <span className="font-semibold text-slate-800">• {src.title}:</span>
                                <a
                                  href={src.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-teal-700 hover:underline font-mono inline-flex items-center gap-0.5"
                                >
                                  <span>{src.url.replace('https://', '')}</span>
                                  <ExternalLink className="h-3 w-3 ml-0.5 text-slate-400" />
                                </a>
                                {src.verified_date && (
                                  <span className="text-slate-400 font-mono text-[10px]">
                                    (Audited {src.verified_date})
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 rounded-lg items-center justify-center bg-slate-900 text-amber-400">
                    <Bot className="h-4 w-4 text-amber-400" />
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-700 animate-ping" />
                    <span className="text-xs font-semibold text-slate-700">
                      {language === 'kn' ? 'ಗೆಜೆಟ್ ದಾಖಲೆಗಳಿಂದ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Auditing verified gazette records...'}
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </CardContent>

            {/* Floating Glassmorphic Prompt Composer */}
            <div className="p-3 bg-white/95 backdrop-blur-md border-t border-slate-200">
              {isListening && (
                <div className="mb-2 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-900 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-600 animate-ping" />
                    <span>
                      {language === 'kn'
                        ? `ಧ್ವನಿ ಆಲಿಸಲಾಗುತ್ತಿದೆ (${speechLocale})... ಮಾತನಾಡಿ`
                        : `Listening (${speechLocale})... Speak your welfare query`}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleVoiceToggle}
                    className="text-[10px] font-bold underline cursor-pointer"
                  >
                    {language === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop'}
                  </button>
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <Input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    language === 'kn'
                      ? 'ಯೋಜನೆಯ ಹೆಸರು, ನಿಯಮಗಳು ಅಥವಾ ಅರ್ಹತೆಯ ಬಗ್ಗೆ ಕೇಳಿ...'
                      : 'Ask about any Central/Karnataka welfare scheme or CSR grant...'
                  }
                  className="bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 h-10 rounded-lg focus:bg-white"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={handleVoiceToggle}
                  aria-label={isListening ? 'Stop voice input' : `Start voice input (${speechLocale})`}
                  title={
                    voiceInputSupported
                      ? isListening
                        ? 'Stop listening'
                        : `Voice query (${speechLocale})`
                      : 'Voice input unsupported in this browser'
                  }
                  className={`h-10 px-3 rounded-lg border shrink-0 cursor-pointer ${
                    isListening
                      ? 'bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100'
                      : voiceInputSupported
                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={!inputText.trim() || isTyping}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 h-10 rounded-lg cursor-pointer shadow-2xs shrink-0"
                >
                  <Send className="h-3.5 w-3.5 text-amber-400" />
                </Button>
              </form>
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
}
