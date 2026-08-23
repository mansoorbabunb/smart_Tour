export interface RouteStop {
  stopNumber: number;
  name: string;
  location: string;
  type: 'hub' | 'attraction' | 'nature' | 'heritage' | 'food' | 'stay';
  crowdLevel: 'low' | 'moderate' | 'high';
  crowdScore: number;
  highlight: string;
  bestTimeOfDay: string;
  recommendedDuration: string;
  image: string;
  lat: number;
  lng: number;
  proTip?: string;
}

export interface FamousRoute {
  id: string;
  title: string;
  subtitle: string;
  region: 'North' | 'South' | 'West' | 'East' | 'Himalayas' | 'Central';
  distanceKm: number;
  idealDurationDays: number;
  bestSeason: string;
  startPoint: string;
  endPoint: string;
  tagline: string;
  coverImage: string;
  difficulty: 'Easy Scenic' | 'Moderate Highway' | 'Challenging Mountain' | 'Coastal Cruise';
  theme: 'Spiritual & Heritage' | 'Himalayan Mountain High' | 'Coastal & Beaches' | 'Tea & Backwaters' | 'Desert Royalty' | 'Forest & Wildlife';
  averageCrowdScore: number;
  crowdAvoidanceSecret: string;
  stops: RouteStop[];
  estimatedFuelBudgetINR: number;
  scenicRating: number;
  tags: string[];
}

export const FAMOUS_INDIA_ROUTES: FamousRoute[] = [
  {
    id: 'golden-triangle-express',
    title: 'The Great Golden Triangle',
    subtitle: 'Delhi → Agra → Jaipur Heritage Highway',
    region: 'North',
    distanceKm: 720,
    idealDurationDays: 4,
    bestSeason: 'October to March (Pleasant winter sunshine)',
    startPoint: 'New Delhi (India Gate)',
    endPoint: 'Jaipur (Amer Fort)',
    tagline: 'India’s most celebrated cultural odyssey connecting imperial Mughal marvels and Rajput palaces.',
    coverImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    difficulty: 'Easy Scenic',
    theme: 'Spiritual & Heritage',
    averageCrowdScore: 78,
    crowdAvoidanceSecret: 'Visit Taj Mahal at 05:45 AM sunrise from East Gate, and Amer Fort at 08:00 AM before tour buses arrive.',
    estimatedFuelBudgetINR: 6500,
    scenicRating: 4.9,
    tags: ['Taj Mahal', 'UNESCO', 'Expressways', 'Mughal Architecture', 'Royal Rajasthan'],
    stops: [
      {
        stopNumber: 1,
        name: 'Humayun’s Tomb & Qutub Minar',
        location: 'New Delhi',
        type: 'heritage',
        crowdLevel: 'moderate',
        crowdScore: 55,
        highlight: 'Magnificent Persian garden tombs & 73m world tallest brick minaret.',
        bestTimeOfDay: '07:30 AM - 09:30 AM',
        recommendedDuration: '2.5 hours',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80',
        lat: 28.5933,
        lng: 77.2507,
        proTip: 'Use Yamuna Expressway early morning to reach Agra in under 3.5 hours.'
      },
      {
        stopNumber: 2,
        name: 'Taj Mahal & Mehtab Bagh Sunset',
        location: 'Agra, Uttar Pradesh',
        type: 'hub',
        crowdLevel: 'high',
        crowdScore: 88,
        highlight: 'Ivory-white marble mausoleum on the south bank of the Yamuna River.',
        bestTimeOfDay: '05:45 AM Sunrise & 05:30 PM River View',
        recommendedDuration: '3 hours',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
        lat: 27.1751,
        lng: 78.0421,
        proTip: 'Cross over to Mehtab Bagh on opposite bank for peaceful crowd-free sunset photography.'
      },
      {
        stopNumber: 3,
        name: 'Fatehpur Sikri Royal Complex',
        location: 'Fatehpur Sikri, UP',
        type: 'heritage',
        crowdLevel: 'low',
        crowdScore: 35,
        highlight: 'Emperor Akbar’s red sandstone ghost city with the giant Buland Darwaza.',
        bestTimeOfDay: '11:00 AM - 01:30 PM',
        recommendedDuration: '2 hours',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
        lat: 27.0945,
        lng: 77.6677,
        proTip: 'Stop midway between Agra and Jaipur for quiet palace courtyard strolls.'
      },
      {
        stopNumber: 4,
        name: 'Hawa Mahal & Amer Fort',
        location: 'Jaipur, Rajasthan',
        type: 'heritage',
        crowdLevel: 'high',
        crowdScore: 82,
        highlight: 'Honeycomb Palace of Winds and grand hilltop fort overlooking Maota Lake.',
        bestTimeOfDay: '08:00 AM - 10:30 AM',
        recommendedDuration: '4 hours',
        image: 'https://images.unsplash.com/photo-1603288967990-252ca9baea74?auto=format&fit=crop&w=800&q=80',
        lat: 26.9855,
        lng: 75.8513,
        proTip: 'Drive up to Jaigarh Fort directly above Amer for breathtaking zero-crowd sunset views.'
      }
    ]
  },
  {
    id: 'manali-leh-highway',
    title: 'Manali to Leh Himalayan Odyssey',
    subtitle: 'NH3 Trans-Himalayan High Passes (Atal Tunnel → Rohtang → Pangong Tso)',
    region: 'Himalayas',
    distanceKm: 474,
    idealDurationDays: 5,
    bestSeason: 'June to September (Passes open & snow walls)',
    startPoint: 'Manali, Himachal Pradesh',
    endPoint: 'Leh (Pangong Lake), Ladakh',
    tagline: 'The ultimate bucket-list high altitude road trip traversing five of the world’s highest motorable passes.',
    coverImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    difficulty: 'Challenging Mountain',
    theme: 'Himalayan Mountain High',
    averageCrowdScore: 38,
    crowdAvoidanceSecret: 'Depart camps by 06:00 AM daily to avoid slow military convoys and tourist tempo travelers.',
    estimatedFuelBudgetINR: 8500,
    scenicRating: 5.0,
    tags: ['Himalayas', 'Atal Tunnel', 'High Altitude', 'Pangong Lake', 'Royal Enfield Trek'],
    stops: [
      {
        stopNumber: 1,
        name: 'Solang Valley & Atal Tunnel',
        location: 'Manali, Himachal Pradesh',
        type: 'nature',
        crowdLevel: 'high',
        crowdScore: 84,
        highlight: '9.02 km tunnel under Rohtang Pass connecting Kullu with barren Lahaul valley.',
        bestTimeOfDay: '06:30 AM - 08:30 AM',
        recommendedDuration: '2 hours',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
        lat: 32.3619,
        lng: 77.1664,
        proTip: 'Cross Atal Tunnel early to experience instant transition from green valleys to rugged alpine moonscapes.'
      },
      {
        stopNumber: 2,
        name: 'Keylong & Jispa Riverside Camps',
        location: 'Lahaul Valley, HP',
        type: 'stay',
        crowdLevel: 'low',
        crowdScore: 20,
        highlight: 'Glacial Bhaga river valley with starry night glamping at 10,500 feet.',
        bestTimeOfDay: 'Evening Stargazing',
        recommendedDuration: 'Overnight Halt',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        lat: 32.6393,
        lng: 77.1856,
        proTip: 'Essential acclimatization stop before attempting the 16,000+ ft passes next morning.'
      },
      {
        stopNumber: 3,
        name: 'Tanglang La (17,480 ft) & More Plains',
        location: 'Ladakh Border',
        type: 'nature',
        crowdLevel: 'low',
        crowdScore: 15,
        highlight: '40 km flat plateau surrounded by multi-hued mountain strata.',
        bestTimeOfDay: '11:00 AM - 01:00 PM',
        recommendedDuration: '1.5 hours',
        image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
        lat: 33.5066,
        lng: 77.7011,
        proTip: 'Keep hydration high and do not stay at the summit pass for more than 20 minutes.'
      },
      {
        stopNumber: 4,
        name: 'Pangong Tso & Thiksey Monastery',
        location: 'Leh, Ladakh',
        type: 'hub',
        crowdLevel: 'moderate',
        crowdScore: 48,
        highlight: 'World’s highest saltwater lake changing colors from turquoise to deep indigo.',
        bestTimeOfDay: 'Sunrise (05:30 AM)',
        recommendedDuration: 'Full Day',
        image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
        lat: 33.7595,
        lng: 78.6674,
        proTip: 'Visit Spangmik village on the shore at 6 AM for glass-like mountain reflections.'
      }
    ]
  },
  {
    id: 'kerala-tea-backwaters-trail',
    title: 'Kerala Emerald Spice & Backwaters Trail',
    subtitle: 'Kochi → Munnar Tea Slopes → Thekkady → Alleppey Houseboats',
    region: 'South',
    distanceKm: 380,
    idealDurationDays: 4,
    bestSeason: 'September to March (Post-monsoon freshness)',
    startPoint: 'Fort Kochi (Heritage Port)',
    endPoint: 'Alleppey (Vembanad Lake)',
    tagline: 'From colonial spice streets and misty green tea estates down to serene palm-fringed backwaters.',
    coverImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    difficulty: 'Easy Scenic',
    theme: 'Tea & Backwaters',
    averageCrowdScore: 52,
    crowdAvoidanceSecret: 'Book private backwater shikaras through narrow quiet canals in Kainakary instead of giant crowded boat jetties.',
    estimatedFuelBudgetINR: 3800,
    scenicRating: 4.9,
    tags: ['Gods Own Country', 'Munnar Tea', 'Alleppey Houseboats', 'Spice Plantations', 'Fort Kochi'],
    stops: [
      {
        stopNumber: 1,
        name: 'Fort Kochi & Chinese Fishing Nets',
        location: 'Kochi, Kerala',
        type: 'heritage',
        crowdLevel: 'moderate',
        crowdScore: 58,
        highlight: 'Centuries-old cantilevered fishing nets and Dutch-Portuguese art cafes.',
        bestTimeOfDay: '06:30 AM - 08:30 AM',
        recommendedDuration: '2.5 hours',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
        lat: 9.9656,
        lng: 76.2421,
        proTip: 'Walk Princess Street in early morning before tourist crowds wake up.'
      },
      {
        stopNumber: 2,
        name: 'Munnar Tea Estates & Lockhart Gap',
        location: 'Munnar, Idukki',
        type: 'nature',
        crowdLevel: 'moderate',
        crowdScore: 60,
        highlight: 'Miles of undulating manicured tea carpets covered in morning silver fog.',
        bestTimeOfDay: '06:00 AM - 09:30 AM',
        recommendedDuration: '1 Day',
        image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
        lat: 10.0889,
        lng: 77.0595,
        proTip: 'Take the Lockhart Gap bypass road for untouched panoramic viewpoints with zero tourist buses.'
      },
      {
        stopNumber: 3,
        name: 'Periyar Tiger Reserve & Spice Groves',
        location: 'Thekkady, Kerala',
        type: 'nature',
        crowdLevel: 'low',
        crowdScore: 32,
        highlight: 'Bamboo rafting and cardamom, pepper & clove plantation walks.',
        bestTimeOfDay: '07:00 AM - 10:00 AM',
        recommendedDuration: '3.5 hours',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        lat: 9.6031,
        lng: 77.1615,
        proTip: 'Book the dawn forest patrol walk for peaceful sightings of wild elephants and hornbills.'
      },
      {
        stopNumber: 4,
        name: 'Alleppey Backwaters & Marari Beach',
        location: 'Alappuzha, Kerala',
        type: 'hub',
        crowdLevel: 'moderate',
        crowdScore: 45,
        highlight: 'Slow cruising on kettuvallam houseboats through serene coconut groves.',
        bestTimeOfDay: '03:30 PM - 06:30 PM (Sunset over lake)',
        recommendedDuration: 'Overnight Cruise',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
        lat: 9.4981,
        lng: 76.3388,
        proTip: 'Head to secluded Marari Beach (14 km north) for crystal-clear crowd-free Arabian sea sunsets.'
      }
    ]
  },
  {
    id: 'konkan-coastal-highway',
    title: 'Konkan Coastal Marine Highway',
    subtitle: 'Mumbai → Alibaug → Ratnagiri → Sindhudurg Fort → South Goa',
    region: 'West',
    distanceKm: 590,
    idealDurationDays: 4,
    bestSeason: 'October to February (Cool sea breeze & mango orchards)',
    startPoint: 'Gateway of India (Mumbai)',
    endPoint: 'Palolem Beach (South Goa)',
    tagline: 'Drive along Arabian sea cliff edges, pristine virgin beaches, and sea forts on the coastal MSH-4.',
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    difficulty: 'Coastal Cruise',
    theme: 'Coastal & Beaches',
    averageCrowdScore: 35,
    crowdAvoidanceSecret: 'Skip crowded North Goa party strips (Baga/Calangute) and stay at Ganpatipule, Tarkarli, or Palolem.',
    estimatedFuelBudgetINR: 5200,
    scenicRating: 4.8,
    tags: ['Konkan', 'Arabian Sea', 'Sea Forts', 'Malvani Food', 'Goa Beaches'],
    stops: [
      {
        stopNumber: 1,
        name: 'Kashid & Murud-Janjira Sea Fort',
        location: 'Alibaug Coast, Maharashtra',
        type: 'heritage',
        crowdLevel: 'moderate',
        crowdScore: 42,
        highlight: 'Unconquered island fort surrounded entirely by ocean waves.',
        bestTimeOfDay: '08:00 AM - 11:00 AM',
        recommendedDuration: '2.5 hours',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        lat: 18.3006,
        lng: 72.9644,
        proTip: 'Take the sailboat ferry from Rajapuri jetty early morning before the tide peaks.'
      },
      {
        stopNumber: 2,
        name: 'Ganpatipule Beach & Cliff Drive',
        location: 'Ratnagiri, Maharashtra',
        type: 'nature',
        crowdLevel: 'low',
        crowdScore: 28,
        highlight: 'Curving white sand beaches bordered by Areca nut groves and coastal cliffs.',
        bestTimeOfDay: '04:00 PM - 06:30 PM',
        recommendedDuration: 'Half Day',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
        lat: 17.1472,
        lng: 73.2683,
        proTip: 'Drive the Aare-Ware coastal marine cliff road for the finest ocean viewpoints in India.'
      },
      {
        stopNumber: 3,
        name: 'Tarkarli & Sindhudurg Fort',
        location: 'Malvan, Maharashtra',
        type: 'nature',
        crowdLevel: 'low',
        crowdScore: 24,
        highlight: 'Transparent blue waters, scuba diving, and Chhatrapati Shivaji Maharaj’s sea citadel.',
        bestTimeOfDay: '07:30 AM - 10:30 AM',
        recommendedDuration: '3 hours',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        lat: 16.0422,
        lng: 73.4667,
        proTip: 'Savor authentic Malvani Surmai fish fry and Solkadhi at rustic beach shacks.'
      },
      {
        stopNumber: 4,
        name: 'Palolem & Butterfly Beach',
        location: 'Canacona, South Goa',
        type: 'hub',
        crowdLevel: 'low',
        crowdScore: 32,
        highlight: 'Crescent palm beach with calm turquoise waters and morning dolphin cruises.',
        bestTimeOfDay: '07:00 AM & Sunset',
        recommendedDuration: 'Full Day',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
        lat: 15.0100,
        lng: 74.0231,
        proTip: 'Rent a kayak at sunrise to reach secluded Honeymoon Island with zero crowds.'
      }
    ]
  },
  {
    id: 'south-india-spiritual-temple-circuit',
    title: 'Great Dravidian Temple Circuit',
    subtitle: 'Chennai → Mahabalipuram → Thanjavur → Madurai → Rameshwaram',
    region: 'South',
    distanceKm: 840,
    idealDurationDays: 5,
    bestSeason: 'November to February (Cool winter breezes)',
    startPoint: 'Chennai / Mahabalipuram',
    endPoint: 'Rameshwaram (Dhanushkodi Sea Border)',
    tagline: 'Journey through 1,500 years of living Chola, Pallava, and Pandya stone architecture and sacred waters.',
    coverImage: 'https://images.unsplash.com/photo-1609766857329-06a782e4e116?auto=format&fit=crop&w=1200&q=80',
    difficulty: 'Moderate Highway',
    theme: 'Spiritual & Heritage',
    averageCrowdScore: 68,
    crowdAvoidanceSecret: 'Attend morning Suprabhatam darshans between 05:30 AM and 07:00 AM for peaceful sanctum access.',
    estimatedFuelBudgetINR: 7200,
    scenicRating: 4.9,
    tags: ['UNESCO Chola Temples', 'Madurai Meenakshi', 'Mahabalipuram', 'Rameshwaram', 'Dravidian Architecture'],
    stops: [
      {
        stopNumber: 1,
        name: 'Mahabalipuram Shore Temple & Monoliths',
        location: 'Mahabalipuram, Tamil Nadu',
        type: 'heritage',
        crowdLevel: 'moderate',
        crowdScore: 50,
        highlight: '7th-century Pallava coastal rock-cut temples touching the Bay of Bengal.',
        bestTimeOfDay: '06:00 AM - 08:30 AM (Sunrise over ocean)',
        recommendedDuration: '2.5 hours',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
        lat: 12.6167,
        lng: 80.1925,
        proTip: 'Visit Arjuna’s Penance carving at dawn when sunlight casts sharp relief on the stone sculptures.'
      },
      {
        stopNumber: 2,
        name: 'Brihadisvara Temple (Big Temple)',
        location: 'Thanjavur, Tamil Nadu',
        type: 'heritage',
        crowdLevel: 'low',
        crowdScore: 36,
        highlight: '1,000-year-old Chola engineering marvel with an 80-tonne single granite capstone vimana.',
        bestTimeOfDay: '06:30 AM - 08:30 AM & 05:00 PM',
        recommendedDuration: '2.5 hours',
        image: 'https://images.unsplash.com/photo-1609766857329-06a782e4e116?auto=format&fit=crop&w=800&q=80',
        lat: 10.7828,
        lng: 79.1318,
        proTip: 'Marvel at the courtyard at sunset when golden lamps illuminate the towering granite walls.'
      },
      {
        stopNumber: 3,
        name: 'Meenakshi Sundareswarar Temple',
        location: 'Madurai, Tamil Nadu',
        type: 'hub',
        crowdLevel: 'high',
        crowdScore: 86,
        highlight: '14 sculptured multi-colored gopurams and the Hall of Thousand Pillars.',
        bestTimeOfDay: '05:30 AM - 07:30 AM',
        recommendedDuration: '3 hours',
        image: 'https://images.unsplash.com/photo-1609766857329-06a782e4e116?auto=format&fit=crop&w=800&q=80',
        lat: 9.9195,
        lng: 78.1193,
        proTip: 'Deposit phones in official electronic lockers outside East tower to speed through security queue.'
      },
      {
        stopNumber: 4,
        name: 'Ramanathaswamy Temple & Dhanushkodi Ghost Town',
        location: 'Rameshwaram, Tamil Nadu',
        type: 'nature',
        crowdLevel: 'moderate',
        crowdScore: 54,
        highlight: 'Longest sculpted temple corridor in Asia (1,212 pillars) and Ram Setu oceanic border.',
        bestTimeOfDay: '06:00 AM - 10:00 AM',
        recommendedDuration: 'Full Day',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        lat: 9.2881,
        lng: 79.3129,
        proTip: 'Drive on the new Dhanushkodi marine road with the Indian Ocean on left and Bay of Bengal on right.'
      }
    ]
  },
  {
    id: 'eastern-ghats-vizag-araku-lambasingi',
    title: 'Eastern Ghats Coast & Mist Expedition',
    subtitle: 'Visakhapatnam → Bheemili Beach → Borra Caves → Araku Valley → Lambasingi',
    region: 'South',
    distanceKm: 320,
    idealDurationDays: 3,
    bestSeason: 'November to February (Morning sub-zero frost & coffee harvest)',
    startPoint: 'Rishikonda Beach (Visakhapatnam)',
    endPoint: 'Lambasingi (Kashmir of Andhra)',
    tagline: 'Ascend from certified Blue Flag marine drives into organic tribal coffee plantations and misty frost peaks.',
    coverImage: 'https://images.unsplash.com/photo-1544735745-b89b57c61df1?auto=format&fit=crop&w=1200&q=80',
    difficulty: 'Easy Scenic',
    theme: 'Forest & Wildlife',
    averageCrowdScore: 32,
    crowdAvoidanceSecret: 'Stay at forest glamping sites near Chaparai waterfalls instead of commercial town hotels.',
    estimatedFuelBudgetINR: 2900,
    scenicRating: 4.9,
    tags: ['Araku Coffee', 'Borra Caves', 'Lambasingi Mist', 'Blue Flag Beach', 'Eastern Ghats'],
    stops: [
      {
        stopNumber: 1,
        name: 'Rishikonda Blue Flag Beach & Marine Drive',
        location: 'Visakhapatnam, Andhra Pradesh',
        type: 'nature',
        crowdLevel: 'moderate',
        crowdScore: 54,
        highlight: 'Pristine certified clean beach backed by lush green Eastern Ghats hills.',
        bestTimeOfDay: '06:00 AM - 08:30 AM (Sunrise)',
        recommendedDuration: '2 hours',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        lat: 17.7816,
        lng: 83.3838,
        proTip: 'Drive the 30 km Vizag-Bheemili marine boulevard hugging the coastline.'
      },
      {
        stopNumber: 2,
        name: 'Borra Limestone Caves',
        location: 'Ananthagiri Hills, AP',
        type: 'nature',
        crowdLevel: 'moderate',
        crowdScore: 60,
        highlight: 'Million-year-old stalactite caverns illuminated in colorful LED lights.',
        bestTimeOfDay: '09:00 AM - 10:30 AM',
        recommendedDuration: '1.5 hours',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        lat: 18.2833,
        lng: 83.0333,
        proTip: 'Taste woodfired bamboo chicken prepared outside cave gates by local tribal cooks.'
      },
      {
        stopNumber: 3,
        name: 'Araku Coffee Plantations & Tribal Museum',
        location: 'Araku Valley, AP',
        type: 'hub',
        crowdLevel: 'low',
        crowdScore: 30,
        highlight: 'Award-winning organic Arabica coffee estates and vibrant Dhimsa tribal dance.',
        bestTimeOfDay: '08:00 AM - 11:30 AM',
        recommendedDuration: '1 Day',
        image: 'https://images.unsplash.com/photo-1544735745-b89b57c61df1?auto=format&fit=crop&w=800&q=80',
        lat: 18.3273,
        lng: 82.8775,
        proTip: 'Visit the Coffee Museum and pick up fresh roasted Peaberry coffee beans.'
      },
      {
        stopNumber: 4,
        name: 'Lambasingi Morning Fog & Apple Orchards',
        location: 'Chintapalli, AP',
        type: 'nature',
        crowdLevel: 'low',
        crowdScore: 25,
        highlight: 'Known as the Kashmir of Andhra where winter dawn temperatures drop below 0°C.',
        bestTimeOfDay: '05:30 AM - 08:30 AM',
        recommendedDuration: 'Half Day',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        lat: 17.8183,
        lng: 82.5022,
        proTip: 'Camp under strawberry farm canopies for misty cloudbed views at sunrise.'
      }
    ]
  }
];
