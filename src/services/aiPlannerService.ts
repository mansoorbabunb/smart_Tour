import { TripPlannerInput, Itinerary, DayPlan, DayActivity } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';

/**
 * Intelligent AI Trip Planner service that constructs rich personalized itineraries
 * with crowd-optimized visiting schedules, budget breakdowns, and transport guidance.
 */
export async function generateAITripItinerary(input: TripPlannerInput): Promise<Itinerary> {
  // Simulate intelligent generation latency
  await new Promise(resolve => setTimeout(resolve, 1400));

  // Find matching primary destination or default
  const destMatch = DESTINATIONS_DATA.find(
    d => d.name.toLowerCase().includes(input.destination.toLowerCase()) ||
         d.city.toLowerCase().includes(input.destination.toLowerCase()) ||
         input.destination.toLowerCase().includes(d.city.toLowerCase())
  ) || DESTINATIONS_DATA[0];

  const travelDays = Math.max(1, Math.min(7, input.travelDays || 3));
  const travelers = Math.max(1, input.travelersCount || 2);

  // Calculate budget factors
  let baseCostPerDayPerPerson = 2200;
  if (input.budget === 'luxury') baseCostPerDayPerPerson = 7500;
  else if (input.budget === 'moderate') baseCostPerDayPerPerson = 3800;

  const totalEstimatedBudget = Math.round(baseCostPerDayPerPerson * travelDays * travelers);
  const budgetBreakdown = {
    accommodation: Math.round(totalEstimatedBudget * 0.40),
    foodAndDining: Math.round(totalEstimatedBudget * 0.25),
    activitiesAndEntry: Math.round(totalEstimatedBudget * 0.15),
    transport: Math.round(totalEstimatedBudget * 0.15),
    buffer: Math.round(totalEstimatedBudget * 0.05)
  };

  // Find nearby or related attractions for itinerary days
  const relatedPlaces = DESTINATIONS_DATA.filter(
    d => d.city === destMatch.city || d.state === destMatch.state || d.category === destMatch.category
  );

  const days: DayPlan[] = [];

  for (let i = 1; i <= travelDays; i++) {
    const dayTheme = i === 1
      ? `Arrival & ${destMatch.name} Highlights`
      : i === travelDays
      ? `Scenic Leisure & Local Heritage Souvenirs`
      : `Deep Exploration & Crowd-Free Hidden Gems`;

    const activities: DayActivity[] = [];

    if (i === 1) {
      activities.push({
        id: `act-${i}-1`,
        timeSlot: '08:00 AM - 09:30 AM',
        title: `Departure from ${input.startingLocation} & Arrival`,
        type: 'travel',
        description: `Travel via ${input.preferredTransport} to ${destMatch.city}. Smooth morning check-in.`,
        location: destMatch.city,
        estimatedCost: Math.round(budgetBreakdown.transport / travelDays),
        icon: '🚗'
      });

      activities.push({
        id: `act-${i}-2`,
        timeSlot: '10:00 AM - 01:00 PM',
        destinationId: destMatch.id,
        title: `Prime Exploration: ${destMatch.name}`,
        type: 'attraction',
        description: `Explore the core architecture and major viewpoints. Visit early to bypass peak afternoon queues.`,
        location: destMatch.name,
        estimatedCost: 300 * travelers,
        crowdLevel: destMatch.currentCrowdLevel,
        crowdNote: 'SmartTour Tip: Less crowd observed before 11:30 AM.',
        icon: '✨'
      });

      const rest = destMatch.restaurants[0] || { name: 'Local Authentic Diner', specialty: 'Regional Thali' };
      activities.push({
        id: `act-${i}-3`,
        timeSlot: '01:15 PM - 02:30 PM',
        title: `Authentic Lunch at ${rest.name}`,
        type: 'food',
        description: `Delight in signature ${rest.specialty}. Rest during peak afternoon sun.`,
        location: destMatch.city,
        estimatedCost: Math.round(budgetBreakdown.foodAndDining / (travelDays * 2)),
        icon: '🍛'
      });

      activities.push({
        id: `act-${i}-4`,
        timeSlot: '04:00 PM - 06:30 PM',
        title: `Sunset Stroll & Culture Walk`,
        type: 'leisure',
        description: `Relaxing twilight walk through vibrant local lanes and scenic overlooks.`,
        location: `${destMatch.city} Vista Point`,
        estimatedCost: 150 * travelers,
        crowdLevel: 'low',
        icon: '🌅'
      });
    } else if (i === 2) {
      const altPlace = relatedPlaces.find(p => p.id !== destMatch.id) || DESTINATIONS_DATA[1];
      activities.push({
        id: `act-${i}-1`,
        timeSlot: '06:30 AM - 08:30 AM',
        title: `Golden Hour Nature & Sunrise Photography`,
        type: 'attraction',
        description: `Enjoy crisp mountain air and golden morning hues with virtually zero crowds.`,
        location: destMatch.city,
        estimatedCost: 100 * travelers,
        crowdLevel: 'low',
        crowdNote: 'Peak hours start after 11:00 AM. Golden hour is serene.',
        icon: '📷'
      });

      activities.push({
        id: `act-${i}-2`,
        timeSlot: '09:30 AM - 12:30 PM',
        destinationId: altPlace.id,
        title: `Crowd Escape Visit: ${altPlace.name}`,
        type: 'attraction',
        description: altPlace.description,
        location: altPlace.name,
        estimatedCost: 250 * travelers,
        crowdLevel: altPlace.currentCrowdLevel,
        crowdNote: 'Recommended by AI Crowd Escape algorithm.',
        icon: '🛡️'
      });

      activities.push({
        id: `act-${i}-3`,
        timeSlot: '01:00 PM - 03:00 PM',
        title: `Heritage Dining & Tea Tasting`,
        type: 'food',
        description: `Experience authentic local delicacies and artisanal beverages.`,
        location: altPlace.city,
        estimatedCost: Math.round(budgetBreakdown.foodAndDining / (travelDays * 2)),
        icon: '☕'
      });

      activities.push({
        id: `act-${i}-4`,
        timeSlot: '04:30 PM - 07:30 PM',
        title: `Evening Bazaar & Handicrafts Shopping`,
        type: 'leisure',
        description: `Explore GI-tagged local crafts, spices, and unique souvenirs.`,
        location: `${destMatch.city} Heritage Market`,
        estimatedCost: 500 * travelers,
        icon: '🛍️'
      });
    } else {
      activities.push({
        id: `act-${i}-1`,
        timeSlot: '08:30 AM - 11:30 AM',
        title: `Scenic Trails & Hidden Oasis`,
        type: 'attraction',
        description: `Off-the-beaten-track nature walk and historical pavilion with peaceful atmosphere.`,
        location: destMatch.city,
        estimatedCost: 150 * travelers,
        crowdLevel: 'low',
        icon: '🌿'
      });

      activities.push({
        id: `act-${i}-2`,
        timeSlot: '12:00 PM - 02:00 PM',
        title: `Farewell Feast & Culinary Specialty`,
        type: 'food',
        description: `Savor the region's finest recipes before checkout.`,
        location: destMatch.city,
        estimatedCost: Math.round(budgetBreakdown.foodAndDining / (travelDays * 2)),
        icon: '🍽️'
      });

      activities.push({
        id: `act-${i}-3`,
        timeSlot: '03:30 PM - 06:00 PM',
        title: `Safe Journey Back to ${input.startingLocation}`,
        type: 'travel',
        description: `Board your ${input.preferredTransport} with unforgettable memories and smart crowd savings!`,
        location: input.startingLocation,
        estimatedCost: Math.round(budgetBreakdown.transport / travelDays),
        icon: '✈️'
      });
    }

    days.push({
      dayNumber: i,
      dateStr: `Day ${i}`,
      theme: dayTheme,
      morningSummary: `Optimized to avoid midday heat and peak tour bus queues.`,
      activities,
      suggestedHotel: destMatch.hotels[0],
      dayBudget: Math.round(totalEstimatedBudget / travelDays)
    });
  }

  const crowdAvoidanceStrategies = [
    `Visit ${destMatch.name} during recommended slot: ${destMatch.lessCrowdedTimings}`,
    'Pre-book early entry tokens online to skip on-site ticket counter lines',
    'Switch to suggested alternate spots during 11:30 AM - 3:30 PM rush hours',
    'Utilize designated electric shuttle routes to bypass parking bottlenecks'
  ];

  return {
    id: `trip-${Date.now()}`,
    title: `${travelDays}-Day Smart Explorer: ${destMatch.name}`,
    destination: destMatch.name,
    startingLocation: input.startingLocation,
    startDate: input.travelDates || 'Upcoming Weekend',
    endDate: `+${travelDays} Days`,
    travelDays,
    travelersCount: travelers,
    travelerType: input.travelerType,
    budgetLevel: input.budget,
    totalEstimatedBudget,
    budgetBreakdown,
    interests: input.interests.length > 0 ? input.interests : ['Heritage', 'Nature', 'Photography'],
    preferredTransport: input.preferredTransport,
    accommodationPreference: input.accommodationPreference,
    days,
    crowdAvoidanceStrategies,
    createdAt: new Date().toISOString(),
    coverImage: destMatch.heroImage
  };
}
