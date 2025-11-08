import React, { useState, useEffect, useRef } from 'react';
import { DashboardIcon, UsersIcon, ReportsIcon, SettingsIcon, MoonIcon, SunIcon, BuildingIcon } from './ui/Icons';
import { DESIGNER_NAME } from '../constants';
// Fix: Import the IconStyle type to resolve the type error.
import { BottomNavPosition, BottomNavOrder, CompanyDetails, IconStyle, View } from '../types';

interface MainLayoutProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  children: React.ReactNode;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  iconStyle: IconStyle;
  bottomNavPosition: BottomNavPosition;
  bottomNavOrder: BottomNavOrder;
  companyDetails: CompanyDetails;
}

const getIconProps = (style: IconStyle) => ({
    solid: style === 'solid',
    duotone: style === 'duotone',
    sharp: style === 'sharp',
    lineal: style === 'lineal',
    bold: style === 'bold',
    light: style === 'light',
    soft: style === 'soft',
    neon: style === 'neon',
    mono: style === 'mono',
});

const MainLayout: React.FC<MainLayoutProps> = (props) => {
    const { currentView, setCurrentView, children, isDarkMode, toggleDarkMode, iconStyle, bottomNavPosition, bottomNavOrder, companyDetails } = props;
    
    const mainContentRef = useRef<HTMLDivElement>(null);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const navPositionClasses: Record<BottomNavPosition, string> = {
        left: 'justify-start px-4 gap-4',
        center: 'justify-around',
        right: 'justify-end px-4 gap-4',
    };

    const iconProps = getIconProps(iconStyle);

    const navItemsMap = {
      dashboard: { icon: DashboardIcon, label: "Dashboard" },
      workers: { icon: UsersIcon, label: "Workers" },
      parties: { icon: BuildingIcon, label: "Parties" },
      reports: { icon: ReportsIcon, label: "Reports" },
      settings: { icon: SettingsIcon, label: "Settings" }
    };
    
  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200">
      
      {currentView === 'dashboard' && (
        <header className="w-full bg-content-light dark:bg-content-dark px-4 sm:px-6 py-2 flex justify-between items-center relative shadow-md z-20 flex-shrink-0">
            <div className="flex items-center gap-3">
                {companyDetails.logo && <img src={companyDetails.logo} alt="Company Logo" className="h-10 w-10 object-contain" />}
                <h1 className="text-lg sm:text-xl font-bold font-poppins tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary max-w-[70%] leading-tight">
                    {companyDetails.factoryName}
                </h1>
            </div>
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                {isDarkMode ? <SunIcon {...iconProps} /> : <MoonIcon {...iconProps} />}
            </button>
        </header>
      )}
      
      <nav className="hidden sm:flex w-full bg-gray-50 dark:bg-content-dark/50 p-3 justify-center items-center shadow-md space-x-2 sm:space-x-4 border-b border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
        <NavItem icon={<DashboardIcon {...iconProps} />} label="Dashboard" view="dashboard" currentView={currentView} setCurrentView={setCurrentView} />
        <NavItem icon={<UsersIcon {...iconProps} />} label="Workers" view="workers" currentView={currentView} setCurrentView={setCurrentView} />
        <NavItem icon={<BuildingIcon {...iconProps} />} label="Parties" view="parties" currentView={currentView} setCurrentView={setCurrentView} />
        <NavItem icon={<ReportsIcon {...iconProps} />} label="Reports" view="reports" currentView={currentView} setCurrentView={setCurrentView} />
        <NavItem icon={<SettingsIcon {...iconProps} />} label="Settings" view="settings" currentView={currentView} setCurrentView={setCurrentView} />
      </nav>
      
      <main ref={mainContentRef} className="flex-1 overflow-y-auto p-4 sm:p-6 pb-24 sm:pb-6 no-scrollbar">
        <div className="animate-fadeIn">
            {children}
        </div>
      </main>

      <nav className={`sm:hidden fixed bottom-0 left-0 right-0 bg-content-light dark:bg-content-dark shadow-[0_-2px_10px_rgba(0,0,0,0.1)] dark:shadow-[0_-2px_10px_rgba(0,0,0,0.4)] flex items-center p-2 z-30 border-t border-gray-200 dark:border-gray-700 ${navPositionClasses[bottomNavPosition]}`}>
        {bottomNavOrder.map((view, index) => {
            const item = navItemsMap[view];
            const IconComponent = item.icon;
            const isCenterItem = bottomNavPosition === 'center' && index === Math.floor(bottomNavOrder.length / 2);

            return <BottomNavItem 
                key={view} 
                icon={<IconComponent {...iconProps} />} 
                label={item.label} 
                view={view} 
                currentView={currentView} 
                setCurrentView={setCurrentView} 
                isCenter={isCenterItem}
            />;
        })}
      </nav>

      <Footer companyDetails={companyDetails} isOnline={isOnline} />
    </div>
  );
};

const Footer: React.FC<{ companyDetails: CompanyDetails; isOnline: boolean; }> = ({ companyDetails, isOnline }) => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const formattedDateTime = `${currentTime.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })} | ${currentTime.toLocaleTimeString('en-US')}`;

    const StatusIndicator = () => (
        <div className="flex items-center gap-2" title={isOnline ? "You are connected to the internet." : "You are offline. The app is running from local storage."}>
            <div className="relative flex items-center justify-center w-3 h-3">
                <span className={`absolute inline-flex h-full w-full rounded-full ${isOnline ? 'bg-green-400 opacity-75 animate-ping' : ''}`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></span>
            </div>
            <span>{isOnline ? 'Online' : 'Offline'}</span>
        </div>
    );

    return (
        <footer className="hidden sm:flex w-full bg-content-light dark:bg-content-dark p-3 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 flex-shrink-0 flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-2 sm:gap-0 px-6">
            <p>Owner: {companyDetails.ownerName} {companyDetails.ownerMobile && `| Mobile: ${companyDetails.ownerMobile}`} | {DESIGNER_NAME}</p>
            <div className="flex items-center gap-4">
                <StatusIndicator />
                <p className="font-mono font-semibold">{formattedDateTime}</p>
            </div>
        </footer>
    );
};

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    view: View;
    currentView: View;
    setCurrentView: (view: View) => void;
    isCenter?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, view, currentView, setCurrentView }) => {
    const isActive = view === currentView;
    return (
        <a 
            href="#"
            title={label}
            onClick={(e) => { e.preventDefault(); setCurrentView(view); }}
            className={`flex items-center space-x-3 px-3 sm:px-4 py-2 rounded-lg transition-colors ${isActive ? 'bg-primary text-white shadow-md' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
        >
            {icon}
            <span className="font-semibold hidden sm:inline">{label}</span>
        </a>
    );
}

const BottomNavItem: React.FC<NavItemProps> = ({ icon, label, view, currentView, setCurrentView, isCenter }) => {
    const isActive = view === currentView;

    // Use transform to make the center button larger without affecting layout flow
    const centerClass = isCenter ? 'transform transition-transform duration-300' : '';
    
    // Make the active center button pop with a background and shadow
    const activeClass = isActive 
        ? (isCenter ? 'text-white bg-primary rounded-lg shadow-lg scale-110' : 'text-primary')
        : 'text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-accent';

    return (
        <a
            href="#"
            onClick={(e) => { e.preventDefault(); setCurrentView(view); }}
            className={`flex flex-col items-center justify-center w-16 rounded-lg py-1 transition-all ${centerClass} ${activeClass}`}
        >
            {icon}
            <span className={`text-xs font-semibold mt-1 ${isCenter && isActive ? 'text-white' : ''}`}>{label}</span>
        </a>
    )
}

export default MainLayout;