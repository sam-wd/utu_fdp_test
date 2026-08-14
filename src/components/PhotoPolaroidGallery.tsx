import React, { useState, useEffect } from 'react';
import { Camera, Plus, Trash2, Heart, Sparkles, Image as ImageIcon } from 'lucide-react';
import { PolaroidPhoto } from '../types';
import { playGlassClink } from '../utils/soundEffects';

interface PhotoPolaroidGalleryProps {
  birthdayGirlName: string;
}

const defaultPhotos: PolaroidPhoto[] = [
  {
    id: 'p1',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    caption: 'Golden hour drinks with besties 🌅',
    date: 'Chapter 26 Eve',
    rotation: -3,
  },
  {
    id: 'p2',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80',
    caption: 'Sweet 26 cake & wishes 🎂✨',
    date: 'Birthday Morning',
    rotation: 2,
  },
  {
    id: 'p3',
    url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=600&q=80',
    caption: 'Cheers to new adventures & clear skies 🥂',
    date: 'Golden Moments',
    rotation: -2,
  },
  {
    id: 'p4',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80',
    caption: 'Unstoppable glow & laughter ✨',
    date: 'Forever Memory',
    rotation: 4,
  },
];

export const PhotoPolaroidGallery: React.FC<PhotoPolaroidGalleryProps> = ({ birthdayGirlName }) => {
  const [photos, setPhotos] = useState<PolaroidPhoto[]>(() => {
    const saved = localStorage.getItem('chapter26_photos');
    return saved ? JSON.parse(saved) : defaultPhotos;
  });

  const [newCaption, setNewCaption] = useState('');
  const [activePhotoModal, setActivePhotoModal] = useState<PolaroidPhoto | null>(null);

  useEffect(() => {
    localStorage.setItem('chapter26_photos', JSON.stringify(photos));
  }, [photos]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        const newPhoto: PolaroidPhoto = {
          id: Date.now().toString(),
          url: dataUrl,
          caption: newCaption.trim() || 'Chapter 26 Memory ✨',
          date: 'Just Added',
          rotation: Math.floor(Math.random() * 8) - 4,
        };
        setPhotos([newPhoto, ...photos]);
        setNewCaption('');
        playGlassClink();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos(photos.filter((p) => p.id !== id));
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-gradient-to-b from-rose-50/80 to-white rounded-3xl p-6 sm:p-10 border border-rose-100 shadow-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            <span>Polaroid Memory Gallery</span>
          </div>
          <h2 className="text-3xl font-serif font-extrabold text-gray-900">
            Chapter 26 Aesthetics &amp; Memories 📸
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Upload your favorite photos, polaroids, and golden hour snapshots to save on your birthday board!
          </p>
        </div>

        {/* Upload Form */}
        <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-2xs max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)}
            placeholder="✨ Add caption for your photo..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-rose-400 outline-none text-sm w-full"
          />
          <label className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-sm shadow-xs cursor-pointer hover:from-rose-600 hover:to-pink-600 transition-all flex items-center justify-center space-x-1.5 w-full sm:w-auto whitespace-nowrap">
            <Plus className="w-4 h-4" />
            <span>Upload Photo</span>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              style={{ transform: `rotate(${photo.rotation}deg)` }}
              className="bg-white p-3.5 pb-6 rounded-xl border border-gray-200/80 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 relative group cursor-pointer"
            >
              {/* Image Frame */}
              <div
                onClick={() => setActivePhotoModal(photo)}
                className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden relative"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                  Click to View 🔍
                </div>
              </div>

              {/* Caption */}
              <div className="mt-3 text-center space-y-1">
                <p className="font-serif font-bold text-gray-800 text-xs leading-snug">
                  {photo.caption}
                </p>
                <p className="text-[10px] text-rose-500 font-medium">{photo.date}</p>
              </div>

              {/* Delete Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeletePhoto(photo.id);
                }}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-rose-600 opacity-0 group-hover:opacity-100 hover:bg-rose-50 transition-all shadow-xs"
                title="Remove photo"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Photo Preview Modal */}
      {activePhotoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white p-4 rounded-2xl max-w-lg w-full shadow-2xl relative">
            <button
              onClick={() => setActivePhotoModal(null)}
              className="absolute top-2 right-3 text-gray-500 hover:text-black font-bold text-xl z-10"
            >
              ✕
            </button>
            <div className="rounded-xl overflow-hidden mb-3 max-h-[70vh]">
              <img
                src={activePhotoModal.url}
                alt={activePhotoModal.caption}
                className="w-full h-auto object-contain max-h-[60vh] mx-auto rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-center">
              <p className="font-serif font-bold text-lg text-gray-900">{activePhotoModal.caption}</p>
              <p className="text-xs text-rose-500 font-medium">{activePhotoModal.date}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
