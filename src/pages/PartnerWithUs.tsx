import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { 
  Building, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Hotel, 
  IndianRupee, 
  FileText, 
  Upload, 
  X, 
  CheckCircle, 
  ArrowLeft,
  Sparkles,
  Info
} from 'lucide-react';

interface PartnerWithUsProps {
  onBack: () => void;
  onNavigateToAdmin?: () => void;
}

export const PartnerWithUs: React.FC<PartnerWithUsProps> = ({ onBack, onNavigateToAdmin }) => {
  const { addProperty, addNotification } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [resortName, setResortName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [locationText, setLocationText] = useState('');
  const [region, setRegion] = useState<'Chikmagalur' | 'Kalasa' | 'Kadur'>('Chikmagalur');
  const [roomsCount, setRoomsCount] = useState('');
  const [pricePerNight, setPricePerNight] = useState('');
  const [description, setDescription] = useState('');
  
  // Image Upload states
  const [imageFiles, setImageFiles] = useState<{ file: File; preview: string }[]>([]);
  const [imageInputUrl, setImageInputUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Submission / Success states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handle image files selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const newImages = filesArray.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      setImageFiles(prev => [...prev, ...newImages].slice(0, 5)); // cap at 5 images
      setErrors(prev => ({ ...prev, images: '' }));
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      const filesArray = Array.from(e.dataTransfer.files);
      const imageTypeFiles = filesArray.filter(file => file.type.startsWith('image/'));
      
      if (imageTypeFiles.length === 0) {
        setErrors(prev => ({ ...prev, images: 'Please upload image files only.' }));
        return;
      }

      const newImages = imageTypeFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      setImageFiles(prev => [...prev, ...newImages].slice(0, 5));
      setErrors(prev => ({ ...prev, images: '' }));
    }
  };

  const removeImage = (index: number) => {
    setImageFiles(prev => {
      const target = prev[index];
      if (target) {
        URL.revokeObjectURL(target.preview);
      }
      return prev.filter((_, idx) => idx !== index);
    });
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!resortName.trim()) newErrors.resortName = 'Resort name is required';
    if (!ownerName.trim()) newErrors.ownerName = 'Owner full name is required';
    
    // Contact validation
    if (!contactNumber.trim()) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (!/^\+?[0-9\s\-()]{10,15}$/.test(contactNumber.trim())) {
      newErrors.contactNumber = 'Please enter a valid phone number (10+ digits)';
    }

    // Email validation
    if (!emailAddress.trim()) {
      newErrors.emailAddress = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())) {
      newErrors.emailAddress = 'Please enter a valid email address';
    }

    if (!locationText.trim()) newErrors.locationText = 'Resort location (City, State) is required';
    
    if (!roomsCount) {
      newErrors.roomsCount = 'Number of rooms is required';
    } else if (parseInt(roomsCount) <= 0) {
      newErrors.roomsCount = 'Must be greater than 0';
    }

    if (!pricePerNight) {
      newErrors.pricePerNight = 'Price per night is required';
    } else if (parseInt(pricePerNight) <= 0) {
      newErrors.pricePerNight = 'Price must be greater than 0';
    }

    if (!description.trim()) {
      newErrors.description = 'Resort description is required';
    } else if (description.trim().length < 20) {
      newErrors.description = 'Description should be at least 20 characters long';
    }

    if (imageFiles.length === 0 && !imageInputUrl.trim()) {
      newErrors.images = 'Please upload at least one image or paste an image URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      // scroll to first error
      const firstErrorKey = Object.keys(errors)[0];
      const element = document.getElementById(firstErrorKey);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    // Simulate upload delay
    setTimeout(() => {
      // Choose an image: either the first uploaded preview, the custom URL, or a fallback default
      const finalImage = imageFiles.length > 0 
        ? imageFiles[0].preview 
        : imageInputUrl.trim() || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800';

      const gallery = imageFiles.length > 0
        ? imageFiles.map(img => img.preview)
        : [finalImage];

      // Add property to context
      addProperty({
        type: 'resort',
        name: resortName,
        tagline: `Premium resort in ${locationText.split(',')[0]} run by ${ownerName}`,
        description: description,
        image: finalImage,
        gallery: gallery,
        location: region, // system category mappings
        distanceToCoffeeEstate: '1.2 km (Scenic Trail)',
        pricePerNight: parseInt(pricePerNight),
        freeCancellation: true,
        instantBooking: false,
        isAvailableToday: true,
        host: {
          name: ownerName,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
          isSuperhost: false,
          languages: ['Kannada', 'English'],
          responseTime: 'within 2 hours'
        },
        amenities: ['Infinity Swimming Pool', 'Locally Curated Malnad Meals', 'High-Speed Wi-Fi', 'Private Bonfire Area'],
        nearbyAttractions: [
          { name: 'Waterfall Viewpoint', distance: '3.5 km' },
          { name: 'Coffee Estate Walk', distance: '0.5 km' }
        ],
        weather: {
          temp: '22°C',
          condition: 'Breezy',
          sunrise: '6:02 AM',
          sunset: '6:38 PM'
        }
      });

      // Notify host and user
      addNotification(
        'New Resort Listing Submitted 🛎️',
        `Resort "${resortName}" has been submitted successfully for verification. Review code: ${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        'success'
      );

      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="w-full page-transition pb-24 text-left">
      {/* Background Banner */}
      <section className="relative w-full h-[240px] md:h-[350px] overflow-hidden flex flex-col justify-end">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 ease-out scale-103"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1800')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-light via-black/30 to-black/45 dark:from-bg-dark" />

        <div className="relative z-10 max-w-4xl w-full mx-auto px-6 pb-8 md:pb-12 text-white flex flex-col gap-2">
          <button 
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-teal-200 hover:text-white transition-colors cursor-pointer w-fit mb-3 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Explore
          </button>
          
          <div className="flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-widest text-teal-200 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Grow Your Business With Us
          </div>
          <h2 className="text-2xl md:text-4xl font-display font-extrabold tracking-tight drop-shadow-sm leading-none">
            Partner With Us – List Your Resort
          </h2>
          <p className="text-xs md:text-sm text-neutral-250/95 max-w-xl drop-shadow-sm mt-1">
            Own a resort? Partner with us to reach more customers and grow your business. Submit your details below, and our team will review your request and get in touch with you shortly.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto w-full px-6 mt-8 animate-fadeIn">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="form-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white dark:bg-card-dark p-6 md:p-8 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-lg"
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-xs font-semibold text-gray-700 dark:text-gray-300">
                
                {/* Form Group 1: Resort Basic details */}
                <div>
                  <h3 className="text-sm font-bold text-teal-805 dark:text-teal-400 border-b border-gray-100 dark:border-emerald-950/10 pb-2 mb-4 flex items-center gap-2">
                    <Building className="w-4.5 h-4.5 text-primary" /> Resort Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Resort Name */}
                    <div className="flex flex-col gap-1.5" id="resortName">
                      <label className="text-[10px] uppercase font-bold text-primary">Resort Name *</label>
                      <div className="relative">
                        <Building className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="text"
                          value={resortName}
                          onChange={e => {
                            setResortName(e.target.value);
                            if (errors.resortName) setErrors(prev => ({ ...prev, resortName: '' }));
                          }}
                          placeholder="e.g. Whispering Pines Coffee Resort"
                          className={`w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.resortName ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.resortName && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.resortName}</span>}
                    </div>

                    {/* Region Target selector */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-primary">Target Search Region *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <select
                          value={region}
                          onChange={e => setRegion(e.target.value as any)}
                          className="w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white text-xs"
                        >
                          <option value="Chikmagalur">Chikmagalur Region</option>
                          <option value="Kalasa">Kalasa Valley</option>
                          <option value="Kadur">Kadur Foothills</option>
                        </select>
                      </div>
                      <span className="text-[9px] text-gray-400 flex items-center gap-1 mt-0.5"><Info className="w-3 h-3 text-teal-650" /> Selects which Explore page filter this falls under.</span>
                    </div>

                    {/* Location input text */}
                    <div className="flex flex-col gap-1.5 md:col-span-2" id="locationText">
                      <label className="text-[10px] uppercase font-bold text-primary">Resort Location (City, State) *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                        <input 
                          type="text"
                          value={locationText}
                          onChange={e => {
                            setLocationText(e.target.value);
                            if (errors.locationText) setErrors(prev => ({ ...prev, locationText: '' }));
                          }}
                          placeholder="e.g. Mullayanagiri Road, Chikmagalur, Karnataka"
                          className={`w-full pl-10 pr-3 py-3 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.locationText ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.locationText && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.locationText}</span>}
                    </div>
                  </div>
                </div>

                {/* Form Group 2: Owner / Contact Details */}
                <div>
                  <h3 className="text-sm font-bold text-teal-805 dark:text-teal-400 border-b border-gray-100 dark:border-emerald-950/10 pb-2 mb-4 flex items-center gap-2">
                    <User className="w-4.5 h-4.5 text-primary" /> Contact Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Owner Full Name */}
                    <div className="flex flex-col gap-1.5" id="ownerName">
                      <label className="text-[10px] uppercase font-bold text-primary">Owner Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="text"
                          value={ownerName}
                          onChange={e => {
                            setOwnerName(e.target.value);
                            if (errors.ownerName) setErrors(prev => ({ ...prev, ownerName: '' }));
                          }}
                          placeholder="e.g. Suresh Hegde"
                          className={`w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.ownerName ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.ownerName && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.ownerName}</span>}
                    </div>

                    {/* Contact Number */}
                    <div className="flex flex-col gap-1.5" id="contactNumber">
                      <label className="text-[10px] uppercase font-bold text-primary">Contact Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="tel"
                          value={contactNumber}
                          onChange={e => {
                            setContactNumber(e.target.value);
                            if (errors.contactNumber) setErrors(prev => ({ ...prev, contactNumber: '' }));
                          }}
                          placeholder="e.g. +91 9876543210"
                          className={`w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.contactNumber ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.contactNumber && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.contactNumber}</span>}
                    </div>

                    {/* Email Address */}
                    <div className="flex flex-col gap-1.5" id="emailAddress">
                      <label className="text-[10px] uppercase font-bold text-primary">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="email"
                          value={emailAddress}
                          onChange={e => {
                            setEmailAddress(e.target.value);
                            if (errors.emailAddress) setErrors(prev => ({ ...prev, emailAddress: '' }));
                          }}
                          placeholder="e.g. name@resort.com"
                          className={`w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.emailAddress ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.emailAddress && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.emailAddress}</span>}
                    </div>
                  </div>
                </div>

                {/* Form Group 3: Resort Inventory and Description */}
                <div>
                  <h3 className="text-sm font-bold text-teal-805 dark:text-teal-400 border-b border-gray-100 dark:border-emerald-950/10 pb-2 mb-4 flex items-center gap-2">
                    <Hotel className="w-4.5 h-4.5 text-primary" /> Capacity & Rates
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Number of Rooms */}
                    <div className="flex flex-col gap-1.5" id="roomsCount">
                      <label className="text-[10px] uppercase font-bold text-primary">Number of Rooms *</label>
                      <div className="relative">
                        <Hotel className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="number"
                          value={roomsCount}
                          onChange={e => {
                            setRoomsCount(e.target.value);
                            if (errors.roomsCount) setErrors(prev => ({ ...prev, roomsCount: '' }));
                          }}
                          placeholder="e.g. 15"
                          min="1"
                          className={`w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.roomsCount ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.roomsCount && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.roomsCount}</span>}
                    </div>

                    {/* Price Range (per night) */}
                    <div className="flex flex-col gap-1.5" id="pricePerNight">
                      <label className="text-[10px] uppercase font-bold text-primary">Price Range (per night in ₹) *</label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-gray-400" />
                        <input 
                          type="number"
                          value={pricePerNight}
                          onChange={e => {
                            setPricePerNight(e.target.value);
                            if (errors.pricePerNight) setErrors(prev => ({ ...prev, pricePerNight: '' }));
                          }}
                          placeholder="e.g. 4500"
                          min="1"
                          className={`w-full pl-10 pr-3 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.pricePerNight ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs`}
                        />
                      </div>
                      {errors.pricePerNight && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.pricePerNight}</span>}
                    </div>
                  </div>

                  {/* Resort Description */}
                  <div className="flex flex-col gap-1.5" id="description">
                    <label className="text-[10px] uppercase font-bold text-primary">Resort Description *</label>
                    <div className="relative">
                      <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                      <textarea 
                        rows={4}
                        value={description}
                        onChange={e => {
                          setDescription(e.target.value);
                          if (errors.description) setErrors(prev => ({ ...prev, description: '' }));
                        }}
                        placeholder="Detail your resort's atmosphere, dining specialties, cards/tours of coffee plantations, proximity to nature peaks, amenities, policies, etc."
                        className={`w-full pl-10 pr-3 py-3 bg-gray-55/25 dark:bg-emerald-950/10 border ${errors.description ? 'border-red-500' : 'border-gray-200 dark:border-emerald-950/20'} rounded-xl focus:outline-none dark:text-white text-xs resize-none`}
                      />
                    </div>
                    {errors.description && <span className="text-[9px] text-red-500 font-bold mt-0.5">{errors.description}</span>}
                  </div>
                </div>

                {/* Form Group 4: Resort Images */}
                <div id="images">
                  <h3 className="text-sm font-bold text-teal-855 dark:text-teal-400 border-b border-gray-100 dark:border-emerald-950/10 pb-2 mb-4 flex items-center gap-2">
                    <Upload className="w-4.5 h-4.5 text-primary" /> Upload Resort Images
                  </h3>
                  
                  {/* File Drag Drop Zone */}
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                      isDragging 
                        ? 'border-primary bg-primary/5 scale-[0.99]' 
                        : 'border-gray-300 dark:border-emerald-950/25 hover:border-primary hover:bg-gray-50/50 dark:hover:bg-emerald-950/5'
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      multiple 
                      accept="image/*" 
                      className="hidden" 
                    />
                    
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Upload className="w-6 h-6" />
                    </div>

                    <span className="text-xs font-bold text-gray-800 dark:text-white">
                      Drag & Drop images here or click to browse
                    </span>
                    <span className="text-[10px] text-gray-450">
                      Supports JPG, PNG, WEBP (Max 5 images)
                    </span>
                  </div>

                  {/* Image Previews */}
                  {imageFiles.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
                      {imageFiles.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 group">
                          <img src={img.preview} alt={`preview ${idx}`} className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage(idx);
                            }}
                            className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-red-500 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Alternative URL Input */}
                  <div className="flex flex-col gap-1.5 mt-4">
                    <label className="text-[10px] uppercase font-bold text-primary">Or Enter Image URL</label>
                    <input 
                      type="text"
                      value={imageInputUrl}
                      onChange={e => {
                        setImageInputUrl(e.target.value);
                        if (errors.images) setErrors(prev => ({ ...prev, images: '' }));
                      }}
                      placeholder="Paste Unsplash or other CDN image URL..."
                      className="w-full px-3.5 py-2.5 bg-gray-55/25 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-xl focus:outline-none dark:text-white font-mono text-[10px]"
                    />
                  </div>
                  {errors.images && <span className="text-[9px] text-red-500 font-bold mt-1 block">{errors.images}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-hover disabled:bg-primary/50 text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/10 active:scale-99 transition-all text-xs uppercase tracking-widest mt-4 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/25 border-t-white rounded-full animate-spin" />
                      Uploading Resort Details...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>

              </form>
            </motion.div>
          ) : (
            // Success Screen Card
            <motion.div
              key="success-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-card-dark p-8 md:p-12 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-2xl flex flex-col items-center text-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="w-10 h-10 animate-bounce text-emerald-600" />
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-xl md:text-2xl font-display font-extrabold text-gray-905 dark:text-white">
                  Submission Successful! 🎉
                </h3>
                <p className="text-xs text-text-muted-light dark:text-text-muted-dark max-w-md leading-relaxed">
                  Thank you for your submission. Our team will review your resort details and contact you within 24–48 hours.
                </p>
              </div>

              <div className="w-full max-w-sm p-4 bg-gray-50/50 dark:bg-emerald-950/5 rounded-2xl border border-gray-100 dark:border-emerald-950/10 text-[10px] text-left flex flex-col gap-1.5">
                <div className="flex items-center justify-between border-b pb-1.5 font-bold uppercase text-primary text-[8px] tracking-wider">
                  <span>Submitted Details Preview</span>
                  <span className="text-amber-500">Pending Review</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Resort Name:</span>
                  <span className="font-bold text-gray-805 dark:text-white">{resortName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Owner Name:</span>
                  <span className="font-bold text-gray-805 dark:text-white">{ownerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Target Region:</span>
                  <span className="font-bold text-gray-855 dark:text-white">{region}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Nightly Price:</span>
                  <span className="font-bold text-primary">₹{pricePerNight} / night</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm mt-2">
                <button
                  onClick={onBack}
                  className="flex-1 border border-gray-250 hover:bg-gray-50 dark:border-emerald-950/20 dark:hover:bg-emerald-950/10 text-gray-700 dark:text-gray-200 py-3 rounded-xl font-bold transition-all text-[11px] cursor-pointer"
                >
                  Go Back Home
                </button>
                {onNavigateToAdmin && (
                  <button
                    onClick={onNavigateToAdmin}
                    className="flex-1 bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold shadow-md shadow-primary/10 transition-all text-[11px] cursor-pointer flex items-center justify-center gap-1"
                  >
                    View Approvals Queue
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
