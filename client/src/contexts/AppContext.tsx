import { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ur';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  translate: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.entry': 'Vehicle Entry',
    'nav.exit': 'Vehicle Exit', 
    'nav.dashboard': 'Shop Dashboard',
    'nav.distance': 'Distance Calculator',
    'nav.bilty': 'Bilty Generator',
    'nav.admin': 'Admin Panel',
    
    // Entry Form
    'entry.title': 'Vehicle Entry Form',
    'entry.shopName': 'Shop/Fari Name',
    'entry.driverName': 'Driver Name',
    'entry.driverPhone': 'Driver Phone',
    'entry.destination': 'Destination City',
    'entry.vehicleNumber': 'Vehicle Number',
    'entry.goodsType': 'Goods Type',
    'entry.quantity': 'Quantity/Weight',
    'entry.submit': 'Submit Entry',
    
    // Status
    'status.inParking': 'In Parking',
    'status.onWay': 'On Way',
    'status.exited': 'Exited',
    
    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.search': 'Search',
    'common.call': 'Call',
    'common.download': 'Download',
    'common.share': 'Share',
  },
  ur: {
    // Navigation
    'nav.entry': 'گاڑی داخلہ',
    'nav.exit': 'گاڑی خروج',
    'nav.dashboard': 'دکان ڈیش بورڈ',
    'nav.distance': 'فاصلہ کیلکولیٹر',
    'nav.bilty': 'بلٹی جنریٹر',
    'nav.admin': 'ایڈمن پینل',
    
    // Entry Form
    'entry.title': 'گاڑی داخلہ فارم',
    'entry.shopName': 'دکان/فاڑی کا نام',
    'entry.driverName': 'ڈرائیور کا نام',
    'entry.driverPhone': 'ڈرائیور فون',
    'entry.destination': 'منزل شہر',
    'entry.vehicleNumber': 'گاڑی نمبر',
    'entry.goodsType': 'سامان کی قسم',
    'entry.quantity': 'مقدار/وزن',
    'entry.submit': 'داخل کریں',
    
    // Status
    'status.inParking': 'پارکنگ میں',
    'status.onWay': 'راستے میں',
    'status.exited': 'نکل گئی',
    
    // Common
    'common.save': 'محفوظ کریں',
    'common.cancel': 'منسوخ',
    'common.search': 'تلاش',
    'common.call': 'کال',
    'common.download': 'ڈاؤن لوڈ',
    'common.share': 'شیئر',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedLang) setLanguage(savedLang);
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const translate = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      theme,
      setTheme,
      translate
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}