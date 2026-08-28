import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { ThreeBackground } from './components/ThreeBackground';
import { RakhiThali } from './components/RakhiThali';
import { ShagunGifts } from './components/ShagunGifts';
import { SisterLetter } from './components/SisterLetter';
import { SiblingVows } from './components/SiblingVows';
import { MomentsWall } from './components/MomentsWall';
import { sounds } from './utils/audio';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Music,
  Heart,
  Share2,
  Check,
  ChevronDown,
  Shield,
} from 'lucide-react';

const SUGGESTED_NAMES = ['Choti', 'Pari', 'Gudiya', 'Diya', 'Ananya', 'Riya', 'Sneha', 'Khushi'];

export default function App() {
  const [nameInput, setNameInput] = useState('');
  const [sisterName, setSisterName] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [showError, setShowError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isBgmActive, setIsBgmActive] = useState(false);
  const [loveCount, setLoveCount] = useState(108);
  const [copiedLink, setCopiedLink] = useState(false);

  // Lock scroll while modal active
  useEffect(() => {
    if (!isRevealed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isRevealed]);

  const handleOpenGift = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = nameInput.trim();
    if (!clean) {
      setShowError(true);
      sounds.playPop();
      return;
    }

    setShowError(false);
    setSisterName(clean);
    setIsRevealed(true);
    sounds.playCelebrationFanfare();

    // Grand opening confetti cannon
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#e8862c', '#d4a441', '#b7223a', '#ff4d6d', '#ffd700'],
    });
  };

  const handleSendLove = () => {
    sounds.playPop();
    setLoveCount((prev) => prev + 1);

    // Multi-angle festive fireworks confetti
    const end = Date.now() + 1000;
    const colors = ['#e8862c', '#b7223a', '#d4a441', '#ff758c'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const toggleSound = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
  };

  const toggleMusic = () => {
    const active = sounds.toggleAmbientMusic();
    setIsBgmActive(active);
  };

  const handleShare = () => {
    sounds.playPop();
    const shareText = `Happy Raksha Bandhan ${sisterName || 'My Dear Sister'}! 🪢✨\n\n"Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task. This is my promise to you!" ❤️\n\nCelebrate here: ${window.location.href}`;
    if (navigator.share) {
      navigator.share({
        title: 'Happy Raksha Bandhan | My Dear Sister',
        text: shareText,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const displayName = sisterName || 'My Dear Sister';

  return (
    <div className="min-h-screen bg-[#fbf3e3] text-[#6b1327] font-poppins relative selection:bg-[#d4a441] selection:text-white">
      {/* 3D Three.js Interactive Particle Background */}
      <ThreeBackground />

      {/* FIXED TOP FLOATING CONTROLS BAR (When revealed) */}
      {isRevealed && (
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-[850px] bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#e6cfa8] shadow-[0_10px_25px_rgba(107,19,39,0.12)] flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">🪢</span>
            <span className="font-bold text-xs sm:text-sm text-[#8a1c34] truncate max-w-[150px] sm:max-w-[260px]">
              Raksha Bandhan for {displayName} ✨
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Ambient Music Toggle */}
            <button
              onClick={toggleMusic}
              className={`p-2 rounded-full text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                isBgmActive
                  ? 'bg-amber-100 text-[#8a1c34] border border-amber-300 shadow-sm'
                  : 'bg-[#fbf3e3] text-[#8a5a63] hover:bg-white'
              }`}
              title="Festive Instrumental Music"
            >
              <Music className={`w-3.5 h-3.5 ${isBgmActive ? 'animate-spin text-[#e8862c]' : ''}`} />
              <span className="hidden md:inline font-bold">{isBgmActive ? 'Music: Playing' : 'Play Music'}</span>
            </button>

            {/* SFX Mute Button */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-full bg-[#fbf3e3] text-[#8a5a63] hover:bg-white transition cursor-pointer"
              title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            {/* Send Love Button */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleSendLove}
              className="px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#e8862c] to-[#b7223a] text-white text-xs font-bold shadow-md flex items-center gap-1.5 hover:shadow-lg transition cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>{loveCount}</span>
            </motion.button>

            {/* Share / WhatsApp button */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-[#fbf3e3] text-[#8a1c34] hover:bg-white transition cursor-pointer"
              title="Share Greeting"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </motion.nav>
      )}

      {/* GRAND 3D GIFT BOX OPENING POPUP OVERLAY */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.div
            id="popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 font-poppins"
            style={{
              background: 'radial-gradient(circle at center, #3a0a15 0%, #150206 100%)',
            }}
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260 }}
              className="relative w-full max-w-[440px] bg-[#fbf3e3] rounded-[24px] p-7 sm:p-9 text-center border-[3px] border-[#d4a441] shadow-[0_30px_90px_rgba(0,0,0,0.7)] overflow-hidden"
            >
              {/* Decorative Ribbon Pattern on Card */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-[#ffd97d]/40 to-transparent rounded-full pointer-events-none" />

              {/* Animated Floating Rakhi Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="w-20 h-20 mx-auto -mt-2 mb-3 rounded-full bg-gradient-to-tr from-[#b7223a] via-[#e8862c] to-[#ffd97d] p-1 shadow-[0_8px_25px_rgba(183,34,58,0.45)] border-2 border-white flex items-center justify-center"
              >
                <div className="w-full h-full rounded-full bg-[#fbf3e3] flex items-center justify-center text-4xl">
                  🪢
                </div>
              </motion.div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-100/80 text-[#8a1c34] text-[11px] font-bold tracking-wider uppercase mb-2">
                <Heart className="w-3 h-3 text-[#b7223a] fill-[#b7223a]" />
                Special Raksha Bandhan Greeting
                <Heart className="w-3 h-3 text-[#b7223a] fill-[#b7223a]" />
              </div>

              <h2 className="text-2xl sm:text-[26px] text-[#8a1c34] font-extrabold mb-2 leading-tight">
                Happy Raksha Bandhan! 🌸
              </h2>

              <p className="text-xs sm:text-sm text-[#8a5a63] mb-5 leading-relaxed font-normal">
                A heartfelt Raksha Bandhan gift prepared with gratitude and care. Enter your sister&apos;s name to begin:
              </p>

              {/* Input Form */}
              <form onSubmit={handleOpenGift} className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      if (showError) setShowError(false);
                    }}
                    placeholder="Enter sister's name (e.g., Choti, Ananya)"
                    maxLength={30}
                    autoFocus
                    className={`w-full py-3.5 px-4 rounded-xl bg-white border-2 text-center text-[15px] font-bold text-[#6b1327] outline-none transition-all placeholder:font-normal placeholder:text-[#c9a998] shadow-inner ${
                      showError
                        ? 'border-[#b7223a] ring-2 ring-[#b7223a]/20'
                        : 'border-[#e6cfa8] focus:border-[#d4a441] focus:ring-4 focus:ring-[#d4a441]/20'
                    }`}
                  />
                  <div
                    className={`text-[#8a1c34] text-xs mt-1.5 transition-opacity duration-200 h-4 font-semibold ${
                      showError ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    Please enter sister&apos;s name! ✨
                  </div>
                </div>

                {/* Quick Name Suggestions */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  <span className="text-[11px] text-[#8a5a63] font-medium mr-1">Choose:</span>
                  {SUGGESTED_NAMES.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => {
                        sounds.playPop();
                        setNameInput(sug);
                        if (showError) setShowError(false);
                      }}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-[#e6cfa8] text-[#8a1c34] hover:bg-[#ffd97d]/40 font-semibold transition cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#e8862c] via-[#d4a441] to-[#b7223a] text-white font-bold text-sm sm:text-base tracking-wide cursor-pointer transition-all shadow-[0_10px_28px_rgba(183,34,58,0.4)] flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-amber-200" />
                  <span>Open Rakhi Gift 🎀</span>
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CELEBRATION APP */}
      <div
        id="site"
        className={`transition-opacity duration-1000 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* HERO SECTION */}
        <header className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-12 overflow-hidden z-10 font-poppins">
          {/* Animated Traditional Festoon Toran / Marigold Garland */}
          <div className="absolute top-0 inset-x-0 flex justify-around text-2xl sm:text-3xl opacity-70 pointer-events-none select-none">
            {['🌸', '🌼', '🪔', '🪢', '🌺', '✨', '🪔', '🌼', '🌸'].map((item, idx) => (
              <span key={idx} className="animate-bounce" style={{ animationDelay: `${idx * 0.2}s` }}>
                {item}
              </span>
            ))}
          </div>

          {/* Swinging Grand Royal Rakhi with 3D Glow */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15, delay: 0.2 }}
            className="relative mb-6"
          >
            <div className="w-[3px] h-[80px] bg-gradient-to-b from-[#ffd97d] via-[#d4a441] to-[#b7223a] mx-auto shadow-sm" />
            <motion.div
              whileHover={{ scale: 1.15, rotate: 15 }}
              onClick={() => {
                sounds.playCelebrationFanfare();
                confetti({
                  particleCount: 50,
                  spread: 60,
                  origin: { y: 0.4 },
                });
              }}
              className="w-[105px] h-[105px] -mt-[3px] mx-auto rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffdf5,#ffd97d_45%,#e8862c_80%,#8a1c34_100%)] flex items-center justify-center text-[48px] shadow-[0_15px_40px_rgba(138,28,52,0.45),inset_0_-6px_12px_rgba(138,28,52,0.3)] border-4 border-[#fff3cf] animate-swing cursor-pointer"
            >
              🪢
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#ffd97d]/50 via-white/80 to-[#ffb4b4]/50 border border-[#d4a441]/50 text-[#8a1c34] text-xs tracking-[0.2em] uppercase font-bold mb-4 shadow-sm"
          >
            <Shield className="w-3.5 h-3.5 text-[#b7223a]" />
            &quot;I Will Always Stand by You &amp; Help You in Every Task&quot;
            <Heart className="w-3.5 h-3.5 text-[#b7223a] fill-[#b7223a]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="text-4xl sm:text-5xl md:text-6xl text-[#8a1c34] font-black leading-[1.15] mb-4 max-w-4xl tracking-tight"
          >
            Happy Raksha Bandhan
            <span
              id="heroName"
              className="block text-[#e8862c] text-5xl sm:text-7xl md:text-8xl mt-2 filter drop-shadow-[0_4px_12px_rgba(232,134,44,0.3)] font-black"
            >
              {displayName}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-[720px] mx-auto mb-8 space-y-3"
          >
            <div className="bg-white/90 backdrop-blur-sm border-2 border-[#d4a441]/50 rounded-2xl p-5 sm:p-6 shadow-md">
              <p className="text-base sm:text-xl text-[#8a1c34] font-extrabold leading-relaxed">
                &quot;Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task. This is my promise to you!&quot; ❤️
              </p>
            </div>
          </motion.div>

          {/* Quick Action Navigation Pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
          >
            <a
              href="#pooja-section"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#e8862c] to-[#b7223a] text-white text-xs font-bold shadow-md hover:scale-105 transition"
            >
              🪔 Sacred Rakhi Pooja Ritual
            </a>
            <a
              href="#vows-section"
              className="px-5 py-2.5 rounded-full bg-white border border-[#e6cfa8] text-[#8a1c34] text-xs font-bold shadow-sm hover:bg-[#fbf3e3] hover:scale-105 transition"
            >
              🛡️ Brother&apos;s Sacred Promises
            </a>
            <a
              href="#letter-section"
              className="px-5 py-2.5 rounded-full bg-[#ffd97d] text-[#8a1c34] text-xs font-bold shadow-md hover:scale-105 transition"
            >
              💌 Heartfelt Letter &amp; Promises
            </a>
            <a
              href="#shagun-section"
              className="px-5 py-2.5 rounded-full bg-white border border-[#e6cfa8] text-[#8a1c34] text-xs font-bold shadow-sm hover:bg-[#fbf3e3] hover:scale-105 transition"
            >
              🎁 Shagun Envelope &amp; Blessings
            </a>
          </motion.div>

          <div className="text-xs text-[#d4a441] tracking-[0.2em] uppercase font-bold animate-bob flex items-center gap-1">
            <ChevronDown className="w-4 h-4" />
            Scroll Down to Celebrate
            <ChevronDown className="w-4 h-4" />
          </div>
        </header>

        {/* 1. INTERACTIVE RITUAL POOJA THALI */}
        <div id="pooja-section">
          <RakhiThali sisterName={displayName} />
        </div>

        {/* 2. BROTHER'S 5 SACRED VOWS */}
        <div id="vows-section">
          <SiblingVows sisterName={displayName} />
        </div>

        {/* 3. SISTER'S HEARTFELT SHAGUN & BLESSINGS */}
        <div id="shagun-section">
          <ShagunGifts sisterName={displayName} />
        </div>

        {/* 4. HEARTFELT LETTER */}
        <div id="letter-section">
          <SisterLetter sisterName={displayName} />
        </div>

        {/* 5. SIBLING MEMORIES & GOLDEN BONDS */}
        <div id="moments-section">
          <MomentsWall sisterName={displayName} />
        </div>

        {/* GRAND FINALE FOOTER */}
        <footer className="relative z-10 text-center pt-20 pb-24 px-6 bg-gradient-to-b from-transparent via-[#f5e3c3]/50 to-[#eed0a0]/60 border-t border-[#e6cfa8] font-poppins">
          <div className="text-4xl mb-4 flex items-center justify-center gap-3">
            <span>🌸</span>
            <span>🪢</span>
            <span>✨</span>
            <span>🪔</span>
          </div>

          <h2 className="text-3xl sm:text-4xl text-[#8a1c34] font-extrabold mb-3">
            Always Stay Smiling, My Dear {displayName}! 🌸
          </h2>
          <p className="text-[#8a5a63] text-sm sm:text-base max-w-md mx-auto mb-8 font-normal">
            &quot;No matter what happens in life, your brother will always stand with you and help you in every task.&quot; ❤️
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSendLove}
              className="py-4 px-10 bg-gradient-to-r from-[#e8862c] via-[#d4a441] to-[#b7223a] text-white rounded-full font-bold text-sm tracking-wide shadow-[0_10px_30px_rgba(138,28,52,0.4)] cursor-pointer flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              Send Love to Sister 💖
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShare}
              className="py-4 px-8 bg-white border-2 border-[#d4a441] text-[#8a1c34] rounded-full font-bold text-sm tracking-wide shadow-md cursor-pointer flex items-center gap-2 hover:bg-[#fbf3e3]"
            >
              <Share2 className="w-4 h-4" />
              Share Wishes on WhatsApp
            </motion.button>
          </div>

          <div className="mt-12 text-xs text-[#8a5a63] font-medium">
            Dedicated with love on Raksha Bandhan • Always grateful to you, your brother 🪢❤️
          </div>
        </footer>
      </div>
    </div>
  );
}
