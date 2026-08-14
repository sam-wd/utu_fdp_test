import React, { useState } from 'react';
import { Share2, Copy, Check, Sparkles, Heart, Send } from 'lucide-react';
import { BirthdayProfile } from '../types';

interface ShareModalProps {
  profile: BirthdayProfile;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ profile, onClose }) => {
  const [isCopied, setIsCopied] = useState(false);

  const inviteText = `✨ You are invited to ${profile.name}'s 26th Birthday Celebration! 🥂\n\n📅 Date: ${profile.partyDate}\n⏰ Time: ${profile.partyTime}\n📍 Venue: ${profile.partyVenue}\n👗 Dress Code: ${profile.dressCode}\n\nJoin us for golden hour drinks, music, and memories! 💖✨`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const encoded = encodeURIComponent(inviteText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-rose-100 relative space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center space-x-1 text-rose-500 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Invitation Card</span>
          </div>
          <h3 className="text-2xl font-serif font-extrabold text-gray-900">
            Share {profile.name}&apos;s Birthday 💌
          </h3>
        </div>

        {/* Invitation Preview Card */}
        <div className="bg-gradient-to-br from-rose-500 via-pink-500 to-amber-400 p-6 rounded-2xl text-white shadow-lg space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xs mx-auto flex items-center justify-center font-serif font-bold text-xl border border-white/30">
            26
          </div>
          <h4 className="font-serif font-extrabold text-2xl tracking-wide">
            {profile.name}&apos;s Chapter 26
          </h4>
          <p className="text-xs text-rose-100 italic">&ldquo;{profile.quote}&rdquo;</p>

          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl text-xs space-y-1 text-rose-50 text-left border border-white/20">
            <p>
              <strong className="text-white">Date:</strong> {profile.partyDate} @ {profile.partyTime}
            </p>
            <p>
              <strong className="text-white">Venue:</strong> {profile.partyVenue}
            </p>
            <p>
              <strong className="text-white">Dress Code:</strong> {profile.dressCode}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            onClick={handleCopy}
            className="w-full py-3 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm shadow-xs transition-all flex items-center justify-center space-x-2"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{isCopied ? 'Invitation Copied to Clipboard!' : 'Copy Full Invitation Text 📋'}</span>
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-xs transition-all flex items-center justify-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Share via WhatsApp 💬</span>
          </button>
        </div>
      </div>
    </div>
  );
};
