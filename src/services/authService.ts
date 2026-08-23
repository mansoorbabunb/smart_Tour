import { UserProfile } from '../types';

export interface AuthSession {
  user: UserProfile;
  token: string;
  expiresAt: number;
}

export interface PasswordStrength {
  score: number; // 0-4
  label: 'Weak' | 'Fair' | 'Good' | 'Strong';
  hasMinLength: boolean;
  hasNumber: boolean;
  hasSpecialChar: boolean;
  hasUpperCase: boolean;
}

export const DEMO_USERS: UserProfile[] = [
  {
    id: 'usr-101',
    name: 'Rahul Sharma',
    email: 'rahul.traveler@smarttour.ai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    membership: 'Premium Traveler',
    totalTripsCount: 4,
    crowdHoursSaved: 18.5,
    carbonSavedKg: 42,
    preferredCategories: ['Temples', 'Hills', 'Nature'],
    recentSearches: ['Tirumala Temple', 'Araku Valley', 'Goa Beaches', 'Chowmahalla Palace']
  },
  {
    id: 'usr-102',
    name: 'Ananya Rao',
    email: 'ananya.nomad@smarttour.ai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    membership: 'VIP Nomad',
    totalTripsCount: 9,
    crowdHoursSaved: 36.2,
    carbonSavedKg: 85,
    preferredCategories: ['Nature', 'Historical Places', 'Adventure'],
    recentSearches: ['Hampi Ruins', 'Rishikonda Beach', 'Belum Caves']
  },
  {
    id: 'usr-103',
    name: 'Vikram Patel',
    email: 'vikram.family@smarttour.ai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    membership: 'Standard Explorer',
    totalTripsCount: 2,
    crowdHoursSaved: 7.0,
    carbonSavedKg: 19,
    preferredCategories: ['Temples', 'Beaches'],
    recentSearches: ['Kanaka Durga Temple', 'Ramoji Film City']
  }
];

const STORAGE_KEY_USER = 'smarttour_user';
const STORAGE_KEY_TOKEN = 'smarttour_auth_token';

/**
 * Calculates password strength and requirements checklist.
 */
export function evaluatePasswordStrength(password: string): PasswordStrength {
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasUpperCase = /[A-Z]/.test(password);

  let score = 0;
  if (password.length >= 6) score++;
  if (hasMinLength) score++;
  if (hasNumber || hasSpecialChar) score++;
  if (hasUpperCase && hasNumber && hasSpecialChar) score++;

  let label: PasswordStrength['label'] = 'Weak';
  if (score === 2) label = 'Fair';
  else if (score === 3) label = 'Good';
  else if (score >= 4) label = 'Strong';

  return {
    score,
    label,
    hasMinLength,
    hasNumber,
    hasSpecialChar,
    hasUpperCase
  };
}

class AuthService {
  private currentUser: UserProfile | null = null;

  constructor() {
    this.loadSession();
  }

  private loadSession() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_USER);
      if (stored) {
        this.currentUser = JSON.parse(stored);
      }
    } catch {
      this.currentUser = null;
    }
  }

  public getCurrentUser(): UserProfile | null {
    if (!this.currentUser) {
      this.loadSession();
    }
    return this.currentUser;
  }

  public async login(
    email: string,
    password?: string,
    rememberMe: boolean = true
  ): Promise<UserProfile> {
    // Simulate API network latency
    await new Promise(r => setTimeout(r, 450));

    // Check if it's one of the demo users
    const matchedDemo = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    const user: UserProfile = matchedDemo || {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      membership: 'Premium Traveler',
      totalTripsCount: 3,
      crowdHoursSaved: 14.5,
      carbonSavedKg: 32,
      preferredCategories: ['Temples', 'Hills', 'Nature'],
      recentSearches: ['Tirumala', 'Araku Valley']
    };

    this.currentUser = user;
    if (rememberMe) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
      localStorage.setItem(STORAGE_KEY_TOKEN, `tok_${Date.now()}_${Math.random().toString(36).substring(2)}`);
    } else {
      sessionStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    }

    return user;
  }

  public async signUp(
    name: string,
    email: string,
    password?: string,
    preferredCategories: string[] = ['Temples', 'Beaches']
  ): Promise<UserProfile> {
    await new Promise(r => setTimeout(r, 600));

    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      membership: 'Standard Explorer',
      totalTripsCount: 0,
      crowdHoursSaved: 0,
      carbonSavedKg: 0,
      preferredCategories,
      recentSearches: []
    };

    this.currentUser = newUser;
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser));
    localStorage.setItem(STORAGE_KEY_TOKEN, `tok_${Date.now()}_${Math.random().toString(36).substring(2)}`);

    return newUser;
  }

  public logout(): void {
    this.currentUser = null;
    localStorage.removeItem(STORAGE_KEY_USER);
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    sessionStorage.removeItem(STORAGE_KEY_USER);
  }

  public updateUserProfile(updates: Partial<UserProfile>): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = { ...this.currentUser, ...updates };
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(this.currentUser));
    return this.currentUser;
  }
}

export const authService = new AuthService();
