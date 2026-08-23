import { Destination, CrowdLevel, AlternativePlace } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';

export interface CrowdAnalysisResult {
  destination: Destination;
  calculatedCrowdScore: number;
  calculatedCrowdLevel: CrowdLevel;
  isOvercrowded: boolean;
  statusMessage: string;
  recommendedTime: string;
  alternatives: AlternativePlace[];
  hourlyTimeline: { hour: number; label: string; score: number; level: CrowdLevel; isCurrentHour: boolean }[];
}

/**
 * Calculates dynamic crowd statistics based on the selected hour or simulation time
 */
export function calculateDynamicCrowd(destination: Destination, targetHour: number = new Date().getHours()): {
  score: number;
  level: CrowdLevel;
} {
  // Find matching hourly data or interpolate
  const matching = destination.hourlyCrowd.find(h => h.hour === targetHour);
  let baseScore = matching ? matching.percentage : destination.currentCrowdScore;

  // Modulate based on typical tourist cycles
  if (targetHour >= 11 && targetHour <= 17) {
    baseScore = Math.min(98, baseScore + 6);
  } else if (targetHour >= 22 || targetHour <= 6) {
    baseScore = Math.max(12, baseScore - 18);
  }

  let level: CrowdLevel = 'low';
  if (baseScore >= 70) {
    level = 'high';
  } else if (baseScore >= 40) {
    level = 'moderate';
  }

  return { score: baseScore, level };
}

/**
 * Generates smart crowd escape recommendations and alternative attractions
 */
export function analyzeDestinationCrowd(
  destinationId: string,
  simulatedHour: number = 14 // Default to afternoon peak for demo
): CrowdAnalysisResult | null {
  const dest = DESTINATIONS_DATA.find(d => d.id === destinationId);
  if (!dest) return null;

  const { score, level } = calculateDynamicCrowd(dest, simulatedHour);
  const isOvercrowded = score >= 70 || level === 'high';

  // Build alternatives
  const alternatives: AlternativePlace[] = [];

  // Look for predefined alternative IDs first
  if (dest.alternativeIds && dest.alternativeIds.length > 0) {
    for (const altId of dest.alternativeIds) {
      const altDest = DESTINATIONS_DATA.find(d => d.id === altId);
      if (altDest && altDest.id !== dest.id) {
        // Calculate rough distance
        const distKm = Math.round(
          Math.sqrt(
            Math.pow((altDest.lat - dest.lat) * 111, 2) +
            Math.pow((altDest.lng - dest.lng) * 111 * Math.cos(dest.lat * (Math.PI / 180)), 2)
          ) || 12
        );
        const travelMins = Math.max(15, Math.round(distKm * 2.2));

        let reason = `Tranquil ${altDest.category.toLowerCase()} alternative with ${100 - altDest.currentCrowdScore}% less footfall right now.`;
        if (dest.id === 'tirumala-temple' && altDest.id === 'srivari-museum') {
          reason = 'Located on Tirumala hilltop itself with zero darshan queue and AC museum galleries.';
        } else if (dest.id === 'tirumala-temple' && altDest.id === 'talakona-waterfalls') {
          reason = 'Breathtaking 270ft waterfall inside national park with scenic canopy walks.';
        } else if (dest.id === 'baga-beach-goa' && altDest.id === 'palolem-beach-goa') {
          reason = 'Crescent turquoise bay in South Goa with calm dolphin swimming waters and serene shacks.';
        } else if (dest.id === 'charminar-hyderabad' && altDest.id === 'chowmahalla-palace') {
          reason = 'Just 1 km away! Royal palace courtyard with peaceful vintage car galleries and grand chandeliers.';
        }

        alternatives.push({
          destinationId: altDest.id,
          name: altDest.name,
          reason,
          crowdLevel: altDest.currentCrowdLevel,
          crowdPercentage: altDest.currentCrowdScore,
          distanceKm: distKm,
          travelTimeMins: travelMins,
          image: altDest.heroImage,
          highlights: altDest.tags.slice(0, 3)
        });
      }
    }
  }

  // If no explicit alternatives, find nearby low/moderate crowd destinations
  if (alternatives.length === 0) {
    const candidatePlaces = DESTINATIONS_DATA.filter(
      d => d.id !== dest.id && (d.currentCrowdLevel === 'low' || d.currentCrowdLevel === 'moderate')
    ).slice(0, 3);

    for (const altDest of candidatePlaces) {
      alternatives.push({
        destinationId: altDest.id,
        name: altDest.name,
        reason: `Lesser crowded ${altDest.category} with rating ${altDest.rating}★ and easy access.`,
        crowdLevel: altDest.currentCrowdLevel,
        crowdPercentage: altDest.currentCrowdScore,
        distanceKm: 25,
        travelTimeMins: 45,
        image: altDest.heroImage,
        highlights: altDest.tags.slice(0, 3)
      });
    }
  }

  // Generate hourly timeline
  const hourlyTimeline = [6, 8, 10, 12, 14, 16, 18, 20, 22].map(hour => {
    const { score: hScore, level: hLevel } = calculateDynamicCrowd(dest, hour);
    const period = hour >= 12 ? (hour === 12 ? '12 PM' : `${hour - 12} PM`) : `${hour} AM`;
    return {
      hour,
      label: period,
      score: hScore,
      level: hLevel,
      isCurrentHour: hour === simulatedHour
    };
  });

  let statusMessage = '';
  if (isOvercrowded) {
    statusMessage = `This destination is currently highly crowded (${score}% capacity). We recommend visiting at ${dest.lessCrowdedTimings.split('&')[0].trim()} or exploring these nearby alternatives to save up to 3 hours of wait time.`;
  } else if (level === 'moderate') {
    statusMessage = `Moderate crowd flow (${score}%). Moving smoothly with moderate waiting times at ticket booths. Ideal to visit now!`;
  } else {
    statusMessage = `🟢 Great time to visit! Low crowd levels (${score}%) with minimal waiting and peaceful sightseeing conditions.`;
  }

  return {
    destination: dest,
    calculatedCrowdScore: score,
    calculatedCrowdLevel: level,
    isOvercrowded,
    statusMessage,
    recommendedTime: dest.lessCrowdedTimings,
    alternatives,
    hourlyTimeline
  };
}
