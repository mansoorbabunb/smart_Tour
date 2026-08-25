import React, { createContext, useContext, useState, useEffect } from 'react';
import { Destination, Itinerary, UserProfile } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { DEMO_USERS } from '../services/authService';
import { firebaseService, VerificationResult } from '../services/firebaseService';
import { auth } from '../firebase';
import { ThemePalette, THEME_PALETTES, DEFAULT_THEME_ID, getThemeById, applyThemeVariables } from '../services/themeService';

export type PageId =
  | 'home'
  | 'explore'
  | 'destination-details'
  | 'ai-planner'
  | 'crowd-escape'
  | 'my-trips'
  | 'saved'
  | 'dashboard'
  | 'login'
  | 'signup';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  currentPage: PageId;
  navigateTo: (page: PageId, params?: { destinationId?: string; prefillDestination?: string }) => void;
  selectedDestinationId: string;
  setSelectedDestinationId: (id: string) => void;
  selectedDestination: Destination | null;
  
  // Theme & UI Colors
  themeId: string;
  currentTheme: ThemePalette;
  setThemeId: (id: string) => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  
  // Saved/Bookmarks
  savedDestinationIds: string[];
  toggleSaveDestination: (id: string) => void;
  isSaved: (id: string) => boolean;
  
  // Trips & Itineraries
  savedItineraries: Itinerary[];
  activeItinerary: Itinerary | null;
  setActiveItinerary: (itinerary: Itinerary | null) => void;
  saveItinerary: (itinerary: Itinerary) => Promise<void>;
  deleteItinerary: (id: string) => Promise<void>;
  
  // User Authentication & Profile
  user: UserProfile | null;
  login: (email: string, password?: string, rememberMe?: boolean) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  signUp: (name: string, email: string, password?: string, categories?: string[]) => Promise<void>;
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
  
  // Real-Time Backend Verification Engine
  verifyAccount: (code: string) => Promise<VerificationResult>;
  resendVerificationCode: () => Promise<void>;
  checkEmailVerification: () => Promise<boolean>;
  isVerificationModalOpen: boolean;
  setIsVerificationModalOpen: (open: boolean) => void;
  
  // Preferred Currency
  preferredCurrency: string;
  setPreferredCurrency: (currencyCode: string) => void;
  
  // Gemini AI Chat Concierge Modal / Floating State
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  openChatWithPrompt: (prompt?: string, destinationContext?: string) => void;
  chatInitialPrompt: string;
  chatDestinationContext: string;
  
  // Crowd Simulation controls
  simulatedHour: number;
  setSimulatedHour: (hour: number) => void;
  isLiveSimulationActive: boolean;
  setIsLiveSimulationActive: (active: boolean) => void;
  
  // Notifications
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  dismissToast: (id: string) => void;
  
  // Pre-fill for planner
  plannerPrefill: string;
  setPlannerPrefill: (name: string) => void;

  // Real-time Database Status
  isDatabaseConnected: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>('tirumala-temple');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [plannerPrefill, setPlannerPrefill] = useState<string>('');
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState<boolean>(false);
  const [isDatabaseConnected, setIsDatabaseConnected] = useState<boolean>(true);
  
  // Theme management state
  const [themeId, setThemeIdState] = useState<string>(() => {
    try {
      return localStorage.getItem('smarttour_theme') || DEFAULT_THEME_ID;
    } catch {
      return DEFAULT_THEME_ID;
    }
  });

  const currentTheme = getThemeById(themeId);

  const setThemeId = (newThemeId: string) => {
    setThemeIdState(newThemeId);
    try {
      localStorage.setItem('smarttour_theme', newThemeId);
    } catch (e) {
      console.error(e);
    }
    const theme = getThemeById(newThemeId);
    applyThemeVariables(theme);
  };

  useEffect(() => {
    applyThemeVariables(currentTheme);
  }, [themeId]);

  // Currency preference
  const [preferredCurrency, setPreferredCurrencyState] = useState<string>(() => {
    try {
      return localStorage.getItem('smarttour_currency') || 'USD';
    } catch {
      return 'USD';
    }
  });

  const setPreferredCurrency = (code: string) => {
    setPreferredCurrencyState(code);
    try {
      localStorage.setItem('smarttour_currency', code);
    } catch (e) {
      console.error(e);
    }
  };

  // AI Chat Concierge Drawer / Modal State
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string>('');
  const [chatDestinationContext, setChatDestinationContext] = useState<string>('');

  const openChatWithPrompt = (prompt: string = '', destinationContext: string = '') => {
    setChatInitialPrompt(prompt);
    setChatDestinationContext(destinationContext);
    setIsChatOpen(true);
  };

  // Saved destinations state
  const [savedDestinationIds, setSavedDestinationIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('smarttour_saved_places');
      return saved ? JSON.parse(saved) : ['tirumala-temple', 'araku-valley', 'rishikonda-beach'];
    } catch {
      return ['tirumala-temple', 'araku-valley', 'rishikonda-beach'];
    }
  });

  // Saved itineraries state
  const [savedItineraries, setSavedItineraries] = useState<Itinerary[]>(() => {
    try {
      const saved = localStorage.getItem('smarttour_saved_trips');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeItinerary, setActiveItinerary] = useState<Itinerary | null>(null);

  // User State initialized with cached session or demo profile
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('smarttour_user');
      return stored ? JSON.parse(stored) : DEMO_USERS[0];
    } catch {
      return DEMO_USERS[0];
    }
  });

  // Simulated Time of Day (24-hr format)
  const [simulatedHour, setSimulatedHour] = useState<number>(14); // 2:00 PM peak
  const [isLiveSimulationActive, setIsLiveSimulationActive] = useState<boolean>(true);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // 1. Real-Time Firebase Auth & Profile Listener
  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;
    let unsubscribeTrips: (() => void) | null = null;

    const unsubscribeAuth = firebaseService.subscribeToAuthState(firebaseUser => {
      if (firebaseUser) {
        setIsDatabaseConnected(true);
        // Subscribe to real-time user document in Firestore
        if (unsubscribeProfile) unsubscribeProfile();
        unsubscribeProfile = firebaseService.subscribeToUserProfile(firebaseUser.uid, profile => {
          if (profile) {
            setUser(profile);
            localStorage.setItem('smarttour_user', JSON.stringify(profile));
            if (profile.savedDestinationIds && profile.savedDestinationIds.length > 0) {
              setSavedDestinationIds(profile.savedDestinationIds);
            }
          }
        });

        // Subscribe to real-time user trips in Firestore
        if (unsubscribeTrips) unsubscribeTrips();
        unsubscribeTrips = firebaseService.subscribeToUserTrips(firebaseUser.uid, firestoreTrips => {
          if (firestoreTrips && firestoreTrips.length > 0) {
            setSavedItineraries(firestoreTrips);
          }
        });
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
      if (unsubscribeTrips) unsubscribeTrips();
    };
  }, []);

  // Sync saved destinations to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('smarttour_saved_places', JSON.stringify(savedDestinationIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedDestinationIds]);

  // Sync saved itineraries to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('smarttour_saved_trips', JSON.stringify(savedItineraries));
    } catch (e) {
      console.error(e);
    }
  }, [savedItineraries]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const navigateTo = (page: PageId, params?: { destinationId?: string; prefillDestination?: string }) => {
    if (params?.destinationId) {
      setSelectedDestinationId(params.destinationId);
    }
    if (params?.prefillDestination) {
      setPlannerPrefill(params.prefillDestination);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaveDestination = async (id: string) => {
    const exists = savedDestinationIds.includes(id);
    const dest = DESTINATIONS_DATA.find(d => d.id === id);
    const newSaved = exists
      ? savedDestinationIds.filter(item => item !== id)
      : [...savedDestinationIds, id];

    setSavedDestinationIds(newSaved);

    if (exists) {
      showToast(`Removed "${dest?.name || 'Destination'}" from saved places.`, 'info');
    } else {
      showToast(`Saved "${dest?.name || 'Destination'}" to your wishlist!`, 'success');
    }

    // Sync to Firestore if authenticated
    if (user?.id && !user.id.startsWith('usr-10')) {
      try {
        await firebaseService.toggleSavedDestination(user.id, id, !exists);
      } catch (err) {
        console.warn('Real-time bookmark sync notice:', err);
      }
    }
  };

  const isSaved = (id: string) => savedDestinationIds.includes(id);

  const saveItinerary = async (itinerary: Itinerary) => {
    setSavedItineraries(prev => {
      const exists = prev.some(i => i.id === itinerary.id);
      if (exists) {
        return prev.map(i => (i.id === itinerary.id ? itinerary : i));
      }
      return [itinerary, ...prev];
    });

    if (user) {
      setUser(prev => (prev ? { ...prev, totalTripsCount: prev.totalTripsCount + 1 } : null));
    }

    // Real-time Firestore synchronization
    if (user?.id && !user.id.startsWith('usr-10')) {
      try {
        await firebaseService.saveTrip(user.id, itinerary);
      } catch (e) {
        console.warn('Firestore trip sync notice:', e);
      }
    }

    showToast(`Trip "${itinerary.title}" saved to My Trips!`, 'success');
  };

  const deleteItinerary = async (id: string) => {
    setSavedItineraries(prev => prev.filter(i => i.id !== id));
    if (activeItinerary?.id === id) {
      setActiveItinerary(null);
    }

    if (user?.id && !user.id.startsWith('usr-10')) {
      try {
        await firebaseService.deleteTrip(user.id, id);
      } catch (e) {
        console.warn('Firestore trip deletion notice:', e);
      }
    }

    showToast('Trip plan removed.', 'info');
  };

  const login = async (email: string, password?: string, rememberMe: boolean = true) => {
    try {
      // Check if it's one of the instant demo test accounts
      const matchedDemo = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (matchedDemo && (!password || password === 'demoPassword')) {
        setUser(matchedDemo);
        localStorage.setItem('smarttour_user', JSON.stringify(matchedDemo));
        showToast(`Signed in with demo profile: ${matchedDemo.name}!`, 'success');
        setCurrentPage('dashboard');
        return;
      }

      // Real Firebase Auth & Firestore Login
      const loggedUser = await firebaseService.loginWithEmailPassword(email, password);
      setUser(loggedUser);
      localStorage.setItem('smarttour_user', JSON.stringify(loggedUser));
      showToast(`Welcome back, ${loggedUser.name}! Real-time database synced.`, 'success');

      if (!loggedUser.isVerified) {
        setIsVerificationModalOpen(true);
      }

      setCurrentPage('dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      let errorMsg = 'Login failed. Please check your credentials.';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        errorMsg = 'Invalid email or password. Please verify your credentials.';
      } else if (err.code === 'auth/user-not-found') {
        errorMsg = 'No account found with this email. Please sign up first.';
      } else if (err.code === 'auth/too-many-requests') {
        errorMsg = 'Too many failed login attempts. Please try again later.';
      }
      showToast(errorMsg, 'error');
    }
  };

  const loginWithGoogle = async () => {
    try {
      const googleUser = await firebaseService.loginWithGoogle();
      setUser(googleUser);
      localStorage.setItem('smarttour_user', JSON.stringify(googleUser));
      showToast(`Signed in as ${googleUser.name} with Google Verified Auth!`, 'success');
      setCurrentPage('dashboard');
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        showToast(err?.message || 'Google sign-in could not be completed.', 'error');
      }
    }
  };

  const signUp = async (name: string, email: string, password?: string, categories?: string[]) => {
    try {
      const newUser = await firebaseService.registerWithEmailPassword(name, email, password, categories);
      setUser(newUser);
      localStorage.setItem('smarttour_user', JSON.stringify(newUser));
      showToast(`Account created for ${newUser.name}! Verification OTP sent.`, 'success');
      setIsVerificationModalOpen(true);
      setCurrentPage('dashboard');
    } catch (err: any) {
      console.error('Sign up error:', err);
      let errorMsg = 'Registration failed. Please try again.';
      if (err.code === 'auth/email-already-in-use') {
        errorMsg = 'An account with this email already exists. Please log in.';
      } else if (err.code === 'auth/weak-password') {
        errorMsg = 'Password is too weak. Please use at least 6 characters with a number.';
      } else if (err.code === 'auth/invalid-email') {
        errorMsg = 'Please enter a valid email address.';
      }
      showToast(errorMsg, 'error');
    }
  };

  const logout = async () => {
    try {
      await firebaseService.logout();
    } catch (e) {
      console.warn('Logout notice:', e);
    }
    setUser(null);
    localStorage.removeItem('smarttour_user');
    showToast('Logged out successfully from SmartTour AI.', 'info');
    setCurrentPage('home');
  };

  const verifyAccount = async (code: string): Promise<VerificationResult> => {
    if (!user) {
      return { success: false, message: 'No active user session.' };
    }

    try {
      const result = await firebaseService.verifyUserWithCode(user.id, code);
      if (result.success) {
        setUser(prev => (prev ? { ...prev, isVerified: true, emailVerified: true } : null));
        showToast('🎉 Account Verified! You now hold the Verified Explorer badge.', 'success');
      } else {
        showToast(result.message, 'error');
      }
      return result;
    } catch (err: any) {
      showToast(err?.message || 'Verification error.', 'error');
      return { success: false, message: err?.message || 'Error' };
    }
  };

  const resendVerificationCode = async () => {
    if (!user) return;
    try {
      const res = await firebaseService.resendVerification(user.id);
      if (res.success) {
        showToast(`Verification code sent! Code: ${res.code}`, 'success');
      } else {
        showToast(res.message, 'warning');
      }
    } catch (err: any) {
      showToast('Could not resend verification code.', 'error');
    }
  };

  const checkEmailVerification = async (): Promise<boolean> => {
    if (!user) return false;
    try {
      const verified = await firebaseService.checkEmailVerificationStatus(user.id);
      if (verified) {
        setUser(prev => (prev ? { ...prev, isVerified: true, emailVerified: true } : null));
        showToast('🎉 Email verified successfully via email link!', 'success');
        return true;
      } else {
        showToast('Email not yet verified. Please check your inbox or use the 6-digit code.', 'info');
        return false;
      }
    } catch {
      return false;
    }
  };

  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('smarttour_user', JSON.stringify(updated));

    if (!user.id.startsWith('usr-10')) {
      try {
        await firebaseService.updateUserProfile(user.id, updates);
      } catch (err) {
        console.warn('Profile sync notice:', err);
      }
    }
    showToast('Profile updated in Real-Time Database!', 'success');
  };

  const selectedDestination = DESTINATIONS_DATA.find(d => d.id === selectedDestinationId) || DESTINATIONS_DATA[0];

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        selectedDestinationId,
        setSelectedDestinationId,
        selectedDestination,
        themeId,
        currentTheme,
        setThemeId,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        savedDestinationIds,
        toggleSaveDestination,
        isSaved,
        savedItineraries,
        activeItinerary,
        setActiveItinerary,
        saveItinerary,
        deleteItinerary,
        user,
        login,
        loginWithGoogle,
        logout,
        signUp,
        updateUserProfile,
        verifyAccount,
        resendVerificationCode,
        checkEmailVerification,
        isVerificationModalOpen,
        setIsVerificationModalOpen,
        preferredCurrency,
        setPreferredCurrency,
        isChatOpen,
        setIsChatOpen,
        openChatWithPrompt,
        chatInitialPrompt,
        chatDestinationContext,
        simulatedHour,
        setSimulatedHour,
        isLiveSimulationActive,
        setIsLiveSimulationActive,
        toasts,
        showToast,
        dismissToast,
        plannerPrefill,
        setPlannerPrefill,
        isDatabaseConnected
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
