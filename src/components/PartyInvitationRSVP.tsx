import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Shirt, Music, CheckCircle2, UserCheck, Heart } from 'lucide-react';
import { BirthdayProfile } from '../types';
import { playGlassClink } from '../utils/soundEffects';

interface PartyInvitationRSVPProps {
  profile: BirthdayProfile;
  onTriggerConfetti: () => void;
}

interface Attendee {
  id: string;
  name: string;
  drinkPreference: string;
  songRequest: string;
}

export const PartyInvitationRSVP: React.FC<PartyInvitationRSVPProps> = ({
  profile,
  onTriggerConfetti,
}) => {
  const [attendees, setAttendees] = useState<Attendee[]>(() => {
    const saved = localStorage.getItem('chapter26_attendees');
    return saved
      ? JSON.parse(saved)
      : [
          { id: '1', name: 'Chloe', drinkPreference: 'Aperol Spritz 🍹', songRequest: 'Levitating - Dua Lipa' },
          { id: '2', name: 'Mia', drinkPreference: 'Espresso Martini 🍸', songRequest: 'Cruel Summer - Taylor Swift' },
          { id: '3', name: 'Sarah', drinkPreference: 'Rose Champagne 🥂', songRequest: 'Flowers - Miley Cyrus' },
        ];
  });

  const [guestName, setGuestName] = useState('');
  const [drinkPreference, setDrinkPreference] = useState('');
  const [songRequest, setSongRequest] = useState('');
  const [isAttending, setIsAttending] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    if (isAttending) {
      const newAttendee: Attendee = {
        id: Date.now().toString(),
        name: guestName.trim(),
        drinkPreference: drinkPreference.trim() || 'Champagne 🥂',
        songRequest: songRequest.trim() || 'Surprise Birthday Anthem 🎵',
      };
      const updated = [newAttendee, ...attendees];
      setAttendees(updated);
      localStorage.setItem('chapter26_attendees', JSON.stringify(updated));
      playGlassClink();
      onTriggerConfetti();
    }

    setIsSubmitted(true);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-rose-500 via-pink-600 to-amber-500 rounded-3xl p-1 shadow-xl">
        <div className="bg-white rounded-[22px] p-6 sm:p-10 space-y-8">
          {/* Section Title */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              <span>Official Party Invitation</span>
            </div>
            <h2 className="text-3xl font-serif font-extrabold text-gray-900">
              Chapter 26 Celebration Details 🥂
            </h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Join {profile.name} for an unforgettable night of golden hour cocktails, rooftop music, and celebration!
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-white text-rose-500 shadow-xs">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Date</p>
                <p className="text-sm font-bold text-gray-900 mt-0.5">{profile.partyDate}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-white text-rose-500 shadow-xs">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Time</p>
                <p className="text-sm font-bold text-gray-900 mt-0.5">{profile.partyTime}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-white text-rose-500 shadow-xs">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Venue</p>
                <p className="text-sm font-bold text-gray-900 mt-0.5">{profile.partyVenue}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start space-x-3">
              <div className="p-2.5 rounded-xl bg-white text-rose-500 shadow-xs">
                <Shirt className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Dress Code</p>
                <p className="text-sm font-bold text-gray-900 mt-0.5">{profile.dressCode}</p>
              </div>
            </div>
          </div>

          {/* RSVP Form / Confirmation */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200/80 max-w-2xl mx-auto space-y-4">
            <h3 className="font-serif font-bold text-xl text-gray-900 text-center flex items-center justify-center space-x-2">
              <UserCheck className="w-5 h-5 text-rose-500" />
              <span>Confirm Your Guest RSVP</span>
            </h3>

            {!isSubmitted ? (
              <form onSubmit={handleRSVP} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your name..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm bg-white"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Favorite Drink / Mocktail
                    </label>
                    <input
                      type="text"
                      value={drinkPreference}
                      onChange={(e) => setDrinkPreference(e.target.value)}
                      placeholder="e.g. Aperol Spritz, Matcha, Rose"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Party Song Request 🎵
                    </label>
                    <input
                      type="text"
                      value={songRequest}
                      onChange={(e) => setSongRequest(e.target.value)}
                      placeholder="e.g. Song title & artist"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4 pt-1">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 cursor-pointer">
                    <input
                      type="radio"
                      checked={isAttending}
                      onChange={() => setIsAttending(true)}
                      className="text-rose-500 focus:ring-rose-400"
                    />
                    <span>Yes, I will be there! 🥂</span>
                  </label>

                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 cursor-pointer">
                    <input
                      type="radio"
                      checked={!isAttending}
                      onChange={() => setIsAttending(false)}
                      className="text-rose-500 focus:ring-rose-400"
                    />
                    <span>Regretfully declining 💔</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm shadow-xs transition-all"
                >
                  Submit RSVP Confirmation ✨
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3 bg-white p-6 rounded-2xl border border-emerald-200 animate-fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <h4 className="font-serif font-bold text-lg text-gray-900">
                  RSVP Submitted! 🎉
                </h4>
                <p className="text-xs text-gray-600">
                  {isAttending
                    ? `Can't wait to celebrate with you, ${guestName}! Get ready for champagne and golden hour memories!`
                    : `We will miss you, ${guestName}! Sending lots of love!`}
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs font-semibold text-rose-600 underline hover:text-rose-700"
                >
                  Submit another guest RSVP
                </button>
              </div>
            )}
          </div>

          {/* Confirmed Guest List */}
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center space-x-1">
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>Confirmed Party VIPs ({attendees.length})</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {attendees.map((att) => (
                <div key={att.id} className="p-3 rounded-xl bg-rose-50/50 border border-rose-100 text-xs">
                  <p className="font-bold text-gray-900">{att.name}</p>
                  <p className="text-[11px] text-rose-700 mt-0.5">Drink: {att.drinkPreference}</p>
                  <p className="text-[11px] text-gray-500 italic mt-0.5">Song: {att.songRequest}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
