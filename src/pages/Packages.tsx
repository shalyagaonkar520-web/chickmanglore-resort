import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Award, CheckCircle, Clock } from 'lucide-react';

interface PackagesProps {
  onBook: (bookingData: {
    type: 'package';
    itemId: string;
    itemTitle: string;
    image: string;
    pricePerNight: number;
  }) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onBook }) => {
  const { packages } = useApp();

  const handleBooking = (pkgId: string, name: string, image: string, rate: number) => {
    onBook({
      type: 'package',
      itemId: pkgId,
      itemTitle: name,
      image,
      pricePerNight: rate
    });
  };

  return (
    <div className="w-full page-transition pb-24 max-w-5xl mx-auto px-6 mt-8">
      {/* Header Info */}
      <div className="flex flex-col gap-2 mb-10 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-900 dark:text-white">
          Botanical Tour Packages
        </h2>
        <p className="text-sm text-text-muted-light dark:text-text-muted-dark max-w-xl">
          Complete pre-arranged weekend journeys featuring boutique plantation cottage stays, guided trekking paths, safari permits, and signature food tastings.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {packages.map(pkg => (
          <div key={pkg.id} className="bg-white dark:bg-card-dark premium-card flex flex-col">
            {/* Edge image banner */}
            <div className="relative h-64 md:h-96 w-full overflow-hidden">
              <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between text-white gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="bg-accent text-gray-900 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit">
                    Signature Trail
                  </span>
                  <h3 className="text-2xl md:text-4xl font-display font-extrabold leading-tight">
                    {pkg.name}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-200/90 font-medium">
                    {pkg.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-semibold">
                  <Clock className="w-4 h-4" />
                  {pkg.duration}
                </div>
              </div>
            </div>

            {/* Split layout inside card */}
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-5 gap-10">
              {/* Day Timeline */}
              <div className="lg:col-span-3 flex flex-col gap-6">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Day-by-Day Journey Itinerary
                </h4>
                
                <div className="relative border-l-2 border-primary/20 pl-6 ml-3 flex flex-col gap-8 py-2">
                  {pkg.itinerary.map((dayPlan, dIdx) => (
                    <div key={dIdx} className="relative">
                      {/* Timeline node */}
                      <span className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-card-dark flex items-center justify-center text-[9px] text-white font-extrabold shadow">
                        {dayPlan.day}
                      </span>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-extrabold text-gray-850 dark:text-white uppercase tracking-wider">
                          Day {dayPlan.day} • {dayPlan.title}
                        </span>
                        <p className="text-xs leading-relaxed text-gray-650 dark:text-gray-300">
                          {dayPlan.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions and Booking Bar */}
              <div className="lg:col-span-2 flex flex-col justify-between gap-8 bg-gray-50/50 dark:bg-emerald-950/10 p-6 rounded-[24px] border border-gray-150/40 dark:border-emerald-950/5">
                <div className="flex flex-col gap-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-teal-800 dark:text-teal-400 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Package Inclusions
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {pkg.inclusions.map((inc, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 text-xs text-gray-650 dark:text-gray-350 font-semibold leading-relaxed">
                        <CheckCircle className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 pt-6 border-t border-gray-200 dark:border-emerald-950/20">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase">Price per traveler</span>
                      <div className="flex items-center gap-1.5">
                        {pkg.pricePerPax && pkg.oldPricePerPax && (
                          <span className="text-xs text-gray-400 line-through">₹{pkg.oldPricePerPax}</span>
                        )}
                        <span className="text-2xl font-extrabold text-primary">₹{pkg.pricePerPax}</span>
                      </div>
                    </div>
                    
                    <span className="bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Save ₹2,500
                    </span>
                  </div>

                  <button
                    onClick={() => handleBooking(pkg.id, pkg.name, pkg.image, pkg.pricePerPax)}
                    className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-bold shadow-md shadow-primary/10 active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    ⚡ Secure Package Bookings
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
