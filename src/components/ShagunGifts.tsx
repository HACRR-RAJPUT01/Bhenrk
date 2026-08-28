import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';
import { Gift, Check } from 'lucide-react';

interface ShagunGiftsProps {
  sisterName: string;
}

interface BlessingCard {
  id: string;
  title: string;
  tag: string;
  desc: string;
  icon: string;
  badge: string;
}

const BROTHER_BLESSINGS: BlessingCard[] = [
  {
    id: 'gratitude',
    title: 'Thank You for Considering Me Your Brother',
    tag: 'Heartfelt Gratitude 💖',
    desc: 'Thank you for giving me this brotherly bond and respect, my sisters. I will forever remain grateful to you.',
    icon: '💖',
    badge: 'Always Grateful',
  },
  {
    id: 'help',
    title: 'I Will Help You in Every Task',
    tag: 'Help in Every Piece of Work 🤝',
    desc: 'Whenever you need help in any task, big or small, your brother will always be ready to help you.',
    icon: '✨',
    badge: 'Ready to Help',
  },
  {
    id: 'standby',
    title: 'I Will Always Stand by Your Side',
    tag: 'Always Beside You 🛡️',
    desc: 'No matter what circumstances arise, remember that your brother is always standing with you.',
    icon: '🛡️',
    badge: 'Eternal Support',
  },
  {
    id: 'promise',
    title: 'Lifelong Sibling Promise',
    tag: 'Lifelong Commitment 🌸',
    desc: 'May your life be filled with happiness, peace, and endless smiles. This is my lifelong promise to you.',
    icon: '🪢',
    badge: 'Forever Bond',
  },
];

export const ShagunGifts: React.FC<ShagunGiftsProps> = ({ sisterName }) => {
  const [claimedBlessings, setClaimedBlessings] = useState<string[]>(['gratitude', 'help']);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [shagunAmount, setShagunAmount] = useState(2100);

  const toggleBlessing = (id: string) => {
    sounds.playPop();
    if (claimedBlessings.includes(id)) {
      setClaimedBlessings((prev) => prev.filter((item) => item !== id));
    } else {
      setClaimedBlessings((prev) => [...prev, id]);
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.7 },
        colors: ['#e8862c', '#d4a441', '#b7223a'],
      });
    }
  };

  const openEnvelope = () => {
    sounds.playCelebrationFanfare();
    setEnvelopeOpened(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#ffd700', '#ff6b6b', '#48dbfb', '#1dd1a1'],
    });
  };

  return (
    <section id="shagun-section" className="relative z-10 py-16 px-4 max-w-[1000px] mx-auto font-poppins">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/40 text-[#8a1c34] text-xs uppercase tracking-[0.2em] font-bold mb-3 shadow-sm"
        >
          <Gift className="w-3.5 h-3.5 text-[#e8862c]" />
          Auspicious Shagun &amp; Blessings
          <Gift className="w-3.5 h-3.5 text-[#e8862c]" />
        </motion.div>

        <h2 className="text-3xl sm:text-4xl text-[#8a1c34] font-extrabold mb-3 tracking-tight">
          Auspicious Shagun &amp; Brother&apos;s Blessings for {sisterName} 🎁
        </h2>
        <p className="text-[#8a5a63] text-sm sm:text-base max-w-xl mx-auto font-normal">
          &quot;Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task.&quot;
        </p>
      </div>

      {/* Royal Shagun Lifafa (Envelope) */}
      <div className="mb-14 max-w-md mx-auto">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative bg-gradient-to-br from-[#b7223a] via-[#8a1c34] to-[#6b1327] rounded-3xl p-7 text-center text-white shadow-[0_20px_50px_rgba(138,28,52,0.35)] border-2 border-[#f0d896]"
        >
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#ffd97d] text-[#8a1c34] flex items-center justify-center text-2xl font-black shadow-md border-2 border-white">
            ₹
          </div>

          <h3 className="text-2xl text-[#ffd97d] font-bold mb-1">
            Raksha Bandhan Shagun Envelope 💌
          </h3>
          <p className="text-xs text-rose-100 mb-5 font-normal">
            A special gift filled with gratitude, care, and blessings for my dear sister
          </p>

          <AnimatePresence mode="wait">
            {!envelopeOpened ? (
              <motion.button
                key="closed"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openEnvelope}
                className="py-3 px-8 rounded-full bg-gradient-to-r from-[#ffd97d] to-[#eec463] text-[#8a1c34] font-bold text-sm shadow-lg tracking-wide hover:shadow-xl cursor-pointer transition-all"
              >
                🎁 Open Shagun Envelope
              </motion.button>
            ) : (
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-2xl bg-white text-[#8a1c34] shadow-inner border border-[#ffd97d]">
                  <div className="text-xs font-semibold text-[#8a5a63] uppercase tracking-wider">
                    Auspicious Shagun
                  </div>
                  <div className="text-4xl font-extrabold text-[#b7223a] my-1">
                    ₹{shagunAmount}
                  </div>
                  <div className="text-xs text-[#8a1c34] font-bold">
                    &quot;I will always stand by you and help you in every task!&quot; ✨
                  </div>
                </div>

                {/* Shagun selector pills */}
                <div className="flex justify-center gap-2">
                  {[1100, 2100, 5100].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => {
                        sounds.playPop();
                        setShagunAmount(amt);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                        shagunAmount === amt
                          ? 'bg-[#ffd97d] text-[#8a1c34] shadow'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Grid of Brother's Blessings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BROTHER_BLESSINGS.map((blessing, idx) => {
          const isClaimed = claimedBlessings.includes(blessing.id);
          return (
            <motion.div
              key={blessing.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => toggleBlessing(blessing.id)}
              className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 relative ${
                isClaimed
                  ? 'bg-gradient-to-br from-white/95 to-[#fffbf2] border-[#d4a441] shadow-[0_12px_28px_rgba(212,164,65,0.15)] ring-1 ring-[#d4a441]/40'
                  : 'bg-white/85 border-[#e6cfa8] hover:border-[#d4a441] shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#fbf3e3] border border-[#d4a441]/30 flex items-center justify-center text-2xl shadow-sm">
                    {blessing.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#e8862c] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/30">
                      {blessing.badge}
                    </span>
                    <h3 className="text-base sm:text-lg text-[#8a1c34] font-bold mt-1">
                      {blessing.title}
                    </h3>
                  </div>
                </div>

                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isClaimed
                    ? 'bg-[#8a1c34] text-white shadow-md'
                    : 'bg-[#fbf3e3] text-[#8a5a63] border border-[#e6cfa8]'
                }`}>
                  {isClaimed ? <Check className="w-4 h-4" /> : <Gift className="w-4 h-4" />}
                </div>
              </div>

              <p className="text-xs font-semibold text-[#8a1c34] mb-2 bg-[#fbf3e3]/70 p-2 rounded-xl border border-[#d4a441]/20">
                {blessing.tag}
              </p>

              <p className="text-xs sm:text-sm text-[#6b3a42] leading-relaxed font-normal">
                {blessing.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
