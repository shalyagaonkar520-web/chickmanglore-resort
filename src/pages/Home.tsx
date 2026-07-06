import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Calendar, Users, Star, Heart, Shield, Compass, Navigation } from 'lucide-react';

interface HomeProps {
  onSelectProperty: (id: string) => void;
  onNavigateToCategory: (category: 'stay' | 'bike' | 'safari' | 'package') => void; // kept for TS compatibility
  onNavigateToMap: () => void;
  onNavigateToPartner?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectProperty, onNavigateToMap, onNavigateToPartner }) => {
  const { properties, wishlist, toggleWishlist, searchFilter, setSearchFilter } = useApp();
  
  // Mobile filter states
  const [selectedLocation, setSelectedLocation] = useState<'Chikmagalur' | 'Kalasa' | 'Kadur' | null>(null);
  const [activeType, setActiveType] = useState<'all' | 'homestay' | 'resort'>('all');

  // Search form local states
  const [localQuery, setLocalQuery] = useState(searchFilter.query);
  const [localCheckIn, setLocalCheckIn] = useState(searchFilter.checkIn);
  const [localCheckOut, setLocalCheckOut] = useState(searchFilter.checkOut);
  const [localGuests, setLocalGuests] = useState(searchFilter.guests);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilter({
      query: localQuery,
      checkIn: localCheckIn,
      checkOut: localCheckOut,
      guests: localGuests
    });
  };

  // Stays filter logic (Location + Type + Search query + Verification check)
  const filteredProperties = properties.filter(prop => {
    // 0. Only show verified properties to public users
    if (!prop.isVerified) {
      return false;
    }

    // 1. Location highlight box filter
    if (selectedLocation && prop.location !== selectedLocation) {
      return false;
    }

    // 2. Type filter (Homestay vs Resort)
    if (activeType === 'homestay') {
      const isStay = prop.type === 'homestay' || prop.type === 'coffee-estate' || prop.type === 'budget';
      if (!isStay) return false;
    } else if (activeType === 'resort') {
      if (prop.type !== 'resort') return false;
    }

    // 3. Query string filter
    if (searchFilter.query) {
      const q = searchFilter.query.toLowerCase();
      const matches = prop.name.toLowerCase().includes(q) || prop.tagline.toLowerCase().includes(q);
      if (!matches) return false;
    }

    return true;
  });

  // Calculate property counts for each region
  const getCountByLocation = (loc: 'Chikmagalur' | 'Kalasa' | 'Kadur') => {
    return properties.filter(p => p.location === loc).length;
  };

  // Region static cards data
  const regions = [
    {
      name: 'Chikmagalur' as const,
      tagline: 'Misty Peaks & Coffee Trails',
      image: 'https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&q=80&w=600',
      count: getCountByLocation('Chikmagalur')
    },
    {
      name: 'Kalasa' as const,
      tagline: 'Holy Streams & Valleys',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
      count: getCountByLocation('Kalasa')
    },
    {
      name: 'Kadur' as const,
      tagline: 'Scenic Foothills & Transit Gates',
      image: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&q=80&w=600',
      count: getCountByLocation('Kadur')
    }
  ];

  return (
    <div className="w-full page-transition pb-24">
      {/* 4K Cinematic Parallax Hero Section */}
      <section className="relative w-full h-[320px] md:h-[530px] overflow-hidden flex flex-col justify-end">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 ease-out scale-103"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=2000')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-light via-black/20 to-black/35 dark:from-bg-dark" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 pb-12 md:pb-24 text-white flex flex-col gap-2 text-left">
          <div className="flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-widest text-teal-200 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit border border-white/20">
            <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '10s' }} />
            Escape Into Nature
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight drop-shadow-sm max-w-xl leading-none">
            Explore the Mist in Luxury
          </h2>
          <p className="text-xs md:text-sm text-neutral-250/95 max-w-md drop-shadow-sm mt-1">
            Book premium handpicked estate homestays and luxury resorts in Chikmagalur, Kalasa, and Kadur.
          </p>
        </div>
      </section>

      {/* Stacked Mobile or Horizontal Desktop Search Card */}
      <section className="px-6 -mt-8 relative z-20 max-w-5xl mx-auto w-full">
        <div className="glass-panel-heavy rounded-[24px] md:rounded-full p-4 md:p-3 shadow-xl border border-white/40 dark:border-white/5">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
            {/* Where to input */}
            <div className="flex items-center gap-2.5 px-3 py-2.5 bg-gray-50/50 dark:bg-emerald-950/15 border border-gray-100/50 dark:border-emerald-950/5 rounded-xl md:rounded-full">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <input 
                type="text"
                value={localQuery}
                onChange={e => setLocalQuery(e.target.value)}
                placeholder="Search homestays, resorts..."
                className="bg-transparent border-none p-0 focus:ring-0 text-xs font-semibold text-gray-800 dark:text-white placeholder-gray-400 w-full"
              />
            </div>

            {/* Checkin */}
            <div className="flex flex-col gap-0.5 px-3 py-1.5 bg-gray-50/50 dark:bg-emerald-950/15 border border-gray-100/50 dark:border-emerald-950/5 rounded-xl md:rounded-full">
              <span className="text-[8px] font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider flex items-center gap-0.5">
                <Calendar className="w-2.5 h-2.5" /> Check-In
              </span>
              <input 
                type="date"
                value={localCheckIn}
                onChange={e => setLocalCheckIn(e.target.value)}
                className="bg-transparent border-none p-0 focus:ring-0 text-[10px] font-bold text-gray-850 dark:text-white mt-0.5 w-full"
              />
            </div>

            {/* Checkout */}
            <div className="flex flex-col gap-0.5 px-3 py-1.5 bg-gray-50/50 dark:bg-emerald-950/15 border border-gray-100/50 dark:border-emerald-950/5 rounded-xl md:rounded-full">
              <span className="text-[8px] font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider flex items-center gap-0.5">
                <Calendar className="w-2.5 h-2.5" /> Check-Out
              </span>
              <input 
                type="date"
                value={localCheckOut}
                onChange={e => setLocalCheckOut(e.target.value)}
                className="bg-transparent border-none p-0 focus:ring-0 text-[10px] font-bold text-gray-850 dark:text-white mt-0.5 w-full"
              />
            </div>

            {/* Guests & Submit row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50/50 dark:bg-emerald-950/15 border border-gray-100/50 dark:border-emerald-950/5 rounded-xl md:rounded-full flex-1">
                <Users className="w-4 h-4 text-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold text-teal-700 dark:text-teal-400 uppercase">Guests</span>
                  <input 
                    type="number"
                    min="1"
                    value={localGuests}
                    onChange={e => setLocalGuests(parseInt(e.target.value) || 1)}
                    className="bg-transparent border-none p-0 focus:ring-0 text-xs font-bold text-gray-800 dark:text-white w-12"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl md:rounded-full font-bold text-xs flex items-center gap-1.5 shadow active:scale-95 transition-transform"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Primary Highlight Locations Section */}
      <section className="max-w-7xl mx-auto w-full px-6 mt-10 md:mt-16 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white">Select Region</h3>
          {selectedLocation && (
            <button 
              onClick={() => setSelectedLocation(null)}
              className="text-xs text-primary font-bold uppercase tracking-wider underline cursor-pointer"
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Highlight Location Boxes */}
        <div className="grid grid-cols-3 gap-4">
          {regions.map(reg => {
            const isSelected = selectedLocation === reg.name;
            return (
              <button
                key={reg.name}
                onClick={() => setSelectedLocation(isSelected ? null : reg.name)}
                className={`relative aspect-[3/4] rounded-3xl overflow-hidden text-left flex flex-col justify-end p-4 transition-all duration-300 border cursor-pointer hover:shadow-lg ${
                  isSelected 
                    ? 'border-primary ring-4 ring-primary/20 scale-[1.02]' 
                    : 'border-transparent shadow-sm'
                }`}
              >
                {/* Background image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-105"
                  style={{ backgroundImage: `url('${reg.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                {/* Info snippet overlay */}
                <div className="relative z-10 text-white flex flex-col gap-0.5">
                  <span className="text-xs sm:text-sm font-extrabold tracking-tight leading-tight">{reg.name}</span>
                  <span className="text-[8px] sm:text-[10px] text-neutral-300 line-clamp-1">{reg.tagline}</span>
                  
                  {/* Stays list preview */}
                  <span className="text-[7px] sm:text-[9px] text-teal-200 line-clamp-2 leading-tight mt-1 font-semibold uppercase tracking-wider">
                    {properties.filter(p => p.location === reg.name).map(p => p.name).join(' • ')}
                  </span>

                  <span className="bg-white/20 backdrop-blur-md text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider w-fit mt-2">
                    {reg.count} Stays
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sub-Filters Tabs Bar (Homestays / Resorts) */}
      <section className="max-w-7xl mx-auto w-full px-6 py-4 mt-8 border-b border-gray-150/40 dark:border-emerald-950/10 flex items-center justify-between bg-bg-light/80 dark:bg-bg-dark/80 backdrop-blur sticky top-16 z-30">
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveType('all')}
            className={`px-4 py-2 text-xs font-bold rounded-full uppercase tracking-wider transition-all cursor-pointer ${
              activeType === 'all' 
                ? 'bg-primary text-white shadow' 
                : 'bg-gray-100 text-gray-600 dark:bg-emerald-950/10 dark:text-gray-400 hover:bg-gray-200'
            }`}
          >
            All Stays
          </button>
          <button 
            onClick={() => setActiveType('homestay')}
            className={`px-4 py-2 text-xs font-bold rounded-full uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
              activeType === 'homestay' 
                ? 'bg-primary text-white shadow' 
                : 'bg-gray-100 text-gray-600 dark:bg-emerald-950/10 dark:text-gray-400 hover:bg-gray-200'
            }`}
          >
            🏡 Homestays
          </button>
          <button 
            onClick={() => setActiveType('resort')}
            className={`px-4 py-2 text-xs font-bold rounded-full uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
              activeType === 'resort' 
                ? 'bg-primary text-white shadow' 
                : 'bg-gray-100 text-gray-600 dark:bg-emerald-950/10 dark:text-gray-400 hover:bg-gray-200'
            }`}
          >
            🏨 Resorts
          </button>
        </div>

        <button
          onClick={onNavigateToMap}
          className="flex items-center gap-1.5 px-4 py-2 bg-secondary/10 dark:bg-secondary/20 border border-secondary/20 text-teal-700 dark:text-secondary text-xs font-bold rounded-full active:scale-95 transition-all shrink-0 cursor-pointer"
        >
          <Navigation className="w-4 h-4" />
          Interactive Map
        </button>
      </section>

      {/* Main Listings Grid */}
      <main className="max-w-7xl mx-auto w-full px-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-base font-display font-bold text-gray-900 dark:text-white uppercase tracking-wider">
            {selectedLocation ? `${selectedLocation} Collection` : 'Featured Botanical Stays'}
          </h4>
          <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-semibold">
            {filteredProperties.length} Properties
          </span>
        </div>

        {/* Listings Grid (Responsive column scaling) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map(property => {
            const isWishlisted = wishlist.includes(property.id);
            return (
              <div 
                key={property.id}
                onClick={() => onSelectProperty(property.id)}
                className="group flex flex-col bg-white dark:bg-card-dark premium-card border border-gray-100 dark:border-emerald-950/5 shadow-sm rounded-3xl cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img src={property.image} alt={property.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
                  
                  {/* Verified tag */}
                  {property.isVerified && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-0.5 shadow">
                      <Shield className="w-3 h-3 fill-white/20" /> Verified
                    </span>
                  )}

                  {/* Wishlist */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(property.id);
                    }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 dark:bg-emerald-950/85 backdrop-blur-md flex items-center justify-center shadow-lg hover:scale-115 active:scale-90 transition-all z-20 cursor-pointer"
                  >
                    <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-650'}`} />
                  </button>

                  {/* Coffee info overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex justify-between text-white text-xs font-semibold items-end pointer-events-none">
                    <span>☕ {property.distanceToCoffeeEstate}</span>
                    <span className="bg-white/25 px-2 py-0.5 rounded text-[9px] uppercase tracking-wider">
                      {property.type}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col gap-1 flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-text-muted-light dark:text-text-muted-dark">
                      <span className="font-semibold">{property.location}</span>
                      <span className="flex items-center gap-0.5 font-bold text-gray-800 dark:text-gray-250">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {property.rating}
                      </span>
                    </div>

                    <h5 className="text-base font-extrabold text-gray-900 dark:text-white line-clamp-1 mt-1 group-hover:text-primary transition-colors">
                      {property.name}
                    </h5>

                    <p className="text-xs text-text-muted-light dark:text-text-muted-dark line-clamp-2 leading-relaxed mt-1">
                      {property.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 dark:border-emerald-950/10 pt-4 mt-4">
                    <div>
                      {property.oldPricePerNight && (
                        <span className="text-xs text-gray-400 line-through mr-1">₹{property.oldPricePerNight}</span>
                      )}
                      <span className="text-base font-extrabold text-primary">₹{property.pricePerNight} <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-normal">/ night</span></span>
                    </div>
                    
                    {property.discountBadge && (
                      <span className="bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 text-[10px] font-bold px-2.5 py-1 rounded">
                        {property.discountBadge}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Partner With Us CTA Banner */}
      <section className="max-w-7xl mx-auto w-full px-6 mt-16 mb-8 page-transition">
        <div className="relative rounded-[32px] overflow-hidden bg-emerald-950 text-white p-8 md:p-12 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-emerald-900/30">
          {/* Decorative background gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/20 pointer-events-none" />
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-secondary rounded-full filter blur-3xl opacity-20 pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
          
          <div className="relative z-10 flex flex-col gap-2 max-w-xl text-left">
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-teal-300 bg-white/10 px-3.5 py-1 rounded-full w-fit border border-white/10">
              Host Partnership
            </span>
            <h3 className="text-xl md:text-3xl font-display font-extrabold tracking-tight">
              Own a Resort or Homestay in Malnad?
            </h3>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
              Partner with us to reach more customers and grow your business. Show your property to thousands of coffee enthusiasts and nature travelers. Set your rates, manage listings, and receive direct approval.
            </p>
          </div>

          <button 
            onClick={onNavigateToPartner}
            className="relative z-10 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-2xl shadow-xl shadow-primary/20 active:scale-98 transition-all shrink-0 w-fit cursor-pointer border border-white/10"
          >
            Partner With Us
          </button>
        </div>
      </section>
    </div>
  );
};
