import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';
import { Heart, Sparkles, Plus, Star } from 'lucide-react';

interface MomentsWallProps {
  sisterName: string;
}

interface Moment {
  id: string;
  title: string;
  tag: string;
  desc: string;
  icon: string;
  category: string;
  likes: number;
}

const HEARTFELT_MOMENTS: Moment[] = [
  {
    id: '1',
    title: 'Thank You for Considering Me Your Brother',
    tag: 'Heartfelt Gratitude 💖',
    desc: 'Thank you for giving me the honor and respect of being your brother. I will forever be grateful to you for this sacred bond.',
    icon: '💖',
    category: 'Always Grateful',
    likes: 128,
  },
  {
    id: '2',
    title: 'I Will Help You in Every Task',
    tag: 'Ready to Help in Everything 🤝',
    desc: 'Whenever you have any work or task, whenever you need a helping hand, remember that your brother is always here to help you.',
    icon: '✨',
    category: 'Help in Every Task',
    likes: 96,
  },
  {
    id: '3',
    title: 'I Will Always Stand by Your Side',
    tag: 'Always by Your Side 🛡️',
    desc: 'In every situation and through every high and low of life, your brother will always stand firmly by your side.',
    icon: '🛡️',
    category: 'Lifelong Support',
    likes: 115,
  },
  {
    id: '4',
    title: 'Our Eternal Sibling Promise',
    tag: 'Lifelong Bond 🪢',
    desc: 'This sacred bond of care and trust will remain forever. Always stay joyful, blessed, and smiling!',
    icon: '🪢',
    category: 'Sacred Promise',
    likes: 142,
  },
];

export const MomentsWall: React.FC<MomentsWallProps> = ({ sisterName }) => {
  const [moments, setMoments] = useState<Moment[]>(HEARTFELT_MOMENTS);
  const [newMemoryText, setNewMemoryText] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleLike = (id: string) => {
    sounds.playPop();
    setMoments((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: m.likes + 1 } : m))
    );
    confetti({
      particleCount: 15,
      spread: 40,
      origin: { y: 0.8 },
      colors: ['#ff4d4f', '#ff7875', '#ffa39e'],
    });
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemoryText.trim()) return;

    sounds.playChime();
    const newMoment: Moment = {
      id: Date.now().toString(),
      title: `Special Message for ${sisterName}`,
      tag: 'Lifelong Promise ✨',
      desc: newMemoryText,
      icon: '💖',
      category: 'Heartfelt',
      likes: 1,
    };

    setMoments([newMoment, ...moments]);
    setNewMemoryText('');
    setIsAdding(false);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#e8862c', '#b7223a', '#d4a441'],
    });
  };

  return (
    <section id="moments-section" className="relative z-10 py-16 px-4 max-w-[1050px] mx-auto font-poppins">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/40 text-[#8a1c34] text-xs uppercase tracking-[0.2em] font-bold mb-3 shadow-sm"
        >
          <Star className="w-3.5 h-3.5 text-[#e8862c] fill-[#e8862c]" />
          Brother&apos;s Bond &amp; Promises
          <Star className="w-3.5 h-3.5 text-[#e8862c] fill-[#e8862c]" />
        </motion.div>

        <h2 className="text-3xl sm:text-4xl text-[#8a1c34] font-extrabold mb-3 tracking-tight">
          Golden Bond with {sisterName} 💖
        </h2>
        <p className="text-[#8a5a63] text-sm sm:text-base max-w-xl mx-auto font-normal">
          &quot;Thank you for considering me as your brother, my sisters. I will always be grateful to you, I will always be by your side, and I will help you in every task.&quot;
        </p>

        <div className="mt-5">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAdding(!isAdding)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#e8862c] to-[#b7223a] text-white text-xs font-bold shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {isAdding ? 'Close Box' : 'Add a Message for Sister'}
          </motion.button>
        </div>
      </div>

      {/* Add Memory Modal/Box */}
      {isAdding && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 p-6 rounded-3xl bg-white/95 border-2 border-[#d4a441] shadow-xl max-w-lg mx-auto"
        >
          <h3 className="text-lg font-bold text-[#8a1c34] mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#e8862c]" />
            Write your message for sister
          </h3>
          <form onSubmit={handleAddMemory} className="space-y-3">
            <textarea
              value={newMemoryText}
              onChange={(e) => setNewMemoryText(e.target.value)}
              placeholder="Type your message here..."
              rows={3}
              className="w-full p-3 rounded-xl border border-[#e6cfa8] focus:border-[#d4a441] outline-none text-sm text-[#6b1327] resize-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#8a5a63] hover:bg-[#fbf3e3]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#8a1c34] text-white text-xs font-bold hover:bg-[#6b1327]"
              >
                Post to Wall ✨
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Grid of Moments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {moments.map((moment, idx) => (
          <motion.div
            key={moment.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-white/95 to-[#fffdf7] border border-[#e6cfa8] rounded-3xl p-6 sm:p-7 shadow-[0_10px_30px_rgba(107,19,39,0.06)] hover:border-[#d4a441] transition-all relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fbf3e3] border border-[#d4a441]/40 flex items-center justify-center text-2xl shadow-sm">
                  {moment.icon}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#e8862c] tracking-wider px-2 py-0.5 rounded-full bg-[#fbf3e3] border border-[#d4a441]/30">
                    {moment.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#8a1c34] mt-1">
                    {moment.title}
                  </h3>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => handleLike(moment.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-[#b7223a] text-xs font-bold hover:bg-rose-100 transition cursor-pointer shadow-sm"
              >
                <Heart className="w-3.5 h-3.5 fill-[#b7223a]" />
                <span>{moment.likes}</span>
              </motion.button>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-[#8a1c34] mb-2 bg-[#fbf3e3]/60 p-2.5 rounded-xl border border-[#d4a441]/20">
              {moment.tag}
            </p>

            <p className="text-xs sm:text-sm text-[#6b3a42] leading-relaxed font-normal">
              {moment.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
