import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Check, ClipboardCheck, LayoutGrid, Image, DollarSign, MapPin, Tag, X, Edit, Trash } from 'lucide-react';

// ==========================================
// 1. HOST DASHBOARD (Preserved for compatibility)
// ==========================================
export const HostDashboard: React.FC = () => {
  return (
    <div className="w-full text-center py-20 text-xs text-gray-400">
      Host Partner Portal has been merged into Admin System administration.
    </div>
  );
};

// ==========================================
// 2. ADMIN DASHBOARD / PANEL
// ==========================================
export const AdminDashboard: React.FC = () => {
  const { properties, addProperty, verifyProperty, deleteProperty, updateProperty, bookings, cancelBooking, addNotification } = useApp();

  // Edit State
  const [editingProperty, setEditingProperty] = useState<any | null>(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editLocation, setEditLocation] = useState<'Chikmagalur' | 'Kalasa' | 'Kadur'>('Chikmagalur');
  const [editAvailable, setEditAvailable] = useState(true);
  const [editDesc, setEditDesc] = useState('');

  const handleStartEdit = (p: any) => {
    setEditingProperty(p);
    setEditName(p.name);
    setEditPrice(p.pricePerNight.toString());
    setEditImage(p.image);
    setEditLocation(p.location as any);
    setEditAvailable(p.isAvailableToday);
    setEditDesc(p.description);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    const updated = {
      ...editingProperty,
      name: editName,
      pricePerNight: parseInt(editPrice) || 3000,
      image: editImage,
      location: editLocation,
      isAvailableToday: editAvailable,
      description: editDesc
    };

    updateProperty(updated);
    setEditingProperty(null);
  };

  // New Stay Form State
  const [stayName, setStayName] = useState('');
  const [stayTagline, setStayTagline] = useState('');
  const [stayDesc, setStayDesc] = useState('');
  const [stayPrice, setStayPrice] = useState('');
  const [stayLocation, setStayLocation] = useState<'Chikmagalur' | 'Kalasa' | 'Kadur'>('Chikmagalur');
  const [stayType, setStayType] = useState<'homestay' | 'resort' | 'budget'>('homestay');
  const [stayImage, setStayImage] = useState('https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&q=80&w=800');
  const [stayDistance, setStayDistance] = useState('0 km (Inside Estate)');
  
  // Amenities selection list
  const availableAmenities = [
    'Single Origin Espresso Bar',
    'Infinity Swimming Pool',
    'Indoor Stone Fireplace',
    'Locally Curated Malnad Meals',
    'Cardamom Estate Walk',
    'Private Bonfire Area',
    'High-Speed Wi-Fi',
    'Hot Spring Bath'
  ];
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(['High-Speed Wi-Fi', 'Private Bonfire Area']);

  const handleAmenityToggle = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const handlePublishStay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stayName || !stayPrice) {
      alert('Please fill out the Stay Name and Price per night.');
      return;
    }

    addProperty({
      type: stayType,
      name: stayName,
      tagline: stayTagline,
      description: stayDesc,
      image: stayImage,
      gallery: [stayImage],
      location: stayLocation,
      distanceToCoffeeEstate: stayDistance,
      pricePerNight: parseInt(stayPrice) || 3000,
      freeCancellation: true,
      instantBooking: true,
      isAvailableToday: true,
      host: {
        name: 'Madhusudan Gowda',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
        isSuperhost: true,
        languages: ['Kannada', 'English'],
        responseTime: 'within minutes'
      },
      amenities: selectedAmenities,
      nearbyAttractions: [
        { name: 'Mullayanagiri Peak', distance: '8 km' },
        { name: 'Abbey Falls', distance: '12 km' }
      ],
      weather: { temp: '19°C', condition: 'Misty', sunrise: '6:00 AM', sunset: '6:40 PM' }
    });

    addNotification(
      'Listing Published',
      `"${stayName}" has been successfully added to approvals verification queue!`,
      'success'
    );

    // Reset Form Fields
    setStayName('');
    setStayTagline('');
    setStayDesc('');
    setStayPrice('');
    setStayImage('https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&q=80&w=800');
    setStayDistance('0 km (Inside Estate)');
    setSelectedAmenities(['High-Speed Wi-Fi', 'Private Bonfire Area']);
  };

  // Listings approval queue (items where isVerified is false)
  const pendingApprovals = properties.filter(p => !p.isVerified);
  const activeVerifiedStays = properties.filter(p => p.isVerified);

  return (
    <div className="w-full page-transition pb-24 max-w-7xl mx-auto px-6 mt-8">
      
      {/* Page header title */}
      <div className="flex flex-col gap-2 mb-8 text-left border-b pb-4">
        <h2 className="text-3xl font-display font-extrabold text-gray-905 dark:text-white">
          Admin Portal Dashboard
        </h2>
        <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
          Publish new properties, verify newly submitted listings, and update resort cover photos.
        </p>
      </div>

      {/* Bento Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 text-xs text-left">
        <div className="bg-white dark:bg-card-dark p-5 rounded-[24px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex flex-col gap-0.5">
          <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Registered Properties</span>
          <span className="text-2xl font-extrabold text-primary">{properties.length} Total</span>
        </div>
        <div className="bg-white dark:bg-card-dark p-5 rounded-[24px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex flex-col gap-0.5">
          <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Live & Verified</span>
          <span className="text-2xl font-extrabold text-emerald-600">{activeVerifiedStays.length} Listings</span>
        </div>
        <div className="bg-white dark:bg-card-dark p-5 rounded-[24px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex flex-col gap-0.5">
          <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-bold uppercase tracking-wider">Pending Verification</span>
          <span className="text-2xl font-extrabold text-amber-500">{pendingApprovals.length} Approval requests</span>
        </div>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        
        {/* Left Column: Form to add stay property (spans 2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-6 text-left">
          <div className="bg-white dark:bg-card-dark p-6 rounded-[28px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm">
            <h3 className="text-base font-bold text-gray-905 dark:text-white border-b pb-3 mb-5 flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary" /> Publish New Stay listing
            </h3>

            <form onSubmit={handlePublishStay} className="flex flex-col gap-4 text-xs font-semibold text-gray-700 dark:text-gray-300">
              
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Stay Name</label>
                <div className="relative">
                  <LayoutGrid className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    required 
                    value={stayName}
                    onChange={e => setStayName(e.target.value)}
                    placeholder="e.g. The Pepper Valley Ridge"
                    className="w-full pl-9 pr-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white"
                  />
                </div>
              </div>

              {/* Tagline */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Short Tagline</label>
                <input 
                  type="text" 
                  value={stayTagline}
                  onChange={e => setStayTagline(e.target.value)}
                  placeholder="e.g. Luxury cottages overlooking tea valleys"
                  className="w-full px-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Stay Description</label>
                <textarea 
                  rows={3}
                  value={stayDesc}
                  onChange={e => setStayDesc(e.target.value)}
                  placeholder="Describe plantation walks, history, dining details..."
                  className="w-full px-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white resize-none"
                />
              </div>

              {/* Location & Type selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-primary">Select Region</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <select
                      value={stayLocation}
                      onChange={e => setStayLocation(e.target.value as any)}
                      className="w-full pl-9 pr-2 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white"
                    >
                      <option value="Chikmagalur">Chikmagalur</option>
                      <option value="Kalasa">Kalasa</option>
                      <option value="Kadur">Kadur</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-primary">Stay Category</label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <select
                      value={stayType}
                      onChange={e => setStayType(e.target.value as any)}
                      className="w-full pl-9 pr-2 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white"
                    >
                      <option value="homestay">Homestay</option>
                      <option value="resort">Resort</option>
                      <option value="budget">Budget Cabin</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Rate & Distance */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-primary">Price / Night (₹)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input 
                      type="number" 
                      required
                      value={stayPrice}
                      onChange={e => setStayPrice(e.target.value)}
                      placeholder="e.g. 3500"
                      className="w-full pl-9 pr-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-primary">Coffee Estate Distance</label>
                  <input 
                    type="text" 
                    value={stayDistance}
                    onChange={e => setStayDistance(e.target.value)}
                    placeholder="e.g. 0 km (Inside Estate)"
                    className="w-full px-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white"
                  />
                </div>
              </div>

              {/* Photo Image URL */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Cover Photo Image URL</label>
                <div className="relative">
                  <Image className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    required
                    value={stayImage}
                    onChange={e => setStayImage(e.target.value)}
                    placeholder="Paste Unsplash or other CDN image URL..."
                    className="w-full pl-9 pr-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white font-mono text-[10px]"
                  />
                </div>
              </div>

              {/* Amenities checkboxes */}
              <div className="flex flex-col gap-2 mt-1">
                <label className="text-[10px] uppercase font-bold text-primary">Select Amenities</label>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  {availableAmenities.map(amenity => {
                    const isChecked = selectedAmenities.includes(amenity);
                    return (
                      <label 
                        key={amenity}
                        onClick={() => handleAmenityToggle(amenity)}
                        className={`flex items-center gap-2 p-2 rounded-xl border cursor-pointer select-none transition-colors ${
                          isChecked ? 'border-primary bg-primary/5 text-primary' : 'border-gray-150 dark:border-emerald-950/10'
                        }`}
                      >
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                          isChecked ? 'bg-primary border-primary text-white' : 'border-gray-300'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                        </div>
                        <span className="line-clamp-1">{amenity}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-primary/10 active:scale-98 transition-transform mt-3 cursor-pointer"
              >
                Publish Stay Listing
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: approvals and stays checklist (spans 3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-8 text-left">
          
          {/* Verification approval list */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[28px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm flex-1">
            <h3 className="text-base font-bold text-gray-905 dark:text-white border-b pb-3 mb-6 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-primary animate-pulse" /> Pending Approval Registry Queue
            </h3>

            {pendingApprovals.length === 0 ? (
              <div className="text-center py-16 text-xs text-gray-400 flex flex-col gap-2 items-center justify-center">
                <span>✨ Verification registry is fully cleared!</span>
                <span className="text-[10px] text-gray-450">Use the form on the left to submit a stay and test real-time approval.</span>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {pendingApprovals.map(prop => (
                  <div key={prop.id} className="p-4 bg-gray-50/50 dark:bg-emerald-950/5 rounded-2xl border border-gray-150/40 dark:border-emerald-950/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={prop.image} alt={prop.name} className="w-16 h-14 rounded-xl object-cover shrink-0" />
                      <div className="flex flex-col gap-0.5 text-xs text-left">
                        <span className="bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400 text-[8px] font-bold px-2 py-0.5 rounded-full w-fit uppercase mb-1">
                          {prop.location} • {prop.type}
                        </span>
                        <h4 className="font-extrabold text-gray-850 dark:text-white leading-tight">
                          {prop.name}
                        </h4>
                        <span className="font-semibold text-primary">₹{prop.pricePerNight} / night</span>
                      </div>
                    </div>

                    <div className="flex gap-2 self-end sm:self-center">
                      <button 
                        onClick={() => verifyProperty(prop.id)}
                        className="bg-primary hover:bg-primary-hover text-white text-[10px] font-bold px-3.5 py-2 rounded-xl flex items-center gap-1 active:scale-95 transition-transform cursor-pointer shadow"
                      >
                        <Check className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button 
                        onClick={() => deleteProperty(prop.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-650 text-[10px] font-bold px-3.5 py-2 rounded-xl flex items-center gap-1 active:scale-95 transition-transform cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active stays list review */}
          <div className="bg-white dark:bg-card-dark p-6 rounded-[28px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm">
            <h3 className="text-base font-bold text-gray-905 dark:text-white border-b pb-3 mb-6">
              Verified Live Properties ({activeVerifiedStays.length})
            </h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-1">
              {activeVerifiedStays.map(p => (
                <div key={p.id} className="p-3 bg-gray-55/50 dark:bg-emerald-950/5 rounded-2xl border border-gray-150/30 dark:border-emerald-950/10 flex items-center justify-between gap-2.5 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={p.image} alt={p.name} className="w-12 h-10 rounded-lg object-cover shrink-0" />
                    <div className="flex flex-col gap-0.5 text-left min-w-0">
                      <span className="font-bold text-gray-805 dark:text-white line-clamp-1">{p.name}</span>
                      <span className="text-[9px] text-gray-400">{p.location} • ₹{p.pricePerNight}/night • {p.isAvailableToday ? 'Available' : 'Unavailable'}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button 
                      onClick={() => handleStartEdit(p)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-emerald-950/30 rounded-lg text-teal-700 dark:text-teal-400 cursor-pointer"
                      title="Edit Resort"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteProperty(p.id)}
                      className="p-2 hover:bg-red-55 dark:hover:bg-red-950/20 rounded-lg text-red-500 cursor-pointer"
                      title="Delete Resort"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Customer Booking Requests Log Section */}
      <div className="bg-white dark:bg-card-dark p-6 rounded-[28px] border border-gray-150/40 dark:border-emerald-950/10 shadow-sm mt-10 text-left">
        <h3 className="text-base font-bold text-gray-905 dark:text-white border-b pb-3 mb-6 flex items-center gap-2">
          <ClipboardCheck className="w-5 h-5 text-primary" /> Customer Booking Requests Log
        </h3>

        {bookings.length === 0 ? (
          <div className="text-center py-16 text-xs text-gray-400">
            No booking requests have been received yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 dark:border-emerald-950/10 text-gray-400 uppercase font-bold text-[9px] tracking-wider">
                  <th className="py-3 px-4">Booking ID</th>
                  <th className="py-3 px-4">Customer Details</th>
                  <th className="py-3 px-4">Resort / Item</th>
                  <th className="py-3 px-4">Dates & Duration</th>
                  <th className="py-3 px-4">Total Paid</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(bk => (
                  <tr key={bk.id} className="border-b border-gray-100/50 dark:border-emerald-950/5 hover:bg-gray-50/20">
                    <td className="py-4 px-4 font-mono font-bold text-teal-800 dark:text-teal-400">{bk.id}</td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-805 dark:text-white">{bk.userName || 'Guest User'}</span>
                        <span className="text-[10px] text-gray-450">{bk.userEmail || 'guest@example.com'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <img src={bk.image} alt={bk.itemTitle} className="w-10 h-8 rounded object-cover shrink-0" />
                        <span className="font-bold text-gray-805 dark:text-white">{bk.itemTitle}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col">
                        <span>{bk.details.startDate} to {bk.details.endDate}</span>
                        <span className="text-[10px] text-gray-450">{bk.details.daysCount || 1} Days / {bk.details.guestsCount || 1} Guests</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-bold text-primary">₹{bk.pricePaid}</td>
                    <td className="py-4 px-4">
                      <span className="bg-emerald-100 text-emerald-805 dark:bg-emerald-950/20 dark:text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        Confirmed
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button
                        onClick={() => cancelBooking(bk.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-650 text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                      >
                        Cancel Request
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Property Modal Overlay */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card-dark rounded-3xl border border-gray-150/40 dark:border-emerald-950/15 shadow-2xl p-6 max-w-md w-full flex flex-col gap-4 text-xs font-semibold text-gray-700 dark:text-gray-300">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-base font-bold text-gray-905 dark:text-white flex items-center gap-1.5">
                <Edit className="w-5 h-5 text-primary" /> Edit Resort Details
              </h3>
              <button onClick={() => setEditingProperty(null)} className="text-gray-400 hover:text-gray-650 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3 text-left">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Resort Name</label>
                <input 
                  type="text" 
                  required
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-primary">Price / Night (₹)</label>
                  <input 
                    type="number" 
                    required
                    value={editPrice}
                    onChange={e => setEditPrice(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white text-xs"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold text-primary">Location Region</label>
                  <select
                    value={editLocation}
                    onChange={e => setEditLocation(e.target.value as any)}
                    className="w-full px-2 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white text-xs"
                  >
                    <option value="Chikmagalur">Chikmagalur</option>
                    <option value="Kalasa">Kalasa</option>
                    <option value="Kadur">Kadur</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Resort Image URL</label>
                <input 
                  type="text" 
                  required
                  value={editImage}
                  onChange={e => setEditImage(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white font-mono text-[9px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-primary">Description</label>
                <textarea 
                  rows={3}
                  value={editDesc}
                  onChange={e => setEditDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white resize-none text-xs"
                />
              </div>

              <div className="flex items-center justify-between py-2 border-t border-b border-gray-100 dark:border-emerald-950/10">
                <label className="text-[10px] uppercase font-bold text-primary">Is Resort Available Today</label>
                <button
                  type="button"
                  onClick={() => setEditAvailable(!editAvailable)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-300 focus:outline-none cursor-pointer ${
                    editAvailable ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                    editAvailable ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/10 active:scale-98 transition-transform mt-2 cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
