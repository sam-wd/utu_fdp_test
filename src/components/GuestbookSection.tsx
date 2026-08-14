import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, Heart, Sparkles, User, ThumbsUp, RefreshCw } from 'lucide-react';
import { GuestWish } from '../types';
import { playGlassClink } from '../utils/soundEffects';

interface GuestbookSectionProps {
  birthdayGirlName: string;
  onTriggerConfetti: () => void;
}

const initialWishes: GuestWish[] = [
  {
    id: 'w1',
    author: 'Chloe & Mia',
    relationship: 'Besties Forever 👯‍♀️',
    message: 'HAPPY 26TH BIRTHDAY QUEEN! You deserve all the champagne, golden hour sunsets, and endless laughter in the world! Can’t wait for sunset drinks tonight! 🥂💖',
    sticker: '👑',
    timestamp: 'Today at 10:15 AM',
    aiReply: 'Thank you so much Chloe & Mia! My favorite girls forever, see you tonight for cocktails! 💖✨',
    likes: 5,
  },
  {
    id: 'w2',
    author: 'Alex',
    relationship: 'Partner in Crime 💖',
    message: 'To the most beautiful, hilarious, and inspiring 26-year-old on earth. Happy Birthday my love! Looking forward to celebrating you all weekend long! 🎂🌅',
    sticker: '🌹',
    timestamp: 'Today at 09:30 AM',
    aiReply: 'Thank you Alex! Love you to the moon and back! 💕',
    likes: 8,
  },
  {
    id: 'w3',
    author: 'Sarah',
    relationship: 'College Squad 🎓',
    message: 'Happy 26th Sophia! So proud of everything you’ve achieved this year. Chapter 26 is going to be your most iconic yet! 🍾✨',
    sticker: '🥂',
    timestamp: 'Yesterday at 8:45 PM',
    aiReply: 'Thanks Sarah!! Can’t wait to catch up soon! 💕',
    likes: 3,
  },
];

export const GuestbookSection: React.FC<GuestbookSectionProps> = ({
  birthdayGirlName,
  onTriggerConfetti,
}) => {
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    const saved = localStorage.getItem('chapter26_guest_wishes');
    return saved ? JSON.parse(saved) : initialWishes;
  });

  const [authorName, setAuthorName] = useState('');
  const [relationship, setRelationship] = useState('Bestie 💖');
  const [message, setMessage] = useState('');
  const [selectedSticker, setSelectedSticker] = useState('👑');
  const [loadingReplyId, setLoadingReplyId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('chapter26_guest_wishes', JSON.stringify(wishes));
  }, [wishes]);

  const stickerOptions = ['👑', '🥂', '💖', '🎂', '🎉', '🌹', '✨', '💎'];

  const handlePostWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) return;

    const newWish: GuestWish = {
      id: Date.now().toString(),
      author: authorName.trim(),
      relationship: relationship || 'Friend',
      message: message.trim(),
      sticker: selectedSticker,
      timestamp: 'Just now',
      likes: 1,
    };

    setWishes([newWish, ...wishes]);
    setAuthorName('');
    setMessage('');
    playGlassClink();
    onTriggerConfetti();
  };

  const handleLikeWish = (id: string) => {
    setWishes((prev) =>
      prev.map((w) => {
        if (w.id === id) {
          return { ...w, likes: w.likes + 1 };
        }
        return w;
      })
    );
  };

  const handleGenerateAIReply = async (wish: GuestWish) => {
    setLoadingReplyId(wish.id);
    try {
      const res = await fetch('/api/gemini/thank-you', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: wish.author,
          message: wish.message,
          recipientName: birthdayGirlName,
        }),
      });

      const data = await res.json();
      const reply = data.thankYouText || `Thank you so much, ${wish.author}! 💖`;

      setWishes((prev) =>
        prev.map((w) => {
          if (w.id === wish.id) {
            return { ...w, aiReply: reply };
          }
          return w;
        })
      );
    } catch (err) {
      console.error('Failed to generate AI reply:', err);
    } finally {
      setLoadingReplyId(null);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose-100 shadow-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Besties &amp; Friends Wishing Wall</span>
          </div>
          <h2 className="text-3xl font-serif font-extrabold text-gray-900">
            Leave a Birthday Wish for {birthdayGirlName} 💌
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Write a sweet message, select a celebratory sticker, and post it to the live birthday guestbook!
          </p>
        </div>

        {/* Post Wish Form */}
        <form onSubmit={handlePostWish} className="bg-rose-50/50 p-6 rounded-2xl border border-rose-100 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Jessica, Maya, Sam"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Relationship
              </label>
              <input
                type="text"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="e.g. Bestie, Sister, Work Buddy"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Your Wish / Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder={`Write your birthday message to ${birthdayGirlName}...`}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm bg-white"
              required
            />
          </div>

          {/* Sticker Selection */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-semibold text-gray-600 mr-1">Choose Badge:</span>
              {stickerOptions.map((st) => (
                <button
                  type="button"
                  key={st}
                  onClick={() => setSelectedSticker(st)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border transition-all ${
                    selectedSticker === st
                      ? 'bg-rose-500 border-rose-500 scale-110 shadow-xs'
                      : 'bg-white border-gray-200 hover:bg-rose-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-sm hover:from-rose-600 hover:to-pink-600 transition-all flex items-center space-x-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Post Birthday Wish ✨</span>
            </button>
          </div>
        </form>

        {/* Wishes List */}
        <div className="space-y-4">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="p-5 rounded-2xl bg-white border border-rose-100 shadow-2xs hover:shadow-xs transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 font-bold flex items-center justify-center text-lg">
                    {wish.sticker}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-gray-900 text-sm">
                      {wish.author}
                    </h4>
                    <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                      {wish.relationship}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] text-gray-400 font-medium">
                  {wish.timestamp}
                </span>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed font-medium pl-12">
                &ldquo;{wish.message}&rdquo;
              </p>

              {/* AI Thank You Reply if present */}
              {wish.aiReply && (
                <div className="ml-12 p-3 rounded-xl bg-rose-50/80 border border-rose-100 text-xs text-rose-800 space-y-1">
                  <p className="font-bold flex items-center space-x-1 text-rose-600">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>{birthdayGirlName}&apos;s Thank You Reply:</span>
                  </p>
                  <p className="italic">&ldquo;{wish.aiReply}&rdquo;</p>
                </div>
              )}

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100 ml-12 text-xs">
                <button
                  onClick={() => handleLikeWish(wish.id)}
                  className="flex items-center space-x-1 text-gray-500 hover:text-rose-600 font-medium transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{wish.likes} Cheers</span>
                </button>

                {!wish.aiReply && (
                  <button
                    onClick={() => handleGenerateAIReply(wish)}
                    disabled={loadingReplyId === wish.id}
                    className="flex items-center space-x-1 text-rose-600 hover:text-rose-700 font-semibold text-[11px] transition-colors"
                  >
                    {loadingReplyId === wish.id ? (
                      <RefreshCw className="w-3 h-3 animate-spin text-rose-500" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-amber-500" />
                    )}
                    <span>
                      {loadingReplyId === wish.id ? 'Drafting AI Thank You...' : 'AI Thank You Reply ✨'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
