import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ChevronRight, CheckCircle2, Ticket, Printer, CalendarRange, Share2, ClipboardList } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingFlowProps {
  bookingData: {
    type: 'stay' | 'bike' | 'safari' | 'package';
    itemId: string;
    itemTitle: string;
    image: string;
    pricePerNight: number; // rate
  } | null;
  onBack: () => void;
  onFinish: () => void;
}

export const BookingFlow: React.FC<BookingFlowProps> = ({ bookingData, onBack, onFinish }) => {
  const { addBooking, addNotification } = useApp();
  const [step, setStep] = useState<1 | 2>(1); // 1: Review & Pay, 2: Success Confirmation
  const [coupon, setCoupon] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponApplied, setCouponApplied] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  
  // Dates/Duration state
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 2);
    return today.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 5);
    return today.toISOString().split('T')[0];
  });
  
  const [daysCount, setDaysCount] = useState(3);
  const [guestsCount, setGuestsCount] = useState(2);
  const [bookingIdCreated, setBookingIdCreated] = useState('');

  // Checklist state for post-booking
  const [localChecklist, setLocalChecklist] = useState<{ task: string; completed: boolean }[]>([]);

  if (!bookingData) {
    return (
      <div className="w-full h-96 flex flex-col items-center justify-center gap-4 text-gray-500">
        <p>No active booking in checkout.</p>
        <button onClick={onBack} className="bg-primary text-white px-4 py-2 rounded-full">Go Back</button>
      </div>
    );
  }

  // Calculate days count whenever dates change
  useEffect(() => {
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diff = Math.max(1, Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)));
    setDaysCount(diff);
  }, [startDate, endDate]);

  const rawTotal = bookingData.pricePerNight * daysCount;
  const serviceFee = Math.floor(rawTotal * 0.05);
  const total = rawTotal + serviceFee - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = coupon.toUpperCase().trim();

    if (code === 'MISTY20') {
      const disc = Math.floor(rawTotal * 0.2);
      setDiscountAmount(disc);
      setCouponApplied('MISTY20');
      addNotification('Coupon Applied', '20% off applied to your booking total!', 'success');
    } else if (code === 'ESTATEWELCOME') {
      const disc = Math.min(500, rawTotal);
      setDiscountAmount(disc);
      setCouponApplied('ESTATEWELCOME');
      addNotification('Coupon Applied', '₹500 flat discount applied!', 'success');
    } else {
      setCouponError('Invalid coupon code. Try MISTY20 or ESTATEWELCOME.');
    }
  };

  const handleWhatsAppBooking = () => {
    // Generate simulated booking id
    const newBkId = `MAL-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingIdCreated(newBkId);

    // Save booking request locally for Profile dashboard history
    addBooking({
      type: bookingData.type,
      itemTitle: bookingData.itemTitle,
      image: bookingData.image,
      pricePaid: total,
      details: {
        startDate: startDate,
        endDate: endDate,
        guestsCount: guestsCount,
        daysCount: daysCount,
      }
    });

    // Create message content
    const msg = `Hello Malanadu Stay, I would like to book a stay.\n\n*Resort/Homestay:* ${bookingData.itemTitle}\n*Check-In:* ${startDate}\n*Check-Out:* ${endDate}\n*Guests:* ${guestsCount}\n*Duration:* ${daysCount} Nights\n*Estimated Rate:* ₹${total}\n*Booking ID:* ${newBkId}\n\nPlease confirm availability. Thank you!`;
    const whatsappUrl = `https://wa.me/917483187572?text=${encodeURIComponent(msg)}`;

    // Open WhatsApp in new window/tab
    window.open(whatsappUrl, '_blank');

    addNotification('WhatsApp Redirected', 'Opening WhatsApp to complete reservation request.', 'success');

    // Proceed to final confirmation screen locally
    setStep(2);

    // Trigger Confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.65 }
    });

    // Prepare local checklist
    const items = [
      'Ensure to verify check-in timings with host Prakash over WhatsApp 💬',
      'Pack jackets and sweaters for the foggy valley nights 🧥',
      'Save offline directions for finding the estate road 🗺️'
    ];
    setLocalChecklist(items.map(task => ({ task, completed: false })));
  };

  const handleCheckboxToggle = (idx: number) => {
    setLocalChecklist(prev => prev.map((item, id) => id === idx ? { ...item, completed: !item.completed } : item));
  };

  const downloadSimulatedInvoice = () => {
    alert(`📥 Dynamic Invoice Downloaded successfully!\nID: ${bookingIdCreated}\nPrice Estimate: ₹${total}\nItem: ${bookingData.itemTitle}`);
  };

  const addToCalendar = () => {
    alert(`🗓️ Event successfully added to Apple / Google Calendar:\nCheckout date: ${startDate}`);
  };

  return (
    <div className="w-full page-transition pb-24 max-w-4xl mx-auto px-6 mt-8">
      {step === 1 ? (
        /* Step 1: Review checkout detail */
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          
          {/* Form details section */}
          <div className="lg:col-span-3 flex flex-col gap-6 text-left">
            <h2 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white mb-2">
              Review Reservation
            </h2>

            {/* Stay Details summary */}
            <div className="flex gap-4 bg-white dark:bg-card-dark p-4 rounded-[24px] border border-gray-150/40 dark:border-emerald-950/10">
              <img 
                src={bookingData.image} 
                alt={bookingData.itemTitle} 
                className="w-24 h-20 rounded-xl object-cover" 
              />
              <div className="flex flex-col gap-1 text-left">
                <span className="text-[10px] text-primary uppercase font-bold tracking-wider">{bookingData.type} Booking Request</span>
                <h3 className="text-sm font-extrabold text-gray-850 dark:text-white">{bookingData.itemTitle}</h3>
                <span className="text-xs text-text-muted-light dark:text-text-muted-dark">Chikmagalur, Karnataka</span>
              </div>
            </div>

            {/* Select Trip details */}
            <section className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Trip Details</h3>

              {/* Dates Selector */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 p-3 bg-white dark:bg-card-dark rounded-2xl border border-gray-150/40 dark:border-emerald-950/10">
                  <span className="text-[9px] uppercase font-bold text-primary text-left">Start Date</span>
                  <input 
                    type="date" 
                    value={startDate} 
                    onChange={e => setStartDate(e.target.value)} 
                    className="border-none p-0 bg-transparent text-xs font-semibold focus:ring-0 w-full dark:text-white"
                  />
                </div>
                <div className="flex flex-col gap-1 p-3 bg-white dark:bg-card-dark rounded-2xl border border-gray-150/40 dark:border-emerald-950/10">
                  <span className="text-[9px] uppercase font-bold text-primary text-left">End Date</span>
                  <input 
                    type="date" 
                    value={endDate} 
                    onChange={e => setEndDate(e.target.value)} 
                    className="border-none p-0 bg-transparent text-xs font-semibold focus:ring-0 w-full dark:text-white"
                  />
                </div>
              </div>

              {/* Guest Counts Selector */}
              <div className="flex justify-between items-center p-4 bg-white dark:bg-card-dark rounded-2xl border border-gray-150/40 dark:border-emerald-950/10">
                <span className="text-xs font-bold text-gray-850 dark:text-white">Travelers</span>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                    className="w-8 h-8 rounded-full border border-gray-200 dark:border-emerald-950/20 text-sm font-bold flex items-center justify-center dark:text-white"
                  >
                    -
                  </button>
                  <span className="text-xs font-extrabold dark:text-white w-4 text-center">{guestsCount}</span>
                  <button 
                    onClick={() => setGuestsCount(guestsCount + 1)}
                    className="w-8 h-8 rounded-full border border-gray-200 dark:border-emerald-950/20 text-sm font-bold flex items-center justify-center dark:text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Pricing Panel */}
          <div className="lg:col-span-2 text-left">
            <div className="glass-panel rounded-[32px] p-6 border border-white/40 shadow-xl flex flex-col gap-5">
              <h3 className="text-base font-extrabold text-gray-905 dark:text-white border-b pb-2">
                Price Breakdown
              </h3>

              <div className="flex flex-col gap-2.5 text-xs text-text-muted-light dark:text-text-muted-dark border-b pb-4">
                <div className="flex justify-between">
                  <span>₹{bookingData.pricePerNight} x {daysCount} nights</span>
                  <span className="font-bold text-gray-800 dark:text-white">₹{rawTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Local Service Charge (5%)</span>
                  <span>₹{serviceFee}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Applied Coupon Discount</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-base font-bold text-gray-905 dark:text-white">
                <span>Total Amount Due</span>
                <span className="text-lg text-primary">₹{total}</span>
              </div>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex flex-col gap-1.5 mt-2">
                <label className="text-[10px] font-bold text-primary uppercase text-left">Promotional Coupon</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    placeholder="e.g. MISTY20" 
                    className="flex-1 bg-white dark:bg-emerald-950/15 border border-gray-150 dark:border-emerald-950/10 rounded-xl px-3 py-2 text-xs focus:outline-none uppercase dark:text-white"
                  />
                  <button 
                    type="submit" 
                    className="bg-primary text-white text-xs px-4 py-2 rounded-xl font-bold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-error font-medium">{couponError}</p>}
                {couponApplied && (
                  <p className="text-[10px] text-success font-medium flex items-center gap-1">
                    <Ticket className="w-3 h-3" /> Coupon {couponApplied} activated!
                  </p>
                )}
              </form>

              {/* WhatsApp booking redirect trigger */}
              <button 
                onClick={handleWhatsAppBooking}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-emerald-600/10 active:scale-98 transition-all flex items-center justify-center gap-2 mt-4 text-sm cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.022-.08-.124-.22-.364-.34-.24-.12-1.418-.7-1.638-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-.992-.367-1.89-1.167-.698-.624-1.17-1.395-1.306-1.63-.14-.24-.015-.37.106-.49.11-.107.242-.28.363-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.195-.476-.39-.412-.54-.42-.14-.008-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.09 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.5.1.45-.06 1.418-.58 1.618-1.14.2-.56.2-1.04.14-1.14-.06-.1-.2-.16-.44-.28zM12 2C6.477 2 2 6.477 2 12c0 2.01.593 3.88 1.61 5.46L2 22l4.7-.99C8.19 21.6 9.99 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.84 0-3.55-.49-5.03-1.35l-.36-.21-2.98.63.64-2.91-.23-.37C3.17 14.41 2.75 12.78 2.75 11c0-5.1 4.15-9.25 9.25-9.25s9.25 4.15 9.25 9.25S17.1 20 12 20z"/>
                </svg>
                Confirm Booking on WhatsApp
              </button>

              <span className="text-[10px] text-center text-text-muted-light dark:text-text-muted-dark leading-normal">
                WhatsApp redirection connects you instantly to the estate hosts.
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Step 2: Confirmation screen */
        <motion.div 
          className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8 py-10"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center text-success border border-success/20">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white animate-bounce">
              Reservation Inquiry Sent!
            </h2>
            <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
              We have launched WhatsApp to verify dates with the host. Your inquiry ID is <span className="font-bold text-gray-850 dark:text-white">{bookingIdCreated}</span>.
            </p>
          </div>

          {/* Preparatory checklist */}
          <div className="w-full text-left bg-white dark:bg-card-dark p-6 rounded-[24px] border border-gray-150/40 dark:border-emerald-950/10 flex flex-col gap-4">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2">
              <ClipboardList className="w-4.5 h-4.5" />
              Chikmagalur Travel Preparation Checklist
            </h3>
            
            <div className="flex flex-col gap-3">
              {localChecklist.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => handleCheckboxToggle(idx)}
                  className="flex items-center gap-3 cursor-pointer select-none text-xs font-semibold text-gray-750 dark:text-gray-250 py-1"
                >
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    item.completed ? 'bg-primary border-primary text-white' : 'border-gray-300 dark:border-emerald-950/30'
                  }`}>
                    {item.completed && <CheckCircle2 className="w-3.5 h-3.5 fill-white text-primary" />}
                  </div>
                  <span className={item.completed ? 'line-through text-gray-400' : ''}>
                    {item.task}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action tools */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-4">
            <button 
              onClick={downloadSimulatedInvoice}
              className="flex items-center justify-center gap-2 bg-white dark:bg-emerald-950/10 border border-gray-150 dark:border-emerald-950/15 text-xs font-bold py-3.5 px-4 rounded-xl active:scale-95 transition-transform text-gray-800 dark:text-white shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4 text-primary" />
              Print Estimation Info
            </button>
            <button 
              onClick={addToCalendar}
              className="flex items-center justify-center gap-2 bg-white dark:bg-emerald-950/10 border border-gray-150 dark:border-emerald-950/15 text-xs font-bold py-3.5 px-4 rounded-xl active:scale-95 transition-transform text-gray-800 dark:text-white shadow-sm cursor-pointer"
            >
              <CalendarRange className="w-4 h-4 text-primary" />
              Add to Calendar
            </button>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(`Booked stay: ${bookingData.itemTitle} id ${bookingIdCreated}`);
                alert('Trip details saved in clipboard!');
              }}
              className="flex items-center justify-center gap-2 bg-white dark:bg-emerald-950/10 border border-gray-150 dark:border-emerald-950/15 text-xs font-bold py-3.5 px-4 rounded-xl active:scale-95 transition-transform text-gray-800 dark:text-white shadow-sm cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-primary" />
              Share Trip Itinerary
            </button>
          </div>

          <button 
            onClick={onFinish}
            className="bg-primary hover:bg-primary-hover text-white px-10 py-3.5 rounded-full font-bold shadow-lg active:scale-95 transition-transform text-sm mt-6 flex items-center gap-2 cursor-pointer"
          >
            Explore Dashboard
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </motion.div>
      )}
    </div>
  );
};
