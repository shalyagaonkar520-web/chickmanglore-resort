import React, { createContext, useContext, useState, useEffect } from 'react';
import { propertiesData, bikesData, safarisData, packagesData } from '../data/mockData';
import type { Property, Bike, JeepSafari, TourPackage } from '../data/mockData';

export interface User {
  name: string;
  email: string;
  role: 'guest' | 'host' | 'admin';
  walletBalance: number;
  avatar: string;
}

export interface Booking {
  id: string;
  type: 'stay' | 'bike' | 'safari' | 'package';
  itemTitle: string;
  image: string;
  pricePaid: number;
  bookingDate: string;
  details: {
    startDate?: string;
    endDate?: string;
    guestsCount?: number;
    daysCount?: number;
    seatsCount?: number;
    pickupLocation?: string;
    bikeId?: string;
  };
  checklist: { task: string; completed: boolean }[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: 'info' | 'success' | 'alert';
}

interface AppContextType {
  currentUser: User | null;
  properties: Property[];
  bikes: Bike[];
  safaris: JeepSafari[];
  packages: TourPackage[];
  bookings: Booking[];
  wishlist: string[];
  notifications: Notification[];
  darkMode: boolean;
  searchFilter: {
    query: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  };
  login: (email: string, role: 'guest' | 'host' | 'admin') => void;
  logout: () => void;
  toggleWishlist: (propertyId: string) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'bookingDate' | 'checklist'>) => string;
  cancelBooking: (bookingId: string) => void;
  addProperty: (property: Omit<Property, 'id' | 'rating' | 'reviewsCount' | 'isVerified'>) => void;
  verifyProperty: (propertyId: string) => void;
  addWalletFunds: (amount: number) => void;
  setDarkMode: (value: boolean) => void;
  setSearchFilter: React.Dispatch<React.SetStateAction<{
    query: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  }>>;
  addNotification: (title: string, message: string, type: Notification['type']) => void;
  markNotificationsAsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistence Loading
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ms_user');
    return saved ? JSON.parse(saved) : {
      name: 'Rohan Sharma',
      email: 'rohan.sharma@apple.com',
      role: 'guest',
      walletBalance: 5000,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'
    };
  });

  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('ms_properties');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length < propertiesData.length) {
        return propertiesData;
      }
      return parsed;
    }
    return propertiesData;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('ms_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('ms_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('ms_notifications');
    return saved ? JSON.parse(saved) : [
      {
        id: 'notif-1',
        title: 'Welcome to Malanadu Stay 🌿',
        message: 'Explore beautiful estates, rent bikes, and plan custom coffee plantation trips!',
        time: 'Just now',
        unread: true,
        type: 'info'
      },
      {
        id: 'notif-2',
        title: 'Weather Update ☁️',
        message: 'Morning mist levels in Mullayanagiri are high today. Perfect for sun-rise view points!',
        time: '2 hours ago',
        unread: true,
        type: 'info'
      }
    ];
  });

  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    const saved = localStorage.getItem('ms_darkmode');
    return saved ? JSON.parse(saved) === 'true' : false;
  });

  const [searchFilter, setSearchFilter] = useState({
    query: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  // Sync to Local Storage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ms_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ms_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ms_properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('ms_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('ms_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('ms_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('ms_darkmode', darkMode ? 'true' : 'false');
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  // Auth Operations
  const login = (email: string, role: 'guest' | 'host' | 'admin') => {
    const nameMap: Record<string, string> = {
      guest: 'Rohan Sharma',
      host: 'Uncle Prakash (Host)',
      admin: 'Super Admin Manager'
    };
    const avatarMap: Record<string, string> = {
      guest: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      host: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      admin: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
    };

    setCurrentUser({
      name: nameMap[role],
      email: email,
      role: role,
      walletBalance: role === 'guest' ? 5000 : 185000,
      avatar: avatarMap[role]
    });
    addNotification('Login Success', `Logged in successfully as ${role}`, 'success');
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const setDarkMode = (val: boolean) => {
    setDarkModeState(val);
  };

  // Wishlist Operations
  const toggleWishlist = (propertyId: string) => {
    setWishlist(prev => {
      const idx = prev.indexOf(propertyId);
      if (idx > -1) {
        addNotification('Wishlist Removed', 'Property removed from your wishlist.', 'info');
        return prev.filter(id => id !== propertyId);
      } else {
        addNotification('Wishlist Added', 'Property saved in your wishlist.', 'success');
        return [...prev, propertyId];
      }
    });
  };

  // Booking Operations
  const addBooking = (newB: Omit<Booking, 'id' | 'bookingDate' | 'checklist'>) => {
    const id = 'bk-' + Math.random().toString(36).substring(2, 9);
    const date = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const defaultChecklistMap: Record<string, string[]> = {
      stay: [
        'Pack warm woolens (Chikmagalur nights are chilly!) 🧣',
        'Download offline route map to coffee estate 🗺️',
        'Pack hiking shoes for peak explorations 🥾',
        'Verify camera charging cords and memory cards 📷'
      ],
      bike: [
        'Bring valid physical Driving License 🪪',
        'Confirm security deposit cash / wallet release rules 💰',
        'Inspect fuel tank level at pickup point ⛽',
        'Adjust helmet buckles for full snug safety 🪖'
      ],
      safari: [
        'Arrive at pickup location 15 mins early ⏰',
        'Pack binocular gear for wildlife spotting 🔭',
        'Wear green or earthy-colored clothing to merge in forests 🌿',
        'Carry light rain poncho in case of high altitude moisture ☔'
      ],
      package: [
        'Pack camera for estate tours 📸',
        'Complete online hotel check-in cards 🏨',
        'Keep emergency plantation guide numbers handy 📞'
      ]
    };

    const booking: Booking = {
      ...newB,
      id,
      bookingDate: date,
      checklist: (defaultChecklistMap[newB.type] || []).map(task => ({ task, completed: false }))
    };

    setBookings(prev => [booking, ...prev]);

    // Debit Wallet if guest uses wallet funds (just simulation, otherwise processed as card payment)
    if (currentUser && currentUser.walletBalance >= booking.pricePaid) {
      setCurrentUser(prev => prev ? {
        ...prev,
        walletBalance: prev.walletBalance - booking.pricePaid
      } : null);
    }

    addNotification(
      'Trip Booked Successfully! 🎉',
      `Your booking for ${booking.itemTitle} has been confirmed. View checklist in Profile!`,
      'success'
    );

    return id;
  };

  const cancelBooking = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    setBookings(prev => prev.filter(b => b.id !== bookingId));

    // Refund 80% to Wallet simulation
    if (currentUser) {
      const refund = Math.floor(booking.pricePaid * 0.8);
      setCurrentUser(prev => prev ? {
        ...prev,
        walletBalance: prev.walletBalance + refund
      } : null);
      addNotification(
        'Booking Cancelled',
        `Refunded 80% (₹${refund}) to your local wallet balance.`,
        'info'
      );
    }
  };

  // Host Add Property
  const addProperty = (newProp: Omit<Property, 'id' | 'rating' | 'reviewsCount' | 'isVerified'>) => {
    const id = 'stay-' + (properties.length + 1);
    const added: Property = {
      ...newProp,
      id,
      rating: 5.0,
      reviewsCount: 0,
      isVerified: false // Admin must approve
    };
    setProperties(prev => [added, ...prev]);
    addNotification('Property Added!', 'Submitted for Admin verification check.', 'success');
  };

  const verifyProperty = (propertyId: string) => {
    setProperties(prev => prev.map(p => p.id === propertyId ? { ...p, isVerified: true } : p));
    addNotification('Listing Approved', 'Property approved and verified successfully!', 'success');
  };

  // Add Funds
  const addWalletFunds = (amount: number) => {
    setCurrentUser(prev => prev ? {
      ...prev,
      walletBalance: prev.walletBalance + amount
    } : null);
    addNotification('Funds Deposited', `Added ₹${amount} successfully to your wallet.`, 'success');
  };

  // Notification tools
  const addNotification = (title: string, message: string, type: Notification['type']) => {
    const id = 'notif-' + Math.random().toString(36).substring(2, 9);
    setNotifications(prev => [
      {
        id,
        title,
        message,
        time: 'Just now',
        unread: true,
        type
      },
      ...prev
    ]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      properties,
      bikes: bikesData,
      safaris: safarisData,
      packages: packagesData,
      bookings,
      wishlist,
      notifications,
      darkMode,
      searchFilter,
      login,
      logout,
      toggleWishlist,
      addBooking,
      cancelBooking,
      addProperty,
      verifyProperty,
      addWalletFunds,
      setDarkMode,
      setSearchFilter,
      addNotification,
      markNotificationsAsRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
