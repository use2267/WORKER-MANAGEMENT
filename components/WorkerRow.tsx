import React from 'react';
import { Worker, AttendanceRecord, Rank, AttendanceStatus } from '../types';
import Button from './ui/Button';

interface WorkerRowProps {
    worker: Worker;
    todaysAttendance?: AttendanceRecord;
    onEdit?: (worker: Worker) => void;
    onArchive?: (workerId: string) => void;
    onDelete?: (workerId: string) => void;
    onViewPortal?: (worker: Worker) => void;
}

const WorkerRow: React.FC<WorkerRowProps> = (props) => {
    const { worker, todaysAttendance, onEdit, onArchive, onDelete, onViewPortal } = props;
    
    const photoSrc = worker.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(worker.name)}&background=random`;
    const hasManagementControls = onEdit && onArchive && onDelete && onViewPortal;

    const renderAttendanceStatus = () => {
        if (worker.archived) {
            return <StatusPill text="Archived" color="gray" />;
        }

        if (todaysAttendance) {
            switch(todaysAttendance.status) {
                case AttendanceStatus.Present:
                    return (
                         <div className="flex items-center flex-wrap gap-2">
                            <StatusPill text="Present" color="green" />
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                                {worker.rank === Rank.Operator && `${todaysAttendance.shift}, ${todaysAttendance.stitches?.toLocaleString()} stitches`}
                                {worker.rank === Rank.Helper && (todaysAttendance.dailyBonus || 0) > 0 && `Bonus: PKR ${todaysAttendance.dailyBonus?.toFixed(0)}`}
                            </p>
                        </div>
                    );
                case AttendanceStatus.Absent:
                    return <StatusPill text="Absent" color="red" />;
                case AttendanceStatus.Leave:
                    return <StatusPill text="On Leave" color="yellow" />;
                default:
                     return <StatusPill text="Not Marked" color="gray" />;
            }
        }

        return <StatusPill text="Not Marked" color="gray" />;
    };


    return (
        <div className="relative bg-content-light dark:bg-content-dark rounded-xl shadow-md mb-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] p-4">
            {/* Top section for worker info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => hasManagementControls && onViewPortal(worker)}>
                    <img src={photoSrc} alt={worker.name} className="w-14 h-14 rounded-full object-cover" />
                    <div>
                        <p className="font-bold text-lg text-gray-900 dark:text-white">{worker.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{worker.rank} | Machine: {worker.machineId || 'N/A'}</p>
                    </div>
                </div>
                <div className="text-left sm:text-right">
                    <p className="text-gray-800 dark:text-gray-200">Salary: <span className="font-semibold">PKR {worker.salary.toLocaleString()}</span></p>
                </div>
            </div>

            {/* Bottom section for attendance and actions */}
            <div className={`mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4`}>
                <div className="w-full sm:w-auto">
                    {renderAttendanceStatus()}
                </div>
                
                {hasManagementControls && (
                    <div className="flex justify-end items-center space-x-2 flex-wrap gap-2 sm:gap-0">
                        <Button variant="ghost" onClick={() => onViewPortal(worker)}>Portal</Button>
                        {!worker.archived && <Button variant="ghost" onClick={() => onEdit(worker)}>Edit</Button>}
                        <Button variant="ghost" onClick={() => onArchive(worker.id)}>{worker.archived ? 'Unarchive' : 'Archive'}</Button>
                        <Button variant="danger" onClick={() => onDelete(worker.id)}>Delete</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

const StatusPill: React.FC<{text: string, color: 'green' | 'red' | 'yellow' | 'gray'}> = ({ text, color }) => {
    const colorClasses = {
        green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
        yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        gray: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    }
    return <span className={`px-3 py-1 text-sm font-semibold rounded-full ${colorClasses[color]}`}>{text}</span>
};

export default WorkerRow;