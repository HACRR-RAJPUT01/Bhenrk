import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';
import { Heart, Sparkles, Copy, Check, Quote, Shield } from 'lucide-react';

interface SisterLetterProps {
  sisterName: string;
}

const HEARTFELT_QUOTES = [
  {
    text: 'Thank you for considering me as your brother, my sisters.\nI will always remain grateful to you!\nIn every walk of life and every situation,\nI will always stand by you and help you in every task.',
    author: '— Always grateful, your brother ❤️',
  },
  {
    text: 'Our bond is built on mutual respect, trust, and care.\nHaving you consider me as your brother is the greatest blessing.\nWhenever you need assistance in any work,\nyour brother will always be the first one standing with you.',
    author: '— Forever by your side 🪢✨',
  },
  {
    text: 'Among thousands, my sisters are the most precious.\nThank you for believing in me and giving me the status of a brother.\nWhenever you need help in anything, big or small,\nI promise I will always be there to help you.',
    author: '— Sacred sibling bond 🌸💫',
  },
];

export const SisterLetter: React.FC<SisterLetterProps> = ({ sisterName }) => {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyWish = () => {
    sounds.playPop();
    const wishText = `Dear Sister ${sisterName} ❤️\n\n"Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task. This is my lifelong promise to you!"\n\n— Happy Raksha Bandhan! 🪢✨`;
    navigator.clipboard.writeText(wishText);
    setCopied(true);
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#e8862c', '#b7223a', '#d4a441'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNextQuote = () => {
    sounds.playChime();
    setActiveQuoteIndex((prev) => (prev + 1) % HEARTFELT_QUOTES.length);
  };

  return (
    <section id="letter-section" className="relative z-10 py-16 px-4 max-w-[920px] mx-auto font-poppins">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/40 text-[#8a1c34] text-xs uppercase tracking-[0.2em] font-bold mb-3 shadow-sm"
        >
          <Heart className="w-3.5 h-3.5 text-[#b7223a] fill-[#b7223a]" />
          From the Heart — Brother&apos;s Message
          <Heart className="w-3.5 h-3.5 text-[#b7223a] fill-[#b7223a]" />
        </motion.div>

        <h2 className="text-3xl sm:text-4xl text-[#8a1c34] font-extrabold mb-3 tracking-tight">
          A Heartfelt Letter for My Sister {sisterName} 💌
        </h2>
        <p className="text-[#8a5a63] text-sm sm:text-base max-w-xl mx-auto font-normal">
          On this sacred occasion of Raksha Bandhan, with heartfelt gratitude...
        </p>
      </div>

      {/* Royal Scroll Parchment Letter */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-gradient-to-b from-[#fffdf9] via-[#fbf5e8] to-[#f7eddc] rounded-3xl p-8 sm:p-14 shadow-[0_25px_60px_rgba(107,19,39,0.12)] border-2 border-[#eec463]/70 overflow-hidden"
      >
        {/* Decorative corner motifs */}
        <div className="absolute top-3 left-3 text-2xl text-[#d4a441]/40 select-none">🪢</div>
        <div className="absolute top-3 right-3 text-2xl text-[#d4a441]/40 select-none">🌸</div>
        <div className="absolute bottom-3 left-3 text-2xl text-[#d4a441]/40 select-none">✨</div>
        <div className="absolute bottom-3 right-3 text-2xl text-[#d4a441]/40 select-none">🪔</div>

        <Quote className="absolute -top-4 -left-4 w-32 h-32 text-[#d4a441]/10 pointer-events-none" />

        {/* Letter Salutation */}
        <div className="relative z-10 mb-6">
          <div className="text-2xl sm:text-3xl text-[#e8862c] font-bold tracking-tight">
            Dear Sister {sisterName},
          </div>
          <div className="w-28 h-1.5 bg-gradient-to-r from-[#e8862c] via-[#d4a441] to-[#b7223a] rounded-full mt-2" />
        </div>

        {/* Letter Body - Clean, focused promise */}
        <div className="relative z-10 text-base sm:text-lg text-[#6b3a42] leading-[2.2] space-y-6 font-normal">
          <div className="bg-white/95 p-6 sm:p-8 rounded-2xl border-2 border-[#d4a441]/50 shadow-md text-center">
            <p className="text-xl sm:text-2xl text-[#8a1c34] font-extrabold leading-relaxed">
              &quot;Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task!&quot;
            </p>
          </div>

          <p>
            On this auspicious day of Raksha Bandhan, I want to thank you from the bottom of my heart. The respect, affection, and bond you have given me as a brother is something I will cherish and remain grateful for throughout my life.
          </p>

          <p className="font-semibold text-[#8a1c34] bg-white/70 p-5 rounded-2xl border border-[#d4a441]/30">
            &quot;Whenever you need assistance, whatever task or situation comes your way, remember that your brother is always here for you. I will always stand by your side and help you in everything.&quot;
          </p>

          <p>
            May you always stay happy, healthy, and smiling. This is my lifelong promise to you!
          </p>
        </div>

        {/* Interactive Quote Card Inside Letter */}
        <div className="mt-8 relative z-10 bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#d4a441]/50 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#b7223a] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#e8862c]" />
              Heartfelt Sister Quote
            </span>
            <button
              onClick={handleNextQuote}
              className="text-xs font-bold text-[#e8862c] hover:text-[#8a1c34] transition flex items-center gap-1 cursor-pointer"
            >
              Next Quote ➔
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeQuoteIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="space-y-3 text-center py-2"
            >
              <p className="text-base sm:text-lg text-[#8a1c34] font-bold whitespace-pre-line leading-relaxed">
                &quot;{HEARTFELT_QUOTES[activeQuoteIndex].text}&quot;
              </p>
              <p className="text-xs font-bold text-[#e8862c] pt-1">
                {HEARTFELT_QUOTES[activeQuoteIndex].author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Signature & Copy Button */}
        <div className="mt-10 pt-6 border-t border-[#eec463]/50 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
          <div className="text-left">
            <div className="text-xl text-[#8a1c34] font-bold">
              Always grateful to you,
            </div>
            <div className="text-sm font-bold text-[#e8862c] flex items-center gap-1 mt-0.5">
              <Shield className="w-4 h-4 text-[#e8862c]" />
              Your Brother ❤️
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopyWish}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#8a1c34] text-white text-xs font-bold shadow-md hover:bg-[#6b1327] transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                Message Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Message
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
