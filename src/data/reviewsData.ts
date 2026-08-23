import { UserReview, ReviewSummary, CrowdLevel } from '../types';

const LOCAL_STORAGE_REVIEWS_KEY = 'smarttour_user_reviews_v1';
const LOCAL_STORAGE_HELPFUL_KEY = 'smarttour_helpful_reviews_v1';

export const INITIAL_REVIEWS_DATA: Record<string, UserReview[]> = {
  'tirupati-balaji': [
    {
      id: 'rev-tiru-1',
      destinationId: 'tirupati-balaji',
      userName: 'Srinivas Raghavan',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      travelerType: 'family',
      rating: 5,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 5,
        accessibility: 4,
        valueForMoney: 5
      },
      crowdExperienced: 'high',
      visitMonth: 'August 2026',
      timeOfDay: 'Morning (07:00 AM)',
      title: 'Devine & serene early morning darshan! Follow the SmartTour crowd tips.',
      comment: 'We booked the online Special Entry (SED ₹300) slot for 7:30 AM as recommended by SmartTour AI. The queue management was smooth. The laddoo prasadam distribution was remarkably efficient. Magnificent temple architecture!',
      proTip: 'Drop footwear at Counter 2 before entering queue complex. Carry warm socks in winter mornings.',
      tags: ['Online Token', 'Laddoo Prasadam', 'Family Friendly'],
      photos: [
        'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?w=500&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1626014303757-646654854589?w=500&auto=format&fit=crop&q=80'
      ],
      helpfulCount: 42,
      isVerified: true,
      createdAt: '2026-08-15T09:30:00Z'
    },
    {
      id: 'rev-tiru-2',
      destinationId: 'tirupati-balaji',
      userName: 'Aanya Sharma',
      userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      travelerType: 'couple',
      rating: 4,
      subRatings: {
        crowdAccuracy: 4,
        cleanliness: 5,
        accessibility: 4,
        valueForMoney: 4
      },
      crowdExperienced: 'moderate',
      visitMonth: 'July 2026',
      timeOfDay: 'Evening (06:30 PM)',
      title: 'Stunning nighttime illumination and tranquil atmosphere',
      comment: 'The golden vimana looks breathtaking when illuminated at twilight. Avoided the afternoon peak rush between 11 AM - 3 PM. Used the free battery shuttle to reach the guest cottages.',
      proTip: 'Book accommodation on Tirumala hilltop at least 60 days in advance via TTD portal.',
      tags: ['Night View', 'Battery Shuttle', 'Quick Entry'],
      helpfulCount: 29,
      isVerified: true,
      createdAt: '2026-07-28T18:45:00Z'
    },
    {
      id: 'rev-tiru-3',
      destinationId: 'tirupati-balaji',
      userName: 'Vikram Joshi',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      travelerType: 'solo',
      rating: 5,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 4,
        accessibility: 5,
        valueForMoney: 5
      },
      crowdExperienced: 'low',
      visitMonth: 'June 2026',
      timeOfDay: 'Dawn (05:15 AM)',
      title: 'Trek up Alipiri footpath was spiritual and energizing!',
      comment: 'Walked the 3,550 steps of Alipiri Mettu starting at 4:30 AM. Plenty of drinking water stations, covered sheds, and medical booths along the way. Reached the top in under 3.5 hours.',
      proTip: 'Luggage transfer service from Alipiri base to hill summit is free and extremely reliable.',
      tags: ['Alipiri Trek', 'Footpath Darshan', 'Spiritual Journey'],
      helpfulCount: 18,
      isVerified: true,
      createdAt: '2026-06-12T08:00:00Z'
    }
  ],
  'goa-baga-beach': [
    {
      id: 'rev-baga-1',
      destinationId: 'goa-baga-beach',
      userName: 'Rohan Mehta',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      travelerType: 'friends',
      rating: 4,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 4,
        accessibility: 4,
        valueForMoney: 4
      },
      crowdExperienced: 'high',
      visitMonth: 'August 2026',
      timeOfDay: 'Sunset (05:45 PM)',
      title: 'Vibrant nightlife and water sports, but heavy crowd by sunset',
      comment: 'Parasailing and jet ski operators were well trained and safe. Brittos cafe served great seafood. The crowd heats up after 5 PM, so morning hours are much calmer.',
      proTip: 'If looking for quiet sands, walk 10 mins north towards Calangute creek or switch to Morjim.',
      tags: ['Water Sports', 'Beach Shacks', 'Vibrant Sunset'],
      photos: [
        'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&auto=format&fit=crop&q=80'
      ],
      helpfulCount: 35,
      isVerified: true,
      createdAt: '2026-08-10T19:20:00Z'
    },
    {
      id: 'rev-baga-2',
      destinationId: 'goa-baga-beach',
      userName: 'Elena Rostova',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      travelerType: 'solo',
      rating: 5,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 4,
        accessibility: 5,
        valueForMoney: 5
      },
      crowdExperienced: 'low',
      visitMonth: 'July 2026',
      timeOfDay: 'Sunrise (06:30 AM)',
      title: 'Magical early morning running along the shore!',
      comment: 'Complete contrast to the night rush. At 6:30 AM, there were only yoga practitioners and fishermen. Clean sea breeze and gentle waves.',
      proTip: 'Rent an e-scooter early to easily park near Tito’s lane without paying premium auto fares.',
      tags: ['Sunrise Run', 'Yoga by the Sea', 'Peaceful Morning'],
      helpfulCount: 22,
      isVerified: true,
      createdAt: '2026-07-22T07:15:00Z'
    }
  ],
  'hampi-ruins': [
    {
      id: 'rev-hampi-1',
      destinationId: 'hampi-ruins',
      userName: 'Aditi Deshmukh',
      userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      travelerType: 'photographer',
      rating: 5,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 5,
        accessibility: 4,
        valueForMoney: 5
      },
      crowdExperienced: 'low',
      visitMonth: 'August 2026',
      timeOfDay: 'Sunrise (06:00 AM)',
      title: 'Unreal bouldered landscapes and timeless Vijaynagara monuments',
      comment: 'Watching the dawn light illuminate the Stone Chariot at Vijaya Vittala Temple and the Tungabhadra river from Matanga Hill was pure poetry. The audio guide is top notch.',
      proTip: 'Hire a bicycle or electric cart inside the Vittala complex to save energy under the afternoon sun.',
      tags: ['Photography', 'UNESCO Heritage', 'Stone Chariot'],
      photos: [
        'https://images.unsplash.com/photo-1600100397608-f010e08e1f57?w=500&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=500&auto=format&fit=crop&q=80'
      ],
      helpfulCount: 54,
      isVerified: true,
      createdAt: '2026-08-04T10:15:00Z'
    }
  ]
};

// Generates dynamic realistic reviews for any destination
export function generateDefaultReviews(destId: string, destName: string, category: string): UserReview[] {
  const isTemple = category.includes('Temple');
  const isBeach = category.includes('Beach');
  const isHill = category.includes('Hill');

  return [
    {
      id: `rev-${destId}-def1`,
      destinationId: destId,
      userName: 'Pooja Kulkarni',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      travelerType: 'couple',
      rating: 5,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 5,
        accessibility: 4,
        valueForMoney: 5
      },
      crowdExperienced: 'low',
      visitMonth: 'August 2026',
      timeOfDay: 'Morning (07:30 AM)',
      title: `Truly magical experience visiting ${destName}!`,
      comment: `We followed the SmartTour AI time recommendations and visited early. The atmosphere was breathtaking with crystal clear views, unhurried walkways, and helpful staff. Highly recommended!`,
      proTip: isTemple ? 'Dress conservatively and use the electronic token lane to bypass main queue.' : isBeach ? 'Carry reef-safe sunscreen and visit before 10 AM for pristine waters.' : 'Carry a light fleece jacket as breezes get chilly near viewpoints.',
      tags: ['Peaceful Visit', 'Scenic Vistas', 'Great Hospitality'],
      helpfulCount: 19,
      isVerified: true,
      createdAt: '2026-08-18T11:00:00Z'
    },
    {
      id: `rev-${destId}-def2`,
      destinationId: destId,
      userName: 'Arjun Nambiar',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      travelerType: 'family',
      rating: 4,
      subRatings: {
        crowdAccuracy: 4,
        cleanliness: 4,
        accessibility: 4,
        valueForMoney: 5
      },
      crowdExperienced: 'moderate',
      visitMonth: 'July 2026',
      timeOfDay: 'Afternoon (02:00 PM)',
      title: 'Well-organized amenities, good parking and accessible paths',
      comment: `Visited with elderly parents and children. Clean restrooms, wheelchair-friendly access ramps, and tasty local snacks available nearby. Crowd was manageable despite weekend rush.`,
      proTip: 'Park at the designated upper tier lot for shorter walking distance.',
      tags: ['Family Friendly', 'Clean Restrooms', 'Accessible Ramps'],
      helpfulCount: 14,
      isVerified: true,
      createdAt: '2026-07-29T14:30:00Z'
    },
    {
      id: `rev-${destId}-def3`,
      destinationId: destId,
      userName: 'Devansh Roy',
      userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      travelerType: 'solo',
      rating: 5,
      subRatings: {
        crowdAccuracy: 5,
        cleanliness: 4,
        accessibility: 5,
        valueForMoney: 5
      },
      crowdExperienced: 'low',
      visitMonth: 'July 2026',
      timeOfDay: 'Sunrise (06:15 AM)',
      title: 'Top notch photo opportunities and tranquil ambience',
      comment: `Spectacular spot for photography and quiet reflection. Local guides provide fascinating historical background without being pushy.`,
      proTip: 'Wide-angle lens is fantastic for the expansive panorama.',
      tags: ['Photography', 'Heritage', 'Solo Travel'],
      helpfulCount: 11,
      isVerified: true,
      createdAt: '2026-07-15T09:00:00Z'
    }
  ];
}

// Load all reviews from LocalStorage + seed data
export function getDestinationReviews(destId: string, destName?: string, category?: string): UserReview[] {
  let storedMap: Record<string, UserReview[]> = {};
  
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY);
      if (raw) {
        storedMap = JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to parse local stored reviews', e);
    }
  }

  const hardcoded = INITIAL_REVIEWS_DATA[destId] || generateDefaultReviews(destId, destName || 'Destination', category || 'Sightseeing');
  const userAdded = storedMap[destId] || [];

  // Combine user-added (top priority) + seed reviews
  const allReviews = [...userAdded, ...hardcoded];
  
  // Apply locally marked helpful counts
  if (typeof window !== 'undefined') {
    try {
      const helpfulData = localStorage.getItem(LOCAL_STORAGE_HELPFUL_KEY);
      if (helpfulData) {
        const likedIds: Record<string, boolean> = JSON.parse(helpfulData);
        return allReviews.map(r => {
          if (likedIds[r.id]) {
            return { ...r, helpfulCount: r.helpfulCount + 1 };
          }
          return r;
        });
      }
    } catch (e) {
      // Ignore
    }
  }

  return allReviews;
}

// Save a new simulated user review
export function addDestinationReview(
  newReviewData: Omit<UserReview, 'id' | 'createdAt' | 'helpfulCount' | 'isVerified'>
): UserReview {
  const newReview: UserReview = {
    ...newReviewData,
    id: `rev-user-${Date.now()}`,
    createdAt: new Date().toISOString(),
    helpfulCount: 0,
    isVerified: true,
    isUserCreated: true
  };

  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY);
      const storedMap: Record<string, UserReview[]> = raw ? JSON.parse(raw) : {};
      const list = storedMap[newReview.destinationId] || [];
      storedMap[newReview.destinationId] = [newReview, ...list];
      localStorage.setItem(LOCAL_STORAGE_REVIEWS_KEY, JSON.stringify(storedMap));
    } catch (e) {
      console.error('Failed to save review to localStorage', e);
    }
  }

  return newReview;
}

// Toggle helpful mark for a review
export function toggleReviewHelpful(reviewId: string): { isHelpful: boolean } {
  if (typeof window === 'undefined') return { isHelpful: false };

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_HELPFUL_KEY);
    const map: Record<string, boolean> = raw ? JSON.parse(raw) : {};
    const currentlyLiked = !!map[reviewId];

    if (currentlyLiked) {
      delete map[reviewId];
    } else {
      map[reviewId] = true;
    }

    localStorage.setItem(LOCAL_STORAGE_HELPFUL_KEY, JSON.stringify(map));
    return { isHelpful: !currentlyLiked };
  } catch (e) {
    return { isHelpful: false };
  }
}

// Check if review is marked helpful by current client
export function isReviewHelpfulByMe(reviewId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_HELPFUL_KEY);
    const map: Record<string, boolean> = raw ? JSON.parse(raw) : {};
    return !!map[reviewId];
  } catch {
    return false;
  }
}

// Compute aggregate metrics from reviews list
export function calculateReviewSummary(reviews: UserReview[]): ReviewSummary {
  if (!reviews || reviews.length === 0) {
    return {
      averageRating: 5.0,
      totalReviews: 0,
      distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      subScores: {
        crowdAccuracy: 5.0,
        cleanliness: 5.0,
        accessibility: 5.0,
        valueForMoney: 5.0
      },
      crowdReport: { lowCount: 0, moderateCount: 0, highCount: 0 }
    };
  }

  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let ratingSum = 0;
  let crowdAccSum = 0;
  let cleanlinessSum = 0;
  let accessSum = 0;
  let valueSum = 0;
  let subCount = 0;

  let lowCount = 0;
  let moderateCount = 0;
  let highCount = 0;

  for (const r of reviews) {
    ratingSum += r.rating;
    const rounded = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[rounded] = (distribution[rounded] || 0) + 1;

    if (r.subRatings) {
      crowdAccSum += r.subRatings.crowdAccuracy || r.rating;
      cleanlinessSum += r.subRatings.cleanliness || r.rating;
      accessSum += r.subRatings.accessibility || r.rating;
      valueSum += r.subRatings.valueForMoney || r.rating;
      subCount++;
    }

    if (r.crowdExperienced === 'low') lowCount++;
    else if (r.crowdExperienced === 'moderate') moderateCount++;
    else if (r.crowdExperienced === 'high') highCount++;
  }

  const total = reviews.length;
  const avg = Number((ratingSum / total).toFixed(1));
  const denom = subCount > 0 ? subCount : total;

  return {
    averageRating: avg,
    totalReviews: total,
    distribution,
    subScores: {
      crowdAccuracy: Number((crowdAccSum / denom).toFixed(1)) || avg,
      cleanliness: Number((cleanlinessSum / denom).toFixed(1)) || avg,
      accessibility: Number((accessSum / denom).toFixed(1)) || avg,
      valueForMoney: Number((valueSum / denom).toFixed(1)) || avg
    },
    crowdReport: {
      lowCount,
      moderateCount,
      highCount
    }
  };
}
