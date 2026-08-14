import React, { useState } from 'react';
import { Gift, Sparkles, Heart, Lock, Unlock, Star, PartyPopper } from 'lucide-react';
import { FortuneBox } from '../types';
import { playPartyPopper, playGlassClink } from '../utils/soundEffects';

interface FortuneGiftUnboxingProps {
  onTriggerConfetti: () => void;
}

const initialBoxes: FortuneBox[] = [
  {
    id: 1,
    title: 'Box 01: Unstoppable Glow 🌟',
    content: 'This year, your inner confidence will shine so brightly that opportunities align effortlessly without stress.',
    unlocked: false,
    icon: '✨',
  },
  {
    id: 2,
    title: 'Box 02: Passport Stamps ✈️',
    content: 'A dream destination on your bucket list will come true in Chapter 26 with your favorite people!',
    unlocked: false,
    icon: '🌴',
  },
  {
    id: 3,
    title: 'Box 03: Pure Abundance 💎',
    content: 'Financial clarity, high-value career recognition, and exciting personal wins await you this year.',
    unlocked: false,
    icon: '👑',
  },
  {
    id: 4,
    title: 'Box 04: Heartfelt Connections 💖',
    content: 'You will cultivate deep, loyal, soul-nourishing friendships that bring endless laughter and support.',
    unlocked: false,
    icon: '🥂',
  },
  {
    id: 5,
    title: 'Box 05: Unshakeable Peace 🧘‍♀️',
    content: 'You will master setting effortless boundaries, honoring your energy, and living with serene self-love.',
    unlocked: false,
    icon: '🌸',
  },
  {
    id: 6,
    title: 'Box 06: Secret VIP Pamper Pass 🎁',
    content: 'Official VIP Pass: Claim 1 full guilt-free day for sleep-ins, favorite treats, coffee dates & spa pampering!',
    unlocked: false,
    icon: '🎉',
  },
];

export const FortuneGiftUnboxing: React.FC<FortuneGiftUnboxingProps> = ({ onTriggerConfetti }) => {
  const [boxes, setBoxes] = useState<FortuneBox[]>(() => {
    const saved = localStorage.getItem('chapter26_fortune_boxes');
    return saved ? JSON.parse(saved) : initialBoxes;
  });

  const handleUnlockBox = (id: number) => {
    setBoxes((prev) => {
      const updated = prev.map((box) => {
        if (box.id === id && !box.unlocked) {
          playPartyPopper();
          playGlassClink();
          onTriggerConfetti();
          return { ...box, unlocked: true };
        }
        return box;
      });
      localStorage.setItem('chapter26_fortune_boxes', JSON.stringify(updated));
      return updated;
    });
  };

  const unlockedCount = boxes.filter((b) => b.unlocked).length;

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-amber-50/60 via-pink-50/40 to-rose-50/60 rounded-3xl p-6 sm:p-10 border border-amber-200/70 shadow-md">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Gift className="w-3.5 h-3.5" />
            <span>Interactive Gift Unboxing</span>
          </div>
          <h2 className="text-3xl font-serif font-extrabold text-gray-900">
            Chapter 26 Fortunes &amp; VIP Blessings 🎁
          </h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Click on a gift box to unwrap your secret birthday blessings and fortunes for turning 26! ({unlockedCount}/6 Unwrapped)
          </p>
        </div>

        {/* Gift Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {boxes.map((box) => (
            <div
              key={box.id}
              onClick={() => handleUnlockBox(box.id)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between overflow-hidden group ${
                box.unlocked
                  ? 'bg-white border-amber-300 shadow-md transform hover:-translate-y-1'
                  : 'bg-gradient-to-br from-rose-400 via-pink-400 to-amber-300 border-rose-300 text-white shadow-sm hover:shadow-lg hover:scale-102'
              }`}
            >
              {!box.unlocked ? (
                /* Wrapped Gift Box UI */
                <div className="flex flex-col items-center justify-center py-6 text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center border border-white/40 shadow-inner group-hover:rotate-6 transition-transform">
                    <Gift className="w-8 h-8 text-white animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-white tracking-wide">
                      {box.title}
                    </h3>
                    <p className="text-xs text-white/80 font-medium mt-1 flex items-center justify-center space-x-1">
                      <Lock className="w-3 h-3" />
                      <span>Click to Unwrap Gift</span>
                    </p>
                  </div>
                </div>
              ) : (
                /* Unwrapped Fortune Content */
                <div className="space-y-3 animate-fade-in text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl">{box.icon}</span>
                    <span className="text-[10px] uppercase font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                      UNLOCKED
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-gray-900 text-base">
                    {box.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    {box.content}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
