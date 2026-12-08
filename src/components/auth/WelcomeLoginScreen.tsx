import React, { useState, useEffect, useRef } from 'react';
import { soundManager } from '../../audio/soundManager';
import { googleAuthService, GoogleUserProfile } from '../../services/googleAuthService';
import { ArrowRight, Compass, User, Mail, Sparkles, CheckCircle2, Shield, Info } from 'lucide-react';

interface WelcomeLoginScreenProps {
  initialPlayerName: string;
  initialPlayerEmail?: string;
  onStartAdventure: (playerName: string, playerEmail?: string, googleUser?: GoogleUserProfile) => void;
  onBeginnerJourney: (playerName: string, playerEmail?: string) => void;
}

export const WelcomeLoginScreen: React.FC<WelcomeLoginScreenProps> = ({
  initialPlayerName,
  initialPlayerEmail = '',
  onStartAdventure,
  onBeginnerJourney
}) => {
  const [playerName, setPlayerName] = useState(initialPlayerName || '');
  const [playerEmail, setPlayerEmail] = useState(initialPlayerEmail || '');
  const [isSwitching, setIsSwitching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showOAuthHelp, setShowOAuthHelp] = useState(false);

  const googleBtnContainerRef = useRef<HTMLDivElement | null>(null);

  // Check for saved Google Profile
  const [savedGoogleProfile, setSavedGoogleProfile] = useState<GoogleUserProfile | null>(() =>
    googleAuthService.getSavedProfile()
  );

  const isExisting = Boolean(
    (initialPlayerName || savedGoogleProfile?.name) && !isSwitching
  );

  // Initialize Google Identity Services
  useEffect(() => {
    let checkInterval: number | null = null;

    const setupGoogle = () => {
      const initialized = googleAuthService.initializeGsi(
        (profile: GoogleUserProfile) => {
          setGoogleLoading(false);
          setSavedGoogleProfile(profile);
          setPlayerName(profile.name);
          setPlayerEmail(profile.email);
          soundManager.playLevelUnlocked();
          soundManager.startAmbientMusic();
          onStartAdventure(profile.name, profile.email, profile);
        },
        (err) => {
          setGoogleLoading(false);
          console.warn('[Google Sign-In Notice]:', err);
        }
      );

      if (initialized && googleBtnContainerRef.current) {
        googleAuthService.renderGoogleButton(googleBtnContainerRef.current, {
          theme: 'filled_black',
          size: 'large'
        });
      }
      return initialized;
    };

    if (!setupGoogle()) {
      checkInterval = window.setInterval(() => {
        if (setupGoogle() && checkInterval) {
          clearInterval(checkInterval);
        }
      }, 500);
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, []);

  const handleStartWithName = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmedName = playerName.trim();
    if (!trimmedName && !initialPlayerName) {
      setErrorMsg('Please enter your name to begin your adventure');
      return;
    }

    const finalName = trimmedName || initialPlayerName || 'Seeker of Wisdom';
    const finalEmail = playerEmail.trim();

    soundManager.playLevelUnlocked();
    soundManager.startAmbientMusic();
    onStartAdventure(finalName, finalEmail, savedGoogleProfile || undefined);
  };

  const handleGoogleSignInClick = () => {
    setGoogleLoading(true);
    setErrorMsg('');

    // Try Google Identity Services popup
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
      googleAuthService.promptLogin();
      setTimeout(() => setGoogleLoading(false), 2000);
    } else {
      // Fallback dialog explaining Google OAuth setup for local/custom domains
      setGoogleLoading(false);
      setShowOAuthHelp(true);
    }
  };

  const handleBeginner = () => {
    const finalName = playerName.trim() || initialPlayerName || savedGoogleProfile?.name || 'Young Explorer';
    const finalEmail = playerEmail.trim() || savedGoogleProfile?.email || '';

    soundManager.playClick();
    soundManager.startAmbientMusic();
    onBeginnerJourney(finalName, finalEmail);
  };

  return (
    <div className="relative w-screen min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 select-none overflow-x-hidden bg-stone-950 text-amber-50">
      {/* --- FULL-SCREEN HIGH-QUALITY CINEMATIC INDIAN HERITAGE BACKGROUND --- */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        style={{
          width: '100vw',
          minHeight: '100dvh'
        }}
      >
        {/* Layer 1: Deep atmospheric ancient temple gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/90 via-[#1c0f06]/85 to-stone-950/95 z-10" />

        {/* Layer 2: Warm sanctum ambient radial lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-amber-600/20 blur-[140px] z-10" />
        <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] rounded-full bg-orange-700/15 blur-[120px] z-10" />

        {/* Layer 3: Authentic Temple Architecture Silhouettes (Mandapa Pillars & Gopuram Sanctum) */}
        <svg
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-30 z-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Temple Gopuram and Sanctum Dome Outline */}
          <path
            d="M 720 80 L 760 180 L 800 290 L 840 430 L 920 680 L 520 680 L 600 430 L 640 290 L 680 180 Z"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
            opacity="0.5"
          />
          {/* Carved Temple Mandapa Pillars Left */}
          <rect x="90" y="240" width="48" height="660" fill="#291A0E" stroke="#B45309" strokeWidth="2" opacity="0.75" />
          <rect x="200" y="300" width="40" height="600" fill="#24160C" stroke="#B45309" strokeWidth="1.5" opacity="0.6" />
          {/* Carved Temple Mandapa Pillars Right */}
          <rect x="1302" y="240" width="48" height="660" fill="#291A0E" stroke="#B45309" strokeWidth="2" opacity="0.75" />
          <rect x="1200" y="300" width="40" height="600" fill="#24160C" stroke="#B45309" strokeWidth="1.5" opacity="0.6" />
          {/* Royal Torana Archway */}
          <path
            d="M 280 900 Q 720 220 1160 900"
            fill="none"
            stroke="#D97706"
            strokeWidth="3.5"
            strokeDasharray="10 8"
            opacity="0.35"
          />
        </svg>

        {/* Ambient floating golden dust */}
        <div className="absolute inset-0 flex justify-around pointer-events-none opacity-30 z-10">
          <span className="text-xl animate-pulse" style={{ animationDuration: '4s' }}>✨</span>
          <span className="text-sm animate-pulse" style={{ animationDuration: '6s', animationDelay: '1.2s' }}>✦</span>
          <span className="text-2xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '2.5s' }}>✨</span>
          <span className="text-sm animate-pulse" style={{ animationDuration: '7s', animationDelay: '3.8s' }}>✦</span>
        </div>
      </div>

      {/* --- MAIN CENTERED LOGIN CONTAINER --- */}
      <div className="relative z-20 w-full max-w-md mx-auto flex flex-col items-center text-center animate-fadeIn my-auto py-8">
        {/* Sacred Diya Royal Insignia */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 flex items-center justify-center text-3xl shadow-[0_0_35px_rgba(245,158,11,0.6)] border border-amber-300/40 mb-3 animate-pulse">
          🪔
        </div>

        {/* PROMINENT GAME TITLE */}
        <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-widest text-gold-gradient drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] mb-1">
          ITIHASA QUEST
        </h1>

        <p className="font-serif text-xs sm:text-sm text-amber-200/90 tracking-widest uppercase font-semibold mb-6">
          Knowledge, Culture & Adventure
        </p>

        {/* --- PROFESSIONAL LOGIN CARD --- */}
        <div className="w-full gold-card p-6 sm:p-8 backdrop-blur-md bg-stone-950/90 border border-amber-500/40 shadow-2xl rounded-2xl flex flex-col items-center">
          {/* SCENARIO A: RETURNING PLAYER (Recognized Profile) */}
          {isExisting ? (
            <div className="w-full flex flex-col items-center">
              <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold mb-1">
                Welcome Back, Explorer
              </span>

              <div className="flex items-center gap-2.5 mb-3">
                {savedGoogleProfile?.picture ? (
                  <img
                    src={savedGoogleProfile.picture}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-amber-400/80 shadow"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold">
                    <User className="w-5 h-5" />
                  </div>
                )}
                <div className="flex flex-col text-left">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-amber-100 leading-tight">
                    {savedGoogleProfile?.name || initialPlayerName}
                  </span>
                  {(savedGoogleProfile?.email || initialPlayerEmail) && (
                    <span className="text-xs text-amber-300/60 font-mono">
                      {savedGoogleProfile?.email || initialPlayerEmail}
                    </span>
                  )}
                </div>
              </div>

              {/* Action: Continue Adventure */}
              <button
                onClick={() => handleStartWithName()}
                className="btn-royal-gold w-full py-4 rounded-xl text-base font-serif font-black flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(245,158,11,0.5)] active:scale-95 transition mb-3"
              >
                <span>Continue Adventure</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Action: Beginner Journey */}
              <button
                onClick={handleBeginner}
                className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border border-amber-400/30 font-serif text-xs font-bold transition flex items-center justify-center gap-2 mb-3"
              >
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Beginner Journey (11 Theme Introductions)</span>
              </button>

              {/* Switch Account */}
              <button
                onClick={() => {
                  setIsSwitching(true);
                  setPlayerName(savedGoogleProfile?.name || initialPlayerName);
                  setPlayerEmail(savedGoogleProfile?.email || initialPlayerEmail);
                }}
                className="text-xs text-amber-400/70 hover:text-amber-200 underline tracking-wide font-serif transition mt-1"
              >
                Switch Player or Sign In with Another Account
              </button>
            </div>
          ) : (
            /* SCENARIO B: TWO LOGIN OPTIONS */
            <div className="w-full flex flex-col gap-5 text-left">
              {/* ===== OPTION 1: CONTINUE WITH NAME ===== */}
              <form onSubmit={handleStartWithName} className="flex flex-col gap-3">
                <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-amber-300 mb-0.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Option 1: Continue with Name</span>
                </div>

                <div>
                  <input
                    type="text"
                    value={playerName}
                    onChange={e => {
                      setPlayerName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Enter Your Display Name (e.g. Arjun, Ananya)"
                    maxLength={30}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-stone-900/90 border border-amber-500/40 text-amber-50 placeholder-stone-500 font-serif text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/30 transition shadow-inner"
                  />
                </div>

                {errorMsg && (
                  <div className="text-xs text-rose-400 bg-rose-950/60 border border-rose-500/40 p-2.5 rounded-xl text-center font-serif">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-royal-gold w-full py-3.5 rounded-xl text-sm font-serif font-black flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-95 transition"
                >
                  <span>Start Adventure</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* DIVIDER */}
              <div className="relative flex items-center justify-center">
                <div className="border-t border-amber-500/20 w-full" />
                <span className="bg-stone-950 px-3 text-[11px] font-mono text-amber-400/60 uppercase tracking-widest shrink-0">
                  OR
                </span>
                <div className="border-t border-amber-500/20 w-full" />
              </div>

              {/* ===== OPTION 2: CONTINUE WITH GOOGLE ===== */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-serif font-bold text-amber-300 mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-amber-400" />
                    <span>Option 2: Continue with Google</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOAuthHelp(true)}
                    className="text-[10px] text-amber-400/60 hover:text-amber-300 flex items-center gap-1"
                    title="Google OAuth Info"
                  >
                    <Info className="w-3 h-3" />
                    <span>OAuth Info</span>
                  </button>
                </div>

                {/* Google Identity Services SDK Render Anchor */}
                <div
                  ref={googleBtnContainerRef}
                  className="w-full flex justify-center items-center min-h-[44px]"
                />

                {/* Custom Styled Fallback Google Button */}
                <button
                  type="button"
                  onClick={handleGoogleSignInClick}
                  disabled={googleLoading}
                  className="w-full py-3 rounded-xl bg-white hover:bg-slate-100 text-stone-900 border border-slate-300 font-sans font-bold text-xs sm:text-sm flex items-center justify-center gap-3 transition shadow-md active:scale-95"
                >
                  {/* Official Google G Logo SVG */}
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>{googleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
                </button>
              </div>

              {/* Beginner Journey Direct Link */}
              <div className="pt-2 border-t border-amber-500/20">
                <button
                  type="button"
                  onClick={handleBeginner}
                  className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border border-amber-400/30 font-serif text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Beginner Journey (11 Theme Introductions)</span>
                </button>
              </div>

              {isSwitching && (
                <button
                  type="button"
                  onClick={() => setIsSwitching(false)}
                  className="text-xs text-center text-amber-400/70 hover:text-amber-200 font-serif transition mt-1"
                >
                  Cancel
                </button>
              )}
            </div>
          )}
        </div>

        {/* Feature Badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[11px] text-amber-300/70 font-serif">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            <span>11 Themes</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            <span>10 Qs / Level</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Multiplayer Battles</span>
          </span>
        </div>
      </div>

      {/* Google OAuth Configuration Help Modal */}
      {showOAuthHelp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="gold-card p-6 max-w-md w-full relative text-left">
            <h3 className="font-serif text-lg font-bold text-gold-gradient mb-2">
              Google OAuth Configuration
            </h3>
            <p className="text-xs text-amber-200/80 mb-3 leading-relaxed">
              Google Sign-In uses Google Identity Services. To authenticate with your own Google Cloud project:
            </p>
            <ol className="text-xs text-amber-300/90 list-decimal list-inside space-y-1.5 mb-4 font-mono bg-stone-900/80 p-3 rounded-xl border border-amber-500/20">
              <li>Open Google Cloud Console (console.cloud.google.com)</li>
              <li>Create OAuth 2.0 Web Client ID</li>
              <li>Add authorized Javascript origin: http://localhost:3000</li>
              <li>Set <span className="text-amber-400 font-bold">VITE_GOOGLE_CLIENT_ID</span> in .env</li>
            </ol>
            <div className="flex gap-2">
              <button
                onClick={() => setShowOAuthHelp(false)}
                className="btn-royal-gold px-4 py-2 rounded-xl text-xs font-bold w-full"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
