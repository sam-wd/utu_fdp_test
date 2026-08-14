import React, { useState, useEffect, useRef } from 'react';
import { Flame, Sparkles, Mic, MicOff, RefreshCw, Heart, PartyPopper } from 'lucide-react';
import { playCandleBlowoutSound, playPartyPopper } from '../utils/soundEffects';

interface InteractiveCakeProps {
  birthdayGirlName: string;
  onTriggerConfetti: () => void;
}

export const InteractiveCake: React.FC<InteractiveCakeProps> = ({
  birthdayGirlName,
  onTriggerConfetti,
}) => {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [wishText, setWishText] = useState('');
  const [savedWish, setSavedWish] = useState<string | null>(null);
  const [isMicActive, setIsMicActive] = useState(false);
  const [blowStrength, setBlowStrength] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const handleBlowout = () => {
    if (candlesBlown) return;

    setCandlesBlown(true);
    if (wishText.trim()) {
      setSavedWish(wishText);
      localStorage.setItem('chapter26_saved_wish', wishText);
    }

    playCandleBlowoutSound();
    playPartyPopper();
    onTriggerConfetti();

    if (isMicActive) {
      stopMicListening();
    }
  };

  const handleRelight = () => {
    setCandlesBlown(false);
    setWishText('');
    setSavedWish(null);
  };

  // Microphone loudness detection to blow candles physically
  const startMicListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsMicActive(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        // Average volume
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        const normalized = Math.min(100, Math.round((average / 128) * 100));
        setBlowStrength(normalized);

        // Threshold for blow detection
        if (normalized > 35) {
          handleBlowout();
        } else {
          animFrameRef.current = requestAnimationFrame(checkVolume);
        }
      };

      checkVolume();
    } catch (err) {
      console.error('Microphone permission denied or not available:', err);
      alert('Microphone access was declined or is unavailable. You can click the "Blow Candles" button!');
      setIsMicActive(false);
    }
  };

  const stopMicListening = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
    }
    setIsMicActive(false);
    setBlowStrength(0);
  };

  useEffect(() => {
    const existing = localStorage.getItem('chapter26_saved_wish');
    if (existing) {
      setSavedWish(existing);
      setCandlesBlown(true);
    }

    return () => {
      stopMicListening();
    };
  }, []);

  return (
    <section id="interactive-cake" className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-rose-50 via-white to-pink-50 rounded-3xl p-6 sm:p-10 border border-rose-200/80 shadow-lg relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Birthday Ritual</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-gray-900">
            Make a Wish &amp; Blow Out Candles! 🎂
          </h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Type your secret wish for Chapter 26, then click or blow into your microphone to extinguish the glowing candles!
          </p>
        </div>

        {/* The Visual Cake */}
        <div className="flex flex-col items-center justify-center my-6 relative">
          {/* Cake Candles Header */}
          <div className="flex items-center justify-center space-x-3 mb-2 z-10">
            {/* Candle 2 */}
            <div className="relative flex flex-col items-center">
              {/* Flame */}
              {!candlesBlown ? (
                <div className="relative flex items-center justify-center mb-1 animate-bounce">
                  <div className="w-4 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px] shadow-[0_0_12px_#f59e0b]" />
                  <div className="absolute w-2 h-3 bg-white rounded-full animate-pulse" />
                </div>
              ) : (
                <div className="h-6 flex items-end mb-1">
                  <div className="w-1.5 h-4 bg-gray-400/40 rounded-full blur-xs animate-ping" />
                </div>
              )}
              {/* Candle Stick 2 */}
              <div className="w-5 h-12 bg-gradient-to-r from-pink-300 via-rose-200 to-pink-300 rounded-t-sm border-x border-pink-400/30 flex items-center justify-center shadow-xs">
                <span className="text-[10px] font-bold text-rose-700 font-serif">2</span>
              </div>
            </div>

            {/* Candle 6 */}
            <div className="relative flex flex-col items-center">
              {/* Flame */}
              {!candlesBlown ? (
                <div className="relative flex items-center justify-center mb-1 animate-bounce [animation-delay:150ms]">
                  <div className="w-4 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px] shadow-[0_0_12px_#f59e0b]" />
                  <div className="absolute w-2 h-3 bg-white rounded-full animate-pulse" />
                </div>
              ) : (
                <div className="h-6 flex items-end mb-1">
                  <div className="w-1.5 h-4 bg-gray-400/40 rounded-full blur-xs animate-ping" />
                </div>
              )}
              {/* Candle Stick 6 */}
              <div className="w-5 h-12 bg-gradient-to-r from-pink-300 via-rose-200 to-pink-300 rounded-t-sm border-x border-pink-400/30 flex items-center justify-center shadow-xs">
                <span className="text-[10px] font-bold text-rose-700 font-serif">6</span>
              </div>
            </div>
          </div>

          {/* Top Tier Cake */}
          <div className="w-48 sm:w-56 h-16 bg-gradient-to-r from-pink-100 via-rose-200 to-pink-100 rounded-t-2xl border-t border-x border-rose-300 shadow-inner flex items-center justify-center relative overflow-hidden">
            {/* Frosting drips */}
            <div className="absolute top-0 inset-x-0 h-4 bg-white rounded-b-xl opacity-90 border-b border-rose-200" />
            <span className="text-xs font-serif font-bold text-rose-800 tracking-wider uppercase mt-3 z-10">
              HAPPY 26TH {birthdayGirlName.toUpperCase()}
            </span>
          </div>

          {/* Middle Tier Cake */}
          <div className="w-64 sm:w-72 h-20 bg-gradient-to-r from-rose-200 via-pink-300 to-rose-200 border-t border-x border-rose-400/40 shadow-md flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:12px_12px] opacity-25" />
            <div className="flex space-x-2 z-10">
              <span className="text-lg">🌸</span>
              <span className="text-lg">✨</span>
              <span className="text-lg">👑</span>
              <span className="text-lg">✨</span>
              <span className="text-lg">🌸</span>
            </div>
          </div>

          {/* Bottom Cake Stand Plate */}
          <div className="w-80 sm:w-96 h-5 bg-gradient-to-r from-amber-100 via-amber-200 to-amber-100 rounded-full border border-amber-300/80 shadow-lg flex items-center justify-center">
            <div className="w-full h-1 bg-amber-400/30 rounded-full" />
          </div>
        </div>

        {/* Wish Input & Controls */}
        <div className="max-w-md mx-auto space-y-4 text-center mt-6">
          {!candlesBlown ? (
            <div className="space-y-3">
              <input
                type="text"
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="✨ Type your secret Chapter 26 wish here..."
                className="w-full px-4 py-3 rounded-2xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm font-medium text-center bg-white shadow-xs"
              />

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleBlowout}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-md hover:from-rose-600 hover:to-pink-600 active:scale-95 transition-all flex items-center justify-center space-x-2"
                >
                  <Flame className="w-4 h-4 fill-amber-300" />
                  <span>Blow Candles 💨</span>
                </button>

                <button
                  onClick={isMicActive ? stopMicListening : startMicListening}
                  className={`w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-sm border transition-all flex items-center justify-center space-x-2 ${
                    isMicActive
                      ? 'bg-rose-100 border-rose-400 text-rose-700 animate-pulse'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-rose-50'
                  }`}
                >
                  {isMicActive ? <MicOff className="w-4 h-4 text-rose-600" /> : <Mic className="w-4 h-4 text-gray-600" />}
                  <span>{isMicActive ? `Blow Mic (${blowStrength}%)` : 'Blow Mic 🎤'}</span>
                </button>
              </div>

              {isMicActive && (
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-rose-500 h-full transition-all duration-75"
                    style={{ width: `${blowStrength}%` }}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white/90 p-5 rounded-2xl border border-rose-200 shadow-xs space-y-3 animate-fade-in">
              <div className="inline-flex p-2 rounded-full bg-emerald-100 text-emerald-600">
                <PartyPopper className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-gray-900">
                Wish Granted! 🎉
              </h3>
              {savedWish && (
                <p className="text-sm font-medium text-rose-800 italic bg-rose-50/80 p-3 rounded-xl border border-rose-100">
                  &ldquo;{savedWish}&rdquo;
                </p>
              )}
              <p className="text-xs text-gray-500">
                May your 26th year bring every single dream to life in golden radiance!
              </p>
              <button
                onClick={handleRelight}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-all border border-rose-200"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Make Another Wish 🕯️</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
