import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Fuel, Key, AlertTriangle, Compass, CheckCircle2, UserCheck, Star } from 'lucide-react';

interface RentalsProps {
  initialTab?: 'bike' | 'safari';
  onBook: (bookingData: {
    type: 'bike' | 'safari';
    itemId: string;
    itemTitle: string;
    image: string;
    pricePerNight: number; // reused for pricePerDay or pricePerPax
  }) => void;
}

export const Rentals: React.FC<RentalsProps> = ({ initialTab = 'bike', onBook }) => {
  const { bikes, safaris } = useApp();
  const [activeTab, setActiveTab] = useState<'bike' | 'safari'>(initialTab);

  const handleBooking = (type: 'bike' | 'safari', id: string, name: string, image: string, rate: number) => {
    onBook({
      type,
      itemId: id,
      itemTitle: name,
      image,
      pricePerNight: rate
    });
  };

  return (
    <div className="w-full page-transition pb-24 max-w-7xl mx-auto px-6 mt-8">
      {/* Page Title header */}
      <div className="flex flex-col gap-2 mb-8 text-center sm:text-left">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900 dark:text-white">
          Active Adventures
        </h2>
        <p className="text-sm text-text-muted-light dark:text-text-muted-dark max-w-xl">
          Rent premium performance motorcycles for ghat sweeps or book a private rugged 4x4 jeep safari into reserved forest zones.
        </p>
      </div>

      {/* Toggle Tabs */}
      <div className="flex justify-center p-1 bg-gray-150/40 dark:bg-emerald-950/20 max-w-md mx-auto sm:mx-0 rounded-2xl border border-gray-100 dark:border-emerald-950/5 mb-10">
        <button
          onClick={() => setActiveTab('bike')}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-355 ${
            activeTab === 'bike'
              ? 'bg-primary text-white shadow'
              : 'text-gray-550 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          🏍️ Motorbike Rentals
        </button>
        <button
          onClick={() => setActiveTab('safari')}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-355 ${
            activeTab === 'safari'
              ? 'bg-primary text-white shadow'
              : 'text-gray-550 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          🚙 Off-Road Jeep Safari
        </button>
      </div>

      {/* Content Render grid */}
      {activeTab === 'bike' ? (
        /* Bike Rentals list */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bikes.map(bike => (
            <div key={bike.id} className="bg-white dark:bg-card-dark premium-card flex flex-col justify-between">
              <div>
                {/* Bike Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img 
                    src={bike.image} 
                    alt={bike.name} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute top-4 left-4 bg-primary/90 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    {bike.type}
                  </div>
                  
                  {bike.seatsAvailable <= 3 && (
                    <div className="absolute top-4 right-4 bg-orange-550 bg-amber-500 text-gray-900 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      Only {bike.seatsAvailable} left
                    </div>
                  )}
                </div>

                {/* Bike Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{bike.name}</h3>
                  <p className="text-xs text-text-muted-light dark:text-text-muted-dark mt-1 font-medium leading-relaxed">
                    {bike.tagline}
                  </p>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-3 mt-4 py-4 border-y border-gray-150/40 dark:border-emerald-950/10 text-xs">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Engine</span>
                      <span className="font-bold text-gray-800 dark:text-white">{bike.specs.engine}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Mileage</span>
                      <span className="font-bold text-gray-800 dark:text-white">{bike.specs.mileage}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Weight</span>
                      <span className="font-bold text-gray-800 dark:text-white">{bike.specs.weight}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Fuel Policy</span>
                      <span className="font-bold text-gray-800 dark:text-white flex items-center gap-1">
                        <Fuel className="w-3.5 h-3.5 text-primary" />
                        {bike.specs.fuelPolicy}
                      </span>
                    </div>
                  </div>

                  {/* Policies / checklist */}
                  <div className="flex flex-col gap-2 mt-4 text-xs text-gray-650 dark:text-gray-350">
                    <div className="flex items-center gap-2 font-medium">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span>Security deposit: ₹{bike.deposit} (refundable)</span>
                    </div>
                    <div className="flex items-center gap-2 font-medium">
                      <Key className="w-4 h-4 text-primary" />
                      <span>Docs: DL, Aadhaar card required</span>
                    </div>
                    {bike.helmetIncluded && (
                      <div className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>Two helmets included free</span>
                      </div>
                    )}
                    {bike.insuranceIncluded && (
                      <div className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>Comprehensive insurance cover included</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Booking CTAs */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gray-150/40 dark:border-emerald-950/10">
                <div>
                  <span className="text-lg font-extrabold text-primary">₹{bike.pricePerDay}</span>
                  <span className="text-xs text-text-muted-light dark:text-text-muted-dark"> / day</span>
                </div>
                <button
                  onClick={() => handleBooking('bike', bike.id, bike.name, bike.image, bike.pricePerDay)}
                  className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-full font-bold text-xs shadow active:scale-95 transition-transform"
                >
                  Rent Ride
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Jeep Safaris list */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {safaris.map(safari => (
            <div key={safari.id} className="bg-white dark:bg-card-dark premium-card flex flex-col md:flex-row">
              {/* Image side */}
              <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto overflow-hidden">
                <img 
                  src={safari.image} 
                  alt={safari.destination} 
                  className="w-full h-full object-cover"
                />
                
                <div className="absolute top-4 left-4 bg-red-50 text-red-650 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  🔥 {safari.liveAvailability}
                </div>
              </div>

              {/* Detail side */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between text-xs text-primary font-bold uppercase tracking-wider mb-2">
                    <span className="flex items-center gap-1">
                      <Compass className="w-4.5 h-4.5" />
                      Off-Road Trail
                    </span>
                    <span className="text-text-muted-light dark:text-text-muted-dark font-semibold">
                      ⏱️ {safari.duration}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                    {safari.destination}
                  </h3>
                  
                  <p className="text-xs text-gray-650 dark:text-gray-300 leading-relaxed mb-4 line-clamp-3">
                    {safari.description}
                  </p>

                  <div className="flex flex-col gap-2 text-xs text-gray-650 dark:text-gray-350 border-t border-gray-150/40 dark:border-emerald-950/10 pt-4">
                    <div className="flex items-center gap-2 font-medium">
                      <UserCheck className="w-4 h-4 text-primary" />
                      <span>Certified naturalist pathfinder guide</span>
                    </div>
                    <div className="flex items-center gap-2 font-medium">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>Pickup location: {safari.pickupLocation}</span>
                    </div>
                    <div className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span>4x4 open-top vehicle with medical safety box</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-150/40 dark:border-emerald-950/10 pt-6 mt-6">
                  <div>
                    <span className="text-xl font-extrabold text-primary">₹{safari.pricePerPax}</span>
                    <span className="text-xs text-text-muted-light dark:text-text-muted-dark"> / traveler</span>
                  </div>
                  <button
                    onClick={() => handleBooking('safari', safari.id, safari.destination, safari.image, safari.pricePerPax)}
                    className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-bold text-xs shadow active:scale-95 transition-transform"
                  >
                    Book Jeep Safari
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* General Rules Box */}
      <section className="mt-12 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-550/10 rounded-[24px] p-6 flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
        <div className="flex flex-col gap-1.5 text-xs text-amber-900 dark:text-amber-400">
          <span className="font-bold">Chikmagalur Off-Road Safety Advisories</span>
          <p className="leading-relaxed">
            All bike riders must possess valid physical licenses and wear proper helmet safeguards. Safari check-in requires signing local forest entry declarations. Roads inside reserve forests close strictly at 6:00 PM due to active wildlife movement.
          </p>
        </div>
      </section>
    </div>
  );
};
