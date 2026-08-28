import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';
import { ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

interface SiblingVowsProps {
  sisterName: string;
}

interface Vow {
  id: number;
  title: string;
  desc: string;
  icon: string;
  seal: string;
}

const SACRED_VOWS: Vow[] = [
  {
    id: 1,
    title: 'Forever Grateful for Being Considered Your Brother',
    desc: 'Thank you for considering me as your brother, my sisters. I will always remain deeply grateful to you for giving me this respect, place, and sacred bond.',
    icon: '💖',
    seal: 'Forever Grateful',
  },
  {
    id: 2,
    title: 'I Will Help You in Every Single Task',
    desc: 'In every walk of life, in every piece of work, and in every challenge — I promise I will always be there to help you in every task.',
    icon: '🤝',
    seal: 'Help in Every Task',
  },
  {
    id: 3,
    title: 'I Will Always Stand by Your Side',
    desc: 'Whatever circumstances come your way, you will never have to face them alone. Your brother will always stand firmly by your side.',
    icon: '🛡️',
    seal: 'Always by Your Side',
  },
  {
    id: 4,
    title: 'Unconditional Respect & Trust',
    desc: 'I will always honor the trust you have placed in me and protect your happiness, well-being, and dignity throughout my life.',
    icon: '✨',
    seal: 'Sacred Trust',
  },
  {
    id: 5,
    title: 'Lifelong Promise & Commitment',
    desc: 'This is my solemn lifelong promise to you. Always stay happy, cheerful, and smiling — your brother is always here for you!',
    icon: '🪢',
    seal: 'Lifelong Promise',
  },
];

export const SiblingVows: React.FC<SiblingVowsProps> = ({ sisterName }) => {
  const [sealedVows, setSealedVows] = useState<number[]>([1]);

  const toggleSeal = (id: number) => {
    sounds.playBell();
    if (sealedVows.includes(id)) {
      setSealedVows((prev) => prev.filter((v) => v !== id));
    } else {
      setSealedVows((prev) => [...prev, id]);
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#e8862c', '#d4a441', '#b7223a'],
      });
    }
  };

  const sealAllVows = () => {
    sounds.playCelebrationFanfare();
    setSealedVows([1, 2, 3, 4, 5]);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ffd700', '#ff6b6b', '#10b981', '#6366f1'],
    });
  };

  return (
    <section id="vows-section" className="relative z-10 py-16 px-4 max-w-[1000px] mx-auto font-poppins">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/40 text-[#8a1c34] text-xs uppercase tracking-[0.2em] font-bold mb-3 shadow-sm"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#e8862c]" />
          Brother&apos;s Sacred Promises &amp; Vows
          <ShieldCheck className="w-3.5 h-3.5 text-[#e8862c]" />
        </motion.div>

        <h2 className="text-3xl sm:text-4xl text-[#8a1c34] font-extrabold mb-3 tracking-tight">
          &quot;I Will Always Stand by You&quot; — 5 Sacred Vows for {sisterName} 🌟
        </h2>
        <p className="text-[#8a5a63] text-sm sm:text-base max-w-xl mx-auto font-normal">
          A brother&apos;s lifelong commitment to always remain grateful, stand by your side, and help in every task.
        </p>

        <div className="mt-5">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sealAllVows}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8a1c34] to-[#e8862c] text-white text-xs font-bold shadow-md hover:shadow-lg cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffd97d]" />
            Seal All 5 Sacred Promises
          </motion.button>
        </div>
      </div>

      {/* Grid of 5 Vows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SACRED_VOWS.map((vow, index) => {
          const isSealed = sealedVows.includes(vow.id);
          return (
            <motion.div
              key={vow.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -4 }}
              onClick={() => toggleSeal(vow.id)}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border backdrop-blur-md relative ${
                isSealed
                  ? 'bg-gradient-to-br from-white/95 to-[#fffbf0] border-[#d4a441] shadow-[0_12px_30px_rgba(212,164,65,0.18)] ring-1 ring-[#d4a441]/40'
                  : 'bg-white/85 border-[#e6cfa8] hover:border-[#d4a441] shadow-[0_8px_20px_rgba(107,19,39,0.04)]'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#fbf3e3] border border-[#d4a441]/30 flex items-center justify-center text-2xl shadow-sm">
                    {vow.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#e8862c] uppercase tracking-wider">
                      Promise #{vow.id}
                    </span>
                    <h3 className="text-base sm:text-lg text-[#8a1c34] font-bold">
                      {vow.title}
                    </h3>
                  </div>
                </div>

                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isSealed
                    ? 'bg-emerald-500 text-white shadow-md scale-110'
                    : 'bg-[#fbf3e3] text-[#8a1c34] border border-[#e6cfa8]'
                }`}>
                  {isSealed ? <CheckCircle2 className="w-5 h-5" /> : <Heart className="w-4 h-4 text-[#8a1c34]" />}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#6b3a42] leading-relaxed mb-4 font-normal">
                {vow.desc}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-[#f0e2c4]">
                <span className="text-[11px] font-semibold text-[#8a5a63]">
                  {isSealed ? '✨ Brother&apos;s Promise Sealed' : 'Tap to seal this promise'}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#fbf3e3] text-[#8a1c34] border border-[#d4a441]/30">
                  {vow.seal}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {sealedVows.length === 5 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-10 text-center bg-gradient-to-r from-[#ffd97d]/30 via-white/90 to-[#ffd97d]/30 border-2 border-[#d4a441] p-6 rounded-3xl shadow-lg max-w-xl mx-auto"
        >
          <div className="text-2xl mb-1">🪢</div>
          <h4 className="text-lg text-[#8a1c34] font-bold">
            All 5 Promises Sealed with Love for {sisterName}!
          </h4>
          <p className="text-xs text-[#8a5a63] font-medium mt-1">
            &quot;Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task!&quot; ❤️
          </p>
        </motion.div>
      )}
    </section>
  );
};
