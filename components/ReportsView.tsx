import React, { useState, useMemo } from 'react';
import { Worker, AttendanceData, AdvancesData, Party, Lot, Design, Payment, CompanyDetails, AttendanceRecord } from '../types';
import { generateFactoryInvoicePDF, generateWorkerReportPDF, generateMachineReportPDF, generateAllPartiesReportPDF, generateMonthlyReceivingReportPDF } from '../services/reportService';
import { getFactoryAnalysisForLastNMonths } from '../services/calculationService';
import Button from './ui/Button';
import { BarChartIcon } from './ui/Icons';
import Modal from './ui/Modal';

// Recharts components are loaded from CDN and available on the window object
declare const window: any;

interface ReportsViewProps {
    workers: Worker[];
    attendance: AttendanceData;
    advances: AdvancesData;
    parties: Party[];
    lots: Lot[];
    designs: Design[];
    payments: Payment[];
    companyDetails: CompanyDetails;
}

type ReportTab = 'factory' | 'worker' | 'machine' | 'parties' | 'monthlyReceiving';

const ReportsView: React.FC<ReportsViewProps> = (props) => {
    const { workers, attendance, advances, parties, lots, designs, payments, companyDetails } = props;
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [activeTab, setActiveTab] = useState<ReportTab>('factory');
    const [selectedWorkerId, setSelectedWorkerId] = useState<string>('');
    const [machineId, setMachineId] = useState<string>('');
    const [isChartModalOpen, setChartModalOpen] = useState(false);
    
    const { Recharts } = window;
    const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts || {};
    
    const activeWorkers = useMemo(() => workers.filter(w => !w.archived), [workers]);

    const handleGenerateReport = () => {
        const month = selectedDate.getMonth();
        const year = selectedDate.getFullYear();
        
        switch(activeTab) {
            case 'factory':
                if (activeWorkers.length === 0) {
                    alert("No active workers to generate a report for.");
                    return;
                }
                generateFactoryInvoicePDF(activeWorkers, attendance, advances, month, year, companyDetails);
                break;
            case 'worker':
                const worker = workers.find(w => w.id === selectedWorkerId);
                if (!worker) {
                    alert("Please select a worker.");
                    return;
                }
                const workerAttendance = attendance[worker.id] || [];
                const workerAdvances = advances[worker.id] || [];
                generateWorkerReportPDF(worker, month, year, workerAttendance, workerAdvances, companyDetails);
                break;
            case 'machine':
                if (!machineId) {
                    alert("Please enter a machine ID.");
                    return;
                }
                generateMachineReportPDF(machineId, workers, attendance, month, year, companyDetails);
                break;
            case 'parties':
                generateAllPartiesReportPDF(parties, lots, designs, payments, companyDetails);
                break;
            case 'monthlyReceiving':
                generateMonthlyReceivingReportPDF(payments, parties, month, year, companyDetails);
                break;
        }
    };

    const machineStitchesData = useMemo(() => {
        const month = selectedDate.getMonth();
        const year = selectedDate.getFullYear();
        const machineStitches: { [key: string]: number } = {};

        // Fix: Explicitly type `record` to `AttendanceRecord` to resolve property access errors.
        Object.values(attendance).flat().forEach((record: AttendanceRecord) => {
            const recordDate = new Date(record.date);
            if (recordDate.getMonth() === month && recordDate.getFullYear() === year && record.machineId && record.stitches) {
                machineStitches[record.machineId] = (machineStitches[record.machineId] || 0) + record.stitches;
            }
        });
        
        return Object.entries(machineStitches)
            .map(([name, stitches]) => ({ name, stitches }))
            .sort((a,b) => b.stitches - a.stitches);

    }, [attendance, selectedDate]);
    
    const dateToMonthString = (date: Date) => {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        return `${year}-${month}`;
    };
    
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value) {
            const [year, month] = e.target.value.split('-').map(Number);
            setSelectedDate(new Date(year, month - 1, 1));
        }
    }

    const analysisData = useMemo(() => {
        return getFactoryAnalysisForLastNMonths(workers, attendance, advances, 12);
    }, [workers, attendance, advances]);

    const renderTabContent = () => {
        switch(activeTab) {
            case 'worker':
                return (
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Generate a detailed monthly performance report for a single worker.</p>
                        <select
                            value={selectedWorkerId}
                            onChange={e => setSelectedWorkerId(e.target.value)}
                            className="w-full sm:w-auto p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
                        >
                            <option value="">-- Select a Worker --</option>
                            {workers.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                        </select>
                    </div>
                );
            case 'machine':
                return (
                     <div className="space-y-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Generate a performance report for a specific machine, or view a chart of all machine stitches for the selected month.</p>
                        <input
                            type="text"
                            placeholder="Enter Machine ID for PDF Report"
                            value={machineId}
                            onChange={e => setMachineId(e.target.value)}
                            className="w-full sm:w-auto p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
                        />
                        <Button variant="secondary" onClick={() => setChartModalOpen(true)}><BarChartIcon /> Show Stitches Chart</Button>
                     </div>
                );
            case 'parties':
                return (
                     <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Generate a financial summary report for all parties. This report includes opening balances, total billed amounts, total payments received, and the current balance for each party.</p>
                     </div>
                );
            case 'monthlyReceiving':
                return (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Select a month and year to generate a PDF report summarizing all payments received from parties during that period.
                    </p>
                );
            case 'factory':
            default:
                return (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Select a month and year to generate a professional, multi-page PDF invoice containing detailed salary calculations for all active workers.
                    </p>
                );
        }
    }

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 dark:text-white">Reports</h1>

            <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto">
                        <TabButton title="Factory Invoice" tab="factory" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton title="Monthly Receiving" tab="monthlyReceiving" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton title="Parties Report" tab="parties" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton title="Worker Report" tab="worker" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton title="Machine Report" tab="machine" activeTab={activeTab} setActiveTab={setActiveTab} />
                    </nav>
                </div>

                <div className="min-h-[120px]">
                    {renderTabContent()}
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4">
                    {activeTab !== 'parties' && (
                        <input 
                            type="month"
                            value={dateToMonthString(selectedDate)}
                            onChange={handleDateChange}
                            className="p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
                        />
                    )}
                    <Button onClick={handleGenerateReport} variant="primary">
                        Generate PDF
                    </Button>
                </div>
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                <h2 className="text-xl font-bold mb-4">Monthly Factory Analysis (Last 12 Months)</h2>
                {Recharts ? (
                    <div style={{ width: '100%', height: 400 }}>
                        <ResponsiveContainer>
                            <BarChart data={analysisData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis yAxisId="left" orientation="left" stroke="#4f46e5" label={{ value: 'PKR', angle: -90, position: 'insideLeft' }} />
                                <YAxis yAxisId="right" orientation="right" stroke="#22c55e" label={{ value: 'Days', angle: -90, position: 'insideRight' }} />
                                <Tooltip 
                                    formatter={(value: number, name: string) => {
                                        if (name === 'salary' || name === 'bonus') {
                                            return `PKR ${value.toLocaleString()}`;
                                        }
                                        return value;
                                    }}
                                    contentStyle={{
                                        backgroundColor: 'rgba(31, 41, 55, 0.8)', // bg-gray-800 with opacity
                                        borderColor: '#4b5563', // border-gray-600
                                        color: '#ffffff'
                                    }}
                                />
                                <Legend formatter={(value) => ({'salary': 'Total Salary', 'bonus': 'Total Bonus', 'presentDays': 'Present Days'}[value] || value)} />
                                <Bar yAxisId="left" dataKey="salary" fill="#4f46e5" />
                                <Bar yAxisId="left" dataKey="bonus" fill="#f59e0b" />
                                <Bar yAxisId="right" dataKey="presentDays" fill="#22c55e" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <p className="text-center text-gray-500">Loading chart data...</p>
                )}
            </div>
            
            <Modal isOpen={isChartModalOpen} onClose={() => setChartModalOpen(false)} title={`Machine Stitches - ${selectedDate.toLocaleString('default', { month: 'long' })} ${selectedDate.getFullYear()}`}>
                <div style={{ width: '100%', height: 400 }}>
                   {machineStitchesData.length > 0 && Recharts ? (
                        <ResponsiveContainer>
                            <BarChart data={machineStitchesData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis type="category" dataKey="name" width={80} />
                                <Tooltip formatter={(value: number) => `${value.toLocaleString()} stitches`} />
                                <Legend />
                                <Bar dataKey="stitches" fill="#4f46e5" />
                            </BarChart>
                        </ResponsiveContainer>
                   ) : <p className="text-center text-gray-500">No machine stitch data for this month.</p>}
                </div>
            </Modal>
        </div>
    );
};

const TabButton = ({ title, tab, activeTab, setActiveTab }: { title: string, tab: ReportTab, activeTab: ReportTab, setActiveTab: (tab: ReportTab) => void }) => {
    const isActive = activeTab === tab;
    return (
        <button
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${isActive ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'}`}
        >
            {title}
        </button>
    )
}

export default ReportsView;