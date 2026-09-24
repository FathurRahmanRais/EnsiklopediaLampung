import { useState, useEffect, useCallback } from 'react';

// Baseline country reference list matching user's Flag Counter snapshot - all initialized to 0
const DEFAULT_COUNTRIES = [
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', count: 0, note: 'Pengunjung Nasional & Lokal' },
  { code: 'US', name: 'United States', flag: '🇺🇸', count: 0, note: 'Library of Congress & Global Academics' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', count: 0, note: 'Pusat Kajian Asia Tenggara' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', count: 0, note: 'SOAS & British Library' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', count: 0, note: 'Peneliti Etnolinguistik & Budaya' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', count: 0, note: 'Riset Antropologi Kebudayaan' },
  { code: 'KH', name: 'Cambodia', flag: '🇰🇭', count: 0, note: 'ASEAN Heritage Network' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', count: 0, note: 'ANU & Monash Indonesian Studies' },
  { code: 'CN', name: 'China', flag: '🇨🇳', count: 0, note: 'Jejak Maritim & Keramik Kuno' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', count: 0, note: 'Komunitas Riset Bahasa & Budaya' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', count: 0, note: 'Ashikaga Inst. of Tech & Alumni' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', count: 0, note: 'Rumpun Melayu Nusantara' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', count: 0, note: 'KITLV Leiden & Arsip Sejarah' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', count: 0, note: 'Hankuk Univ. of Foreign Studies' }
];

const COUNTRY_NAMES = {
  ID: 'Indonesia',
  US: 'United States',
  SG: 'Singapore',
  GB: 'United Kingdom',
  DE: 'Germany',
  CA: 'Canada',
  KH: 'Cambodia',
  AU: 'Australia',
  CN: 'China',
  BR: 'Brazil',
  JP: 'Japan',
  MY: 'Malaysia',
  NL: 'Netherlands',
  KR: 'South Korea',
  FR: 'France',
  TW: 'Taiwan',
  SA: 'Saudi Arabia',
  TH: 'Thailand'
};

const COUNTRY_FLAGS = {
  ID: '🇮🇩',
  US: '🇺🇸',
  SG: '🇸🇬',
  GB: '🇬🇧',
  DE: '🇩🇪',
  CA: '🇨🇦',
  KH: '🇰🇭',
  AU: '🇦🇺',
  CN: '🇨🇳',
  BR: '🇧🇷',
  JP: '🇯🇵',
  MY: '🇲🇾',
  NL: '🇳🇱',
  KR: '🇰🇷',
  FR: '🇫🇷',
  TW: '🇹🇼',
  SA: '🇸🇦',
  TH: '🇹🇭'
};

const STORAGE_KEY = 'ensiklopedia_flag_counter_v5_zero';
const PURGE_KEYS = [
  'ensiklopedia_country_visitor_stats',
  'ensiklopedia_country_visitor_stats_v2',
  'ensiklopedia_flag_counter_v3',
  'ensiklopedia_flag_counter_v4_reset',
  'ensiklopedia_visitor_stats',
  'ensiklopedia_visitor_counter'
];

const detectCountryFallback = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Tokyo')) return 'JP';
    if (tz.includes('Kuala_Lumpur')) return 'MY';
    if (tz.includes('Singapore')) return 'SG';
    if (tz.includes('Sydney') || tz.includes('Melbourne') || tz.includes('Perth') || tz.includes('Brisbane')) return 'AU';
    if (tz.includes('Amsterdam')) return 'NL';
    if (tz.includes('New_York') || tz.includes('Los_Angeles') || tz.includes('Chicago') || tz.includes('Denver')) return 'US';
    if (tz.includes('Berlin')) return 'DE';
    if (tz.includes('London')) return 'GB';
    if (tz.includes('Seoul')) return 'KR';
    if (tz.includes('Paris')) return 'FR';
    if (tz.includes('Taipei')) return 'TW';
    if (tz.includes('Riyadh')) return 'SA';
    if (tz.includes('Shanghai') || tz.includes('Hong_Kong')) return 'CN';
    if (tz.includes('Bangkok')) return 'TH';
  } catch (e) {
    // ignore
  }
  return 'ID';
};

export const useVisitorCounter = () => {
  const getInitialStats = () => {
    // Purge all legacy storage keys with previous counts
    try {
      PURGE_KEYS.forEach(key => localStorage.removeItem(key));
    } catch (e) {
      // ignore
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && Array.isArray(parsed.countries)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse stored visitor stats:', e);
    }

    // Fresh zero baseline for all countries and metrics
    const zeroData = {
      countries: DEFAULT_COUNTRIES.map(c => ({ ...c, count: 0 })),
      totalPageViews: 0,
      todayDate: new Date().toISOString().split('T')[0],
      todayCount: 0,
      lastUpdated: Date.now()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(zeroData));
    } catch (e) {
      // ignore
    }

    return zeroData;
  };

  const [stats, setStats] = useState(getInitialStats);
  const [currentVisitor, setCurrentVisitor] = useState({
    countryCode: 'ID',
    countryName: 'Indonesia',
    flag: '🇮🇩',
    isDetected: false
  });
  const [activeNow, setActiveNow] = useState(1);

  // Reset all counts strictly to 0
  const resetAllCounts = useCallback(() => {
    const zeroList = DEFAULT_COUNTRIES.map(c => ({ ...c, count: 0 }));
    const zeroStats = {
      countries: zeroList,
      totalPageViews: 0,
      todayDate: new Date().toISOString().split('T')[0],
      todayCount: 0,
      lastUpdated: Date.now()
    };
    try {
      PURGE_KEYS.forEach(key => localStorage.removeItem(key));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(zeroStats));
      sessionStorage.setItem('ensiklopedia_visit_session_reset', 'true');
      window.dispatchEvent(new Event('visitor_stats_changed'));
    } catch (e) {
      console.warn('Failed to reset visitor stats:', e);
    }
    setStats(zeroStats);
  }, []);

  // Listen for storage changes across tabs or reset events
  useEffect(() => {
    const handleStatsChange = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setStats(JSON.parse(stored));
        }
      } catch (e) {
        // ignore
      }
    };

    window.addEventListener('visitor_stats_changed', handleStatsChange);
    return () => window.removeEventListener('visitor_stats_changed', handleStatsChange);
  }, []);

  // Detect Country
  useEffect(() => {
    let isMounted = true;

    const detectLocation = async () => {
      let detectedCode = 'ID';

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);

        const res = await fetch('https://api.country.is/', {
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          if (data && data.country) {
            detectedCode = data.country.toUpperCase();
          }
        }
      } catch (e) {
        detectedCode = detectCountryFallback();
      }

      if (!isMounted) return;

      const flag = COUNTRY_FLAGS[detectedCode] || '🌐';
      const name = COUNTRY_NAMES[detectedCode] || detectedCode;

      setCurrentVisitor({
        countryCode: detectedCode,
        countryName: name,
        flag: flag,
        isDetected: true
      });

      // Mark session so that initial visit won't overwrite the 0 reset immediately
      sessionStorage.setItem('ensiklopedia_visit_session_reset', 'true');
    };

    detectLocation();

    return () => {
      isMounted = false;
    };
  }, []);

  // Compute calculated metrics
  const totalVisitors = (stats.countries || []).reduce((sum, c) => sum + (c.count || 0), 0);
  const totalCountries = (stats.countries || []).length;

  const countriesWithPercent = (stats.countries || []).map(c => ({
    ...c,
    percent: totalVisitors > 0 ? ((c.count / totalVisitors) * 100).toFixed(1) : '0.0'
  }));

  return {
    totalVisitors,
    todayCount: stats.todayCount || 0,
    totalPageViews: stats.totalPageViews || 0,
    totalCountries,
    activeNow,
    currentVisitor,
    countries: countriesWithPercent,
    resetAllCounts
  };
};

export default useVisitorCounter;
