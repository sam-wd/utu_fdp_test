import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveCake } from './components/InteractiveCake';
import { Chapter26VisionBoard } from './components/Chapter26VisionBoard';
import { AIToastGenerator } from './components/AIToastGenerator';
import { FortuneGiftUnboxing } from './components/FortuneGiftUnboxing';
import { GuestbookSection } from './components/GuestbookSection';
import { PartyInvitationRSVP } from './components/PartyInvitationRSVP';
import { PhotoPolaroidGallery } from './components/PhotoPolaroidGallery';
import { ShareModal } from './components/ShareModal';
import { BirthdayProfile } from './types';
import { Sparkles, Heart } from 'lucide-react';

const defaultProfile: BirthdayProfile = {
  name: 'Sophia',
  age: 26,
  birthDate: '2026-08-15',
  themeMood: 'rose-gold',
  quote: '26 years of sparkle, strength, and sweet memories. Chapter 26 is my year to shine.',
  partyVenue: 'The Golden Sunset Rooftop Lounge',
  partyDate: 'Saturday, August 15th',
  partyTime: '7:00 PM',
  dressCode: 'Rose Champagne & Golden Glam ✨',
};

export default function App() {
  const [profile, setProfile] = useState<BirthdayProfile>(() => {
    const saved = localStorage.getItem('chapter26_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('chapter26_profile', JSON.stringify(profile));
  }, [profile]);

  // Trigger high-vibe celebratory confetti burst
  const triggerConfetti = () => {
    try {
      // Left side burst
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6, x: 0.2 },
        colors: ['#f43f5e', '#fbbf24', '#f472b6', '#e11d48', '#ffffff'],
      });
      // Right side burst
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6, x: 0.8 },
        colors: ['#f43f5e', '#fbbf24', '#f472b6', '#e11d48', '#ffffff'],
      });
    } catch (e) {
      console.error('Confetti trigger failed:', e);
    }
  };

  const handleUpdateProfile = (updated: Partial<BirthdayProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-rose-50/30 text-gray-900 font-sans antialiased selection:bg-rose-200 selection:text-rose-900">
      {/* Navigation Bar */}
      <Navbar
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onTriggerConfetti={triggerConfetti}
      />

      {/* Hero Celebration Banner */}
      <HeroSection
        profile={profile}
        onScrollToSection={scrollToSection}
        onTriggerConfetti={triggerConfetti}
        onOpenShareModal={() => setIsShareModalOpen(true)}
      />

      <main className="space-y-6 pb-20">
        {/* Interactive Candle Cake Blowout */}
        <InteractiveCake
          birthdayGirlName={profile.name}
          onTriggerConfetti={triggerConfetti}
        />

        {/* AI Toast & Caption Generator */}
        <AIToastGenerator birthdayGirlName={profile.name} />

        {/* Chapter 26 Vision Board & 26 Bucket List Goals */}
        <Chapter26VisionBoard onTriggerConfetti={triggerConfetti} />

        {/* Lucky Fortune Unboxing */}
        <FortuneGiftUnboxing onTriggerConfetti={triggerConfetti} />

        {/* Polaroid Photo Gallery */}
        <PhotoPolaroidGallery birthdayGirlName={profile.name} />

        {/* Besties & Friends Wishing Wall */}
        <GuestbookSection
          birthdayGirlName={profile.name}
          onTriggerConfetti={triggerConfetti}
        />

        {/* Party Details & RSVP */}
        <PartyInvitationRSVP
          profile={profile}
          onTriggerConfetti={triggerConfetti}
        />
      </main>

      {/* Share Invitation Modal */}
      {isShareModalOpen && (
        <ShareModal
          profile={profile}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-rose-100 py-10 px-4 text-center text-xs text-gray-500 space-y-2">
        <div className="flex items-center justify-center space-x-1.5 font-serif font-bold text-gray-800 text-sm">
          <span>{profile.name}&apos;s 26th Birthday Celebration</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </div>
        <p className="text-gray-400">
          Created with love &amp; golden hour magic • Chapter 26 &amp; Thriving
        </p>
      </footer>
    </div>
  );
}
