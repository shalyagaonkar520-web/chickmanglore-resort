import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Calendar, Sun, Moon, LogOut, ShieldCheck, Ticket, ScrollText, CheckSquare } from 'lucide-react';

interface ProfileProps {
  onSelectProperty: (id: string) => void;
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onSelectProperty, onLogout }) => {
  const { currentUser, bookings, properties, wishlist, toggleWishlist, cancelBooking, darkMode, setDarkMode } = useApp();
  const [pendingCancelId, setPendingCancelId] = useState<string | null>(null);

  // Find properties in wishlist
  const wishlistedProperties = properties.filter(p => wishlist.includes(p.id));

  return (
    <div className="w-full page-transition pb-24 max-w-6xl mx-auto px-6 mt-8">
      {/* Visual Profile header card */}
      <div className="glass-panel p-6 rounded-[32px] border border-white/50 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 text-left">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <img 
            src={currentUser?.avatar} 
            alt={currentUser?.name} 
            className="w-20 h-20 rounded-full object-cover border-4 border-primary shadow-md"
          />
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <h2 className="text-xl font-display font-extrabold text-gray-905 dark:text-white">
                {currentUser?.name}
              </h2>
              <span className="bg-primary/15 text-primary text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {currentUser?.role} traveler
              </span>
            </div>
            <p className="text-xs text-text-muted-light dark:text-text-muted-dark font-medium">
              {currentUser?.email}
            </p>
            <span className="text-[10px] text-gray-400 font-semibold mt-1">
              Member since June 2026
            </span>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-11 h-11 bg-gray-100 hover:bg-gray-200 dark:bg-emerald-950/20 dark:text-white rounded-xl flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            title="Toggle Light/Dark Theme"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-teal-850" />}
          </button>
          
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-650 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-950/30 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Grid Split Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Side: Policies & Guidelines (Static normal dashboard blocks) */}
        <div className="flex flex-col gap-8 text-left">
          
          {/* Guest Stay Policies */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex flex-col gap-4">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2 border-b pb-3">
              <CheckSquare className="w-5 h-5" /> Guest Stay Policies
            </h3>

            <div className="flex flex-col gap-3 text-xs text-text-muted-light dark:text-text-muted-dark leading-relaxed">
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-gray-800 dark:text-white">🕒 Timings & Check-In</span>
                <span>Standard check-in is at 12:00 PM. Check-out is at 11:00 AM to allow cleaning sweeps.</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-gray-800 dark:text-white">🔇 Forest Solitude Cap</span>
                <span>Quiet hours are strictly observed from 10:00 PM to 6:00 AM to respect valley wildlife.</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-gray-800 dark:text-white">🌿 Eco-Conscious Decorum</span>
                <span>Littering inside coffee plantations is prohibited. cardamoms are fragile; do not harvest without estate guides.</span>
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex flex-col gap-4">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2 border-b pb-3">
              <ScrollText className="w-5 h-5" /> Terms & Conditions
            </h3>

            <div className="flex flex-col gap-3 text-xs text-text-muted-light dark:text-text-muted-dark leading-relaxed">
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-gray-800 dark:text-white">💰 Payments & Booking</span>
                <span>Malanadu Stay acts as a local stay aggregator. Final availability is verified directly via WhatsApp conversation.</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-gray-800 dark:text-white">🪪 Identity Verification</span>
                <span>A valid government-issued photo ID (Aadhaar or Passport) must be shared on WhatsApp prior to check-in.</span>
              </div>
            </div>
          </div>

          {/* Available Coupons */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex flex-col gap-4">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2 border-b pb-3">
              <Ticket className="w-5 h-5" /> Active Promos
            </h3>

            <div className="flex flex-col gap-3 text-xs">
              <div className="p-3 bg-teal-50 dark:bg-emerald-950/20 border border-teal-200/20 rounded-xl flex items-center justify-between">
                <div className="flex flex-col gap-0.5 text-teal-800 dark:text-teal-400">
                  <span className="font-extrabold">MISTY20</span>
                  <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark">20% off all estate bookings.</span>
                </div>
              </div>
              
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200/20 rounded-xl flex items-center justify-between">
                <div className="flex flex-col gap-0.5 text-amber-800 dark:text-amber-400">
                  <span className="font-extrabold">ESTATEWELCOME</span>
                  <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark">Flat ₹500 discount for new users.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Booking Inquiries & Wishlists (Spans 2 columns) */}
        <div className="lg:col-span-2 flex flex-col gap-8 text-left">
          
          {/* WhatsApp Reservation Requests */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2 border-b pb-3 mb-6">
              <Calendar className="w-5 h-5" /> WhatsApp Booking Requests
            </h3>

            {bookings.length === 0 ? (
              <div className="text-center py-10 text-xs text-gray-400">
                No active booking request found. Click Explore on stays to reserve on WhatsApp!
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {bookings.map(bk => (
                  <div key={bk.id} className="p-4 bg-gray-50/50 dark:bg-emerald-950/5 rounded-2xl border border-gray-150/40 dark:border-emerald-950/10 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <div className="flex items-center gap-3">
                      <img src={bk.image} alt={bk.itemTitle} className="w-16 h-14 rounded-xl object-cover shrink-0" />
                      <div className="flex flex-col gap-0.5 text-xs">
                        <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[8px] font-bold px-2 py-0.5 rounded-full w-fit uppercase tracking-wider mb-1">
                          Inquiry Sent
                        </span>
                        <h4 className="font-extrabold text-gray-850 dark:text-white leading-tight">
                          {bk.itemTitle}
                        </h4>
                        <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark">
                          Request Date: {bk.bookingDate}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2.5 self-end sm:self-center">
                      <div className="text-right flex flex-col gap-0.5">
                        <span className="text-sm font-extrabold text-primary font-mono">₹{bk.pricePaid}</span>
                        <span className="text-[8px] text-emerald-600 font-bold flex items-center gap-0.5 justify-end">
                          <ShieldCheck className="w-3.5 h-3.5" /> WHATSAPP INQUIRY
                        </span>
                      </div>
                      
                      {pendingCancelId === bk.id ? (
                        <div className="flex gap-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              cancelBooking(bk.id);
                              setPendingCancelId(null);
                            }}
                            className="text-[9px] text-white bg-red-600 hover:bg-red-700 font-extrabold uppercase tracking-wider px-2 py-1 rounded transition-colors cursor-pointer"
                          >
                            Confirm Cancel
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setPendingCancelId(null);
                            }}
                            className="text-[9px] text-gray-600 bg-gray-100 dark:bg-emerald-950/20 font-extrabold uppercase tracking-wider px-2 py-1 rounded transition-colors cursor-pointer"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setPendingCancelId(bk.id);
                          }}
                          className="text-[9px] text-red-500 hover:text-red-700 font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer bg-red-50 dark:bg-red-950/15 px-2 py-1 rounded transition-colors"
                        >
                          Remove Request
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Stays Wishlist */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2 border-b pb-3 mb-6">
              <Heart className="w-5 h-5" /> Saved Stays Wishlist
            </h3>

            {wishlistedProperties.length === 0 ? (
              <div className="text-center py-10 text-xs text-gray-400">
                Your wishlist is empty. Tap the heart icons on the stay cards to save properties!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {wishlistedProperties.map(prop => (
                  <div 
                    key={prop.id} 
                    onClick={() => onSelectProperty(prop.id)}
                    className="group border border-gray-150/40 dark:border-emerald-950/10 rounded-2xl overflow-hidden cursor-pointer bg-white dark:bg-card-dark shadow-sm hover:shadow"
                  >
                    <div className="relative aspect-video">
                      <img src={prop.image} alt={prop.name} className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(prop.id);
                        }}
                        className="absolute top-3 right-3 w-9 h-9 bg-white/95 dark:bg-emerald-950/85 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-90 transition-all z-20 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                      </button>
                    </div>
                    <div className="p-3 text-xs">
                      <h4 className="font-extrabold text-gray-850 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                        {prop.name}
                      </h4>
                      <p className="text-[10px] text-text-muted-light dark:text-text-muted-dark mt-0.5">
                        {prop.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
