import React, { useState, useEffect } from 'react';
import { useWorkers } from './hooks/useWorkers';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AttendanceData, AdvancesData, Party, Design, Lot, Payment, ThemeColors, QuickActionSettings, BottomNavPosition, BottomNavOrder, CompanyDetails, BankAccount, IconStyle, View } from './types';
import MainLayout from './components/MainLayout';
import Dashboard from './components/Dashboard';
import WorkersView from './components/WorkersView';
import ReportsView from './components/ReportsView';
import Settings from './components/Settings';
import PartiesView from './components/PartiesView';
import PartyDetailView from './components/PartyDetailView';
import { themes } from './constants';
import SplashScreen from './components/SplashScreen';
import { hashPin, verifyPin } from './services/securityService';
import LockScreen from './components/LockScreen';
import { ensureNotificationsAreScheduled } from './services/notificationService';

// This powerful hook manages all aspects of theming.
const useThemeManager = () => {
  const defaultIsDark = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;
  
  const defaultThemeColors = themes.find(t => t.name === 'indigo')?.colors || themes[0].colors;

  const [isDarkMode, setIsDarkMode] = useLocalStorage<boolean>('app-dark-mode', defaultIsDark);
  const [customColors, setCustomColors] = useLocalStorage<ThemeColors>('app-custom-colors', defaultThemeColors);
  const [themeName, setThemeName] = useLocalStorage<string>('app-theme-name', 'indigo');
  const [iconStyle, setIconStyle] = useLocalStorage<IconStyle>('app-icon-style', 'outline');

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) root.classList.add('dark'); else root.classList.remove('dark');
    Object.entries(customColors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
  }, [customColors, isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  const loadPresetTheme = (newThemeName: string) => {
    const theme = themes.find(t => t.name === newThemeName);
    if (theme) {
        setCustomColors(theme.colors);
        setThemeName(newThemeName);
    }
  };

  return { isDarkMode, toggleDarkMode, customColors, themeName, loadPresetTheme, iconStyle, setIconStyle };
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isHidingSplash, setIsHidingSplash] = useState(false);
  
  const [areNotificationsEnabled, setAreNotificationsEnabled] = useLocalStorage('app-notifications-enabled', false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHidingSplash(true); // Start fade out
      const fadeOutTimer = setTimeout(() => {
        setIsLoading(false); // Remove from DOM after fade out
      }, 500); // This duration must match the fade-out animation
      return () => clearTimeout(fadeOutTimer);
    }, 2500); // Show for 2.5s, then start 0.5s fade out = 3s total

    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    // On app load, check if notifications should be scheduled
    if (areNotificationsEnabled) {
      ensureNotificationsAreScheduled();
    }
  }, [areNotificationsEnabled]);

  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedPartyId, setSelectedPartyId] = useState<string | null>(null);
  const [isPartyDetailClosing, setIsPartyDetailClosing] = useState(false);
  
  const { workers, addWorker, updateWorker, toggleArchiveWorker, deleteWorker, setWorkers } = useWorkers();
  const [attendance, setAttendance] = useLocalStorage<AttendanceData>('attendanceData', {});
  const [advances, setAdvances] = useLocalStorage<AdvancesData>('advancesData', {});
  const themeManager = useThemeManager();

  const [parties, setParties] = useLocalStorage<Party[]>('parties', []);
  const [designs, setDesigns] = useLocalStorage<Design[]>('designs', []);
  const [lots, setLots] = useLocalStorage<Lot[]>('lots', []);
  const [payments, setPayments] = useLocalStorage<Payment[]>('payments', []);

  const [quickActionSettings, setQuickActionSettings] = useLocalStorage<QuickActionSettings>('app-quick-actions', { addWorker: true, addParty: true, addLot: true, viewReports: true });
  const [bottomNavPosition, setBottomNavPosition] = useLocalStorage<BottomNavPosition>('app-bottom-nav-position', 'center');
  const [bottomNavOrder, setBottomNavOrder] = useLocalStorage<BottomNavOrder>('app-bottom-nav-order', ['dashboard', 'workers', 'parties', 'reports', 'settings']);

  const [companyDetails, setCompanyDetails] = useLocalStorage<CompanyDetails>('app-company-details', { 
    factoryName: 'AL-JANNAT EMBROIDERY FACTORY', 
    ownerName: 'IJAZ ALI', 
    ownerMobile: '',
    logo: undefined 
  });
  const [bankAccounts, setBankAccounts] = useLocalStorage<BankAccount[]>('app-bank-accounts', []);

  // App Lock State
  const [appPinHash, setAppPinHash] = useLocalStorage<string | null>('app-pin-hash', null);
  const [isAppLockEnabled, setAppLockEnabled] = useLocalStorage<boolean>('app-lock-enabled', false);
  const [isLocked, setIsLocked] = useState(isAppLockEnabled && !!appPinHash);

  const setPin = async (pin: string) => {
    if (pin === '') {
      setAppPinHash(null);
    } else {
      const hash = await hashPin(pin);
      setAppPinHash(hash);
    }
  };

  const handlePinUnlock = async (pin: string): Promise<boolean> => {
    if (!appPinHash) return false;
    const isCorrect = await verifyPin(pin, appPinHash);
    if (isCorrect) {
        setIsLocked(false);
    }
    return isCorrect;
  };
  
  const verifyCurrentPin = async (pin: string): Promise<boolean> => {
    if (!appPinHash) return false; // Should not happen if lock is enabled
    return await verifyPin(pin, appPinHash);
  };

  const addParty = (data: Omit<Party, 'id'>) => setParties(prev => [...prev, { ...data, id: Date.now().toString() }]);
  const updateParty = (updated: Party) => setParties(prev => prev.map(p => p.id === updated.id ? updated : p));
  const deleteParty = (id: string) => { setParties(prev => prev.filter(p => p.id !== id)); setLots(prev => prev.filter(l => l.partyId !== id)); setPayments(prev => prev.filter(p => p.partyId !== id)); }
  const addDesign = (data: Omit<Design, 'id'>) => setDesigns(prev => [...prev, { ...data, id: Date.now().toString() }]);
  const updateDesign = (updated: Design) => setDesigns(prev => prev.map(d => d.id === updated.id ? updated : d));
  const deleteDesign = (id: string) => setDesigns(prev => prev.filter(d => d.id !== id));
  const addLot = (data: Omit<Lot, 'id'>) => setLots(prev => [...prev, { ...data, id: Date.now().toString() }]);
  const updateLot = (updated: Lot) => setLots(prev => prev.map(l => l.id === updated.id ? updated : l));
  const deleteLot = (id: string) => setLots(prev => prev.filter(l => l.id !== id));
  const addPayment = (data: Omit<Payment, 'id'>) => setPayments(prev => [...prev, { ...data, id: Date.now().toString() }]);
  const updatePayment = (updated: Payment) => setPayments(prev => prev.map(p => p.id === updated.id ? updated : p));
  const deletePayment = (id: string) => setPayments(prev => prev.filter(p => p.id !== id));
  const addBankAccount = (data: Omit<BankAccount, 'id'>) => setBankAccounts(prev => [...prev, { ...data, id: Date.now().toString() }]);
  const updateBankAccount = (updated: BankAccount) => setBankAccounts(prev => prev.map(acc => acc.id === updated.id ? updated : acc));
  const deleteBankAccount = (id: string) => setBankAccounts(prev => prev.filter(acc => acc.id !== id));

  const handleClosePartyDetail = () => { setIsPartyDetailClosing(true); setTimeout(() => { setSelectedPartyId(null); setIsPartyDetailClosing(false); }, 400); };

  // Fix: Add `areNotificationsEnabled` to the `allData` object to match the `AllData` type.
  const allData = { workers, attendance, advances, parties, designs, lots, payments, quickActionSettings, bottomNavPosition, bottomNavOrder, companyDetails, bankAccounts, isAppLockEnabled, appPinHash, areNotificationsEnabled };
  const setAllData = (data: any) => {
    setWorkers(data.workers || []); setAttendance(data.attendance || {}); setAdvances(data.advances || {});
    setParties(data.parties || []); setDesigns(data.designs || []); setLots(data.lots || []); setPayments(data.payments || []);
    setQuickActionSettings(data.quickActionSettings || { addWorker: true, addParty: true, addLot: true, viewReports: true });
    setBottomNavPosition(data.bottomNavPosition || 'center');
    setBottomNavOrder(data.bottomNavOrder || ['dashboard', 'workers', 'parties', 'reports', 'settings']);
    setCompanyDetails(data.companyDetails || { factoryName: 'AL-JANNAT EMBROIDERY FACTORY', ownerName: 'IJAZ ALI', ownerMobile: '', logo: undefined });
    setBankAccounts(data.bankAccounts || []);
    setAppLockEnabled(data.isAppLockEnabled || false);
    setAppPinHash(data.appPinHash || null);
    setAreNotificationsEnabled(data.areNotificationsEnabled || false);
  };

  const renderView = () => {
    const viewProps = { key: currentView };
    switch (currentView) {
      case 'dashboard': return <div {...viewProps}><Dashboard workers={workers} attendance={attendance} advances={advances} setAttendance={setAttendance} lots={lots} designs={designs} payments={payments} quickActionSettings={quickActionSettings} setCurrentView={setCurrentView} /></div>;
      case 'workers': return <div {...viewProps}><WorkersView workers={workers} addWorker={addWorker} updateWorker={updateWorker} toggleArchiveWorker={toggleArchiveWorker} deleteWorker={deleteWorker} attendance={attendance} setAttendance={setAttendance} advances={advances} setAdvances={setAdvances} companyDetails={companyDetails} /></div>;
      case 'parties': return <div {...viewProps}><PartiesView parties={parties} addParty={addParty} designs={designs} addDesign={addDesign} lots={lots} addLot={addLot} setSelectedPartyId={setSelectedPartyId} /></div>;
      case 'reports': return <div {...viewProps}><ReportsView workers={workers} attendance={attendance} advances={advances} parties={parties} lots={lots} designs={designs} payments={payments} companyDetails={companyDetails} /></div>;
      case 'settings': return <div {...viewProps}><Settings allData={allData} setAllData={setAllData} themeManager={themeManager} quickActionSettings={quickActionSettings} setQuickActionSettings={setQuickActionSettings} bottomNavPosition={bottomNavPosition} setBottomNavPosition={setBottomNavPosition} bottomNavOrder={bottomNavOrder} setBottomNavOrder={setBottomNavOrder} companyDetails={companyDetails} setCompanyDetails={setCompanyDetails} bankAccounts={bankAccounts} addBankAccount={addBankAccount} updateBankAccount={updateBankAccount} deleteBankAccount={deleteBankAccount} isAppLockEnabled={isAppLockEnabled} setAppLockEnabled={setAppLockEnabled} setPin={setPin} verifyCurrentPin={verifyCurrentPin} areNotificationsEnabled={areNotificationsEnabled} setAreNotificationsEnabled={setAreNotificationsEnabled}/></div>;
      default: return <div {...viewProps}><Dashboard workers={workers} attendance={attendance} advances={advances} setAttendance={setAttendance} lots={lots} designs={designs} payments={payments} quickActionSettings={quickActionSettings} setCurrentView={setCurrentView} /></div>;
    }
  };
  
  const selectedParty = selectedPartyId ? parties.find(p => p.id === selectedPartyId) : null;

  if (isLoading) {
    return <SplashScreen isHiding={isHidingSplash} companyDetails={companyDetails} />;
  }

  if (isLocked) {
    return <LockScreen onPinUnlock={handlePinUnlock} companyDetails={companyDetails} />;
  }

  return (
    <div>
        {selectedParty ? (
             <PartyDetailView 
                key={selectedPartyId} party={selectedParty} lots={lots} designs={designs} payments={payments}
                updateParty={updateParty} deleteParty={(id) => { deleteParty(id); handleClosePartyDetail(); }}
                addLot={addLot} updateLot={updateLot} deleteLot={deleteLot}
                addPayment={addPayment} updatePayment={updatePayment} deletePayment={deletePayment}
                isClosing={isPartyDetailClosing} onBack={handleClosePartyDetail}
                companyDetails={companyDetails} bankAccounts={bankAccounts}
             />
        ) : (
             <MainLayout 
                currentView={currentView} setCurrentView={setCurrentView} 
                isDarkMode={themeManager.isDarkMode} toggleDarkMode={themeManager.toggleDarkMode}
                iconStyle={themeManager.iconStyle} bottomNavPosition={bottomNavPosition}
                bottomNavOrder={bottomNavOrder} companyDetails={companyDetails}
            >
              {renderView()}
            </MainLayout>
        )}
    </div>
  );
};

export default App;