export type Language = 'en' | 'hi' | 'te';

export const translations = {
  en: {
    dashboard: 'Dashboard',
    products: 'Products',
    users: 'Users',
    orders: 'Orders',
    reports: 'Reports',
    settings: 'Settings',
    logout: 'Logout',
  },

  hi: {
    dashboard: 'डैशबोर्ड',
    products: 'उत्पाद',
    users: 'उपयोगकर्ता',
    orders: 'ऑर्डर',
    reports: 'रिपोर्ट',
    settings: 'सेटिंग्स',
    logout: 'लॉग आउट',
  },

  te: {
    dashboard: 'డాష్‌బోర్డ్',
    products: 'ఉత్పత్తులు',
    users: 'వినియోగదారులు',
    orders: 'ఆర్డర్లు',
    reports: 'నివేదికలు',
    settings: 'సెట్టింగ్‌లు',
    logout: 'లాగ్ అవుట్',
  },
} as const;