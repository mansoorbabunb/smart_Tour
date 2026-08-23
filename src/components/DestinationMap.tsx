import React, { useState, useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import { Destination, AlternativePlace } from '../types';
import { DESTINATIONS_DATA, CATEGORIES } from '../data/destinationsData';
import { useApp } from '../context/AppContext';

interface DestinationMapProps {
  selectedDest?: Destination;
  showAlternatives?: boolean;
  highlightedDestinationId?: string;
  nearbyAlternatives?: AlternativePlace[];
  onSelectDestination?: (dest: Destination) => void;
  onSelectAlternative?: (altId: string) => void;
  heightClass?: string;
  initialViewMode?: 'local' | 'national';
}

const REGION_BOUNDS: Record<string, { center: [number, number]; zoom: number; label: string; icon: string }> = {
  all: { center: [21.5937, 78.9629], zoom: 5, label: 'All India', icon: '🇮🇳' },
  south: { center: [13.0827, 77.5946], zoom: 7, label: 'South India', icon: '🌴' },
  north: { center: [30.0668, 77.0369], zoom: 7, label: 'North & Himalayas', icon: '🏔️' },
  west: { center: [18.922, 73.8567], zoom: 7, label: 'West Coast', icon: '🏖️' },
  east: { center: [24.5937, 86.9629], zoom: 7, label: 'East & Northeast', icon: '🌿' }
};

export const DestinationMap: React.FC<DestinationMapProps> = ({
  selectedDest,
  showAlternatives = true,
  highlightedDestinationId,
  nearbyAlternatives,
  onSelectDestination,
  onSelectAlternative,
  heightClass = 'h-96',
  initialViewMode = 'local'
}) => {
  const { navigateTo } = useApp();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapInstance = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const routesGroupRef = useRef<L.LayerGroup | null>(null);
  const heatCirclesGroupRef = useRef<L.LayerGroup | null>(null);
  const animMarkerRef = useRef<L.Marker | null>(null);
  const animTimerRef = useRef<any>(null);

  const [activePin, setActivePin] = useState<Destination | null>(selectedDest || null);
  const [mapFilter, setMapFilter] = useState<string>('All');
  const [viewScope, setViewScope] = useState<'local' | 'national'>(
    selectedDest ? 'local' : initialViewMode
  );
  const [tileLayerType, setTileLayerType] = useState<'dark' | 'satellite' | 'street'>('dark');
  const [showHeatmapAura, setShowHeatmapAura] = useState<boolean>(true);
  const [isSimulatingRoute, setIsSimulatingRoute] = useState<boolean>(false);
  const [simulationProgress, setSimulationProgress] = useState<number>(0);
  const [selectedHour, setSelectedHour] = useState<number>(() => {
    return new Date().getHours() || 11;
  });

  const currentActive = activePin || selectedDest || DESTINATIONS_DATA[0];

  useEffect(() => {
    if (selectedDest) {
      setActivePin(selectedDest);
    }
  }, [selectedDest]);

  // Calculate dynamic crowd multiplier based on selected scrubber hour (6 AM - 10 PM)
  const getHourCrowdScore = (baseScore: number, hour: number) => {
    // Peak hours: 10 AM to 2 PM and 5 PM to 7 PM
    let multiplier = 1.0;
    if (hour >= 5 && hour <= 7) multiplier = 0.35; // Early morning calm
    else if (hour >= 8 && hour <= 9) multiplier = 0.7;
    else if (hour >= 10 && hour <= 13) multiplier = 1.15; // Peak noon
    else if (hour >= 14 && hour <= 16) multiplier = 0.85; // Afternoon lull
    else if (hour >= 17 && hour <= 20) multiplier = 1.25; // Evening peak
    else multiplier = 0.45; // Night calm

    const computed = Math.round(baseScore * multiplier);
    return Math.min(99, Math.max(12, computed));
  };

  // Derive resolved nearby alternatives data
  const resolvedAlternatives = useMemo(() => {
    if (!currentActive) return [];

    if (nearbyAlternatives && nearbyAlternatives.length > 0) {
      return nearbyAlternatives.map((alt, index) => {
        const fullDest = DESTINATIONS_DATA.find(d => d.id === alt.destinationId);
        const dynamicCrowd = getHourCrowdScore(alt.crowdPercentage, selectedHour);
        return {
          id: alt.destinationId,
          name: alt.name,
          dest: fullDest || {
            ...currentActive,
            id: alt.destinationId,
            name: alt.name,
            currentCrowdLevel: alt.crowdLevel,
            currentCrowdScore: dynamicCrowd,
            category: fullDest?.category || currentActive.category,
            city: fullDest?.city || currentActive.city,
            state: fullDest?.state || currentActive.state,
            rating: fullDest?.rating || 4.6,
            lat: fullDest?.lat || currentActive.lat + (index === 0 ? 0.08 : index === 1 ? -0.07 : 0.05),
            lng: fullDest?.lng || currentActive.lng + (index === 0 ? 0.09 : index === 1 ? 0.08 : -0.09)
          },
          reason: alt.reason,
          distanceKm: alt.distanceKm,
          travelTimeMins: alt.travelTimeMins,
          crowdPercentage: dynamicCrowd,
          crowdLevel: dynamicCrowd >= 75 ? 'high' : dynamicCrowd >= 45 ? 'moderate' : 'low',
          image: alt.image,
          rankIndex: index + 1
        };
      });
    }

    if (currentActive.alternativeIds && currentActive.alternativeIds.length > 0) {
      return currentActive.alternativeIds
        .map((altId, index) => {
          const altDest = DESTINATIONS_DATA.find(d => d.id === altId);
          if (!altDest || altDest.id === currentActive.id) return null;

          const distKm = Math.max(
            4,
            Math.round(
              Math.sqrt(
                Math.pow((altDest.lat - currentActive.lat) * 111, 2) +
                  Math.pow((altDest.lng - currentActive.lng) * 111 * Math.cos(currentActive.lat * (Math.PI / 180)), 2)
              )
            ) || (index + 1) * 12
          );
          const travelMins = Math.max(15, Math.round(distKm * 2.1));
          const dynamicCrowd = getHourCrowdScore(altDest.currentCrowdScore, selectedHour);

          return {
            id: altDest.id,
            name: altDest.name,
            dest: altDest,
            reason: `Peaceful ${altDest.category} alternative with ${100 - dynamicCrowd}% less footfall.`,
            distanceKm: distKm,
            travelTimeMins: travelMins,
            crowdPercentage: dynamicCrowd,
            crowdLevel: (dynamicCrowd >= 75 ? 'high' : dynamicCrowd >= 45 ? 'moderate' : 'low') as any,
            image: altDest.heroImage,
            rankIndex: index + 1
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
    }

    return [];
  }, [currentActive, nearbyAlternatives, selectedHour]);

  // Filtered destinations for national view
  const visibleDestinations = useMemo(() => {
    if (mapFilter === 'All') return DESTINATIONS_DATA;
    return DESTINATIONS_DATA.filter(d => d.category === mapFilter);
  }, [mapFilter]);

  // Route Simulation logic
  const startRouteSimulation = (targetAltIndex = 0) => {
    if (!resolvedAlternatives[targetAltIndex] || !leafletMapInstance.current) return;
    const target = resolvedAlternatives[targetAltIndex];
    setIsSimulatingRoute(true);
    setSimulationProgress(0);

    const map = leafletMapInstance.current;
    if (animMarkerRef.current) {
      animMarkerRef.current.remove();
    }
    if (animTimerRef.current) {
      clearInterval(animTimerRef.current);
    }

    const startLat = currentActive.lat;
    const startLng = currentActive.lng;
    const endLat = target.dest.lat;
    const endLng = target.dest.lng;

    const carIconHtml = `
      <div style="background:#0f172a; border:2px solid #14b8a6; padding:3px 7px; border-radius:12px; font-size:11px; font-weight:bold; color:#2dd4bf; display:flex; align-items:center; gap:4px; box-shadow:0 0 14px rgba(20,184,166,0.6); transform:translate(-50%, -50%);">
        <span>🚗</span>
        <span>Detour in Progress</span>
      </div>
    `;
    const carIcon = L.divIcon({
      html: carIconHtml,
      className: 'sim-car-marker',
      iconSize: [0, 0]
    });

    const simMarker = L.marker([startLat, startLng], { icon: carIcon }).addTo(map);
    animMarkerRef.current = simMarker;

    let step = 0;
    const totalSteps = 60;
    animTimerRef.current = setInterval(() => {
      step++;
      const ratio = step / totalSteps;
      setSimulationProgress(Math.round(ratio * 100));

      const curLat = startLat + (endLat - startLat) * ratio;
      const curLng = startLng + (endLng - startLng) * ratio;
      simMarker.setLatLng([curLat, curLng]);

      if (step >= totalSteps) {
        clearInterval(animTimerRef.current);
        setTimeout(() => {
          setIsSimulatingRoute(false);
          simMarker.remove();
          animMarkerRef.current = null;
        }, 1500);
      }
    }, 50);
  };

  // Initialize and update Leaflet Map instance
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!leafletMapInstance.current) {
      const map = L.map(mapContainerRef.current, {
        center: [currentActive.lat, currentActive.lng],
        zoom: viewScope === 'local' ? 12 : 5,
        zoomControl: false,
        attributionControl: false
      });

      L.control.zoom({ position: 'topright' }).addTo(map);
      L.control
        .attribution({ position: 'bottomright', prefix: false })
        .addAttribution('&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>')
        .addTo(map);

      heatCirclesGroupRef.current = L.layerGroup().addTo(map);
      routesGroupRef.current = L.layerGroup().addTo(map);
      markersGroupRef.current = L.layerGroup().addTo(map);
      leafletMapInstance.current = map;
    }

    const map = leafletMapInstance.current;

    // Tile Layers update
    map.eachLayer(layer => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    let tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    if (tileLayerType === 'street') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    } else if (tileLayerType === 'satellite') {
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    }

    L.tileLayer(tileUrl, {
      maxZoom: 19,
      subdomains: 'abcd'
    }).addTo(map);

    // Refresh layer groups
    if (markersGroupRef.current && routesGroupRef.current && heatCirclesGroupRef.current) {
      markersGroupRef.current.clearLayers();
      routesGroupRef.current.clearLayers();
      heatCirclesGroupRef.current.clearLayers();

      if (viewScope === 'local' && currentActive) {
        const activeCrowdScore = getHourCrowdScore(currentActive.currentCrowdScore, selectedHour);
        const isHigh = activeCrowdScore >= 70;

        // 1. Congestion Heat Aura Circle (Pulsing Radius Buffer)
        if (showHeatmapAura) {
          const auraColor = isHigh ? '#f43f5e' : activeCrowdScore >= 45 ? '#f59e0b' : '#10b981';
          const outerAura = L.circle([currentActive.lat, currentActive.lng], {
            radius: isHigh ? 6000 : 3500,
            color: auraColor,
            fillColor: auraColor,
            fillOpacity: 0.18,
            weight: 1.5,
            dashArray: '4, 6'
          });
          const innerCore = L.circle([currentActive.lat, currentActive.lng], {
            radius: isHigh ? 2500 : 1500,
            color: auraColor,
            fillColor: auraColor,
            fillOpacity: 0.35,
            weight: 2
          });
          heatCirclesGroupRef.current.addLayer(outerAura);
          heatCirclesGroupRef.current.addLayer(innerCore);
        }

        // 2. Escape Routes to Alternatives
        if (showAlternatives && resolvedAlternatives.length > 0) {
          resolvedAlternatives.forEach(alt => {
            const polyline = L.polyline(
              [
                [currentActive.lat, currentActive.lng],
                [alt.dest.lat, alt.dest.lng]
              ],
              {
                color: '#10b981',
                weight: 3.5,
                opacity: 0.85,
                dashArray: '6, 8'
              }
            );
            routesGroupRef.current?.addLayer(polyline);

            // Add tranquil aura around alternative spot
            if (showHeatmapAura) {
              const tranquilAura = L.circle([alt.dest.lat, alt.dest.lng], {
                radius: 2000,
                color: '#10b981',
                fillColor: '#10b981',
                fillOpacity: 0.2,
                weight: 1
              });
              heatCirclesGroupRef.current?.addLayer(tranquilAura);
            }
          });
        }

        // 3. Main Active Destination Marker
        const activeMarkerHtml = `
          <div style="display:flex; flex-direction:column; align-items:center; transform: translate(-50%, -100%); cursor:pointer;">
            <div style="background: rgba(15, 23, 42, 0.95); border: 2px solid ${isHigh ? '#f43f5e' : '#f59e0b'}; color: white; font-size: 11px; font-weight: bold; padding: 4px 9px; border-radius: 14px; white-space: nowrap; box-shadow: 0 4px 20px rgba(0,0,0,0.6); display: flex; align-items: center; gap: 5px; margin-bottom: 4px;">
              <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${isHigh ? '#f43f5e' : '#f59e0b'}; animation: pulse 1.5s infinite;"></span>
              <span>${currentActive.name}</span>
              <span style="background:${isHigh ? '#ef4444' : '#10b981'}; color:white; font-size:9px; font-weight:900; padding:1px 5px; border-radius:6px;">${activeCrowdScore}%</span>
            </div>
            <div style="width: 26px; height: 26px; border-radius: 50%; background: ${isHigh ? '#ef4444' : '#14b8a6'}; border: 3px solid white; box-shadow: 0 0 14px ${isHigh ? '#ef4444' : '#14b8a6'}; display:flex; align-items:center; justify-content:center; color:white; font-size:13px;">
              📍
            </div>
          </div>
        `;

        const activeIcon = L.divIcon({
          html: activeMarkerHtml,
          className: 'custom-active-marker',
          iconSize: [0, 0]
        });

        const activeMarker = L.marker([currentActive.lat, currentActive.lng], { icon: activeIcon });
        activeMarker.bindPopup(`
          <div style="max-width: 220px; font-family: system-ui; color: #0f172a;">
            <img src="${currentActive.heroImage}" style="width: 100%; height: 90px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;" />
            <div style="font-weight: bold; font-size: 12px;">${currentActive.name}</div>
            <div style="font-size: 10px; color: #64748b; margin-bottom: 4px;">📍 ${currentActive.city}, ${currentActive.state}</div>
            <div style="font-size: 10px; color: #334155; margin-bottom: 6px;">⭐ ${currentActive.rating} • ${activeCrowdScore}% Congestion</div>
            <div style="display:flex; gap:4px;">
              <button id="view-dest-btn" style="flex:1; background:#0d9488; color:white; border:none; padding:4px 6px; border-radius:6px; font-size:10px; font-weight:bold; cursor:pointer;">View Hub</button>
              <button id="sim-route-btn" style="flex:1; background:#f59e0b; color:#0f172a; border:none; padding:4px 6px; border-radius:6px; font-size:10px; font-weight:bold; cursor:pointer;">🚗 Detour</button>
            </div>
          </div>
        `);

        activeMarker.on('popupopen', () => {
          document.getElementById('view-dest-btn')?.addEventListener('click', () => {
            navigateTo('destination-details', { destinationId: currentActive.id });
          });
          document.getElementById('sim-route-btn')?.addEventListener('click', () => {
            startRouteSimulation(0);
          });
        });

        markersGroupRef.current.addLayer(activeMarker);

        // 4. Alternative Markers
        if (showAlternatives) {
          resolvedAlternatives.forEach((alt, idx) => {
            const altHtml = `
              <div style="display:flex; flex-direction:column; align-items:center; transform: translate(-50%, -100%); cursor:pointer;">
                <div style="background: rgba(6, 78, 59, 0.95); border: 1.5px solid #34d399; color: #a7f3d0; font-size: 10px; font-weight: bold; padding: 2px 8px; border-radius: 12px; white-space: nowrap; box-shadow: 0 4px 12px rgba(0,0,0,0.4); display: flex; align-items: center; gap: 4px; margin-bottom: 3px;">
                  <span>🌿 #${alt.rankIndex} ${alt.name}</span>
                  <span style="background:#10b981; color:#064e3b; font-size:9px; font-weight:900; padding:1px 4px; border-radius:4px;">${alt.crowdPercentage}% (Serene)</span>
                </div>
                <div style="width: 22px; height: 22px; border-radius: 50%; background: #10b981; border: 2.5px solid white; box-shadow: 0 0 10px #10b981; display:flex; align-items:center; justify-content:center; color:white; font-size:11px;">
                  ✓
                </div>
              </div>
            `;

            const altIcon = L.divIcon({
              html: altHtml,
              className: 'custom-alt-marker',
              iconSize: [0, 0]
            });

            const altMarker = L.marker([alt.dest.lat, alt.dest.lng], { icon: altIcon });
            altMarker.on('click', () => {
              if (onSelectAlternative) onSelectAlternative(alt.id);
            });
            altMarker.bindPopup(`
              <div style="max-width: 220px; font-family: system-ui; color: #0f172a;">
                <img src="${alt.image || alt.dest.heroImage}" style="width: 100%; height: 90px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;" />
                <div style="font-weight: bold; font-size: 12px; color: #065f46;">🌿 ${alt.name}</div>
                <div style="font-size: 10px; color: #64748b; margin-bottom: 4px;">🚗 ${alt.distanceKm} km • ${alt.travelTimeMins} mins away</div>
                <div style="font-size: 10px; color: #334155; margin-bottom: 6px;">${alt.reason}</div>
              </div>
            `);
            markersGroupRef.current?.addLayer(altMarker);
          });
        }

        // Auto Fit Bounds
        const points: L.LatLngTuple[] = [[currentActive.lat, currentActive.lng]];
        if (showAlternatives) {
          resolvedAlternatives.forEach(a => points.push([a.dest.lat, a.dest.lng]));
        }

        if (points.length > 1) {
          const bounds = L.latLngBounds(points);
          map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
        } else {
          map.setView([currentActive.lat, currentActive.lng], 12);
        }
      } else {
        // National View across India
        visibleDestinations.forEach(dest => {
          const dynScore = getHourCrowdScore(dest.currentCrowdScore, selectedHour);
          const isHigh = dynScore >= 70;
          const pinColor = isHigh ? '#ef4444' : dynScore >= 45 ? '#f59e0b' : '#10b981';

          if (showHeatmapAura && isHigh) {
            const aura = L.circle([dest.lat, dest.lng], {
              radius: 18000,
              color: pinColor,
              fillColor: pinColor,
              fillOpacity: 0.2,
              weight: 0
            });
            heatCirclesGroupRef.current?.addLayer(aura);
          }

          const markerHtml = `
            <div style="transform: translate(-50%, -50%); cursor:pointer;">
              <div style="width: 16px; height: 16px; border-radius: 50%; background: ${pinColor}; border: 2px solid white; box-shadow: 0 0 10px ${pinColor};"></div>
            </div>
          `;

          const pinIcon = L.divIcon({
            html: markerHtml,
            className: 'custom-national-marker',
            iconSize: [0, 0]
          });

          const nationalMarker = L.marker([dest.lat, dest.lng], { icon: pinIcon });
          nationalMarker.on('click', () => {
            setActivePin(dest);
            if (onSelectDestination) onSelectDestination(dest);
          });
          nationalMarker.bindPopup(`
            <div style="max-width: 200px; font-family: system-ui; color: #0f172a;">
              <div style="font-weight: bold; font-size: 12px;">${dest.name}</div>
              <div style="font-size: 10px; color: #64748b; margin-bottom: 4px;">📍 ${dest.city}, ${dest.state}</div>
              <div style="font-size: 10px; color: #334155;">⭐ ${dest.rating} • ${dynScore}% Footfall at ${selectedHour}:00</div>
            </div>
          `);
          markersGroupRef.current?.addLayer(nationalMarker);
        });

        map.setView([21.5937, 78.9629], 5);
      }
    }
  }, [
    currentActive,
    viewScope,
    tileLayerType,
    visibleDestinations,
    resolvedAlternatives,
    showAlternatives,
    showHeatmapAura,
    selectedHour,
    onSelectAlternative,
    onSelectDestination
  ]);

  const handleRegionJump = (regionKey: string) => {
    const config = REGION_BOUNDS[regionKey];
    if (config && leafletMapInstance.current) {
      setViewScope('national');
      leafletMapInstance.current.setView(config.center, config.zoom);
    }
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          if (leafletMapInstance.current) {
            leafletMapInstance.current.setView([pos.coords.latitude, pos.coords.longitude], 12);
          }
        },
        () => {
          // Fallback to center
          if (leafletMapInstance.current) {
            leafletMapInstance.current.setView([currentActive.lat, currentActive.lng], 12);
          }
        }
      );
    }
  };

  return (
    <div
      className={`relative w-full ${heightClass} rounded-3xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl flex flex-col`}
    >
      {/* Top Map Control Bar */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Scope Pill Toggle */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-2xl border border-white/20 shadow-xl pointer-events-auto">
          <button
            onClick={() => setViewScope('local')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewScope === 'local'
                ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/25'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>🎯</span>
            <span>Focus: {currentActive?.name?.split(' ')[0] || 'Destination'}</span>
          </button>

          <button
            onClick={() => setViewScope('national')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewScope === 'national'
                ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/25'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>🇮🇳</span>
            <span>All India Map</span>
          </button>
        </div>

        {/* Map Style & Layer Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Heatmap Layer Toggle */}
          <button
            onClick={() => setShowHeatmapAura(!showHeatmapAura)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
              showHeatmapAura
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-lg'
                : 'bg-slate-900/90 border-white/20 text-slate-400 hover:text-white'
            }`}
            title="Toggle Congestion Heatmap Aura"
          >
            <span>🔥</span>
            <span className="hidden sm:inline">Heatmap</span>
          </button>

          {/* Geo-locate */}
          <button
            onClick={handleLocateMe}
            className="p-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/20 text-teal-400 hover:text-teal-300 text-xs font-bold cursor-pointer shadow-lg"
            title="Find My Location"
          >
            🧭
          </button>

          {viewScope === 'national' && (
            <select
              value={mapFilter}
              onChange={e => setMapFilter(e.target.value)}
              className="bg-slate-900/90 backdrop-blur-md border border-white/20 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-teal-400 cursor-pointer shadow-lg"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.name}>
                  {c.icon} {c.name}
                </option>
              ))}
            </select>
          )}

          {/* Tile Layer Type */}
          <div className="flex items-center bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/20 p-0.5 shadow-lg">
            <button
              onClick={() => setTileLayerType('dark')}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                tileLayerType === 'dark' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              🌙 Dark
            </button>
            <button
              onClick={() => setTileLayerType('satellite')}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                tileLayerType === 'satellite' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              🛰️ Sat
            </button>
            <button
              onClick={() => setTileLayerType('street')}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                tileLayerType === 'street' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              🗺️ Map
            </button>
          </div>
        </div>
      </div>

      {/* Floating Interactive Time Scrubber (Top-Center) */}
      <div className="absolute top-14 left-3 right-3 z-[400] flex items-center justify-between pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20 shadow-2xl pointer-events-auto flex items-center gap-3">
          <span className="text-[11px] font-bold text-teal-300 whitespace-nowrap flex items-center gap-1">
            <span>⏰</span>
            <span>{selectedHour > 12 ? `${selectedHour - 12}:00 PM` : `${selectedHour}:00 AM`}</span>
          </span>

          <input
            type="range"
            min="6"
            max="21"
            value={selectedHour}
            onChange={e => setSelectedHour(Number(e.target.value))}
            className="w-24 sm:w-36 accent-teal-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />

          <span className="text-[10px] text-slate-400 hidden sm:inline font-mono">
            {selectedHour >= 10 && selectedHour <= 13
              ? '🔴 Peak Rush'
              : selectedHour >= 17 && selectedHour <= 19
              ? '🔴 Evening Rush'
              : '🟢 Low Congestion'}
          </span>
        </div>

        {/* Region Quick Zoom Chips (National Mode) */}
        {viewScope === 'national' && (
          <div className="hidden lg:flex items-center gap-1 bg-slate-900/90 backdrop-blur-md p-1 rounded-2xl border border-white/20 shadow-xl pointer-events-auto">
            {Object.entries(REGION_BOUNDS).map(([key, item]) => (
              <button
                key={key}
                onClick={() => handleRegionJump(key)}
                className="px-2 py-1 rounded-xl text-[10px] font-bold text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-all flex items-center gap-1"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Live Route Simulation Indicator Banner */}
      {isSimulatingRoute && (
        <div className="absolute top-28 left-1/2 -translate-x-1/2 z-[400] bg-slate-900/95 border border-teal-400 text-white px-4 py-2 rounded-2xl shadow-2xl flex items-center gap-3 pointer-events-none backdrop-blur-md animate-bounce">
          <span className="text-base animate-spin">🚗</span>
          <div>
            <div className="text-xs font-bold text-teal-300">Detour Route Simulation ({simulationProgress}%)</div>
            <div className="text-[10px] text-slate-400">Navigating to tranquil alternative destination...</div>
          </div>
        </div>
      )}

      {/* Leaflet Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-[10]" />

      {/* Bottom Floating Legend & External Google Maps Quick-Action */}
      <div className="absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/20 shadow-xl pointer-events-auto text-[11px]">
          <span className="flex items-center gap-1.5 text-rose-400 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shadow-sm animate-pulse" /> High Congestion
          </span>
          <span className="text-slate-500">•</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block shadow-sm" /> 🌿 Serene Alternative
          </span>
        </div>

        {currentActive && (
          <div className="flex items-center gap-2 pointer-events-auto">
            {resolvedAlternatives.length > 0 && viewScope === 'local' && (
              <button
                onClick={() => startRouteSimulation(0)}
                disabled={isSimulatingRoute}
                className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[11px] font-bold cursor-pointer transition-all shadow-lg flex items-center gap-1.5"
              >
                <span>🚗</span>
                <span>Simulate Detour</span>
              </button>
            )}

            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/20 shadow-xl text-[11px] text-slate-300 flex items-center gap-2">
              <span>📍 {currentActive.city}, {currentActive.state}</span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${currentActive.name} ${currentActive.city} ${currentActive.state}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-teal-400 hover:text-teal-300 font-bold ml-1 cursor-pointer bg-teal-500/10 px-2 py-0.5 rounded-lg border border-teal-500/30"
              >
                <span>Google Maps</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
