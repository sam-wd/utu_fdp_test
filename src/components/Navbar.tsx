import React, { useState } from 'react';
import { Sparkles, Music, Volume2, VolumeX, Heart, Edit3, Settings, Calendar } from 'lucide-react';
import { BirthdayProfile } from '../types';
import { toggleBackgroundCelebrationTune, playGlassClink } from '../utils/soundEffects';

interface NavbarProps {
  profile: BirthdayProfile;
  onUpdateProfile: (updated: Partial<BirthdayProfile>) => void;
  onTriggerConfetti: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ profile, onUpdateProfile, onTriggerConfetti }) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [tempName, setTempName] = useState(profile.name);
  const [tempQuote, setTempQuote] = useState(profile.quote);

  const handleMusicToggle = () => {
    toggleBackgroundCelebrationTune((playing) => setIsPlayingMusic(playing));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name: tempName, quote: tempQuote });
    setIsEditModalOpen(false);
    playGlassClink();
  };

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-rose-50/80 border-b border-rose-200/60 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo / Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={onTriggerConfetti}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-400 via-pink-400 to-amber-300 p-[2px] shadow-sm flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-rose-500 font-serif font-bold text-lg">
                26
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-serif font-bold text-gray-900 text-lg tracking-tight">
                  {profile.name}&apos;s Chapter 26
                </span>
                <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              </div>
              <p className="text-xs text-rose-600 font-medium hidden sm:block">
                Turning 26 • Golden Hour &amp; Sparkling Moments
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Celebration Cheer Clink Button */}
            <button
              onClick={() => {
                playGlassClink();
                onTriggerConfetti();
              }}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-semibold shadow-sm hover:opacity-95 hover:scale-105 active:scale-95 transition-all"
              title="Raise a toast!"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Cheers Toast! 🥂</span>
              <span className="sm:hidden">Cheers!</span>
            </button>

            {/* Ambient Chill Music Toggle */}
            <button
              onClick={handleMusicToggle}
              className={`p-2 rounded-full transition-all border text-xs font-medium flex items-center space-x-1 ${
                isPlayingMusic
                  ? 'bg-rose-100 text-rose-700 border-rose-300 animate-bounce'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-rose-50'
              }`}
              title={isPlayingMusic ? 'Mute Celebration Tune' : 'Play Celebration Tune'}
            >
              {isPlayingMusic ? (
                <>
                  <Volume2 className="w-4 h-4 text-rose-600" />
                  <span className="text-xs hidden md:inline">Playing Vibe</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="text-xs hidden md:inline">Play Tune</span>
                </>
              )}
            </button>

            {/* Edit Birthday Girl Name & Quote */}
            <button
              onClick={() => {
                setTempName(profile.name);
                setTempQuote(profile.quote);
                setIsEditModalOpen(true);
              }}
              className="p-2 rounded-full bg-white text-gray-600 border border-gray-200 hover:bg-rose-50 hover:text-rose-600 transition-all shadow-xs"
              title="Customize Name & Quote"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-rose-100 relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif font-bold text-xl text-gray-900 flex items-center space-x-2">
                <Settings className="w-5 h-5 text-rose-500" />
                <span>Customize Celebration</span>
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Birthday Queen&apos;s Name
                </label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm font-medium"
                  placeholder="e.g. Sophia, Emma, Queen"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Personal Chapter 26 Motto / Quote
                </label>
                <textarea
                  value={tempQuote}
                  onChange={(e) => setTempQuote(e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm font-medium"
                  placeholder="e.g. 26 years of sparkle, strength, and sweet memories."
                />
              </div>

              <div className="pt-2 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold shadow-sm transition-all"
                >
                  Save Changes ✨
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
