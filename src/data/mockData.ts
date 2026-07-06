export interface Property {
  id: string;
  type: 'homestay' | 'resort' | 'coffee-estate' | 'budget';
  name: string;
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  rating: number;
  reviewsCount: number;
  location: string;
  distanceToCoffeeEstate: string;
  pricePerNight: number;
  oldPricePerNight?: number;
  discountBadge?: string;
  freeCancellation: boolean;
  instantBooking: boolean;
  isAvailableToday: boolean;
  isVerified: boolean;
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
    languages: string[];
    responseTime: string;
  };
  amenities: string[];
  nearbyAttractions: { name: string; distance: string }[];
  weather: {
    temp: string;
    condition: string;
    sunrise: string;
    sunset: string;
  };
}

export interface Bike {
  id: string;
  name: string;
  tagline: string;
  type: 'cruiser' | 'adventure' | 'scooter' | 'sports';
  image: string;
  pricePerDay: number;
  specs: {
    engine: string;
    mileage: string;
    weight: string;
    fuelPolicy: string;
  };
  deposit: number;
  documents: string[];
  insuranceIncluded: boolean;
  helmetIncluded: boolean;
  seatsAvailable: number;
}

export interface JeepSafari {
  id: string;
  destination: string;
  image: string;
  duration: string;
  pricePerPax: number;
  guideIncluded: boolean;
  pickupLocation: string;
  seatsAvailable: number;
  liveAvailability: string;
  description: string;
}

export interface TourPackage {
  id: string;
  name: string;
  image: string;
  duration: string;
  pricePerPax: number;
  oldPricePerPax?: number;
  tagline: string;
  inclusions: string[];
  itinerary: { day: number; title: string; desc: string }[];
}

export const propertiesData: Property[] = [
  {
    id: 'stay-1',
    type: 'coffee-estate',
    name: 'The Arabica Nest',
    tagline: 'Traditional Malnad Wooden Cottage in a Dense Coffee Canopy',
    description: 'Tucked away inside a 100-acre active Robusta coffee plantation, The Arabica Nest combines heritage wooden architecture with ultra-modern luxury. Wake up to the chirping of emerald doves, sip freshly brewed single-origin coffee right on the deck, and take an evening walk through the mist-covered pepper vines. The stay includes a guided jeep tour of the processing facility and a bonfire night under the stars.',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.9,
    reviewsCount: 148,
    location: 'Chikmagalur',
    distanceToCoffeeEstate: '0 km (Inside Estate)',
    pricePerNight: 3200,
    oldPricePerNight: 4000,
    discountBadge: '20% OFF',
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Madhusudan Gowda',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      isSuperhost: true,
      languages: ['Kannada', 'English', 'Hindi'],
      responseTime: 'within 10 minutes'
    },
    amenities: ['Single Origin Espresso Bar', 'Guide Estate Walk', 'Private Bonfire Area', 'High-Speed Wi-Fi', 'Hot Spring Bath', 'Locally Curated Malnad Meals'],
    nearbyAttractions: [
      { name: 'Devaramane Viewpoint', distance: '12 km' },
      { name: 'Abbey Falls Mudigere', distance: '8 km' },
      { name: 'Bhadra Wildlife Sanctuary', distance: '28 km' }
    ],
    weather: {
      temp: '19°C',
      condition: 'Misty & Fresh',
      sunrise: '6:04 AM',
      sunset: '6:42 PM'
    }
  },
  {
    id: 'stay-2',
    type: 'resort',
    name: 'The Java Sanctuary Resort',
    tagline: 'Lush Botanical Infinity Pools overlooking the Western Ghats',
    description: 'Set on the edge of a cliff overlooking the misty valleys of Bababudangiri, The Java Sanctuary is a premium eco-resort that defines botanical luxury. Elegant villas feature floor-to-ceiling glass windows, private plunge pools, and open-air slate showers. Indulge in coffee-infused therapies at our luxury spa, play a round of golf on our micro-course, or enjoy fine-dining Malnad fusion dishes under a 200-year-old banyan tree.',
    image: 'https://images.unsplash.com/photo-1540548914989-ee990d51744d?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1540548914989-ee990d51744d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.8,
    reviewsCount: 92,
    location: 'Chikmagalur',
    distanceToCoffeeEstate: '1.5 km',
    pricePerNight: 12000,
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Nisha Kariappa',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      isSuperhost: true,
      languages: ['English', 'Kannada', 'Hindi', 'Tamil'],
      responseTime: 'within an hour'
    },
    amenities: ['Infinity Swimming Pool', 'Luxury Coffee Spa', 'Private Plunge Pool', 'Golf Simulator', 'Fine Dining Restaurant', '24/7 Butler Service'],
    nearbyAttractions: [
      { name: 'Mullayanagiri Peak', distance: '4 km' },
      { name: 'Jhari Waterfalls', distance: '7 km' },
      { name: 'Kallathigiri Falls', distance: '19 km' }
    ],
    weather: {
      temp: '16°C',
      condition: 'Dense Fog',
      sunrise: '6:02 AM',
      sunset: '6:45 PM'
    }
  },
  {
    id: 'stay-3',
    type: 'homestay',
    name: 'Mist-View Manor',
    tagline: 'Cozy Alpine Timber Cabin surrounded by Silver Oak Ridges',
    description: 'Experience true cottage living in the Western Ghats at Mist-View Manor. Constructed entirely of cedar logs and local stone, this homestay offers breathtaking views of the morning valley clouds. Warm up by the indoor fireplace, read a book from our extensive library, or join host uncle Prakash as he roasts fresh peppercorns and coffee beans over the kitchen fire. Highly recommended for couples and families.',
    image: 'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1472214222541-d510753a4707?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.7,
    reviewsCount: 204,
    location: 'Kalasa',
    distanceToCoffeeEstate: '3.2 km',
    pricePerNight: 4500,
    oldPricePerNight: 5500,
    discountBadge: '18% OFF',
    freeCancellation: false,
    instantBooking: false,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Uncle Prakash & Asha',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      isSuperhost: false,
      languages: ['Kannada', 'English'],
      responseTime: 'within 2 hours'
    },
    amenities: ['Indoor Stone Fireplace', 'Home Library', 'Organic Kitchen Garden', 'Traditional Board Games', 'Pet Friendly Area', 'Homecooked Breakfast'],
    nearbyAttractions: [
      { name: 'Baba Budangiri Shrine', distance: '6 km' },
      { name: 'Manikyadhara Falls', distance: '9 km' },
      { name: 'Kemmanagundi Hills', distance: '32 km' }
    ],
    weather: {
      temp: '17°C',
      condition: 'Chilly & Clouds',
      sunrise: '6:03 AM',
      sunset: '6:43 PM'
    }
  },
  {
    id: 'stay-4',
    type: 'budget',
    name: 'The Backpackers Estate',
    tagline: 'Lively Eco-Dorms & Hammocks in a Pepper Plantation',
    description: 'Perfect for solo travelers, hikers, and budget adventurers, The Backpackers Estate is a vibrant social hub inside a organic cardamom and pepper plantation. Sleep in premium wooden bunk dorms or camp in our weatherproof canvas tents. Enjoy group treks, communal kitchen cooking sessions, outdoor movie projections, and swap stories around the huge nightly campfire.',
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1533223838254-79634d7b7f5b?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.6,
    reviewsCount: 310,
    location: 'Kadur',
    distanceToCoffeeEstate: '5.0 km',
    pricePerNight: 850,
    oldPricePerNight: 1000,
    discountBadge: '15% OFF',
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Adithya & Rohan',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      isSuperhost: false,
      languages: ['English', 'Kannada', 'Hindi', 'Malayalam'],
      responseTime: 'within 5 minutes'
    },
    amenities: ['Shared Bunk Dorms', 'Communal Kitchen', 'Outdoor Cinema Deck', 'Nightly Campfire & Jam', 'Bicycle Rentals', 'Backpacker Trek Maps'],
    nearbyAttractions: [
      { name: 'Bhadra River Rafting', distance: '15 km' },
      { name: 'Hebbe Waterfalls', distance: '22 km' }
    ],
    weather: {
      temp: '22°C',
      condition: 'Sunny & Clear',
      sunrise: '6:06 AM',
      sunset: '6:41 PM'
    }
  },
  {
    id: 'stay-5',
    type: 'homestay',
    name: 'The Silver Oak Ridge',
    tagline: 'Tranquil Cardamom Plantation Retreat under high Oak Ridges',
    description: 'Escape to a peaceful estate homestay nestled among high silver oak trees and cardamom bushes. The Silver Oak Ridge features traditional red-brick cottages with cozy wooden ceilings, organic homecooked food prepared by the Gowda family, and guided treks to the hidden waterfall stream located inside the estate grounds.',
    image: 'https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.8,
    reviewsCount: 75,
    location: 'Chikmagalur',
    distanceToCoffeeEstate: '0 km (Inside Estate)',
    pricePerNight: 4200,
    oldPricePerNight: 5000,
    discountBadge: '16% OFF',
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Ananth Gowda',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      isSuperhost: true,
      languages: ['Kannada', 'English'],
      responseTime: 'within 15 minutes'
    },
    amenities: ['Hot Spring Bath', 'Locally Curated Malnad Meals', 'Estate Cardamom Walk', 'Private Bonfire Area'],
    nearbyAttractions: [
      { name: 'Mullayanagiri Peak', distance: '8 km' }
    ],
    weather: {
      temp: '18°C',
      condition: 'Misty Valley',
      sunrise: '6:04 AM',
      sunset: '6:42 PM'
    }
  },
  {
    id: 'stay-6',
    type: 'resort',
    name: 'Wildflower Glade Resort',
    tagline: 'Hilltop Luxury Sanctuary with Private Jacuzzi Pools',
    description: 'Overlooking the rolling green slopes of the Kalasa valleys, Wildflower Glade is a luxury eco-resort designed for ultimate solitude. Experience state-of-the-art wooden chalets, infinity spa jacuzzis, and fine-dining experiences showcasing ancient spices of the Western Ghats.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.9,
    reviewsCount: 64,
    location: 'Kalasa',
    distanceToCoffeeEstate: '2.0 km',
    pricePerNight: 14500,
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Maya Hegde',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      isSuperhost: true,
      languages: ['English', 'Kannada', 'Hindi'],
      responseTime: 'within 30 minutes'
    },
    amenities: ['Hilltop Jacuzzi', 'Infinity Pool', 'Estate Organic Dining', 'Forest Spa Treatment'],
    nearbyAttractions: [
      { name: 'Bhadra River View', distance: '3 km' }
    ],
    weather: {
      temp: '20°C',
      condition: 'Windy Peaks',
      sunrise: '6:03 AM',
      sunset: '6:43 PM'
    }
  },
  {
    id: 'stay-7',
    type: 'homestay',
    name: 'Malanadu Solitude Cabin',
    tagline: 'Rustic Wooden Timber Lodge in a peaceful Pepper Estate',
    description: 'Set deep inside an active black pepper and coffee plantation near Kadur, this rustic timber lodge offers pure solitude and cozy comforts. Sit on the open-air wooden deck, watch the sunrise break over the hills, and enjoy authentic Malnad filter coffee roasted on site by host Adithya.',
    image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.7,
    reviewsCount: 52,
    location: 'Kadur',
    distanceToCoffeeEstate: '1.0 km',
    pricePerNight: 3800,
    oldPricePerNight: 4500,
    discountBadge: '15% OFF',
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Adithya Prasad',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      isSuperhost: false,
      languages: ['Kannada', 'English'],
      responseTime: 'within an hour'
    },
    amenities: ['Pepper Estate Tour', 'Filter Coffee Roasting', 'Woodfire Bonfire', 'High-Speed Wi-Fi'],
    nearbyAttractions: [
      { name: 'Kadur Lake Sanctuary', distance: '6 km' }
    ],
    weather: {
      temp: '21°C',
      condition: 'Clear & Sunny',
      sunrise: '6:06 AM',
      sunset: '6:41 PM'
    }
  },
  {
    id: 'stay-8',
    type: 'resort',
    name: 'The Coffee Estate Heritage',
    tagline: 'Restored Colonial Bungalow offering Heritage Plantation Living',
    description: 'Experience the colonial-era charm at The Coffee Estate Heritage. Built in 1912 and carefully restored, this premium stay offers grand fireplaces, antique rosewood furniture, private verandas overlooking tea and coffee rows, and personalized butler services.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.8,
    reviewsCount: 41,
    location: 'Kadur',
    distanceToCoffeeEstate: '0 km (Inside Estate)',
    pricePerNight: 9500,
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Col. Sandeep (Retd)',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      isSuperhost: true,
      languages: ['English', 'Hindi', 'Kannada'],
      responseTime: 'within 10 minutes'
    },
    amenities: ['Grand Stone Fireplace', 'Colonial Tea Lounge', 'Guided Estate Jeep Walk', 'Butler Dining Service'],
    nearbyAttractions: [
      { name: 'Bababudangiri Peaks', distance: '18 km' }
    ],
    weather: {
      temp: '19°C',
      condition: 'Mist-covered Fields',
      sunrise: '6:06 AM',
      sunset: '6:41 PM'
    }
  },
  {
    id: 'stay-9',
    type: 'resort',
    name: 'The Misty Peak Retreat',
    tagline: 'Hillside luxury villas overlooking the Baba Budangiri ridge line',
    description: 'Enjoy luxury hillside cottages floating right inside the morning clouds of the Kalasa highlands. Relax on your private teak wood deck, listen to the babbling streams, or set off on hiking trails directly from your villa doorstep.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.9,
    reviewsCount: 88,
    location: 'Kalasa',
    distanceToCoffeeEstate: '3.0 km',
    pricePerNight: 11000,
    oldPricePerNight: 13000,
    discountBadge: '15% OFF',
    freeCancellation: true,
    instantBooking: true,
    isAvailableToday: true,
    isVerified: true,
    host: {
      name: 'Vikram Shenoy',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      isSuperhost: true,
      languages: ['Kannada', 'English'],
      responseTime: 'within 15 minutes'
    },
    amenities: ['Hillside Teak Deck', 'Mountain Trek Trail', 'Indoor Fireplace Room', 'Fresh Estate Juices'],
    nearbyAttractions: [
      { name: 'Kalasa Temple Stream', distance: '5 km' }
    ],
    weather: {
      temp: '16°C',
      condition: 'Heavy Mist',
      sunrise: '6:03 AM',
      sunset: '6:43 PM'
    }
  }
];

export const bikesData: Bike[] = [
  {
    id: 'bike-1',
    name: 'Royal Enfield Himalayan 450',
    tagline: 'The Ultimate Off-Road Mountain Explorer',
    type: 'adventure',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600',
    pricePerDay: 1800,
    specs: {
      engine: '452 cc, liquid cooled',
      mileage: '30 km/l',
      weight: '196 kg',
      fuelPolicy: 'Full to Full'
    },
    deposit: 3000,
    documents: ['Driving License', 'Aadhaar Card / Passport'],
    insuranceIncluded: true,
    helmetIncluded: true,
    seatsAvailable: 3
  },
  {
    id: 'bike-2',
    name: 'Royal Enfield Classic 350',
    tagline: 'Retro Cruiser for Smooth Estate Rigs & Forest Roads',
    type: 'cruiser',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=600',
    pricePerDay: 1200,
    specs: {
      engine: '349 cc, air-oil cooled',
      mileage: '35 km/l',
      weight: '195 kg',
      fuelPolicy: 'Full to Full'
    },
    deposit: 2000,
    documents: ['Driving License', 'Aadhaar Card'],
    insuranceIncluded: true,
    helmetIncluded: true,
    seatsAvailable: 5
  },
  {
    id: 'bike-3',
    name: 'Aprilia SR 160',
    tagline: 'Sporty Scooter for Quick Town Runs & Café Hops',
    type: 'scooter',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=600',
    pricePerDay: 600,
    specs: {
      engine: '160 cc, air cooled',
      mileage: '40 km/l',
      weight: '122 kg',
      fuelPolicy: 'Bring it Back at Half'
    },
    deposit: 1000,
    documents: ['Driving License', 'Aadhaar Card'],
    insuranceIncluded: true,
    helmetIncluded: true,
    seatsAvailable: 8
  }
];

export const safarisData: JeepSafari[] = [
  {
    id: 'safari-1',
    destination: 'Mullayanagiri Peak Off-Road Trek',
    image: 'https://images.unsplash.com/photo-1533240332313-0db49b439ad3?auto=format&fit=crop&q=80&w=600',
    duration: '4 Hours (Sunrise or Sunset)',
    pricePerPax: 850,
    guideIncluded: true,
    pickupLocation: 'Chikmagalur Town KSRTC Stand',
    seatsAvailable: 6,
    liveAvailability: '2 Jeeps Left Today',
    description: 'Buckle up for a heart-pounding off-road jeep drive up to the highest peak in Karnataka (1,930m). Climb through narrow rocky passes, misty turns, and witness a panoramic sun breaking over the Western Ghats. A certified local naturalist guide will highlight native flora and tea origins.'
  },
  {
    id: 'safari-2',
    destination: 'Hebbe Falls Deep Forest Safari',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=600',
    duration: '6 Hours (Morning Batch)',
    pricePerPax: 1200,
    guideIncluded: true,
    pickupLocation: 'Kemmanagundi Forest checkpost',
    seatsAvailable: 8,
    liveAvailability: '1 Jeep Left Today',
    description: 'Ride inside a rugged open 4x4 jeep through the private coffee estates and dense reserved forest zones of Bhadra Tiger Reserve. Reach the grand two-tiered Hebbe Falls, which crashes down 168 meters, and take a cold dip in the mineral-rich pool.'
  }
];

export const packagesData: TourPackage[] = [
  {
    id: 'pkg-1',
    name: 'Misty Peaks & Coffee Harvesting Experience',
    tagline: '3 Days of Immersion into High-End Coffee Farming and Wilderness',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=600',
    duration: '3 Days / 2 Nights',
    pricePerPax: 7499,
    oldPricePerPax: 9999,
    inclusions: ['4-Star Estate Cottage', 'Organic Breakfast & Dinners', 'All Jeep Safaris Included', 'Local Guide & Translator', 'Harvest Coffee Hamper'],
    itinerary: [
      { day: 1, title: 'Arrival & Coffee Cupping session', desc: 'Check in to a premium estate resort, relax, and attend an evening coffee tasting and brewing masterclass led by an expert estate roaster.' },
      { day: 2, title: 'Mullayanagiri Jeep Trek & Waterfall Dip', desc: 'Awake early for a sunrise jeep safari to Mullayanagiri peak, followed by a light forest hike and swimming session at Jhari Falls.' },
      { day: 3, title: 'Farming Tour & Departure', desc: 'Walk through coffee harvesting grounds, learn pepper grafting, collect your personalized single-origin souvenir box, and depart.' }
    ]
  }
];

export const reviewsData = [
  {
    id: 'rev-1',
    userName: 'Aravind Swamy',
    rating: 5,
    date: 'June 2026',
    comment: 'The Arabica Nest was absolute paradise! The mist rolling through the windows in the morning, the smell of freshly ground coffee, and the hospitality of Madhusudan was unmatched. We will definitely return next winter.',
    isVerified: true,
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'rev-2',
    userName: 'Priya Sharma',
    rating: 5,
    date: 'May 2026',
    comment: 'Booked the Java Sanctuary for our anniversary. The infinity pool overlooking the valley is literally out of a dream. Extremely premium service, clean rooms, and Apple-like attention to details in design!',
    isVerified: true,
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  }
];

export const couponsData = [
  { code: 'MISTY20', discount: 20, type: 'percent', desc: '20% off on all Homestays and Resorts' },
  { code: 'ESTATEWELCOME', discount: 500, type: 'flat', desc: 'Flat ₹500 discount for new travelers' },
  { code: 'FREEBIKE', discount: 100, type: 'percent', desc: '100% off bike rental deposit (simulated)' }
];
