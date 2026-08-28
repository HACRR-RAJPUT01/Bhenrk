import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';
import { Sparkles, Award } from 'lucide-react';

interface RakhiThaliProps {
  sisterName: string;
}

export const RakhiThali: React.FC<RakhiThaliProps> = ({ sisterName }) => {
  const [diyaLit, setDiyaLit] = useState(false);
  const [tilakApplied, setTilakApplied] = useState(false);
  const [sweetOffered, setSweetOffered] = useState(false);
  const [rakhiTied, setRakhiTied] = useState(false);
  const [aartiAngle, setAartiAngle] = useState(0);
  const [isAartiActive, setIsAartiActive] = useState(false);

  const handleLightDiya = () => {
    sounds.playDiyaFlame();
    setDiyaLit(true);
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.6 },
      colors: ['#ff9f43', '#ee5253', '#feca57'],
    });
  };

  const handleApplyTilak = () => {
    sounds.playChime();
    setTilakApplied(true);
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.5 },
      colors: ['#b7223a', '#d4a441'],
    });
  };

  const handleOfferSweet = () => {
    sounds.playPop();
    setSweetOffered(true);
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f0d896', '#e8862c', '#6b1327'],
    });
  };

  const handleTieRakhi = () => {
    sounds.playCelebrationFanfare();
    setRakhiTied(true);
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#b7223a', '#ffd700', '#ff6b6b', '#10b981'],
    });
  };

  const performAarti = () => {
    sounds.playBell();
    setIsAartiActive(true);
    setAartiAngle((prev) => prev + 360);
    setTimeout(() => setIsAartiActive(false), 2000);
  };

  const allCompleted = diyaLit && tilakApplied && sweetOffered && rakhiTied;

  const resetRituals = () => {
    sounds.playPop();
    setDiyaLit(false);
    setTilakApplied(false);
    setSweetOffered(false);
    setRakhiTied(false);
  };

  return (
    <section id="thali-section" className="relative z-10 py-12 px-4 max-w-[1000px] mx-auto font-poppins">
      {/* Section Header */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/40 text-[#8a1c34] text-xs uppercase tracking-[0.2em] font-bold mb-3 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#e8862c]" />
          Sacred Raksha Bandhan Rituals
          <Sparkles className="w-3.5 h-3.5 text-[#e8862c]" />
        </motion.div>

        <h2 className="text-3xl sm:text-4xl text-[#8a1c34] font-extrabold mb-3 tracking-tight">
          Sacred Pooja Thali for {sisterName} 🪔
        </h2>
        <p className="text-[#8a5a63] text-sm sm:text-base max-w-xl mx-auto font-normal">
          Light the auspicious diya, apply kumkum tilak, offer sweets, and tie the sacred Rakhi thread of lifelong brotherly protection.
        </p>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Center: Royal Pooja Thali */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px]">
            {/* Rotating Thali Disc */}
            <motion.div
              animate={{ rotate: aartiAngle }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              className="w-full h-full rounded-full relative p-4 shadow-[0_20px_50px_rgba(107,19,39,0.25)] border-8 border-[#d4a441] bg-gradient-to-tr from-[#eec463] via-[#fff3d4] to-[#d4a441] flex items-center justify-center overflow-hidden"
            >
              {/* Traditional Golden Ring Pattern */}
              <div className="absolute inset-3 rounded-full border-2 border-dashed border-[#8a1c34]/40 pointer-events-none" />
              <div className="absolute inset-8 rounded-full border border-[#8a1c34]/25 pointer-events-none" />

              {/* Center Diya with Flame */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                onClick={handleLightDiya}
                className="relative z-20 cursor-pointer flex flex-col items-center group"
                title="Click to light the Diya"
              >
                {diyaLit && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.2, 0.95, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-6 h-9 rounded-full bg-gradient-to-t from-[#ff4757] via-[#ffa502] to-[#fffa65] -mb-1 filter drop-shadow-[0_0_15px_#ff9f43] shadow-[0_0_20px_#ff6b6b]"
                  />
                )}
                <div className={`w-14 h-9 rounded-b-full border-2 border-[#8a1c34] flex items-center justify-center shadow-md transition-all ${
                  diyaLit ? 'bg-[#b7223a] text-yellow-300' : 'bg-[#d4a441] text-[#8a1c34]'
                }`}>
                  <span className="text-xs font-bold">{diyaLit ? '🪔 Lit' : '🪔 Light'}</span>
                </div>
              </motion.div>

              {/* Top: Kumkum & Akshat Tilak Bowl */}
              <motion.div
                whileHover={{ scale: 1.15 }}
                onClick={handleApplyTilak}
                className="absolute top-7 cursor-pointer flex flex-col items-center group"
                title="Click to apply Tilak"
              >
                <div className={`w-12 h-12 rounded-full border-2 border-[#d4a441] shadow-md flex items-center justify-center transition-all ${
                  tilakApplied ? 'bg-[#b7223a] text-white ring-4 ring-[#ffd97d]' : 'bg-[#fbf3e3] text-[#b7223a]'
                }`}>
                  <span className="text-lg">🔴</span>
                </div>
                <span className="text-[10px] font-bold text-[#8a1c34] mt-1 bg-white/80 px-1.5 rounded">
                  {tilakApplied ? 'Tilak Done' : 'Kumkum'}
                </span>
              </motion.div>

              {/* Right: Sweets */}
              <motion.div
                whileHover={{ scale: 1.15 }}
                onClick={handleOfferSweet}
                className="absolute right-7 cursor-pointer flex flex-col items-center group"
                title="Click to offer sweet"
              >
                <div className={`w-12 h-12 rounded-full border-2 border-[#d4a441] shadow-md flex items-center justify-center transition-all ${
                  sweetOffered ? 'bg-[#fffa65] ring-4 ring-[#ffd97d]' : 'bg-[#fbf3e3]'
                }`}>
                  <span className="text-xl">🍬</span>
                </div>
                <span className="text-[10px] font-bold text-[#8a1c34] mt-1 bg-white/80 px-1.5 rounded">
                  {sweetOffered ? 'Sweet Shared' : 'Sweets'}
                </span>
              </motion.div>

              {/* Bottom: The Sacred Rakhi Thread */}
              <motion.div
                whileHover={{ scale: 1.15 }}
                onClick={handleTieRakhi}
                className="absolute bottom-6 cursor-pointer flex flex-col items-center group"
                title="Click to tie Rakhi"
              >
                <div className={`w-14 h-14 rounded-full border-2 border-[#8a1c34] shadow-md flex items-center justify-center transition-all ${
                  rakhiTied ? 'bg-[#8a1c34] text-[#ffd97d] ring-4 ring-[#ffd97d] animate-pulse' : 'bg-[#fbf3e3]'
                }`}>
                  <span className="text-2xl">🪢</span>
                </div>
                <span className="text-[10px] font-bold text-[#8a1c34] mt-1 bg-white/80 px-2 rounded">
                  {rakhiTied ? 'Rakhi Tied ❤️' : 'Sacred Rakhi'}
                </span>
              </motion.div>

              {/* Left: Fresh Flowers */}
              <div className="absolute left-7 flex flex-col items-center pointer-events-none opacity-90">
                <div className="w-12 h-12 rounded-full border-2 border-[#d4a441] bg-[#fbf3e3] shadow-md flex items-center justify-center">
                  <span className="text-xl">🌸</span>
                </div>
                <span className="text-[10px] font-bold text-[#8a1c34] mt-1 bg-white/80 px-1.5 rounded">
                  Flowers
                </span>
              </div>
            </motion.div>

            {/* Aarti Ripple effect */}
            {isAartiActive && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 1.3, opacity: 0 }}
                transition={{ duration: 1.2, repeat: 2 }}
                className="absolute inset-0 rounded-full border-4 border-[#ffd97d] pointer-events-none"
              />
            )}
          </div>
        </div>

        {/* Right: Step-by-Step Ritual Controls & Status */}
        <div className="lg:col-span-5 space-y-4">
          {/* Step 1: Diya */}
          <div
            onClick={handleLightDiya}
            className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-center justify-between ${
              diyaLit
                ? 'bg-amber-50/90 border-[#e8862c] shadow-sm'
                : 'bg-white/80 border-[#e6cfa8] hover:border-[#d4a441]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#fbf3e3] border border-[#d4a441] flex items-center justify-center text-xl">
                🪔
              </div>
              <div>
                <h4 className="text-sm text-[#8a1c34] font-bold">1. Light the Sacred Diya</h4>
                <p className="text-xs text-[#8a5a63] font-normal">Bringing light, joy, and blessings to life</p>
              </div>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              diyaLit ? 'bg-amber-200 text-amber-900' : 'bg-gray-100 text-gray-600'
            }`}>
              {diyaLit ? 'Lit ✨' : 'Click to Light'}
            </span>
          </div>

          {/* Step 2: Tilak */}
          <div
            onClick={handleApplyTilak}
            className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-center justify-between ${
              tilakApplied
                ? 'bg-rose-50/90 border-[#b7223a] shadow-sm'
                : 'bg-white/80 border-[#e6cfa8] hover:border-[#d4a441]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#fbf3e3] border border-[#d4a441] flex items-center justify-center text-xl">
                🔴
              </div>
              <div>
                <h4 className="text-sm text-[#8a1c34] font-bold">2. Apply Auspicious Tilak</h4>
                <p className="text-xs text-[#8a5a63] font-normal">Wishing for long life, happiness, and glory</p>
              </div>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              tilakApplied ? 'bg-rose-200 text-rose-900' : 'bg-gray-100 text-gray-600'
            }`}>
              {tilakApplied ? 'Applied 🌸' : 'Click to Apply'}
            </span>
          </div>

          {/* Step 3: Sweet */}
          <div
            onClick={handleOfferSweet}
            className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-center justify-between ${
              sweetOffered
                ? 'bg-amber-50/90 border-[#d4a441] shadow-sm'
                : 'bg-white/80 border-[#e6cfa8] hover:border-[#d4a441]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#fbf3e3] border border-[#d4a441] flex items-center justify-center text-xl">
                🍬
              </div>
              <div>
                <h4 className="text-sm text-[#8a1c34] font-bold">3. Offer Sweets</h4>
                <p className="text-xs text-[#8a5a63] font-normal">Sweetness and love in every moment</p>
              </div>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              sweetOffered ? 'bg-amber-200 text-amber-900' : 'bg-gray-100 text-gray-600'
            }`}>
              {sweetOffered ? 'Shared 😋' : 'Click to Offer'}
            </span>
          </div>

          {/* Step 4: Tie Rakhi */}
          <div
            onClick={handleTieRakhi}
            className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-center justify-between ${
              rakhiTied
                ? 'bg-red-50/90 border-[#8a1c34] shadow-sm'
                : 'bg-white/80 border-[#e6cfa8] hover:border-[#d4a441]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#fbf3e3] border border-[#8a1c34] flex items-center justify-center text-xl">
                🪢
              </div>
              <div>
                <h4 className="text-sm text-[#8a1c34] font-bold">4. Tie the Sacred Rakhi</h4>
                <p className="text-xs text-[#8a5a63] font-normal">The holy thread of eternal care and support</p>
              </div>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              rakhiTied ? 'bg-red-200 text-red-900' : 'bg-gray-100 text-gray-600'
            }`}>
              {rakhiTied ? 'Tied Forever ❤️' : 'Click to Tie'}
            </span>
          </div>

          {/* Aarti & Reset Buttons */}
          <div className="flex gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={performAarti}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#d4a441] to-[#e8862c] text-white font-bold text-xs shadow-md hover:shadow-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Perform Aarti 🪔
            </motion.button>

            <button
              onClick={resetRituals}
              className="py-3 px-4 rounded-xl bg-white/80 border border-[#e6cfa8] text-[#8a1c34] hover:bg-white font-bold text-xs transition cursor-pointer"
            >
              Reset Rituals
            </button>
          </div>
        </div>
      </div>

      {/* Completion Banner */}
      <AnimatePresence>
        {allCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mt-12 bg-gradient-to-r from-[#8a1c34] via-[#b7223a] to-[#8a1c34] text-white p-6 sm:p-8 rounded-3xl text-center shadow-[0_20px_50px_rgba(138,28,52,0.3)] border-2 border-[#ffd97d]"
          >
            <Award className="w-12 h-12 mx-auto text-[#ffd97d] mb-2" />
            <h3 className="text-2xl sm:text-3xl text-[#ffd97d] font-bold mb-2">
              Rakhi Pooja Completed! 🌺
            </h3>
            <p className="text-sm sm:text-base text-rose-100 max-w-lg mx-auto mb-4 font-normal">
              My dear sister {sisterName}, thank you for considering me as your brother. Remember — your brother will always stand by you and help you in every task!
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#vows-section"
                className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full bg-[#ffd97d] text-[#8a1c34] font-bold text-xs shadow hover:bg-yellow-300 transition"
              >
                Read Brother&apos;s 5 Promises 🛡️
              </a>
              <a
                href="#letter-section"
                className="inline-flex items-center gap-2 py-2.5 px-6 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-xs border border-white/40 transition"
              >
                Read Heartfelt Letter 💌
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
