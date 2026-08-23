import React, { useState, useEffect } from 'react';
import { Destination, UserReview, CrowdLevel } from '../types';
import { addDestinationReview } from '../data/reviewsData';
import { useApp } from '../context/AppContext';
import { firebaseService } from '../services/firebaseService';

interface WriteReviewModalProps {
  destination: Destination;
  isOpen: boolean;
  onClose: () => void;
  onReviewSubmitted: (newReview: UserReview) => void;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Terrible - Disappointing visit',
  2: 'Poor - Needs improvement',
  3: 'Average - Decent experience',
  4: 'Very Good - Highly enjoyable',
  5: 'Exceptional - Unforgettable!'
};

const TRAVELER_TYPES: Array<{ id: UserReview['travelerType']; label: string; icon: string }> = [
  { id: 'solo', label: 'Solo Explorer', icon: '🎒' },
  { id: 'couple', label: 'Couple Getaway', icon: '💑' },
  { id: 'family', label: 'Family Vacation', icon: '👨‍👩‍👧‍👦' },
  { id: 'friends', label: 'Friends Trip', icon: '👥' },
  { id: 'photographer', label: 'Photographer', icon: '📸' },
  { id: 'backpacker', label: 'Backpacker', icon: '🧭' }
];

const PRESET_PHOTO_OPTIONS = [
  'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1626014303757-646654854589?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1600100397608-f010e08e1f57?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=600&auto=format&fit=crop&q=80'
];

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  destination,
  isOpen,
  onClose,
  onReviewSubmitted
}) => {
  const { user } = useApp();
  const [userName, setUserName] = useState(user?.name || '');
  const [travelerType, setTravelerType] = useState<UserReview['travelerType']>('solo');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);

  useEffect(() => {
    if (user?.name && !userName) {
      setUserName(user.name);
    }
  }, [user]);
  
  const [crowdExperienced, setCrowdExperienced] = useState<CrowdLevel>(destination.currentCrowdLevel || 'moderate');
  const [visitMonth, setVisitMonth] = useState('August 2026');
  const [timeOfDay, setTimeOfDay] = useState('Morning (07:30 AM)');
  
  const [subRatings, setSubRatings] = useState({
    crowdAccuracy: 5,
    cleanliness: 5,
    accessibility: 4,
    valueForMoney: 5
  });

  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [proTip, setProTip] = useState('');
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [tags, setTags] = useState<string[]>(['Verified Visit']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleAddTag = () => {
    if (customTag.trim() && !tags.includes(customTag.trim())) {
      setTags([...tags, customTag.trim()]);
      setCustomTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const togglePhotoSelection = (url: string) => {
    if (selectedPhotos.includes(url)) {
      setSelectedPhotos(selectedPhotos.filter(p => p !== url));
    } else {
      setSelectedPhotos([...selectedPhotos, url]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!userName.trim()) {
      setErrorMessage('Please enter your name or traveler handle.');
      return;
    }

    if (!title.trim()) {
      setErrorMessage('Please give your review a title.');
      return;
    }

    if (!comment.trim() || comment.trim().length < 20) {
      setErrorMessage('Please write at least 20 characters describing your experience.');
      return;
    }

    setIsSubmitting(true);

    try {
      const isVerifiedStatus = Boolean(user?.isVerified);
      const newReview = addDestinationReview({
        destinationId: destination.id,
        userName: userName.trim(),
        userAvatar: user?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(userName)}`,
        travelerType,
        rating,
        subRatings,
        crowdExperienced,
        visitMonth,
        timeOfDay,
        title: title.trim(),
        comment: comment.trim(),
        proTip: proTip.trim() || undefined,
        tags: tags.length > 0 ? tags : undefined,
        photos: selectedPhotos.length > 0 ? selectedPhotos : undefined
      });

      newReview.isVerified = isVerifiedStatus;

      // Sync to Firebase Firestore Real-Time database
      try {
        await firebaseService.addReview({
          ...newReview,
          userId: user?.id || 'anonymous'
        });
      } catch (fbErr) {
        console.warn('Real-time review sync notice:', fbErr);
      }

      onReviewSubmitted(newReview);
      onClose();
    } catch (err: any) {
      setErrorMessage('Failed to save review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeStarScore = hoverRating || rating;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div
        className="relative w-full max-w-2xl bg-slate-900 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">
              Share Traveler Feedback
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              Review {destination.name}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              📍 {destination.city}, {destination.state} • Help fellow travelers with crowd timings & tips
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <span>⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Star Rating Selector */}
          <div className="bg-slate-950/60 p-5 rounded-2xl border border-white/10 text-center space-y-3">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Overall Traveler Rating
            </label>
            
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="text-3xl sm:text-4xl transition-all transform hover:scale-125 cursor-pointer focus:outline-none p-1"
                >
                  <span className={star <= activeStarScore ? 'text-amber-400 drop-shadow-[0_0_10px_#f59e0b]' : 'text-slate-600'}>
                    ★
                  </span>
                </button>
              ))}
            </div>

            <p className="text-xs font-bold text-teal-300 transition-all">
              {RATING_LABELS[activeStarScore]} ({activeStarScore} / 5 Stars)
            </p>
          </div>

          {/* Traveler Details Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                Your Name / Handle <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={userName}
                onChange={e => setUserName(e.target.value)}
                placeholder="e.g. Maya Chen, TravelNomad"
                className="w-full bg-slate-950/80 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Traveler Type</label>
              <select
                value={travelerType}
                onChange={e => setTravelerType(e.target.value as any)}
                className="w-full bg-slate-950/80 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-teal-400 transition-colors cursor-pointer"
              >
                {TRAVELER_TYPES.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.icon} {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Visit Timing & Crowd Conditions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950/40 p-4 rounded-2xl border border-white/10">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300">Visit Month</label>
              <select
                value={visitMonth}
                onChange={e => setVisitMonth(e.target.value)}
                className="w-full bg-slate-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400"
              >
                <option>August 2026</option>
                <option>July 2026</option>
                <option>June 2026</option>
                <option>May 2026</option>
                <option>Earlier this year</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300">Time of Day</label>
              <select
                value={timeOfDay}
                onChange={e => setTimeOfDay(e.target.value)}
                className="w-full bg-slate-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400"
              >
                <option>Early Morning (06:00 - 08:30 AM)</option>
                <option>Mid Morning (09:00 - 11:30 AM)</option>
                <option>Afternoon Peak (12:00 - 03:30 PM)</option>
                <option>Evening Twilight (04:00 - 07:00 PM)</option>
                <option>Night / Illuminated (07:30 PM+)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300">Crowd Level Experienced</label>
              <div className="flex gap-1.5">
                {(['low', 'moderate', 'high'] as CrowdLevel[]).map(lvl => (
                  <button
                    type="button"
                    key={lvl}
                    onClick={() => setCrowdExperienced(lvl)}
                    className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
                      crowdExperienced === lvl
                        ? lvl === 'low'
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md'
                          : lvl === 'moderate'
                          ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                          : 'bg-rose-500 text-white border-rose-400 shadow-md'
                        : 'bg-slate-900 text-slate-400 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {lvl === 'low' ? '🟢 Serene' : lvl === 'moderate' ? '🟡 Moderate' : '🔴 High'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sub-Ratings Grid */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-2xl border border-white/10">
            <h4 className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Detailed Experience Ratings</span>
              <span className="text-[10px] text-teal-400">Click to rate 1-5</span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'crowdAccuracy', label: '🛡️ Queue & Crowd Accuracy' },
                { key: 'cleanliness', label: '🧼 Cleanliness & Upkeep' },
                { key: 'accessibility', label: '🚗 Accessibility & Parking' },
                { key: 'valueForMoney', label: '💰 Value for Money' }
              ].map(({ key, label }) => {
                const val = (subRatings as any)[key] || 5;
                return (
                  <div key={key} className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-white/5">
                    <span className="text-[11px] text-slate-300">{label}</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSubRatings({ ...subRatings, [key]: s })}
                          className={`text-sm cursor-pointer ${s <= val ? 'text-amber-400' : 'text-slate-600'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review Title & Body */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                Review Headline <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Breathtaking views, smooth early morning entry!"
                className="w-full bg-slate-950/80 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300">
                  Your Detailed Review <span className="text-rose-400">*</span>
                </label>
                <span className="text-[10px] text-slate-400">
                  {comment.length} / 500 characters
                </span>
              </div>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Share specific details about what you liked, atmosphere, queue wait times, helpful staff, or navigation advice..."
                className="w-full bg-slate-950/80 border border-white/15 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors leading-relaxed"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                <span>💡</span> Insider Pro-Tip for Future Travelers (Optional)
              </label>
              <input
                type="text"
                value={proTip}
                onChange={e => setProTip(e.target.value)}
                placeholder="e.g. Park at Gate 3 for zero walking distance, carry socks for heated stone floors"
                className="w-full bg-teal-500/10 border border-teal-500/30 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 placeholder-teal-300/50 focus:outline-none focus:border-teal-400 transition-colors"
              />
            </div>
          </div>

          {/* Photo Attachments Preview */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>📸 Attach Travel Photos (Simulated Gallery)</span>
              <span className="text-[10px] text-slate-400">Select photos to attach</span>
            </label>
            <div className="flex items-center gap-2 overflow-x-auto p-2 bg-slate-950/60 rounded-2xl border border-white/10">
              {PRESET_PHOTO_OPTIONS.map((imgUrl, idx) => {
                const isSelected = selectedPhotos.includes(imgUrl);
                return (
                  <div
                    key={idx}
                    onClick={() => togglePhotoSelection(imgUrl)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 cursor-pointer transition-all ${
                      isSelected ? 'border-teal-400 ring-2 ring-teal-500/40 scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="preset" className="w-full h-full object-cover" />
                    {isSelected && (
                      <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-teal-500 text-slate-950 text-[10px] font-black flex items-center justify-center">
                        ✓
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Tags */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Highlight Tags</label>
            <div className="flex flex-wrap gap-2 items-center">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-teal-500/20 text-teal-300 border border-teal-500/40 px-2.5 py-1 rounded-lg text-xs flex items-center gap-1.5"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-rose-400 cursor-pointer text-xs"
                  >
                    ✕
                  </button>
                </span>
              ))}
              
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={customTag}
                  onChange={e => setCustomTag(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="+ Add Tag"
                  className="bg-slate-950 border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 w-24"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold rounded-xl text-xs shadow-lg shadow-teal-500/25 transition-all transform hover:scale-105 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Posting Review...' : '🚀 Post Traveler Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
