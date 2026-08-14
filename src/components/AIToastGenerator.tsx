import React, { useState } from 'react';
import { Sparkles, Wine, Copy, Check, Heart, RefreshCw, MessageSquare, Instagram, Compass } from 'lucide-react';
import { playGlassClink } from '../utils/soundEffects';

interface AIToastGeneratorProps {
  birthdayGirlName: string;
}

export const AIToastGenerator: React.FC<AIToastGeneratorProps> = ({ birthdayGirlName }) => {
  const [toastType, setToastType] = useState<'toast' | 'caption' | 'horoscope'>('toast');
  const [mood, setMood] = useState<string>('Chic & Glam');
  const [specialDetail, setSpecialDetail] = useState<string>('');
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [savedToasts, setSavedToasts] = useState<string[]>([]);

  const moodOptions = [
    { label: 'Chic & Glam ✨', value: 'Chic & Glam' },
    { label: 'Funny & Cute 🤪', value: 'Funny & Cute' },
    { label: 'Heartfelt & Sweet 💖', value: 'Heartfelt & Sweet' },
    { label: 'Empowered & Bold 👑', value: 'Empowered & Bold' },
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedResult(null);

    try {
      const res = await fetch('/api/gemini/toast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: birthdayGirlName,
          mood,
          theme: specialDetail ? `Chapter 26 (${specialDetail})` : 'Chapter 26',
          type: toastType,
        }),
      });

      const data = await res.json();
      setGeneratedResult(data.text || data.fallback || 'Cheers to 26 glorious years!');
      playGlassClink();
    } catch (err) {
      console.error('Toast generation failed:', err);
      setGeneratedResult(
        `To ${birthdayGirlName} at 26 — magnetic, bright, unstoppable, and deeply loved! Cheers to your most glamorous year yet! 🥂✨`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedResult) return;
    navigator.clipboard.writeText(generatedResult);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSaveToFavorites = () => {
    if (!generatedResult) return;
    if (!savedToasts.includes(generatedResult)) {
      setSavedToasts([generatedResult, ...savedToasts]);
    }
  };

  return (
    <section id="ai-toast" className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-rose-900 via-pink-950 to-purple-950 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-pink-200 text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Gemini AI Celebration Studio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
              AI Birthday Toast &amp; Caption Generator 🔮
            </h2>
            <p className="text-sm text-pink-200/80 max-w-lg mx-auto">
              Craft bespoke party speeches, chic Instagram captions, or your personalized Year 26 Horizon Horoscope in seconds.
            </p>
          </div>

          {/* Type Switcher Tabs */}
          <div className="flex justify-center">
            <div className="bg-white/10 p-1.5 rounded-2xl flex space-x-1 border border-white/10">
              <button
                onClick={() => setToastType('toast')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  toastType === 'toast' ? 'bg-rose-500 text-white shadow-sm' : 'text-pink-200 hover:text-white'
                }`}
              >
                <Wine className="w-3.5 h-3.5" />
                <span>Party Toast 🥂</span>
              </button>

              <button
                onClick={() => setToastType('caption')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  toastType === 'caption' ? 'bg-rose-500 text-white shadow-sm' : 'text-pink-200 hover:text-white'
                }`}
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>IG Caption 📸</span>
              </button>

              <button
                onClick={() => setToastType('horoscope')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  toastType === 'horoscope' ? 'bg-rose-500 text-white shadow-sm' : 'text-pink-200 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Year 26 Horoscope ✨</span>
              </button>
            </div>
          </div>

          {/* Mood Selector Chips */}
          <div>
            <label className="block text-center text-xs font-semibold uppercase tracking-wider text-pink-200 mb-2">
              Select Vibe / Tone
            </label>
            <div className="flex flex-wrap justify-center gap-2">
              {moodOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setMood(opt.value)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    mood === opt.value
                      ? 'bg-amber-400 border-amber-300 text-gray-950 font-bold shadow-xs'
                      : 'bg-white/5 border-white/10 text-pink-100 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Detail Input */}
          <div className="max-w-md mx-auto">
            <input
              type="text"
              value={specialDetail}
              onChange={(e) => setSpecialDetail(e.target.value)}
              placeholder="Optional detail (e.g. best friend Lily, favorite trip to Italy, loves espresso martinis)"
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-200/50 text-xs outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-400/30 text-center"
            />
          </div>

          {/* Generate Button */}
          <div className="text-center pt-2">
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 text-white font-bold text-sm shadow-lg hover:opacity-95 active:scale-98 transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-200" />
                  <span>Gemini AI Writing... ✨</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Generate AI {toastType === 'toast' ? 'Toast' : toastType === 'caption' ? 'Caption' : 'Horoscope'} ✨</span>
                </>
              )}
            </button>
          </div>

          {/* Result Card */}
          {generatedResult && (
            <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl space-y-4 animate-fade-in">
              <p className="text-base sm:text-lg font-serif italic text-pink-50 leading-relaxed text-center">
                &ldquo;{generatedResult}&rdquo;
              </p>

              <div className="flex justify-center items-center space-x-3 pt-2">
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-semibold text-white transition-all flex items-center space-x-1"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
                </button>

                <button
                  onClick={handleSaveToFavorites}
                  className="px-4 py-2 rounded-xl bg-rose-500/40 hover:bg-rose-500/60 text-xs font-semibold text-pink-100 transition-all flex items-center space-x-1"
                >
                  <Heart className="w-3.5 h-3.5 text-rose-300" />
                  <span>Save to Favorites</span>
                </button>
              </div>
            </div>
          )}

          {/* Saved Favorites List */}
          {savedToasts.length > 0 && (
            <div className="max-w-2xl mx-auto pt-6 border-t border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-3 flex items-center space-x-1">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>Saved Favorites ({savedToasts.length})</span>
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                {savedToasts.map((t, idx) => (
                  <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/10 text-xs text-pink-100 italic">
                    &ldquo;{t}&rdquo;
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
