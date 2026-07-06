import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, Search, Info, Star, ChevronRight, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MapExploreProps {
  onSelectProperty: (id: string) => void;
}

interface MapLocation {
  id: string;
  name: string;
  type: 'stay' | 'viewpoint' | 'waterfall' | 'cafe';
  x: number; // percentage
  y: number; // percentage
  price?: string;
  rating?: number;
  image: string;
  desc: string;
}

export const MapExplore: React.FC<MapExploreProps> = ({ onSelectProperty }) => {
  useApp();
  const [filterType, setFilterType] = useState<'all' | 'stay' | 'viewpoint' | 'waterfall' | 'cafe'>('all');
  const [selectedLoc, setSelectedLoc] = useState<MapLocation | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isOfflineDownloaded, setIsOfflineDownloaded] = useState(false);

  // Custom curated landmarks & properties for the topographic layout
  const mapLocations: MapLocation[] = [
    {
      id: 'stay-1',
      name: 'The Arabica Nest',
      type: 'stay',
      x: 35,
      y: 60,
      price: '₹3,200',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&q=80&w=300',
      desc: 'Eco-cabin inside robusta coffee estates.'
    },
    {
      id: 'stay-2',
      name: 'Java Sanctuary Resort',
      type: 'stay',
      x: 55,
      y: 45,
      price: '₹12,000',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1540548914989-ee990d51744d?auto=format&fit=crop&q=80&w=300',
      desc: 'Premium wellness resort on hillside slopes.'
    },
    {
      id: 'stay-3',
      name: 'Mist-View Manor',
      type: 'stay',
      x: 25,
      y: 35,
      price: '₹4,500',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=300',
      desc: 'Charming stone cabin near Bababudangiri.'
    },
    {
      id: 'lm-1',
      name: 'Mullayanagiri Peak',
      type: 'viewpoint',
      x: 48,
      y: 28,
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=300',
      desc: 'Highest point in Karnataka. Phenomenal sunrise clouds.'
    },
    {
      id: 'lm-2',
      name: 'Hebbe Waterfalls',
      type: 'waterfall',
      x: 72,
      y: 32,
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=300',
      desc: 'Majestic 2-tier waterfall deep inside reserved woods.'
    },
    {
      id: 'lm-3',
      name: 'Jhari Falls (Buttermilk Falls)',
      type: 'waterfall',
      x: 52,
      y: 52,
      image: 'https://images.unsplash.com/photo-1472214222541-d510753a4707?auto=format&fit=crop&q=80&w=300',
      desc: 'Beautiful spring waterfall in tea plantations.'
    },
    {
      id: 'lm-4',
      name: 'Estate Brew Coffee House',
      type: 'cafe',
      x: 40,
      y: 72,
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=300',
      desc: 'Freshly roasted single estate arabica beans brew shop.'
    }
  ];

  const filteredLocations = mapLocations.filter(loc => filterType === 'all' || loc.type === filterType);

  const handleDownloadOffline = () => {
    setIsOfflineDownloaded(true);
    alert('🗺️ Offline Map downloaded successfully!\nExplore Chikmagalur trails without internet.');
  };

  return (
    <div className="relative w-full h-[calc(100vh-140px)] bg-[#E8EFE9] dark:bg-[#070B09] overflow-hidden flex flex-col md:flex-row">
      
      {/* Search and Filters sidebar */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-3 max-w-sm w-[90%] sm:w-[320px]">
        {/* Top search & download */}
        <div className="glass-panel p-4 rounded-2xl border border-white/50 shadow-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-gray-550 dark:text-gray-400" />
            <input 
              type="text" 
              placeholder="Search map details..." 
              className="bg-transparent border-none p-0 focus:ring-0 text-xs font-semibold text-gray-800 dark:text-white placeholder-gray-400 w-full"
            />
          </div>
          
          <button 
            onClick={handleDownloadOffline}
            className={`p-2 rounded-xl active:scale-95 transition-transform flex items-center justify-center ${
              isOfflineDownloaded ? 'bg-primary text-white' : 'bg-gray-105 hover:bg-gray-200 text-gray-650'
            }`}
            title="Download Offline Map"
          >
            <Download className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Category Filters selector */}
        <div className="flex gap-1.5 overflow-x-auto hide-scrollbar bg-white/70 dark:bg-emerald-950/20 backdrop-blur-md p-1.5 rounded-2xl border border-white/30">
          {(['all', 'stay', 'viewpoint', 'waterfall', 'cafe'] as const).map(type => (
            <button
              key={type}
              onClick={() => {
                setFilterType(type);
                setSelectedLoc(null);
              }}
              className={`px-3 py-1.5 text-[10px] font-bold rounded-lg uppercase tracking-wide transition-all ${
                filterType === type 
                  ? 'bg-primary text-white' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-white/50'
              }`}
            >
              {type === 'all' ? 'All Pins' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Zoom Controls overlay */}
      <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-2 bg-white/90 dark:bg-emerald-950/80 backdrop-blur rounded-2xl border border-gray-150 shadow-xl p-1.5">
        <button 
          onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.25))}
          className="p-2 hover:bg-gray-100 rounded-xl flex items-center justify-center"
        >
          <ZoomIn className="w-5 h-5 text-gray-700" />
        </button>
        <div className="h-[1px] bg-gray-200" />
        <button 
          onClick={() => setZoomLevel(prev => Math.max(0.75, prev - 0.25))}
          className="p-2 hover:bg-gray-100 rounded-xl flex items-center justify-center"
        >
          <ZoomOut className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Animated Topographic Topo Map Canvas */}
      <div className="flex-1 w-full h-full relative overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing">
        <motion.div 
          className="w-[1000px] h-[750px] relative origin-center"
          animate={{ scale: zoomLevel }}
          transition={{ type: 'spring', damping: 20 }}
        >
          {/* Topographic Background Lines Grid (SVG) */}
          <svg className="absolute inset-0 w-full h-full opacity-20 dark:opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#22c55e" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Topo elevation contours */}
            <path d="M100 150 C 200 120, 300 220, 450 180 C 600 140, 700 280, 900 220" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" />
            <path d="M50 300 C 180 220, 350 400, 520 310 C 680 220, 800 450, 950 380" fill="none" stroke="#10b981" strokeWidth="1" />
            <path d="M150 550 C 300 480, 400 620, 600 520 C 750 420, 850 680, 980 580" fill="none" stroke="#10b981" strokeWidth="1.5" />
          </svg>

          {/* Forest green valley icons / visual markers */}
          <div className="absolute top-[20%] left-[10%] opacity-25 flex flex-col items-center">
            <span className="text-4xl">🏔️</span>
            <span className="text-[9px] font-bold uppercase text-emerald-800 dark:text-teal-500">Misty Ridges</span>
          </div>
          <div className="absolute bottom-[25%] right-[15%] opacity-20 flex flex-col items-center">
            <span className="text-4xl">🌲</span>
            <span className="text-[9px] font-bold uppercase text-emerald-800 dark:text-teal-500">Bhadra Forest</span>
          </div>

          {/* Render Active Locations pins */}
          {filteredLocations.map(loc => {
            const isSelected = selectedLoc?.id === loc.id;
            return (
              <motion.button
                key={loc.id}
                onClick={() => setSelectedLoc(loc)}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                whileHover={{ scale: 1.1 }}
              >
                {/* Pin shape */}
                {loc.type === 'stay' ? (
                  /* Custom stay price badge */
                  <div className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold shadow-lg transition-all border flex items-center gap-1 ${
                    isSelected 
                      ? 'bg-primary border-primary text-white scale-110' 
                      : 'bg-white border-gray-200 text-gray-800 hover:bg-primary hover:text-white dark:bg-emerald-950 dark:text-white dark:border-emerald-900/30'
                  }`}>
                    🏠 {loc.price}
                  </div>
                ) : (
                  /* Landmark Icon circles */
                  <div className={`w-8 h-8 rounded-full border shadow-xl flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-primary border-primary text-white scale-115' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-primary hover:text-white dark:bg-emerald-950 dark:border-emerald-900/30 dark:text-white'
                  }`}>
                    {loc.type === 'viewpoint' ? '⛰️' : loc.type === 'waterfall' ? '🌊' : '☕'}
                  </div>
                )}
                
                {/* Visual anchor line to pinpoint */}
                <div className={`w-[2px] h-2 ${isSelected ? 'bg-primary' : 'bg-gray-400 group-hover:bg-primary'} -mt-[1px]`} />
                <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-primary' : 'bg-gray-450'} -mt-[2px] shadow-sm`} />
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Floating Detail Drawer (from bottom/side) */}
      <AnimatePresence>
        {selectedLoc && (
          <motion.div 
            className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96 bg-white dark:bg-card-dark rounded-[28px] overflow-hidden border border-gray-150/40 dark:border-emerald-950/15 shadow-2xl p-4 flex gap-4 z-20"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {/* Drawer image cover */}
            <img 
              src={selectedLoc.image} 
              alt={selectedLoc.name} 
              className="w-24 h-24 rounded-2xl object-cover shrink-0" 
            />

            {/* Content info details */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase font-bold text-primary tracking-wider">{selectedLoc.type}</span>
                  {selectedLoc.rating && (
                    <span className="flex items-center gap-0.5 text-[10px] font-bold text-gray-800 dark:text-white">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {selectedLoc.rating}
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-bold text-gray-905 dark:text-white line-clamp-1">
                  {selectedLoc.name}
                </h4>
                <p className="text-[10px] leading-relaxed text-text-muted-light dark:text-text-muted-dark line-clamp-2 mt-0.5">
                  {selectedLoc.desc}
                </p>
              </div>

              {/* Action grid */}
              <div className="flex items-center justify-between border-t border-gray-100 dark:border-emerald-950/10 pt-2 mt-2">
                <button 
                  onClick={() => setSelectedLoc(null)}
                  className="text-[10px] font-bold text-gray-500 uppercase"
                >
                  Close
                </button>

                {selectedLoc.type === 'stay' ? (
                  <button
                    onClick={() => onSelectProperty(selectedLoc.id)}
                    className="flex items-center gap-1 bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95 transition-all shadow"
                  >
                    View Experience
                    <ChevronRight className="w-3 h-3" />
                  </button>
                ) : (
                  <span className="text-[10px] text-primary font-bold flex items-center gap-0.5 uppercase">
                    <Info className="w-3 h-3" /> Landmark
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
