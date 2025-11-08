// Fix: Removed self-import of `IconStyle` which was causing a name conflict.
// Fix: Define Shift and Rank enums, as they were being incorrectly imported.
export enum Shift {
    Day = 'Day',
    Night = 'Night',
}

export enum Rank {
    Operator = 'Operator',
    Master = 'Master',
    Helper = 'Helper',
}

export enum AttendanceStatus {
    Present = 'Present',
    Absent = 'Absent',
    Leave = 'Leave',
}

export type View = 'dashboard' | 'workers' | 'reports' | 'settings' | 'parties';

export interface Worker {
    id: string;
    name: string;
    rank: Rank;
    salary: number;
    archived: boolean;
    photo?: string;
    fatherName: string;
    cnic: string;
    mobile: string;
    joiningDate: string;
    address: string;
    machineId?: string;
}

export interface AttendanceRecord {
    date: string; // YYYY-MM-DD
    status: AttendanceStatus;
    shift?: Shift;
    stitches?: number;
    dailyBonus?: number;
    machineId?: string; // Machine used on this specific day
    helperId?: string; // ID of the helper who assisted an operator
}

export interface Advance {
    id: string;
    date: string; // YYYY-MM-DD
    amount: number;
}

export type AttendanceData = Record<string, AttendanceRecord[]>;
export type AdvancesData = Record<string, Advance[]>;

export interface Party {
    id: string;
    name: string;
    companyName: string;
    contactPerson: string;
    mobile: string;
    openingBalance: number;
}

export interface Design {
    id: string;
    designNumber: string;
    photo?: string;
    pieceRate: number;
}

export interface Lot {
    id: string;
    lotNumber: string;
    partyId: string;
    designId: string;
    quantity: number;
    date: string;
    status: 'Pending' | 'Completed';
}

export interface Payment {
    id: string;
    partyId: string;
    amount: number;
    date: string;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  success: string;
  danger: string;
  warning: string;
  'content-light': string;
  'content-dark': string;
  'background-light': string;
  'background-dark': string;
}

export interface QuickActionSettings {
  addWorker: boolean;
  addParty: boolean;
  addLot: boolean;
  viewReports: boolean;
}

export type BottomNavPosition = 'left' | 'center' | 'right';
export type BottomNavOrder = ('dashboard' | 'workers' | 'parties' | 'reports' | 'settings')[];

export interface CompanyDetails {
    factoryName: string;
    ownerName: string;
    ownerMobile: string;
    logo?: string;
}

export interface BankAccount {
    id: string;
    bankName: string;
    accountTitle: string;
    accountNumber: string;
}

// New type for Icon Styles, moved here for better organization
export type IconStyle = 'outline' | 'solid' | 'duotone' | 'sharp' | 'lineal' | 'bold' | 'light' | 'soft' | 'neon' | 'mono';