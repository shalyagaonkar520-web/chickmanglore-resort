import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from './context/AppContext';

// Pages
import { Splash } from './pages/Splash';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { PropertyDetails } from './pages/PropertyDetails';
import { Rentals } from './pages/Rentals';
import { Packages } from './pages/Packages';
import { BookingFlow } from './pages/BookingFlow';
import { MapExplore } from './pages/MapExplore';
import { AISuite } from './pages/AISuite';
import { Profile } from './pages/Profile';
import { AdminDashboard } from './pages/Dashboards';
import { PartnerWithUs } from './pages/PartnerWithUs';


// Icons
import { Leaf, Bell, Sun, Moon, Home as HomeIcon, User, MessageSquare, Send, X, Compass, Menu, LogOut, Shield, Building } from 'lucide-react';

function App() {
  const { 
    currentUser, 
    notifications, 
    markNotificationsAsRead, 
    darkMode, 
    setDarkMode, 
    logout 
  } = useApp();

  // Custom Animated Router State
  const [screen, setScreen] = useState<
    'splash' | 'login' | 'home' | 'details' | 'rentals' | 'packages' | 'booking' | 'map' | 'ai-suite' | 'profile' | 'admin' | 'partner'
  >('splash');
  
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('stay-1');
  const [activeBookingData, setActiveBookingData] = useState<{
    type: 'stay' | 'bike' | 'safari' | 'package';
    itemId: string;
    itemTitle: string;
    image: string;
    pricePerNight: number;
  } | null>(null);

  // Overlay States
  const [showNotifications, setShowNotifications] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showGuideChat, setShowGuideChat] = useState(false);
  const [guideInput, setGuideInput] = useState('');
  const [guideMessages, setGuideMessages] = useState<{ sender: 'guide' | 'user'; text: string }[]>([
    { sender: 'guide', text: 'Hello! I am Prakash, your local Chikmagalur guide. Ask me about weather conditions, waterfall pools, or booking assistance!' }
  ]);

  // Notifications Badge Count
  const unreadNotificationsCount = notifications.filter(n => n.unread).length;

  const navigateToPropertyDetails = (id: string) => {
    setSelectedPropertyId(id);
    setScreen('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const initiateCheckout = (data: typeof activeBookingData) => {
    setActiveBookingData(data);
    setScreen('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGuideSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideInput.trim()) return;

    const userText = guideInput;
    setGuideMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setGuideInput('');

    setTimeout(() => {
      let reply = "That sounds lovely! The weather in Chikmagalur is quite breezy right now. I recommend staying near Mullayanagiri and carrying light jackets.";
      if (userText.toLowerCase().includes('road') || userText.toLowerCase().includes('route')) {
        reply = "Ghat roads are fully paved and clear, but do watch out for wet leaves near curves when riding towards Baba Budangiri.";
      } else if (userText.toLowerCase().includes('waterfall') || userText.toLowerCase().includes('hebbe')) {
        reply = "Hebbe falls has good flow right now! Access is strictly via authorized forestry jeeps which you can book in our Stays tab details.";
      }

      setGuideMessages(prev => [...prev, { sender: 'guide', text: reply }]);
    }, 1000);
  };

  const handleSidebarNav = (targetScreen: typeof screen) => {
    setScreen(targetScreen);
    setShowDrawer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-300 relative overflow-x-hidden">
        
        {/* 1. SPLASH SCREEN */}
        {screen === 'splash' && (
          <Splash onFinish={() => setScreen(currentUser ? 'home' : 'login')} />
        )}

        {/* 2. LOGIN SCREEN */}
        {screen === 'login' && (
          <Login onLoginSuccess={() => setScreen('home')} />
        )}

        {/* 3. APPLICATION FRAME */}
        {screen !== 'splash' && screen !== 'login' && (
          <>
            {/* Responsive Header Bar */}
            <header className="sticky top-0 z-40 w-full glass-panel shadow-[0_2px_15px_rgba(15,118,110,0.03)] border-b border-gray-150/30 dark:border-emerald-950/10 shrink-0">
              <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                
                {/* Menu hamburger trigger (mobile only) */}
                <button 
                  onClick={() => setShowDrawer(true)}
                  className="md:hidden w-10 h-10 rounded-xl hover:bg-gray-100 dark:hover:bg-emerald-950/20 flex items-center justify-center transition-colors text-gray-700 dark:text-white"
                >
                  <Menu className="w-5.5 h-5.5" />
                </button>

                {/* Brand title */}
                <div 
                  onClick={() => handleSidebarNav('home')}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow shadow-primary/20">
                    <Leaf className="w-4.5 h-4.5 text-white" />
                  </div>
                  <h1 className="font-display font-extrabold text-lg tracking-tight text-teal-950 dark:text-white">
                    Malanadu Stay
                  </h1>
                </div>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-650 dark:text-gray-300">
                  <button onClick={() => setScreen('home')} className={`hover:text-primary transition-colors ${screen === 'home' || screen === 'details' || screen === 'booking' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}>Explore Stays</button>
                  <button onClick={() => setScreen('partner')} className={`hover:text-primary transition-colors ${screen === 'partner' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}>List Your Resort</button>
                  <button onClick={() => setScreen('profile')} className={`hover:text-primary transition-colors ${screen === 'profile' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}>Profile & Bookings</button>
                  {currentUser?.role === 'admin' && (
                    <button onClick={() => setScreen('admin')} className={`hover:text-primary transition-colors ${screen === 'admin' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}>Admin Panel</button>
                  )}
                </nav>

                <div className="flex items-center gap-3">
                  {/* Notifications bell */}
                  <button 
                    onClick={() => {
                      setShowNotifications(!showNotifications);
                      markNotificationsAsRead();
                    }}
                    className="w-10 h-10 rounded-xl hover:bg-gray-100 dark:hover:bg-emerald-950/20 flex items-center justify-center transition-colors relative text-gray-500 dark:text-gray-400"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadNotificationsCount > 0 && (
                      <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    )}
                  </button>

                  {/* Profile Avatar trigger */}
                  {currentUser && (
                    <img 
                      onClick={() => setScreen('profile')}
                      src={currentUser.avatar} 
                      alt={currentUser.name} 
                      className="w-8 h-8 rounded-full object-cover border border-primary cursor-pointer active:scale-95 transition-transform shrink-0" 
                    />
                  )}
                </div>
              </div>

              {/* Notification drop drawer */}
              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-40 bg-black/10" onClick={() => setShowNotifications(false)} />
                    <motion.div 
                      className="absolute top-14 right-4 w-72 bg-white dark:bg-card-dark rounded-2xl border border-gray-150 dark:border-emerald-950/10 shadow-2xl p-4 z-50 flex flex-col gap-3"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div className="flex items-center justify-between border-b pb-2">
                        <span className="text-[9px] font-extrabold uppercase text-primary tracking-wider">Notifications Log</span>
                        <button onClick={() => setShowNotifications(false)} className="text-gray-450"><X className="w-3.5 h-3.5" /></button>
                      </div>

                      <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
                        {notifications.map(notif => (
                          <div key={notif.id} className="p-2.5 rounded-xl bg-gray-50/50 dark:bg-emerald-950/5 border border-gray-100 text-[10px] flex flex-col gap-1 text-left">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-gray-850 dark:text-white">{notif.title}</span>
                              <span className="text-[8px] text-gray-400">{notif.time}</span>
                            </div>
                            <p className="text-text-muted-light dark:text-text-muted-dark leading-normal">{notif.message}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </header>

            {/* Sliding Left Side Navigation Drawer */}
            <AnimatePresence>
              {showDrawer && (
                <>
                  {/* Backdrop Dimmer */}
                  <motion.div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-xs z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowDrawer(false)}
                  />

                  {/* Drawer Menu Container */}
                  <motion.div 
                    className="absolute top-0 left-0 bottom-0 w-64 bg-white dark:bg-card-dark z-50 p-6 flex flex-col justify-between border-r border-gray-150/40 dark:border-emerald-950/15 shadow-2xl"
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    transition={{ type: 'spring', damping: 22 }}
                  >
                    <div className="flex flex-col gap-6 text-left">
                      {/* Drawer profile section */}
                      <div className="flex items-center gap-3 border-b border-gray-100 dark:border-emerald-950/10 pb-4">
                        <img 
                          src={currentUser?.avatar} 
                          alt={currentUser?.name} 
                          className="w-11 h-11 rounded-full object-cover border border-primary shrink-0" 
                        />
                        <div className="flex flex-col gap-0.5">
                          <span className="text-xs font-bold text-gray-905 dark:text-white line-clamp-1">{currentUser?.name}</span>
                          <span className="text-[9px] text-text-muted-light dark:text-text-muted-dark line-clamp-1">{currentUser?.email}</span>
                        </div>
                      </div>

                      {/* Navigation list */}
                      <nav className="flex flex-col gap-3 font-semibold text-xs text-gray-600 dark:text-gray-300">
                        <button 
                          onClick={() => handleSidebarNav('home')} 
                          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                            screen === 'home' ? 'bg-primary/10 text-primary' : 'hover:bg-gray-50 dark:hover:bg-emerald-950/10'
                          }`}
                        >
                          <HomeIcon className="w-4.5 h-4.5 shrink-0" />
                          Explore Stays
                        </button>


                        <button 
                          onClick={() => handleSidebarNav('profile')} 
                          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                            screen === 'profile' ? 'bg-primary/10 text-primary' : 'hover:bg-gray-50 dark:hover:bg-emerald-950/10'
                          }`}
                        >
                          <User className="w-4.5 h-4.5 shrink-0" />
                          Personal Profile
                        </button>

                        <button 
                          onClick={() => handleSidebarNav('partner')} 
                          className={`flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                            screen === 'partner' ? 'bg-primary/10 text-primary' : 'hover:bg-gray-50 dark:hover:bg-emerald-950/10'
                          }`}
                        >
                          <Building className="w-4.5 h-4.5 shrink-0" />
                          List Your Resort
                        </button>

                        {currentUser?.role === 'admin' && (
                          <button 
                            onClick={() => handleSidebarNav('admin')} 
                            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                              screen === 'admin' ? 'bg-primary/10 text-primary' : 'hover:bg-gray-50 dark:hover:bg-emerald-950/10'
                            }`}
                          >
                            <Shield className="w-4.5 h-4.5 shrink-0" />
                            Admin Panel
                          </button>
                        )}
                      </nav>
                    </div>

                    {/* Drawer Footer controls */}
                    <div className="flex flex-col gap-3 pt-4 border-t border-gray-100 dark:border-emerald-950/10">
                      {/* Dark mode toggler button */}
                      <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-emerald-950/10"
                      >
                        <span className="flex items-center gap-3">
                          {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
                          Theme Style
                        </span>
                        <span className="text-[10px] text-gray-405 font-bold uppercase">
                          {darkMode ? 'Dark' : 'Light'}
                        </span>
                      </button>

                      {/* Logout */}
                      <button 
                        onClick={() => {
                          logout();
                          handleSidebarNav('login');
                        }}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-red-650 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/10"
                      >
                        <LogOut className="w-4 h-4 shrink-0" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Main App Body page display */}
            <div className="flex-1 w-full overflow-y-auto overflow-x-hidden hide-scrollbar">
              {screen === 'home' && (
                <Home 
                  onSelectProperty={navigateToPropertyDetails} 
                  onNavigateToCategory={() => {}} // dummy parameter
                  onNavigateToMap={() => setScreen('map')}
                  onNavigateToPartner={() => setScreen('partner')}
                />
              )}
              {screen === 'details' && (
                <PropertyDetails 
                  propertyId={selectedPropertyId} 
                  onBack={() => setScreen('home')} 
                  onBook={initiateCheckout}
                />
              )}
              {screen === 'rentals' && (
                <Rentals 
                  initialTab="bike"
                  onBook={initiateCheckout} 
                />
              )}
              {screen === 'packages' && (
                <Packages 
                  onBook={initiateCheckout} 
                />
              )}
              {screen === 'booking' && (
                <BookingFlow 
                  bookingData={activeBookingData} 
                  onBack={() => setScreen('home')} 
                  onFinish={() => setScreen('profile')} 
                />
              )}
              {screen === 'map' && (
                <MapExplore 
                  onSelectProperty={navigateToPropertyDetails} 
                />
              )}
              {screen === 'ai-suite' && (
                <AISuite />
              )}
              {screen === 'profile' && (
                <Profile 
                  onSelectProperty={navigateToPropertyDetails} 
                  onLogout={() => {
                    logout();
                    setScreen('login');
                  }}
                />
              )}
              {screen === 'partner' && (
                <PartnerWithUs 
                  onBack={() => setScreen('home')} 
                  onNavigateToAdmin={currentUser?.role === 'admin' ? () => setScreen('admin') : undefined}
                />
              )}
              {screen === 'admin' && (
                <AdminDashboard />
              )}
            </div>

            {/* Global Mobile Bottom Navigation Bar (Persistent footer) */}
            <nav className="sticky bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-card-dark/95 backdrop-blur-md border-t border-gray-150/40 dark:border-emerald-950/10 px-4 py-2 flex items-center justify-around shadow shrink-0">
              <button 
                onClick={() => setScreen('home')}
                className={`flex flex-col items-center gap-0.5 text-[8px] font-extrabold uppercase transition-colors shrink-0 ${
                  screen === 'home' || screen === 'details' || screen === 'booking' ? 'text-primary' : 'text-gray-400'
                }`}
              >
                <HomeIcon className="w-4.5 h-4.5" />
                Explore
              </button>

              {currentUser?.role === 'admin' && (
                <button 
                  onClick={() => setScreen('admin')}
                  className={`flex flex-col items-center gap-0.5 text-[8px] font-extrabold uppercase transition-colors shrink-0 ${
                    screen === 'admin' ? 'text-primary' : 'text-gray-400'
                  }`}
                >
                  <Shield className="w-4.5 h-4.5" />
                  Admin
                </button>
              )}

              <button 
                onClick={() => setScreen('profile')}
                className={`flex flex-col items-center gap-0.5 text-[8px] font-extrabold uppercase transition-colors shrink-0 ${
                  screen === 'profile' ? 'text-primary' : 'text-gray-400'
                }`}
              >
                <User className="w-4.5 h-4.5" />
                Profile
              </button>
            </nav>

            {/* Floating Action Button (FAB) Guide Chat */}
            <div className="absolute bottom-16 right-4 z-40 shrink-0">
              <button 
                onClick={() => setShowGuideChat(!showGuideChat)}
                className="bg-primary hover:bg-primary-hover text-white p-3 rounded-full shadow-2xl active:scale-90 transition-transform flex items-center justify-center border border-white/20"
              >
                <MessageSquare className="w-4.5 h-4.5" />
              </button>

              {/* Guide chat box overlay */}
              <AnimatePresence>
                {showGuideChat && (
                  <motion.div 
                    className="absolute bottom-14 right-0 w-72 bg-white dark:bg-card-dark rounded-[20px] border border-gray-150 dark:border-emerald-950/15 shadow-2xl overflow-hidden flex flex-col h-[320px] z-50"
                    initial={{ y: 20, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 20, opacity: 0, scale: 0.95 }}
                  >
                    {/* Chat header */}
                    <div className="bg-primary text-white p-3 flex justify-between items-center text-xs">
                      <div className="flex items-center gap-1.5">
                        <Compass className="w-4.5 h-4.5 animate-spin" style={{ animationDuration: '8s' }} />
                        <div className="flex flex-col text-left">
                          <span className="text-[10px] font-bold leading-none">Prakash (Local Guide)</span>
                          <span className="text-[8px] text-teal-205">Online</span>
                        </div>
                      </div>
                      <button onClick={() => setShowGuideChat(false)} className="text-white"><X className="w-3.5 h-3.5" /></button>
                    </div>

                    {/* Messages log */}
                    <div className="flex-1 p-3 overflow-y-auto flex flex-col gap-2.5 text-[10px] text-left">
                      {guideMessages.map((gm, gIdx) => (
                        <div 
                          key={gIdx} 
                          className={`p-2.5 rounded-2xl max-w-[85%] font-semibold leading-normal ${
                            gm.sender === 'user' 
                              ? 'bg-primary text-white self-end rounded-tr-none' 
                              : 'bg-gray-100 text-gray-800 dark:bg-emerald-950/20 dark:text-gray-200 self-start rounded-tl-none'
                          }`}
                        >
                          {gm.text}
                        </div>
                      ))}
                    </div>

                    {/* Input form footer */}
                    <form onSubmit={handleGuideSend} className="p-2.5 bg-gray-50/50 dark:bg-emerald-950/5 border-t border-gray-150/40 dark:border-emerald-950/10 flex gap-2">
                      <input 
                        type="text" 
                        value={guideInput}
                        onChange={e => setGuideInput(e.target.value)}
                        placeholder="Ask local road status..." 
                        className="flex-1 bg-white dark:bg-card-dark border border-gray-200 dark:border-emerald-950/15 rounded-xl px-2.5 py-1.5 text-[9px] focus:outline-none dark:text-white"
                      />
                      <button 
                        type="submit" 
                        className="bg-primary hover:bg-primary-hover text-white px-3 rounded-xl flex items-center justify-center shadow"
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}

    </div>
  );
}

export default App;
