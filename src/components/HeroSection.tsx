import React from 'react';
import { Sparkles, Flame, Wine, Share2, PartyPopper, Calendar } from 'lucide-react';
import { BirthdayProfile } from '../types';
import { playPartyPopper } from '../utils/soundEffects';

interface HeroSectionProps {
  profile: BirthdayProfile;
  onScrollToSection: (sectionId: string) => void;
  onTriggerConfetti: () => void;
  onOpenShareModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onScrollToSection,
  onTriggerConfetti,
  onOpenShareModal,
}) => {
  // 26 years * 365.25 days approx 9,496 days
  const daysLived = Math.floor(26 * 365.25);

  const handleCelebrate = () => {
    playPartyPopper();
    onTriggerConfetti();
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-100/70 via-pink-50/50 to-white pt-8 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Top Celebration Pill */}
        <div className="flex justify-center mb-6">
          <div
            onClick={handleCelebrate}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/90 border border-rose-200 shadow-sm cursor-pointer hover:border-rose-300 hover:bg-rose-50/50 transition-all group"
          >
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-xs font-semibold text-rose-800 tracking-wide uppercase">
              CHAPTER 26 IS LIVE • OFFICIAL CELEBRATION
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 group-hover:rotate-12 transition-transform" />
          </div>
        </div>

        {/* Main Hero Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold text-gray-900 tracking-tight leading-tight">
            Happy 26th Birthday, <br />
            <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 bg-clip-text text-transparent">
              {profile.name}! ✨
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 font-medium italic leading-relaxed">
            &ldquo;{profile.quote}&rdquo;
          </p>
        </div>

        {/* Hero Interactive Badges & Stats */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-rose-100 shadow-xs text-center transform hover:-translate-y-1 transition-all">
            <p className="text-2xl sm:text-3xl font-serif font-bold text-rose-600">26</p>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-0.5">Golden Years</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-rose-100 shadow-xs text-center transform hover:-translate-y-1 transition-all">
            <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-600">{daysLived.toLocaleString()}</p>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-0.5">Days of Sunshine</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-rose-100 shadow-xs text-center transform hover:-translate-y-1 transition-all">
            <p className="text-2xl sm:text-3xl font-serif font-bold text-pink-600">100%</p>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-0.5">Glow & Energy</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-rose-100 shadow-xs text-center transform hover:-translate-y-1 transition-all">
            <p className="text-2xl sm:text-3xl font-serif font-bold text-rose-500">∞</p>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-0.5">Unforgettable Vibes</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-3 sm:gap-4">
          <button
            onClick={() => onScrollToSection('interactive-cake')}
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-md hover:shadow-lg hover:from-rose-600 hover:to-pink-600 active:scale-98 transition-all"
          >
            <Flame className="w-4 h-4 fill-amber-300 text-amber-300 animate-bounce" />
            <span>Blow Candle Wish 🎂</span>
          </button>

          <button
            onClick={() => onScrollToSection('ai-toast')}
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-white border border-rose-200 text-rose-700 font-semibold text-sm shadow-xs hover:bg-rose-50 hover:border-rose-300 transition-all"
          >
            <Wine className="w-4 h-4 text-rose-500" />
            <span>AI Birthday Toast 🥂</span>
          </button>

          <button
            onClick={onOpenShareModal}
            className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-2xl bg-white/80 border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-all"
          >
            <Share2 className="w-4 h-4 text-gray-500" />
            <span>Share Invitation 💌</span>
          </button>
        </div>
      </div>
    </section>
  );
};
