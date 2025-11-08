import React, { useState, useMemo } from 'react';
import { Worker, AttendanceRecord, Advance, AttendanceStatus, CompanyDetails, Rank, Shift } from '../types';
import { calculateMonthSalary } from '../services/calculationService';
import { generateWorkerReportPDF } from '../services/reportService';
import Button from './ui/Button';
import Modal from './ui/Modal';
import AttendanceEditModal from './AttendanceEditModal';
import { UserIcon, BriefcaseIcon, DollarSignIcon, PhoneIcon, CnicIcon, CalendarIcon, MapPinIcon, CpuIcon, PlusIcon } from './ui/Icons';

// Recharts components from CDN
declare const window: any;

interface WorkerPortalProps {
    worker: Worker;
    allWorkers: Worker[];
    onBack: () => void;
    allAttendance: AttendanceRecord[];
    setAttendanceForWorker: (records: AttendanceRecord[]) => void;
    allAdvances: Advance[];
    setAdvancesForWorker: (advances: Advance[]) => void;
    companyDetails: CompanyDetails;
}

const WorkerPortal: React.FC<WorkerPortalProps> = (props) => {
    const { worker, allWorkers, onBack, allAttendance, setAttendanceForWorker, allAdvances, setAdvancesForWorker, companyDetails } = props;
    const { Recharts } = window;
    const { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts || {};

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [isAdvanceModalOpen, setIsAdvanceModalOpen] = useState(false);
    const [advanceAmount, setAdvanceAmount] = useState('');
    const [advanceDate, setAdvanceDate] = useState(new Date().toISOString().split('T')[0]);
    
    const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
    const [recordToEdit, setRecordToEdit] = useState<AttendanceRecord | undefined>(undefined);

    const month = selectedDate.getMonth();
    const year = selectedDate.getFullYear();

    const helpers = useMemo(() => allWorkers.filter(w => w.rank === Rank.Helper), [allWorkers]);

    const salaryDetails = useMemo(() => {
        return calculateMonthSalary(worker, month, year, allAttendance, allAdvances);
    }, [worker, month, year, allAttendance, allAdvances]);

    const monthAttendance = useMemo(() => {
        return allAttendance
            .filter(rec => {
                const recDate = new Date(rec.date);
                return recDate.getFullYear() === year && recDate.getMonth() === month;
            })
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [allAttendance, month, year]);

    const monthAdvances = useMemo(() => {
        return allAdvances
            .filter(adv => {
                const advDate = new Date(adv.date);
                return advDate.getFullYear() === year && advDate.getMonth() === month;
            })
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [allAdvances, month, year]);
    
    const handleGenerateReport = () => {
        generateWorkerReportPDF(worker, month, year, monthAttendance, monthAdvances, companyDetails);
    }

    const handleAddAdvance = (e: React.FormEvent) => {
        e.preventDefault();
        const amount = parseFloat(advanceAmount);
        if (!isNaN(amount) && amount > 0) {
            const newAdvance: Advance = {
                id: new Date().getTime().toString(),
                date: advanceDate,
                amount,
            };
            setAdvancesForWorker([...allAdvances, newAdvance]);
            setIsAdvanceModalOpen(false);
            setAdvanceAmount('');
        }
    };

    // Note: This simplified save handler only updates the current worker's record.
    // Changing a helper on an existing record will NOT automatically adjust the helpers' bonuses.
    // This would require a significant refactor of the data flow.
    const handleSaveAttendance = (updatedRecord: AttendanceRecord, originalDate?: string) => {
        const isDateConflict = allAttendance.some(
            rec => rec.date === updatedRecord.date && rec.date !== originalDate
        );

        if (isDateConflict) {
            alert("An attendance record for this date already exists. Please edit the existing record or choose a different date.");
            return;
        }

        let updatedAttendance: AttendanceRecord[];

        const recordsToUpdate = allAttendance.filter(rec => rec.date !== originalDate);
        recordsToUpdate.push(updatedRecord);
        
        setAttendanceForWorker(recordsToUpdate);
        setIsAttendanceModalOpen(false);
    };
    
    const handleDeleteAttendance = (date: string) => {
        if(window.confirm("Are you sure you want to delete this attendance record?")) {
            setAttendanceForWorker(allAttendance.filter(rec => rec.date !== date));
        }
    }

    const chartData = useMemo(() => {
        const data: { name: string, stitches: number, bonus: number }[] = [];
        monthAttendance.forEach(rec => {
            if (rec.status === AttendanceStatus.Present) {
                const day = new Date(rec.date).getDate();
                data.push({
                    name: `Day ${day}`,
                    stitches: rec.stitches || 0,
                    bonus: rec.dailyBonus || 0,
                });
            }
        });
        return data;
    }, [monthAttendance]);

    // Master View
    if (worker.rank === Rank.Master) {
        return (
             <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Button onClick={onBack} variant="ghost">&larr; Back to all workers</Button>
                </div>
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4 p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                        <WorkerDetailsCard worker={worker} />
                    </div>
                    <div className="lg:col-span-2">
                        <DataTable 
                            title="Advances Records" 
                            data={monthAdvances} 
                            columns={['Date', 'Amount']} 
                            onAdd={() => setIsAdvanceModalOpen(true)} 
                            renderCell={(adv: Advance, column: string) => {
                                switch(column) {
                                    case 'Date': return new Date(adv.date).toLocaleDateString();
                                    case 'Amount': return `PKR ${adv.amount.toLocaleString()}`;
                                    default: return null;
                                }
                            }}
                            onDelete={(adv: Advance) => setAdvancesForWorker(allAdvances.filter(a => a.id !== adv.id))} 
                        />
                    </div>
                </div>
                 <Modal isOpen={isAdvanceModalOpen} onClose={() => setIsAdvanceModalOpen(false)} title="Add Advance">
                    <form onSubmit={handleAddAdvance} className="space-y-4">
                        <InputGroup icon={<DollarSignIcon/>} label="Amount" name="amount" type="number" value={advanceAmount} onChange={e => setAdvanceAmount(e.target.value)} required />
                        <InputGroup icon={<CalendarIcon/>} label="Date" name="date" type="date" value={advanceDate} onChange={e => setAdvanceDate(e.target.value)} required />
                        <div className="flex justify-end space-x-2 pt-4">
                            <Button type="button" variant="ghost" onClick={() => setIsAdvanceModalOpen(false)}>Cancel</Button>
                            <Button type="submit">Add Advance</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        )
    }

    // Default View (Operator/Helper)
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <Button onClick={onBack} variant="ghost">&larr; Back to all workers</Button>
                 <Button onClick={handleGenerateReport}>Generate PDF Report</Button>
            </div>
           
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Worker Details Card */}
                <div className="lg:col-span-1 space-y-4 p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                    <WorkerDetailsCard worker={worker} />
                </div>

                {/* Salary & Attendance Card */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                           <h2 className="text-xl font-bold">Monthly Summary</h2>
                           <input type="month" value={`${year}-${String(month + 1).padStart(2, '0')}`} onChange={e => setSelectedDate(new Date(e.target.value))} className="mt-2 sm:mt-0 p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"/>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <StatBox label="Present Days" value={salaryDetails.presentDays} />
                            <StatBox label="Salary Payable" value={`PKR ${salaryDetails.baseSalaryPayable.toFixed(0)}`} />
                            <StatBox label="Total Bonus" value={`PKR ${salaryDetails.totalBonus.toFixed(0)}`} color="text-yellow-500" />
                            <StatBox label="Advances" value={`PKR ${salaryDetails.totalAdvances.toFixed(0)}`} color="text-red-500" />
                        </div>
                        <div className="mt-6 p-4 rounded-lg bg-primary/10 dark:bg-primary/20 text-center">
                            <p className="text-lg font-semibold text-primary dark:text-cyan-300">Net Payable for Month</p>
                            <p className="text-2xl sm:text-3xl font-bold text-primary dark:text-cyan-300">PKR {salaryDetails.netPayable.toFixed(0)}</p>
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
                         <h2 className="text-xl font-bold mb-4">Stitches & Bonus Chart</h2>
                         {Recharts && chartData.length > 0 ? (
                            <div style={{ width: '100%', height: 250 }}>
                               <ResponsiveContainer>
                                    <LineChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="stitches" stroke="#8884d8" />
                                        <Line type="monotone" dataKey="bonus" stroke="#82ca9d" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                         ) : <p className="text-center text-gray-500">No present days with stitches recorded for this month.</p>}
                    </div>
                </div>
            </div>

            {/* Data Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DataTable 
                    title="Attendance Records" 
                    data={monthAttendance} 
                    columns={['Date', 'Status', 'Shift', 'Stitches', 'Bonus', 'Machine ID']} 
                    onAdd={() => { setRecordToEdit(undefined); setIsAttendanceModalOpen(true); }}
                    renderCell={(rec: AttendanceRecord, column: string) => {
                        switch(column) {
                            case 'Date': return new Date(rec.date).toLocaleDateString();
                            case 'Status': 
                                let statusClass = '';
                                if (rec.status === AttendanceStatus.Present) statusClass = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
                                else if (rec.status === AttendanceStatus.Absent) statusClass = 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
                                else if (rec.status === AttendanceStatus.Leave) statusClass = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
                                return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClass}`}>{rec.status}</span>;
                            case 'Shift': return rec.shift || 'N/A';
                            case 'Stitches': return rec.stitches?.toLocaleString() || 'N/A';
                            case 'Bonus': return rec.dailyBonus ? `PKR ${rec.dailyBonus.toFixed(2)}` : 'N/A';
                            case 'Machine ID': return rec.machineId || 'N/A';
                            default: return null;
                        }
                    }} 
                    onEdit={(rec: AttendanceRecord) => { setRecordToEdit(rec); setIsAttendanceModalOpen(true); }}
                    onDelete={(rec: AttendanceRecord) => handleDeleteAttendance(rec.date)} 
                />
                
                <DataTable 
                    title="Advances Records" 
                    data={monthAdvances} 
                    columns={['Date', 'Amount']} 
                    onAdd={() => setIsAdvanceModalOpen(true)} 
                    renderCell={(adv: Advance, column: string) => {
                        switch(column) {
                            case 'Date': return new Date(adv.date).toLocaleDateString();
                            case 'Amount': return `PKR ${adv.amount.toLocaleString()}`;
                            default: return null;
                        }
                    }}
                    onDelete={(adv: Advance) => setAdvancesForWorker(allAdvances.filter(a => a.id !== adv.id))} 
                />
            </div>

            <Modal isOpen={isAdvanceModalOpen} onClose={() => setIsAdvanceModalOpen(false)} title="Add Advance">
                <form onSubmit={handleAddAdvance} className="space-y-4">
                    <InputGroup icon={<DollarSignIcon/>} label="Amount" name="amount" type="number" value={advanceAmount} onChange={e => setAdvanceAmount(e.target.value)} required />
                    <InputGroup icon={<CalendarIcon/>} label="Date" name="date" type="date" value={advanceDate} onChange={e => setAdvanceDate(e.target.value)} required />
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsAdvanceModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Add Advance</Button>
                    </div>
                </form>
            </Modal>
            
            <AttendanceEditModal 
                isOpen={isAttendanceModalOpen}
                onClose={() => setIsAttendanceModalOpen(false)}
                onSave={handleSaveAttendance}
                recordToEdit={recordToEdit}
                workerMachineId={worker.machineId}
                helpers={helpers}
            />
        </div>
    );
};

const WorkerDetailsCard: React.FC<{ worker: Worker }> = ({ worker }) => (
    <>
        <div className="flex flex-col items-center">
            <img src={worker.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(worker.name)}&background=random`} alt={worker.name} className="w-32 h-32 rounded-full object-cover shadow-lg" />
            <h2 className="text-2xl font-bold mt-4">{worker.name}</h2>
            <p className="text-gray-500 dark:text-gray-400">{worker.rank}</p>
        </div>
        <hr className="dark:border-gray-700"/>
        <InfoRow icon={<UserIcon />} label="Father's Name" value={worker.fatherName} />
        <InfoRow icon={<CnicIcon />} label="CNIC" value={worker.cnic} />
        <InfoRow icon={<PhoneIcon />} label="Mobile" value={worker.mobile} />
        <InfoRow icon={<CalendarIcon />} label="Joining Date" value={new Date(worker.joiningDate).toLocaleDateString()} />
        <InfoRow icon={<BriefcaseIcon />} label="Base Salary" value={`PKR ${worker.salary.toLocaleString()}`} />
        <InfoRow icon={<CpuIcon />} label="Machine ID" value={worker.machineId || 'N/A'} />
        <InfoRow icon={<MapPinIcon />} label="Address" value={worker.address} />
    </>
);


const InfoRow = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
    <div className="flex items-start">
        <span className="text-primary mt-1">{icon}</span>
        <div className="ml-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <p className="font-semibold">{value}</p>
        </div>
    </div>
);

const StatBox = ({ label, value, color = '' }: {label: string, value: string | number, color?: string}) => (
    <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
);

const InputGroup = ({ icon, label, ...props }: { icon: React.ReactNode, label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="flex items-center border-b border-gray-300 dark:border-gray-600 py-2">
        {icon}
        <input className="ml-3 appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none" aria-label={label} placeholder={label} {...props} />
    </div>
);

const DataTable = ({ title, data, columns, onAdd, renderCell, onEdit, onDelete }: any) => (
    <div className="p-4 sm:p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-bold">{title}</h2>
            {onAdd && <Button onClick={onAdd} size="sm" className="whitespace-nowrap"><PlusIcon/> Add</Button>}
        </div>
        <div className="max-h-96 overflow-y-auto overflow-x-auto no-scrollbar">
            <table className="w-full text-xs sm:text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        {columns.map((col: string) => <th key={col} className="px-2 sm:px-4 py-2 whitespace-nowrap">{col}</th>)}
                        {(onEdit || onDelete) && <th className="px-2 sm:px-4 py-2">Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.map((item: any, index: number) => (
                        <tr key={item.id || item.date || index} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                            {columns.map((col: string) => (
                                <td key={col} className="px-2 sm:px-4 py-2 whitespace-nowrap">
                                    {renderCell(item, col)}
                                </td>
                            ))}
                            {(onEdit || onDelete) && <td className="px-2 sm:px-4 py-2 whitespace-nowrap">
                                {onEdit && <button onClick={() => onEdit(item)} className="font-medium text-blue-600 dark:text-blue-500 hover:underline mr-2">Edit</button>}
                                {onDelete && <button onClick={() => onDelete(item)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>}
                            </td>}
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr><td colSpan={columns.length + 1} className="text-center py-4 text-gray-500">No records found.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
);

export default WorkerPortal;