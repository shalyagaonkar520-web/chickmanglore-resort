import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Share2, Heart, Star, MapPin, Coffee, CloudSun, Sunset, Sunrise, CheckCircle, ShieldCheck, UserCheck, Calendar } from 'lucide-react';

interface PropertyDetailsProps {
  propertyId: string;
  onBack: () => void;
  onBook: (bookingData: {
    type: 'stay';
    itemId: string;
    itemTitle: string;
    image: string;
    pricePerNight: number;
  }) => void;
}

export const PropertyDetails: React.FC<PropertyDetailsProps> = ({ propertyId, onBack, onBook }) => {
  const { properties, wishlist, toggleWishlist, searchFilter } = useApp();
  const property = properties.find(p => p.id === propertyId);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isCopied, setIsCopied] = useState(false);

  if (!property) {
    return (
      <div className="w-full h-96 flex flex-col items-center justify-center gap-4 text-gray-500">
        <p>Property not found.</p>
        <button onClick={onBack} className="bg-primary text-white px-4 py-2 rounded-full">Go Back</button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(property.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleBooking = () => {
    onBook({
      type: 'stay',
      itemId: property.id,
      itemTitle: property.name,
      image: property.image,
      pricePerNight: property.pricePerNight
    });
  };

  return (
    <div className="w-full page-transition pb-36 bg-bg-light dark:bg-bg-dark">
      {/* Edge-to-Edge Image Gallery Slider */}
      <section className="relative w-full h-[350px] md:h-[550px] bg-neutral-900 overflow-hidden">
        {/* Active Image */}
        <div className="w-full h-full">
          <img 
            src={property.gallery[activeImageIdx]} 
            alt={`${property.name} gallery ${activeImageIdx}`} 
            className="w-full h-full object-cover transition-all duration-500"
          />
        </div>
        
        {/* Left Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30 pointer-events-none" />

        {/* Gallery Overlay Header Buttons */}
        <div className="absolute top-6 inset-x-0 px-6 flex items-center justify-between z-10">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/95 dark:bg-emerald-950/80 backdrop-blur-md flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-gray-800 dark:text-white" />
          </button>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-white/95 dark:bg-emerald-950/80 backdrop-blur-md flex items-center justify-center shadow-lg active:scale-90 transition-transform relative"
            >
              <Share2 className="w-5 h-5 text-gray-800 dark:text-white" />
              {isCopied && (
                <span className="absolute -bottom-8 right-0 bg-gray-900/90 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap">
                  Link Copied!
                </span>
              )}
            </button>

            <button 
              onClick={() => toggleWishlist(property.id)}
              className="w-10 h-10 rounded-full bg-white/95 dark:bg-emerald-950/80 backdrop-blur-md flex items-center justify-center shadow-lg active:scale-90 transition-transform"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-850'}`} />
            </button>
          </div>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-2">
          {property.gallery.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIdx(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeImageIdx === idx ? 'w-6 bg-primary' : 'w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Column: Details, Description, Amenities */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Header Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-primary mb-2">
              <span className="bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                {property.type}
              </span>
              <span className="flex items-center gap-1 text-text-muted-light dark:text-text-muted-dark">
                <MapPin className="w-3.5 h-3.5" />
                {property.location}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900 dark:text-white leading-tight">
              {property.name}
            </h2>

            <p className="text-base text-gray-600 dark:text-gray-300 mt-2 font-medium">
              {property.tagline}
            </p>

            <div className="flex items-center gap-4 mt-4 border-y border-gray-100 dark:border-emerald-950/10 py-3 text-sm">
              <div className="flex items-center gap-1 font-bold text-gray-800 dark:text-gray-200">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {property.rating}
              </div>
              <div className="text-text-muted-light dark:text-text-muted-dark font-medium">
                {property.reviewsCount} verified reviews
              </div>
              <div className="w-[1px] h-4 bg-gray-200 dark:bg-emerald-950/20" />
              <div className="flex items-center gap-1 text-teal-700 dark:text-teal-400 font-semibold">
                <Coffee className="w-4 h-4" />
                {property.distanceToCoffeeEstate}
              </div>
            </div>
          </div>

          {/* Weather Widget */}
          <section className="glass-panel p-5 rounded-[24px] grid grid-cols-3 items-center text-center gap-4 border border-gray-100 dark:border-emerald-950/5 shadow-sm">
            <div className="flex flex-col items-center gap-1">
              <CloudSun className="w-8 h-8 text-primary" />
              <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-semibold">Temp</span>
              <span className="text-lg font-bold text-gray-850 dark:text-white">{property.weather.temp}</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-x border-gray-100 dark:border-emerald-950/10">
              <Sunrise className="w-8 h-8 text-amber-500" />
              <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-semibold">Sunrise</span>
              <span className="text-sm font-bold text-gray-850 dark:text-white">{property.weather.sunrise}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Sunset className="w-8 h-8 text-orange-500" />
              <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-semibold">Sunset</span>
              <span className="text-sm font-bold text-gray-850 dark:text-white">{property.weather.sunset}</span>
            </div>
          </section>

          {/* Description */}
          <section className="flex flex-col gap-3">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Botanical Retreat Overview</h3>
            <p className="text-sm leading-relaxed text-gray-650 dark:text-gray-300">
              {property.description}
            </p>
          </section>

          {/* Amenities Grid */}
          <section className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Premium Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-650 dark:text-gray-300 font-medium">
                  <CheckCircle className="w-4.5 h-4.5 text-primary shrink-0" />
                  {amenity}
                </div>
              ))}
            </div>
          </section>

          {/* Host Profile */}
          <section className="glass-panel p-6 rounded-[24px] flex items-center justify-between gap-6 border border-gray-100 dark:border-emerald-950/5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={property.host.avatar} 
                  alt={property.host.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                />
                {property.host.isSuperhost && (
                  <span className="absolute bottom-0 right-0 bg-amber-400 text-gray-900 p-1 rounded-full text-[8px] font-bold shadow-md">
                    👑
                  </span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white">{property.host.name}</h4>
                <p className="text-xs text-text-muted-light dark:text-text-muted-dark">
                  Superhost • Response time: {property.host.responseTime}
                </p>
                <div className="flex gap-2 mt-1">
                  {property.host.languages.map((lang, lIdx) => (
                    <span key={lIdx} className="text-[10px] bg-gray-100 dark:bg-emerald-950/20 px-2 py-0.5 rounded text-gray-600 dark:text-teal-400">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="hidden sm:flex flex-col items-center gap-1.5 p-3 bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/10">
              <UserCheck className="w-5 h-5 text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Superhost</span>
            </div>
          </section>

          {/* Attractions & Map */}
          <section className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Location & Nearby Experiences</h3>
                    {/* Visual Estate Nature Banner */}
            <div className="w-full h-64 rounded-[24px] relative overflow-hidden border border-gray-100 dark:border-emerald-950/10">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${property.gallery[1] || property.image}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              
            </div>

            {/* Attractions lists */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {property.nearbyAttractions.map((attract, idx) => (
                <div key={idx} className="p-4 bg-white dark:bg-card-dark rounded-2xl border border-gray-150/40 dark:border-emerald-950/5 flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-gray-850 dark:text-white">{attract.name}</span>
                    <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark">Sightseeing Spot</span>
                  </div>
                  <span className="text-xs font-semibold text-primary">{attract.distance}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Cancellation Policy */}
          <section className="border-t border-gray-100 dark:border-emerald-950/10 pt-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Policies & Cancellation</h3>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <div className="text-xs text-gray-650 dark:text-gray-300 flex flex-col gap-1 leading-relaxed">
                <span className="font-bold text-gray-850 dark:text-white">Free cancellation up to 48 hours before check-in</span>
                <span>After that, cancel up to 24 hours in advance to receive a 50% refund, minus the processing payment gateway fee. Review check-in details inside your invoice once reservation is confirmed.</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Floating Checkout Card (for desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-28 glass-panel rounded-[32px] p-6 border border-white/40 shadow-2xl flex flex-col gap-6">
            <div>
              <span className="text-2xl font-extrabold text-primary">₹{property.pricePerNight}</span>
              <span className="text-xs text-text-muted-light dark:text-text-muted-dark"> / night</span>
            </div>

            {/* Simulated Booking Inputs */}
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 bg-gray-50/50 dark:bg-emerald-950/15 border border-gray-100/50 dark:border-emerald-950/5 rounded-2xl p-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-bold text-primary uppercase">Check-in</span>
                  <span className="text-xs font-bold text-gray-800 dark:text-white">
                    {searchFilter.checkIn || 'Select Date'}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 border-l border-gray-100 dark:border-emerald-950/10 pl-3">
                  <span className="text-[9px] font-bold text-primary uppercase">Check-out</span>
                  <span className="text-xs font-bold text-gray-800 dark:text-white">
                    {searchFilter.checkOut || 'Select Date'}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50/50 dark:bg-emerald-950/15 border border-gray-100/50 dark:border-emerald-950/5 rounded-2xl p-3 flex justify-between items-center">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-bold text-primary uppercase">Guests</span>
                  <span className="text-xs font-bold text-gray-800 dark:text-white">
                    {searchFilter.guests} {searchFilter.guests > 1 ? 'Guests' : 'Guest'}
                  </span>
                </div>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
            </div>

            <button 
              onClick={handleBooking}
              className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-primary/10 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              ⚡ Reserve Stays Now
            </button>
            
            <p className="text-center text-[10px] text-text-muted-light dark:text-text-muted-dark">
              You won't be charged yet. Razorpay simulator opens in the checkout step.
            </p>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Booking Bar (Mobile Only) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-card-dark/95 backdrop-blur-md border-t border-gray-150/40 dark:border-emerald-950/10 px-6 py-4 pb-safe-area flex items-center justify-between z-40 shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
        <div>
          <span className="text-xl font-extrabold text-primary">₹{property.pricePerNight}</span>
          <span className="text-xs text-text-muted-light dark:text-text-muted-dark"> / night</span>
        </div>
        <button 
          onClick={handleBooking}
          className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-bold shadow active:scale-95 transition-all text-sm"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};
