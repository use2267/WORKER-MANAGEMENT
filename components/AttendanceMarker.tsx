import React, { useState, useEffect } from 'react';
import { Shift, Worker, Rank } from '../types';
import Button from './ui/Button';

interface AttendanceMarkerProps {
    onMark: (shift: Shift, stitches: number, machineId: string, helperId?: string) => void;
    onCancel: () => void;
    workerMachineId?: string;
    helpers: Worker[];
}

const AttendanceMarker: React.FC<AttendanceMarkerProps> = ({ onMark, onCancel, workerMachineId, helpers }) => {
    const [shift, setShift] = useState<Shift>(Shift.Day);
    const [stitches, setStitches] = useState('');
    const [machineId, setMachineId] = useState('');
    const [helperId, setHelperId] = useState('');

    useEffect(() => {
        setMachineId(workerMachineId || '');
    }, [workerMachineId]);

    const handleMark = () => {
        const stitchesNum = parseInt(stitches, 10);
        if (!isNaN(stitchesNum)) {
            onMark(shift, stitchesNum, machineId, helperId || undefined);
        }
    };

    return (
        <div className="absolute top-0 left-0 w-full h-full bg-content-light dark:bg-content-dark flex items-center justify-center p-1 flex-wrap gap-1 z-10 animate-fadeIn">
            <select
                value={shift}
                onChange={(e) => setShift(e.target.value as Shift)}
                className="p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
            >
                <option value={Shift.Day}>Day</option>
                <option value={Shift.Night}>Night</option>
            </select>
            <input
                type="number"
                value={stitches}
                onChange={(e) => setStitches(e.target.value)}
                placeholder="Stitches"
                className="w-20 p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
                autoFocus
            />
            <input
                type="text"
                value={machineId}
                onChange={(e) => setMachineId(e.target.value)}
                placeholder="Machine #"
                className="w-20 p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
            />
            <select
                value={helperId}
                onChange={(e) => setHelperId(e.target.value)}
                className="p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
            >
                <option value="">No Helper</option>
                {helpers.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
            <Button variant="secondary" onClick={handleMark} size="sm">OK</Button>
            <Button variant="ghost" onClick={onCancel} size="sm">X</Button>
        </div>
    );
};

export default AttendanceMarker;