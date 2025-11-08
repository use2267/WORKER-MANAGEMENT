import React, { useState, useEffect } from 'react';
import { Worker, AttendanceRecord, AttendanceData, Shift, AttendanceStatus, Rank } from '../types';
import Sheet from './ui/Sheet';
import Button from './ui/Button';
import { calculateDailyBonus } from '../services/calculationService';

// Main Component Props
interface AttendanceSheetProps {
    isOpen: boolean;
    onClose: () => void;
    workers: Worker[]; // Active workers
    allWorkers: Worker[]; // All workers (for helpers list)
    attendanceData: AttendanceData;
    onSave: (dailyUpdate: { [workerId: string]: AttendanceRecord | null }) => void;
}

// Internal state for a single worker's attendance for the day
type DailyRecordState = {
    status: AttendanceStatus;
    shift: Shift;
    stitches: string;
    machineId: string;
    helperId: string;
};

const AttendanceSheet: React.FC<AttendanceSheetProps> = ({ isOpen, onClose, workers, allWorkers, attendanceData, onSave }) => {
    
    const [dailyRecords, setDailyRecords] = useState<Record<string, DailyRecordState>>({});
    const todayStr = new Date().toISOString().split('T')[0];

    useEffect(() => {
        if (isOpen) {
            const initialRecords: Record<string, DailyRecordState> = {};
            workers.forEach(worker => {
                const todaysRecord = (attendanceData[worker.id] || []).find(r => r.date === todayStr);
                if (todaysRecord) {
                    initialRecords[worker.id] = {
                        status: todaysRecord.status,
                        shift: todaysRecord.shift || Shift.Day,
                        stitches: todaysRecord.stitches?.toString() || '',
                        machineId: todaysRecord.machineId || worker.machineId || '',
                        helperId: todaysRecord.helperId || '',
                    };
                } else {
                    // Pre-fill with a default state if no record exists
                    initialRecords[worker.id] = {
                        status: AttendanceStatus.Absent, // Default to absent
                        shift: Shift.Day,
                        stitches: '',
                        machineId: worker.machineId || '',
                        helperId: '',
                    };
                }
            });
            setDailyRecords(initialRecords);
        }
    }, [isOpen, workers, attendanceData, todayStr]);
    
    const handleRecordChange = (workerId: string, newRecord: Partial<DailyRecordState>) => {
        setDailyRecords(prev => ({
            ...prev,
            [workerId]: {
                ...(prev[workerId] || { status: AttendanceStatus.Absent, shift: Shift.Day, stitches: '', machineId: workers.find(w=>w.id === workerId)?.machineId || '', helperId: '' }),
                ...newRecord,
            },
        }));
    };
    
    const handleBatchUpdate = (status: AttendanceStatus) => {
        const newRecords: Record<string, DailyRecordState> = {};
        workers.forEach(worker => {
            newRecords[worker.id] = {
                ...(dailyRecords[worker.id] || { shift: Shift.Day, stitches: '', machineId: worker.machineId || '', helperId: '' }),
                status,
            };
        });
        setDailyRecords(newRecords);
    };

    const handleSaveClick = () => {
        const finalUpdate: { [workerId: string]: AttendanceRecord | null } = {};
        const helperBonusAggregator: { [helperId: string]: number } = {};

        // 1. First pass for Operators to calculate bonuses and aggregate helper shares
        workers.filter(w => w.rank === Rank.Operator).forEach(op => {
            const state = dailyRecords[op.id];
            if (state?.status === AttendanceStatus.Present) {
                const stitches = parseInt(state.stitches, 10) || 0;
                const totalBonus = calculateDailyBonus(stitches);
                if (state.helperId) {
                    const helperShare = totalBonus * 0.3;
                    helperBonusAggregator[state.helperId] = (helperBonusAggregator[state.helperId] || 0) + helperShare;
                    finalUpdate[op.id] = { date: todayStr, status: AttendanceStatus.Present, shift: state.shift, stitches, dailyBonus: totalBonus * 0.7, machineId: state.machineId, helperId: state.helperId };
                } else {
                    finalUpdate[op.id] = { date: todayStr, status: AttendanceStatus.Present, shift: state.shift, stitches, dailyBonus: totalBonus, machineId: state.machineId };
                }
            }
        });

        // 2. Second pass for all workers to finalize their records
        workers.forEach(worker => {
            // Skip operators, they're done
            if (finalUpdate[worker.id] !== undefined) return;

            const state = dailyRecords[worker.id];

            if (state?.status === AttendanceStatus.Present) {
                if (worker.rank === Rank.Helper) {
                    finalUpdate[worker.id] = { date: todayStr, status: AttendanceStatus.Present, dailyBonus: helperBonusAggregator[worker.id] || 0, shift: state.shift };
                } else { // Masters and other ranks
                    finalUpdate[worker.id] = { date: todayStr, status: AttendanceStatus.Present, shift: state.shift };
                }
            } else if (state?.status === AttendanceStatus.Absent || state?.status === AttendanceStatus.Leave) {
                finalUpdate[worker.id] = { date: todayStr, status: state.status };
            } else {
                // If no state or status, they are unmarked. Null signals deletion of any existing record for today.
                finalUpdate[worker.id] = null;
            }
        });

        onSave(finalUpdate);
    };

    const helpers = allWorkers.filter(w => w.rank === Rank.Helper && !w.archived);

    return (
        <Sheet isOpen={isOpen} onClose={onClose} title={`Today's Attendance - ${new Date(todayStr).toLocaleDateString()}`}>
            <div className="flex flex-col h-full">
                <div className="flex-shrink-0 pb-4 space-y-2">
                     <p className="text-sm text-gray-500 dark:text-gray-400">Mark all workers as:</p>
                    <div className="flex flex-wrap gap-2">
                        <Button size="sm" variant="secondary" onClick={() => handleBatchUpdate(AttendanceStatus.Present)}>Present</Button>
                        <Button size="sm" variant="danger" onClick={() => handleBatchUpdate(AttendanceStatus.Absent)}>Absent</Button>
                        <Button size="sm" style={{backgroundColor: 'var(--color-warning)'}} className="text-white" onClick={() => handleBatchUpdate(AttendanceStatus.Leave)}>On Leave</Button>
                    </div>
                </div>
                <div className="flex-grow overflow-y-auto space-y-3 -mr-3 pr-3 no-scrollbar">
                    {workers.map(worker => (
                        <WorkerAttendanceRow
                            key={worker.id}
                            worker={worker}
                            helpers={helpers}
                            recordState={dailyRecords[worker.id]}
                            onChange={(newState) => handleRecordChange(worker.id, newState)}
                        />
                    ))}
                </div>
                <div className="flex-shrink-0 flex justify-end space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSaveClick}>Save Changes</Button>
                </div>
            </div>
        </Sheet>
    );
};

// Row Sub-component
const WorkerAttendanceRow: React.FC<{
    worker: Worker,
    helpers: Worker[],
    recordState?: DailyRecordState,
    onChange: (newState: Partial<DailyRecordState>) => void,
}> = ({ worker, helpers, recordState, onChange }) => {
    
    const status = recordState?.status;
    const isPresent = status === AttendanceStatus.Present;

    const handleStatusChange = (newStatus: AttendanceStatus) => {
        onChange({ status: newStatus });
    };

    return (
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3 space-y-3">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <div className="flex items-center gap-3">
                    <img src={worker.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(worker.name)}&background=random`} alt={worker.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                        <p className="font-bold text-gray-900 dark:text-white">{worker.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{worker.rank}</p>
                    </div>
                </div>
                {worker.rank !== Rank.Master &&
                    <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
                        <StatusButton label="Present" isActive={status === AttendanceStatus.Present} onClick={() => handleStatusChange(AttendanceStatus.Present)} activeClass="bg-success text-white" />
                        <StatusButton label="Absent" isActive={status === AttendanceStatus.Absent} onClick={() => handleStatusChange(AttendanceStatus.Absent)} activeClass="bg-danger text-white" />
                        <StatusButton label="Leave" isActive={status === AttendanceStatus.Leave} onClick={() => handleStatusChange(AttendanceStatus.Leave)} activeClass="bg-warning text-white" />
                    </div>
                }
            </div>
            
            {worker.rank === Rank.Operator && isPresent && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                    <SelectInput label="Shift" value={recordState?.shift || Shift.Day} onChange={(v) => onChange({ shift: v as Shift })}>
                        <option value={Shift.Day}>Day</option>
                        <option value={Shift.Night}>Night</option>
                    </SelectInput>
                    <TextInput label="Stitches" type="number" placeholder="e.g. 450000" value={recordState?.stitches || ''} onChange={(v) => onChange({ stitches: v })} />
                    <TextInput label="Machine ID" placeholder="e.g. 101" value={recordState?.machineId || ''} onChange={(v) => onChange({ machineId: v })} />
                    <SelectInput label="Helper" value={recordState?.helperId || ''} onChange={(v) => onChange({ helperId: v })}>
                        <option value="">No Helper</option>
                        {helpers.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                    </SelectInput>
                </div>
            )}
        </div>
    );
};

const StatusButton: React.FC<{ label: string; isActive: boolean; onClick: () => void; activeClass: string; }> = ({ label, isActive, onClick, activeClass }) => (
    <button onClick={onClick} className={`px-2 py-1 text-sm font-semibold rounded-md flex-1 transition-colors ${isActive ? activeClass : 'text-gray-600 dark:text-gray-300'}`}>
        {label}
    </button>
);

const TextInput: React.FC<{ label: string, value: string, onChange: (value: string) => void } & React.InputHTMLAttributes<HTMLInputElement>> = ({ label, value, onChange, ...props }) => (
    <div>
        <label className="text-xs text-gray-500 dark:text-gray-400">{label}</label>
        <input value={value} onChange={(e) => onChange(e.target.value)} {...props} className="w-full p-1.5 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm" />
    </div>
);

const SelectInput: React.FC<{ label: string, value: string, onChange: (value: string) => void, children: React.ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>> = ({ label, value, onChange, children, ...props }) => (
     <div>
        <label className="text-xs text-gray-500 dark:text-gray-400">{label}</label>
        <select value={value} onChange={(e) => onChange(e.target.value)} {...props} className="w-full p-1.5 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm">
            {children}
        </select>
    </div>
);

export default AttendanceSheet;