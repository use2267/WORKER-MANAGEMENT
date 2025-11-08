


import React, { useRef, useState, useEffect } from 'react';
import Button from './ui/Button';
import { Worker, AttendanceData, AdvancesData, ThemeColors, Party, Design, Lot, Payment, QuickActionSettings, BottomNavPosition, BottomNavOrder, CompanyDetails, BankAccount, IconStyle, View } from '../types';
import { themes } from '../constants';
import { PaletteIcon, CheckIcon, UploadIcon, DownloadIcon, HelpCircleIcon, ArrowUpIcon, ArrowDownIcon, DashboardIcon, UsersIcon, BuildingIcon, ReportsIcon, SettingsIcon, BankIcon, BriefcaseIcon, UserIcon, PlusIcon, PhoneIcon, LockIcon, TerminalIcon, ClipboardIcon, EyeOffIcon } from './ui/Icons';
import Modal from './ui/Modal';
import Sheet from './ui/Sheet';
import PinVerificationModal from './PinVerificationModal';
import { scheduleDailyNotifications, cancelDailyNotifications } from '../services/notificationService';

type AllData = {
    workers: Worker[];
    attendance: AttendanceData;
    advances: AdvancesData;
    parties: Party[];
    designs: Design[];
    lots: Lot[];
    payments: Payment[];
    quickActionSettings: QuickActionSettings;
    bottomNavPosition: BottomNavPosition;
    bottomNavOrder: BottomNavOrder;
    companyDetails: CompanyDetails;
    bankAccounts: BankAccount[];
    isAppLockEnabled: boolean;
    appPinHash: string | null;
    areNotificationsEnabled: boolean;
}

interface SettingsProps {
    allData: AllData;
    setAllData: (data: AllData) => void;
    themeManager: {
        themeName: string;
        loadPresetTheme: (name: string) => void;
        iconStyle: IconStyle;
        setIconStyle: (style: IconStyle) => void;
    };
    quickActionSettings: QuickActionSettings;
    setQuickActionSettings: React.Dispatch<React.SetStateAction<QuickActionSettings>>;
    bottomNavPosition: BottomNavPosition;
    setBottomNavPosition: React.Dispatch<React.SetStateAction<BottomNavPosition>>;
    bottomNavOrder: BottomNavOrder;
    setBottomNavOrder: React.Dispatch<React.SetStateAction<BottomNavOrder>>;
    companyDetails: CompanyDetails;
    setCompanyDetails: React.Dispatch<React.SetStateAction<CompanyDetails>>;
    bankAccounts: BankAccount[];
    addBankAccount: (data: Omit<BankAccount, 'id'>) => void;
    updateBankAccount: (data: BankAccount) => void;
    deleteBankAccount: (id: string) => void;
    isAppLockEnabled: boolean;
    setAppLockEnabled: React.Dispatch<React.SetStateAction<boolean>>;
    setPin: (pin: string) => Promise<void>;
    verifyCurrentPin: (pin: string) => Promise<boolean>;
    areNotificationsEnabled: boolean;
    setAreNotificationsEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

const APP_PROMPT = `Create a comprehensive, offline-first factory worker management system application for a fictional company called "AL-JANNAT EMBROIDERY COMPANY". The application must be a Progressive Web App (PWA) that stores all data locally in the browser's localStorage, requiring no backend or internet connection for its core functionalities.

The app should be built with React, TypeScript, and Tailwind CSS. It must be responsive and aesthetically pleasing, with a customizable theme (colors and icon styles) and a dark mode.

Key Features:

1.  **Security:**
    *   Implement an optional 4-digit PIN lock to secure the entire application on startup, ensuring data privacy.

2.  **Dashboard:**
    *   A main overview screen showing key financial metrics: "Total Received from Market (All Time)" and "Total Market Balance (All Time)".
    *   A "Monthly Snapshot" showing "Payable Salary", "Bonuses", and "Advances" for the current month, plus a count of "Active Workers".
    *   A "Quick Actions" section with customizable buttons (Add Worker, Add Party, Add Lot, View Reports).
    *   A list of all active workers showing their attendance status for the current day.

3.  **Worker Management:**
    *   Add, edit, archive, and permanently delete worker profiles.
    *   Worker profiles must include: Photo, Name, Father's Name, Rank (Operator, Master, Helper), Monthly Salary, CNIC, Mobile, Joining Date, Address, and assigned Machine ID.
    *   Filter workers by status (Active, Archived, All) and search by name.

4.  **Worker Portal (Detailed View):**
    *   A dedicated page for each worker showing all their details.
    *   Monthly salary summary with calculations for present days, salary payable, bonuses, advances, and net payable. The month should be selectable.
    *   A chart visualizing monthly stitches and bonuses.
    *   Editable tables for monthly attendance records and cash advances.

5.  **Attendance System:**
    *   A dedicated "Attendance Sheet" to mark attendance for all workers for the current day.
    *   Statuses: Present, Absent, On Leave. Batch update options available.
    *   For "Present" Operators: record Shift (Day/Night), Stitches, Machine ID, and an optional Helper.
    *   Automated bonus calculation based on a tiered system:
        *   < 300,000 stitches: 0 bonus.
        *   300,000 stitches: PKR 100 bonus.
        *   300,001 - 550,000 stitches: PKR 100 + PKR 2 for every 1,000 stitches over 300,000.
        *   > 550,000 stitches: Tier 1 bonus + PKR 6 for every 1,000 stitches over 550,000.
    *   If a Helper is assigned, the total bonus is split: 70% for the Operator, 30% for the Helper. A helper's daily bonus is the sum of all their shares from different operators.

6.  **Salary Calculation:**
    *   Monthly salary is based on a fixed 30-day calculation (worker.salary / 30).
    *   Pay is additive: workers earn their daily rate for each present day.
    *   Sundays worked are paid at a 2.5x overtime rate.
    *   Net payable = (Base Salary Payable + Total Bonus) - Total Advances.

7.  **Parties & Lots (Client/Order Management):**
    *   Manage "Parties" (clients) with company details and contact info.
    *   Manage "Designs" with a design number, photo, and piece rate.
    *   Manage "Lots" (work orders) that link a Party to a Design with a specific quantity.
    *   Track payments received from each party.
    *   Calculate financial summaries for each party (opening balance, total billed, total paid, current balance).

8.  **PDF Reporting:**
    *   Generate professional, branded PDF reports using jsPDF and jsPDF-AutoTable. Reports must include the company logo and details in headers/footers with a watermark.
    *   Report types: Monthly Factory Invoice, Individual Worker Report, Machine Performance Report, All Parties Financial Summary, Monthly Receiving Report, and Lot Bill/Invoice.

9.  **Settings & Customization:**
    *   **Appearance:** Select from multiple preset themes (Indigo, Forest, Crimson, etc.) and choose from various icon styles (Outline, Solid, Duotone, etc.).
    *   **Data Management:** One-click Export (backup) and Import (restore) of all application data as a single JSON file.
    *   **Layout:** Customize which Quick Action buttons are visible on the dashboard. Customize the position (Left, Center, Right) and order of the mobile bottom navigation bar.
    *   **Company Details:** Set the factory name, owner details, and upload a company logo for report branding.
    *   **Bank Accounts:** Manage bank accounts to be displayed on invoices.
    *   **Notifications:** Enable/disable daily push notifications to remind users to mark attendance.
    *   **Help & Installation:** A user guide and detailed PWA installation instructions for Android/iOS.

The application should be robust, user-friendly, and provide a seamless experience, especially given its offline nature. An online/offline status indicator should be present in the footer.
`;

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

const Settings: React.FC<SettingsProps> = (props) => {
    const { allData, setAllData, themeManager, quickActionSettings, setQuickActionSettings, bottomNavPosition, setBottomNavPosition, bottomNavOrder, setBottomNavOrder, companyDetails, setCompanyDetails, bankAccounts, addBankAccount, updateBankAccount, deleteBankAccount, isAppLockEnabled, setAppLockEnabled, setPin, verifyCurrentPin, areNotificationsEnabled, setAreNotificationsEnabled } = props;
    const [isBankAccountFormOpen, setBankAccountFormOpen] = useState(false);
    const [bankAccountToEdit, setBankAccountToEdit] = useState<BankAccount | null>(null);
    const [isPinModalOpen, setIsPinModalOpen] = useState(false);
    const [isVerifyPinModalOpen, setVerifyPinModalOpen] = useState(false);
    const [pinAction, setPinAction] = useState<'disablePinLock' | 'unlockPrompt' | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isPromptUnlocked, setIsPromptUnlocked] = useState(!isAppLockEnabled);
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
    const [isUserGuideOpen, setIsUserGuideOpen] = useState(false);

    const iconProps = getIconProps(themeManager.iconStyle);

    const handleExport = () => {
        try {
            const dataStr = JSON.stringify(allData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            const date = new Date().toISOString().split('T')[0];
            link.download = `al-jannat-backup-${date}.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            alert("Data exported successfully!");
        } catch (error) {
            console.error("Failed to export data:", error);
            alert("An error occurred during export. See console for details.");
        }
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!window.confirm("Are you sure you want to import this data? This will overwrite all current data in the application.")) {
            if (fileInputRef.current) fileInputRef.current.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result;
                if (typeof text === 'string') {
                    const importedData = JSON.parse(text);
                    if (importedData.workers && importedData.attendance && importedData.advances) {
                        setAllData(importedData);
                        alert("Data imported successfully!");
                    } else {
                        alert("Invalid backup file format.");
                    }
                }
            } catch (error) {
                console.error("Failed to import data:", error);
                alert("An error occurred during import. The file might be corrupted or in the wrong format.");
            } finally {
                 if (fileInputRef.current) fileInputRef.current.value = "";
            }
        };
        reader.readAsText(file);
    };
    
    const handleBankAccountSave = (data: Omit<BankAccount, 'id'> | BankAccount) => {
        if ('id' in data) {
            updateBankAccount(data);
        } else {
            addBankAccount(data);
        }
        setBankAccountFormOpen(false);
        setBankAccountToEdit(null);
    };

    const handleCompanyDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCompanyDetails(prev => ({...prev, [name]: value}));
    }
    
    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setCompanyDetails(prev => ({ ...prev, logo: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    }

    const handlePinVerificationSuccess = () => {
        setVerifyPinModalOpen(false);
        if (pinAction === 'disablePinLock') {
            setAppLockEnabled(false);
            setPin(''); // Clear the pin
            alert('App lock has been disabled.');
        } else if (pinAction === 'unlockPrompt') {
            setIsPromptUnlocked(true);
        }
        setPinAction(null);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
                    <h2 className="text-xl font-bold mb-2 flex items-center gap-2"><PaletteIcon {...iconProps} /> Appearance</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Customize the application's color scheme and icon style.</p>
                    
                    <div className="mb-6">
                        <h3 className="font-semibold mb-2">Theme Presets</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Select a color palette for the application.</p>
                        <Button onClick={() => setIsThemeModalOpen(true)}>
                            <PaletteIcon {...iconProps} /> Change Theme
                        </Button>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                            Current Theme: <span className="font-bold capitalize">{themeManager.themeName}</span>
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Icon Style</h3>
                         <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Choose the visual style for application icons.</p>
                         <div className="flex flex-wrap gap-2">
                            <IconStyleButton current={themeManager.iconStyle} value="outline" setter={themeManager.setIconStyle} label="Outline" />
                            <IconStyleButton current={themeManager.iconStyle} value="solid" setter={themeManager.setIconStyle} label="Solid" />
                            <IconStyleButton current={themeManager.iconStyle} value="duotone" setter={themeManager.setIconStyle} label="Duotone" />
                            <IconStyleButton current={themeManager.iconStyle} value="sharp" setter={themeManager.setIconStyle} label="Sharp" />
                            <IconStyleButton current={themeManager.iconStyle} value="lineal" setter={themeManager.setIconStyle} label="Lineal" />
                            <IconStyleButton current={themeManager.iconStyle} value="bold" setter={themeManager.setIconStyle} label="Bold" />
                            <IconStyleButton current={themeManager.iconStyle} value="light" setter={themeManager.setIconStyle} label="Light" />
                            <IconStyleButton current={themeManager.iconStyle} value="soft" setter={themeManager.setIconStyle} label="Soft" />
                            <IconStyleButton current={themeManager.iconStyle} value="neon" setter={themeManager.setIconStyle} label="Neon" />
                            <IconStyleButton current={themeManager.iconStyle} value="mono" setter={themeManager.setIconStyle} label="Mono" />
                         </div>
                    </div>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg flex flex-col items-start md:col-span-2">
                    <h2 className="text-xl font-bold mb-2">Data Management</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-grow">Backup all application data to a file, or restore from a previous backup.</p>
                    <div className="flex gap-2">
                        <Button onClick={handleExport} variant="secondary"><DownloadIcon {...iconProps}/> Export All Data</Button>
                        <Button onClick={() => fileInputRef.current?.click()}><UploadIcon {...iconProps}/> Import All Data</Button>
                        <input type="file" ref={fileInputRef} onChange={handleImport} accept=".json" className="hidden" />
                    </div>
                </div>
                
                <NotificationSettingsCard
                    isEnabled={areNotificationsEnabled}
                    setIsEnabled={setAreNotificationsEnabled}
                />

                <SecuritySettingsCard
                    isEnabled={isAppLockEnabled}
                    onToggle={(enabled) => {
                        if (enabled) {
                            setIsPinModalOpen(true);
                        } else {
                            setPinAction('disablePinLock');
                            setVerifyPinModalOpen(true);
                        }
                    }}
                    onChangePin={() => setIsPinModalOpen(true)}
                    iconProps={iconProps}
                />

                {isPromptUnlocked ? (
                    <PromptCard iconProps={iconProps} />
                ) : (
                    <LockedPromptCard onUnlock={() => {
                        setPinAction('unlockPrompt');
                        setVerifyPinModalOpen(true);
                    }} iconProps={iconProps} />
                )}
                
                <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
                    <h2 className="text-xl font-bold mb-2">Company Details & Branding</h2>
                     <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Set the names and logo that appear on reports and in the app.</p>
                     <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                            <div className="sm:col-span-2 space-y-4">
                               <InputGroup icon={<BriefcaseIcon {...iconProps}/>} label="Factory Name" name="factoryName" value={companyDetails.factoryName} onChange={handleCompanyDetailsChange} />
                               <InputGroup icon={<UserIcon {...iconProps}/>} label="Owner Name" name="ownerName" value={companyDetails.ownerName} onChange={handleCompanyDetailsChange} />
                               <InputGroup icon={<PhoneIcon {...iconProps}/>} label="Owner Mobile" name="ownerMobile" value={companyDetails.ownerMobile} onChange={handleCompanyDetailsChange} />
                            </div>
                            <div className="flex flex-col items-center">
                               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Company Logo</label>
                               <div className="w-32 h-32 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden mb-2">
                                  {companyDetails.logo ? <img src={companyDetails.logo} alt="Company Logo" className="w-full h-full object-contain" /> : <BriefcaseIcon {...iconProps} />}
                               </div>
                               <input type="file" id="logoUpload" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                               <Button size="sm" type="button" onClick={() => document.getElementById('logoUpload')?.click()}>Upload Logo</Button>
                            </div>
                        </div>
                     </div>
                </div>

                 <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="text-xl font-bold flex items-center gap-2"><BankIcon {...iconProps} /> Bank Accounts</h2>
                        <Button onClick={() => { setBankAccountToEdit(null); setBankAccountFormOpen(true); }}><PlusIcon {...iconProps}/> Add Account</Button>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Manage bank accounts for billing. The first account will be shown on generated lot bills.</p>
                    <div className="space-y-2">
                        {bankAccounts.length > 0 ? bankAccounts.map(acc => (
                            <div key={acc.id} className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">{acc.bankName} - {acc.accountNumber}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{acc.accountTitle}</p>
                                </div>
                                <div className="flex gap-1">
                                    <Button size="sm" variant="ghost" onClick={() => { setBankAccountToEdit(acc); setBankAccountFormOpen(true); }}>Edit</Button>
                                    <Button size="sm" variant="danger" onClick={() => deleteBankAccount(acc.id)}>Del</Button>
                                </div>
                            </div>
                        )) : <p className="text-center text-gray-500 py-4">No bank accounts added.</p>}
                    </div>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
                    <h2 className="text-xl font-bold mb-2">Home Screen Buttons</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Choose which Quick Action buttons appear on the dashboard.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <ToggleButton label="Add Worker Button" enabled={quickActionSettings.addWorker} onChange={(enabled) => setQuickActionSettings(p => ({ ...p, addWorker: enabled }))} />
                        <ToggleButton label="Add Party Button" enabled={quickActionSettings.addParty} onChange={(enabled) => setQuickActionSettings(p => ({ ...p, addParty: enabled }))} />
                        <ToggleButton label="Add Lot Button" enabled={quickActionSettings.addLot} onChange={(enabled) => setQuickActionSettings(p => ({ ...p, addLot: enabled }))} />
                        <ToggleButton label="View Reports Button" enabled={quickActionSettings.viewReports} onChange={(enabled) => setQuickActionSettings(p => ({ ...p, viewReports: enabled }))} />
                    </div>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
                    <h2 className="text-xl font-bold mb-2">Layout & Navigation</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Customize the placement and order of major UI elements.</p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-2">Mobile Bottom Nav Position</h3>
                             <div className="flex space-x-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-full sm:w-auto">
                                <PositionButton label="Left" value="left" current={bottomNavPosition} setter={setBottomNavPosition} />
                                <PositionButton label="Center" value="center" current={bottomNavPosition} setter={setBottomNavPosition} />
                                <PositionButton label="Right" value="right" current={bottomNavPosition} setter={setBottomNavPosition} />
                             </div>
                        </div>
                        <div>
                           <h3 className="font-semibold mb-2">Mobile Bottom Nav Order</h3>
                           {/* Fix: Pass `setBottomNavOrder` instead of the undefined `setNavOrder` */}
                           <NavOrderEditor navOrder={bottomNavOrder} setNavOrder={setBottomNavOrder} iconStyle={props.themeManager.iconStyle} />
                        </div>
                    </div>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
                    <h2 className="text-xl font-bold mb-2 flex items-center gap-2"><HelpCircleIcon {...iconProps} /> User Guide</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Get step-by-step help on using the application's features.</p>
                    <Button onClick={() => setIsUserGuideOpen(true)}>
                        <HelpCircleIcon {...iconProps} /> Show User Guide
                    </Button>
                </div>

            </div>
            
            <Modal isOpen={isThemeModalOpen} onClose={() => setIsThemeModalOpen(false)} title="Select a Theme">
                <div className="flex flex-wrap gap-4 justify-center">
                    {themes.map((theme) => (
                        <div key={theme.name} 
                            className="flex flex-col items-center gap-2 cursor-pointer group" 
                            onClick={() => {
                                themeManager.loadPresetTheme(theme.name);
                                setIsThemeModalOpen(false);
                            }}>
                            <div 
                                className={`w-24 h-16 rounded-lg flex items-center justify-center border-2 transition-all group-hover:scale-110 group-hover:shadow-lg ${themeManager.themeName === theme.name ? 'border-primary scale-105' : 'border-gray-300 dark:border-gray-600'}`}
                                style={{ backgroundColor: theme.colors['background-light'] }}
                            >
                                <div className="flex space-x-1">
                                    <div className="w-5 h-10 rounded" style={{ backgroundColor: theme.colors.primary }}></div>
                                    <div className="w-5 h-10 rounded" style={{ backgroundColor: theme.colors.accent }}></div>
                                    <div className="w-5 h-10 rounded" style={{ backgroundColor: theme.colors.secondary }}></div>
                                </div>
                            </div>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-200">{theme.displayName}</span>
                        </div>
                    ))}
                </div>
            </Modal>
            
            <Sheet isOpen={isUserGuideOpen} onClose={() => setIsUserGuideOpen(false)} title="Application User Guide">
                <UserGuide />
            </Sheet>

            <BankAccountForm isOpen={isBankAccountFormOpen} onClose={() => setBankAccountFormOpen(false)} onSave={handleBankAccountSave} accountToEdit={bankAccountToEdit} iconProps={iconProps} />
             <PinModal
                isOpen={isPinModalOpen}
                onClose={() => setIsPinModalOpen(false)}
                onSetPin={async (pin) => {
                    await setPin(pin);
                    setAppLockEnabled(true);
                    setIsPinModalOpen(false);
                    alert('PIN has been set successfully!');
                }}
            />
            <PinVerificationModal
                isOpen={isVerifyPinModalOpen}
                onClose={() => setVerifyPinModalOpen(false)}
                title="PIN Verification Required"
                message={pinAction === 'unlockPrompt' ? "Enter your PIN to view the Application Prompt." : "For your security, please enter your current PIN to proceed."}
                onVerify={verifyCurrentPin}
                onSuccess={handlePinVerificationSuccess}
            />
        </div>
    );
};

const PromptCard = ({ iconProps }: { iconProps: any }) => {
    const [isCopied, setIsCopied] = useState(false);
    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    const handleCopy = () => {
        if (textAreaRef.current) {
            navigator.clipboard.writeText(textAreaRef.current.value).then(() => {
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
                alert('Failed to copy prompt.');
            });
        }
    };

    return (
        <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2"><TerminalIcon {...iconProps}/> Application Prompt</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">This is the master prompt used to generate and guide the development of this application. You can copy it to use as a reference or starting point for your own projects.</p>
            <textarea
                ref={textAreaRef}
                readOnly
                className="w-full h-40 bg-gray-100 dark:bg-gray-800 rounded-lg p-3 text-xs font-mono border border-gray-300 dark:border-gray-700 focus:ring-primary focus:border-primary no-scrollbar"
                value={APP_PROMPT}
            />
            <div className="mt-4">
                <Button onClick={handleCopy}>
                    {isCopied ? <><CheckIcon {...iconProps}/> Copied!</> : <><ClipboardIcon {...iconProps} /> Copy Prompt</>}
                </Button>
            </div>
        </div>
    );
};

const LockedPromptCard = ({ onUnlock, iconProps }: { onUnlock: () => void; iconProps: any }) => (
    <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg md:col-span-2 flex flex-col items-center justify-center text-center">
        <div className="text-primary w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full mb-4">
            <LockIcon className="w-8 h-8" {...iconProps}/>
        </div>
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2">Application Prompt Locked</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">For security, please enter your PIN to view the master application prompt.</p>
        <Button onClick={onUnlock}>
            <EyeOffIcon {...iconProps} /> Unlock to View
        </Button>
    </div>
);

const UserGuide = () => {
    return (
        <div className="space-y-2">
            <AccordionItem title="Step 1: Managing Workers & Attendance">
                <p>Go to the <strong>Workers</strong> tab to add, edit, or view your employees. To mark attendance for everyone at once, click the <strong>'Mark Today's Attendance'</strong> button. This opens a sheet where you can quickly set each worker's status (Present, Absent, Leave) and enter details like stitches for operators. To see a full history for one person, click <strong>'Portal'</strong> on their profile to view their monthly summary, edit individual records, and add cash advances.</p>
            </AccordionItem>
            <AccordionItem title="Step 2: Managing Parties & Lots">
                <p>The <strong>Parties</strong> tab is your client management hub. Here, you can add your clients (Parties), their embroidery designs (Designs), and create work orders (Lots) that link them together. From a party's detail page, you can track payments and generate professional bills for each lot.</p>
            </AccordionItem>
            <AccordionItem title="Step 3: Generating Reports">
                <p>The <strong>Reports</strong> tab provides powerful insights. You can generate a complete <strong>Factory Invoice</strong> for any month, a detailed <strong>Worker Report</strong>, a performance report for a specific <strong>Machine</strong>, a financial summary of all <strong>Parties</strong>, or a report of all cash <strong>Received</strong> in a given month. All reports are generated as professional, readable PDFs with your company logo.</p>
            </AccordionItem>
            <AccordionItem title="Step 4: Customization & Security">
                <p>This <strong>Settings</strong> page gives you full control. Under <strong>'Appearance'</strong>, change the app's color theme and icon style. Under <strong>'Security'</strong>, you can enable a <strong>4-digit PIN lock</strong> to protect your data. You can also enable <strong>Notifications</strong> to get daily attendance reminders and customize the home screen buttons and mobile navigation layout.</p>
            </AccordionItem>
            <AccordionItem title="Step 5: Backup & Offline Installation">
                <p>Your data is safe on your device, but it's crucial to back it up. Use the <strong>'Export All Data'</strong> button to save a backup file. You can restore it anytime with <strong>'Import'</strong>. For the best experience, install the app on your phone using the <strong>'Download App'</strong> button. This makes it work just like a native app, even without internet.</p>
            </AccordionItem>
        </div>
    );
};

// Fix: Made the `children` prop optional to resolve the "Property 'children' is missing" error.
const AccordionItem = ({ title, children }: { title: string; children?: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
            <button
                className="w-full flex justify-between items-center p-4 text-left font-semibold"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{title}</span>
                <span className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>▼</span>
            </button>
            {isOpen && <div className="p-4 border-t border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400">{children}</div>}
        </div>
    );
}

const navIcons: Record<View, React.FC<any>> = {
    dashboard: DashboardIcon,
    workers: UsersIcon,
    parties: BuildingIcon,
    reports: ReportsIcon,
    settings: SettingsIcon
};

const NavOrderEditor = ({ navOrder, setNavOrder, iconStyle }: { navOrder: BottomNavOrder, setNavOrder: (order: BottomNavOrder) => void, iconStyle: IconStyle }) => {
    const moveItem = (index: number, direction: 'up' | 'down') => {
        const newOrder = [...navOrder] as BottomNavOrder;
        const newIndex = direction === 'up' ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= newOrder.length) return;
        [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]]; // Swap
        setNavOrder(newOrder);
    };
    const iconProps = getIconProps(iconStyle);

    return (
        <div className="space-y-2">
            {navOrder.map((view, index) => {
                const NavIcon = navIcons[view];
                const label = view.charAt(0).toUpperCase() + view.slice(1);
                return (
                    <div key={view} className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-2 font-semibold">
                            <NavIcon {...iconProps} />
                            <span>{label}</span>
                        </div>
                        <div className="flex gap-1">
                            <Button size="sm" variant="ghost" onClick={() => moveItem(index, 'up')} disabled={index === 0}>
                                <ArrowUpIcon {...iconProps} />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => moveItem(index, 'down')} disabled={index === navOrder.length - 1}>
                                <ArrowDownIcon {...iconProps} />
                            </Button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const PositionButton = ({ label, value, current, setter }: { label: string, value: BottomNavPosition, current: BottomNavPosition, setter: (val: BottomNavPosition) => void }) => (
    <button
        onClick={() => setter(value)}
        className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors flex-1 ${
            current === value ? 'bg-primary text-white shadow' : 'bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
    >
        {label}
    </button>
);


const ToggleButton = ({ label, enabled, onChange }: { label: string, enabled: boolean, onChange: (enabled: boolean) => void }) => {
    return (
        <div className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-800/50 rounded-lg">
            <span className="font-medium text-gray-700 dark:text-gray-300">{label}</span>
            <ToggleSwitch enabled={enabled} onChange={onChange} />
        </div>
    )
};

const BankAccountForm = ({ isOpen, onClose, onSave, accountToEdit, iconProps }: { isOpen: boolean, onClose: () => void, onSave: (data: Omit<BankAccount, 'id'> | BankAccount) => void, accountToEdit: BankAccount | null, iconProps: any }) => {
    const initialAccountState: Omit<BankAccount, 'id'> = { bankName: '', accountTitle: '', accountNumber: ''};
    const [account, setAccount] = useState(initialAccountState);

    useEffect(() => {
        if (accountToEdit) {
            setAccount(accountToEdit);
        } else {
            setAccount(initialAccountState);
        }
    }, [accountToEdit, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAccount(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(account);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={accountToEdit ? 'Edit Bank Account' : 'Add Bank Account'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup icon={<BankIcon {...iconProps} />} label="Bank Name" name="bankName" value={account.bankName} onChange={handleChange} required />
                <InputGroup icon={<UserIcon {...iconProps} />} label="Account Title" name="accountTitle" value={account.accountTitle} onChange={handleChange} required />
                <InputGroup icon={<BriefcaseIcon {...iconProps} />} label="Account Number" name="accountNumber" value={account.accountNumber} onChange={handleChange} required />
                <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save Account</Button>
                </div>
            </form>
        </Modal>
    )
};

const InputGroup = ({ icon, label, ...props }: { icon: React.ReactNode, label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="flex items-center border-b border-gray-300 dark:border-gray-600 py-2">
        {icon}
        <input className="ml-3 appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none" aria-label={label} placeholder={label} {...props} />
    </div>
);

const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean, onChange: (enabled: boolean) => void }) => (
    <button
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-background-dark ${
            enabled ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
        }`}
    >
        <span
            className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
        />
    </button>
);

const SecuritySettingsCard: React.FC<{ isEnabled: boolean; onToggle: (enabled: boolean) => void; onChangePin: () => void; iconProps: any; }> = ({ isEnabled, onToggle, onChangePin, iconProps }) => (
    <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2"><LockIcon {...iconProps} /> PIN Security</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Protect your application with a 4-digit PIN.</p>
        <div className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-800/50 rounded-lg">
            <span className="font-medium text-gray-700 dark:text-gray-300">Enable App Lock</span>
            <div className="flex items-center gap-4">
                {isEnabled && <Button variant="secondary" size="sm" onClick={onChangePin}>Change PIN</Button>}
                <ToggleSwitch enabled={isEnabled} onChange={onToggle} />
            </div>
        </div>
    </div>
);

const NotificationSettingsCard: React.FC<{ isEnabled: boolean; setIsEnabled: (enabled: boolean) => void; }> = ({ isEnabled, setIsEnabled }) => {
    const handleToggle = async (enabled: boolean) => {
        if (enabled) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                scheduleDailyNotifications();
                setIsEnabled(true);
            } else {
                alert('Notification permission was denied. You can enable it in your browser settings.');
                setIsEnabled(false);
            }
        } else {
            cancelDailyNotifications();
            setIsEnabled(false);
        }
    };

    return (
        <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                Notifications
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Get reminded to mark attendance every day.</p>
            <div className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-800/50 rounded-lg">
                <span className="font-medium text-gray-700 dark:text-gray-300">Daily Attendance Reminders</span>
                <ToggleSwitch enabled={isEnabled} onChange={handleToggle} />
            </div>
        </div>
    );
};

const PinModal: React.FC<{ isOpen: boolean; onClose: () => void; onSetPin: (pin: string) => void; }> = ({ isOpen, onClose, onSetPin }) => {
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
        if (!/^\d{4}$/.test(pin)) {
            setError('PIN must be exactly 4 digits.');
            return;
        }
        if (pin !== confirmPin) {
            setError('PINs do not match.');
            return;
        }
        onSetPin(pin);
    };

    useEffect(() => {
        if (isOpen) {
            setPin('');
            setConfirmPin('');
            setError('');
        }
    }, [isOpen]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Set Your PIN">
            <div className="space-y-4">
                <p className="text-sm text-center text-gray-500 dark:text-gray-400">Set a 4-digit PIN to secure your application.</p>
                <div>
                    <label className="block text-sm font-medium">New PIN</label>
                    <input
                        type="password"
                        value={pin}
                        onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, ''))}
                        maxLength={4}
                        className="mt-1 w-full p-2 text-center text-2xl tracking-[1em] bg-gray-100 dark:bg-gray-800 rounded-lg"
                        inputMode="numeric"
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium">Confirm PIN</label>
                    <input
                        type="password"
                        value={confirmPin}
                        onChange={(e) => setConfirmPin(e.target.value.replace(/[^0-9]/g, ''))}
                        maxLength={4}
                        className="mt-1 w-full p-2 text-center text-2xl tracking-[1em] bg-gray-100 dark:bg-gray-800 rounded-lg"
                        inputMode="numeric"
                    />
                </div>
                {error && <p className="text-danger text-center">{error}</p>}
                <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSubmit}>Set PIN</Button>
                </div>
            </div>
        </Modal>
    );
}

const IconStyleButton = ({ current, value, setter, label }: { current: IconStyle, value: IconStyle, setter: (style: IconStyle) => void, label: string }) => (
    <button onClick={() => setter(value)} className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${current === value ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
        {current === value && <CheckIcon />} {label}
    </button>
);

export default Settings;