import React, { useMemo, useState } from 'react';
import { Worker, AttendanceData, AdvancesData, Lot, Design, Payment, QuickActionSettings, View, AttendanceRecord } from '../types';
import { calculateMonthSalary } from '../services/calculationService';
import WorkerRow from './WorkerRow';
import { DollarSignIcon, GiftIcon, TrendingDownIcon, BriefcaseIcon, GlobeIcon, UsersIcon, PlusCircleIcon, FilePlusIcon, ReportsIcon, DownloadIcon } from './ui/Icons';
import Button from './ui/Button';
import AttendanceSheet from './AttendanceSheet';

interface DashboardProps {
  workers: Worker[];
  attendance: AttendanceData;
  advances: AdvancesData;
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceData>>;
  lots: Lot[];
  designs: Design[];
  payments: Payment[];
  quickActionSettings: QuickActionSettings;
  setCurrentView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ workers, attendance, advances, setAttendance, lots, designs, payments, quickActionSettings, setCurrentView }) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const activeWorkers = workers.filter(w => !w.archived);
    const [isAttendanceSheetOpen, setIsAttendanceSheetOpen] = useState(false);

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const { totalPayableSalary, totalBonusThisMonth, totalAdvancesThisMonth } = useMemo(() => {
        let totalPayableSalary = 0;
        let totalBonusThisMonth = 0;
        let totalAdvancesThisMonth = 0;

        activeWorkers.forEach(worker => {
            const salaryDetails = calculateMonthSalary(
                worker,
                currentMonth,
                currentYear,
                attendance[worker.id] || [],
                advances[worker.id] || []
            );
            totalPayableSalary += salaryDetails.baseSalaryPayable;
            totalBonusThisMonth += salaryDetails.totalBonus;
            totalAdvancesThisMonth += salaryDetails.totalAdvances;
        });
        
        return { totalPayableSalary, totalBonusThisMonth, totalAdvancesThisMonth };
    }, [activeWorkers, attendance, advances, currentMonth, currentYear]);
    
    const marketBalance = useMemo(() => {
        const designMap: Map<string, Design> = new Map(designs.map(d => [d.id, d]));
        return lots.reduce((total, lot) => {
            const design = designMap.get(lot.designId);
            if (design) {
                return total + (lot.quantity * design.pieceRate);
            }
            return total;
        }, 0);
    }, [lots, designs]);

    const totalReceivedFromMarket = useMemo(() => {
        return payments.reduce((sum, payment) => sum + payment.amount, 0);
    }, [payments]);

    const handleSaveDailyAttendance = (dailyUpdate: { [workerId: string]: AttendanceRecord | null }) => {
        const today = new Date().toISOString().split('T')[0];
        setAttendance(prev => {
            const newAttendanceData = { ...prev };
            
            Object.entries(dailyUpdate).forEach(([workerId, record]) => {
                // Filter out today's record for this worker to handle updates/deletes
                const workerRecords = newAttendanceData[workerId] || [];
                newAttendanceData[workerId] = workerRecords.filter(r => r.date !== today);
                
                // If the new record is not null, add it back
                if (record) {
                    newAttendanceData[workerId].push(record);
                }
            });

            return newAttendanceData;
        });
        setIsAttendanceSheetOpen(false);
    };


    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <header className="text-center">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Dashboard</h1>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">High-Level Business Overview</p>
            </header>
            
            <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                <h2 className="text-2xl font-bold mb-4">Monthly Snapshot</h2>
                <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <PrimaryStatCard 
                            title="Total Received from Market (All Time)" 
                            value={`PKR ${Math.round(totalReceivedFromMarket).toLocaleString()}`} 
                            icon={<DollarSignIcon />} 
                            color="from-success to-green-400"
                        />
                        <PrimaryStatCard 
                            title="Total Market Balance (All Time)" 
                            value={`PKR ${Math.round(marketBalance).toLocaleString()}`} 
                            icon={<GlobeIcon />}
                            color="from-primary to-indigo-400"
                        />
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard title="Payable Salary" value={`PKR ${Math.round(totalPayableSalary).toLocaleString()}`} color="primary" icon={<BriefcaseIcon />} />
                        <StatCard title="Bonuses" value={`PKR ${Math.round(totalBonusThisMonth).toLocaleString()}`} color="warning" icon={<GiftIcon />} />
                        <StatCard title="Advances" value={`PKR ${Math.round(totalAdvancesThisMonth).toLocaleString()}`} color="danger" icon={<TrendingDownIcon />} />
                        <StatCard title="Active Workers" value={activeWorkers.length.toString()} color="secondary" icon={<UsersIcon />} />
                    </div>
                </div>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {quickActionSettings.addWorker && <QuickActionButton icon={<PlusCircleIcon />} label="Add Worker" onClick={() => setCurrentView('workers')} />}
                    {quickActionSettings.addParty && <QuickActionButton icon={<PlusCircleIcon />} label="Add Party" onClick={() => setCurrentView('parties')} />}
                    {quickActionSettings.addLot && <QuickActionButton icon={<FilePlusIcon />} label="Add Lot" onClick={() => setCurrentView('parties')} />}
                    {quickActionSettings.viewReports && <QuickActionButton icon={<ReportsIcon />} label="View Reports" onClick={() => setCurrentView('reports')} />}
                </div>
            </div>
            
            <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
                    <h2 className="text-2xl font-bold">Today's Attendance</h2>
                    <Button onClick={() => setIsAttendanceSheetOpen(true)}>Mark Today's Attendance</Button>
                </div>
                <div className="space-y-4 max-h-[50vh] overflow-y-auto no-scrollbar">
                    {activeWorkers.map(worker => (
                        <WorkerRow
                            key={worker.id}
                            worker={worker}
                            todaysAttendance={(attendance[worker.id] || []).find(rec => rec.date === todayStr)}
                        />
                    ))}
                    {activeWorkers.length === 0 && <p className="text-center text-gray-500 py-8">No active workers found.</p>}
                </div>
            </div>
            
            <AttendanceSheet
                isOpen={isAttendanceSheetOpen}
                onClose={() => setIsAttendanceSheetOpen(false)}
                workers={activeWorkers}
                allWorkers={workers}
                attendanceData={attendance}
                onSave={handleSaveDailyAttendance}
            />
        </div>
    );
};

const QuickActionButton = ({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center p-4 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-primary/20 dark:hover:bg-primary/30 transition-all duration-200 transform hover:scale-105">
        <div className="text-3xl text-primary mb-2">{icon}</div>
        <span className="text-sm font-semibold text-center">{label}</span>
    </button>
);

const PrimaryStatCard = ({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) => (
    <div className={`bg-gradient-to-br ${color} text-white p-4 sm:p-6 rounded-2xl shadow-lg flex items-center gap-4`}>
        <div className="p-3 bg-white/20 rounded-xl text-3xl">
            {icon}
        </div>
        <div>
            <h3 className="text-base font-medium opacity-90">{title}</h3>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);

const colorMap: Record<string, { bg: string, text: string }> = {
    primary: { bg: 'bg-primary/20', text: 'text-primary' },
    warning: { bg: 'bg-warning/20', text: 'text-warning' },
    danger: { bg: 'bg-danger/20', text: 'text-danger' },
    secondary: { bg: 'bg-secondary/20', text: 'text-secondary' },
};

const StatCard = ({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) => {
    const { bg, text } = colorMap[color] || { bg: 'bg-gray-200', text: 'text-gray-800' };

    return (
        <div className="bg-gray-100 dark:bg-gray-800/50 p-4 rounded-xl flex items-center gap-4">
            <div className={`p-2 ${bg} ${text} rounded-lg text-2xl`}>
                {icon}
            </div>
            <div>
                <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</h3>
                <p className="text-xl font-bold">{value}</p>
            </div>
        </div>
    );
};

export default Dashboard;