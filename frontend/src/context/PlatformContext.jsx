import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { JSD_MODELS } from '../data/decorationModels';
import { BUSINESS_INFO } from '../data/businessInfo';
import { CATERING_SECTIONS, ADDITIONAL_FOOD_ITEMS } from '../data/cateringMenu';
import { ENTRANCE_PHOTOS, ENTRANCE_VIDEOS } from '../data/entranceData';
import { STAGE_DECOR_VIDEOS } from '../data/stageVideosData';
import { fetchSiteConfig } from '../services/api';

const PlatformContext = createContext(null);

export function PlatformProvider({ children }) {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedModel, setSelectedModel] = useState(JSD_MODELS[0]);
  const [selectedCateringItems, setSelectedCateringItems] = useState([]);
  const [bookingServiceMode, setBookingServiceMode] = useState('both'); // 'decoration' | 'catering' | 'both'
  const [cameraResetNonce, setCameraResetNonce] = useState(0);
  const [immersivePreview, setImmersivePreview] = useState(false);
  const [manualBgIndex, setManualBgIndex] = useState(null); // null = automatic section transitions
  const [portalInfoOpen, setPortalInfoOpen] = useState(false);
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('jayavel-lang') || 'en';
    document.documentElement.lang = saved === 'ta' ? 'ta' : 'en';
    return saved;
  });

  const setLanguage = useCallback((lang) => {
    const next = lang === 'ta' ? 'ta' : 'en';
    localStorage.setItem('jayavel-lang', next);
    document.documentElement.lang = next;
    setLanguageState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'en' ? 'ta' : 'en';
      localStorage.setItem('jayavel-lang', next);
      document.documentElement.lang = next;
      return next;
    });
  }, []);

  // Live Admin-editable website configuration
  const [siteBusinessInfo, setSiteBusinessInfo] = useState(BUSINESS_INFO);
  const [siteModels, setSiteModels] = useState(JSD_MODELS);
  const [siteCateringSections, setSiteCateringSections] = useState(CATERING_SECTIONS);
  const [siteAdditionalFoodItems, setSiteAdditionalFoodItems] = useState(ADDITIONAL_FOOD_ITEMS);
  const [cateringStaffSalary, setCateringStaffSalary] = useState(1000);
  const [siteEntrancePhotos, setSiteEntrancePhotos] = useState(ENTRANCE_PHOTOS);
  const [siteEntranceVideos, setSiteEntranceVideos] = useState(ENTRANCE_VIDEOS);
  const [siteStageVideos, setSiteStageVideos] = useState(STAGE_DECOR_VIDEOS);

  const refreshSiteConfig = useCallback(async () => {
    try {
      const res = await fetchSiteConfig();
      const cfg = res?.siteConfig;
      if (!cfg) return;
      if (cfg.businessInfo) {
        setSiteBusinessInfo({
          ...BUSINESS_INFO,
          ...cfg.businessInfo,
          leadership: { ...BUSINESS_INFO.leadership, ...(cfg.businessInfo.leadership || {}) },
          contact: { ...BUSINESS_INFO.contact, ...(cfg.businessInfo.contact || {}) }
        });
      }
      if (Array.isArray(cfg.decorationModels) && cfg.decorationModels.length > 0) {
        setSiteModels(cfg.decorationModels);
      }
      if (Array.isArray(cfg.cateringSections) && cfg.cateringSections.length > 0) {
        setSiteCateringSections(cfg.cateringSections);
      }
      if (Array.isArray(cfg.additionalFoodItems)) {
        setSiteAdditionalFoodItems(cfg.additionalFoodItems);
      }
      if (cfg.cateringStaffSalary) {
        setCateringStaffSalary(Number(cfg.cateringStaffSalary) || 1000);
      }
      if (Array.isArray(cfg.entrancePhotos) && cfg.entrancePhotos.length > 0) {
        setSiteEntrancePhotos(cfg.entrancePhotos);
      }
      if (Array.isArray(cfg.entranceVideos) && cfg.entranceVideos.length > 0) {
        setSiteEntranceVideos(cfg.entranceVideos);
      }
      if (Array.isArray(cfg.stageVideos) && cfg.stageVideos.length > 0) {
        setSiteStageVideos(cfg.stageVideos);
      }
    } catch {
      // Keep default static data if backend is offline
    }
  }, []);

  useEffect(() => {
    refreshSiteConfig();
  }, [refreshSiteConfig]);

  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('jayavel_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('jayavel_theme', theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const triggerCameraReset = useCallback(() => {
    setManualBgIndex(null);
    setCameraResetNonce((n) => n + 1);
  }, []);

  const selectDecorationForEnquiry = useCallback((model) => {
    setSelectedModel(model);
    if (bookingServiceMode === 'catering') {
      setBookingServiceMode('both');
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [bookingServiceMode]);

  const toggleCateringItem = useCallback((item, categoryTitle) => {
    setSelectedCateringItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      }
      return [...prev, { ...item, category: categoryTitle }];
    });
  }, []);

  return (
    <PlatformContext.Provider
      value={{
        activeSection,
        setActiveSection,
        selectedModel,
        setSelectedModel,
        selectedCateringItems,
        toggleCateringItem,
        setSelectedCateringItems,
        bookingServiceMode,
        setBookingServiceMode,
        cameraResetNonce,
        triggerCameraReset,
        immersivePreview,
        setImmersivePreview,
        manualBgIndex,
        setManualBgIndex,
        portalInfoOpen,
        setPortalInfoOpen,
        theme,
        toggleTheme,
        language,
        setLanguage,
        toggleLanguage,
        siteBusinessInfo,
        siteModels,
        siteCateringSections,
        siteAdditionalFoodItems,
        cateringStaffSalary,
        siteEntrancePhotos,
        siteEntranceVideos,
        siteStageVideos,
        refreshSiteConfig,
        selectDecorationForEnquiry
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used within PlatformProvider');
  }
  return ctx;
}
