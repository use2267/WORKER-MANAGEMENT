import React, { useState, useEffect } from 'react';
import { AttendanceRecord, Shift, AttendanceStatus, Worker, Rank } from '../types';
import { calculateDailyBonus } from '../services/calculationService';
import Modal from './ui/Modal';
import Button from './ui/Button';

interface AttendanceEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (record: AttendanceRecord, originalDate?: string) => void;
  recordToEdit?: AttendanceRecord;
  workerMachineId?: string;
  helpers: Worker[];
}

const AttendanceEditModal: React.FC<AttendanceEditModalProps> = ({ isOpen, onClose, onSave, recordToEdit, workerMachineId, helpers }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<AttendanceStatus>(AttendanceStatus.Present);
  const [shift, setShift] = useState<Shift>(Shift.Day);
  const [stitches, setStitches] = useState<string>('');
  const [machineId, setMachineId] = useState<string>('');
  const [helperId, setHelperId] = useState<string>('');

  useEffect(() => {
    if (recordToEdit) {
      setDate(recordToEdit.date);
      setStatus(recordToEdit.status);
      setShift(recordToEdit.shift || Shift.Day);
      setStitches(recordToEdit.stitches?.toString() || '');
      setMachineId(recordToEdit.machineId || '');
      setHelperId(recordToEdit.helperId || '');
    } else {
      // Reset form for "add" mode
      setDate(new Date().toISOString().split('T')[0]);
      setStatus(AttendanceStatus.Present);
      setShift(Shift.Day);
      setStitches('');
      setMachineId(workerMachineId || '');
      setHelperId('');
    }
  }, [recordToEdit, isOpen, workerMachineId]);

  const handleSave = () => {
    let updatedRecord: AttendanceRecord;

    if (status === AttendanceStatus.Absent) {
      updatedRecord = {
        date,
        status: AttendanceStatus.Absent,
      };
    } else {
      const stitchesNum = parseInt(stitches, 10);
      if (isNaN(stitchesNum)) {
        alert("Please enter a valid number for stitches.");
        return;
      }
      
      const totalBonus = calculateDailyBonus(stitchesNum);
      const operatorBonus = helperId ? totalBonus * 0.7 : totalBonus;

      updatedRecord = {
        date,
        status: AttendanceStatus.Present,
        shift,
        stitches: stitchesNum,
        dailyBonus: operatorBonus,
        machineId: machineId,
        helperId: helperId || undefined,
      };
    }
    // Note: This only saves the operator's record. A full implementation
    // would also adjust the old/new helper bonuses, which is a major refactor.
    onSave(updatedRecord, recordToEdit?.date);
  };
  
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as AttendanceStatus;
    setStatus(newStatus);
    if(newStatus === AttendanceStatus.Absent) {
        setStitches('');
        setMachineId('');
        setHelperId('');
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={recordToEdit ? `Edit Attendance` : 'Add Attendance Record'}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
          <input 
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)}
            className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
          <select value={status} onChange={handleStatusChange} className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg">
            <option value={AttendanceStatus.Present}>Present</option>
            <option value={AttendanceStatus.Absent}>Absent</option>
          </select>
        </div>

        {status === AttendanceStatus.Present && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Shift</label>
              <select value={shift} onChange={(e) => setShift(e.target.value as Shift)} className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option value={Shift.Day}>Day</option>
                <option value={Shift.Night}>Night</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Stitches</label>
              <input type="number" value={stitches} onChange={(e) => setStitches(e.target.value)} className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Machine ID</label>
              <input type="text" value={machineId} onChange={(e) => setMachineId(e.target.value)} className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Helper</label>
               <select value={helperId} onChange={(e) => setHelperId(e.target.value)} className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option value="">No Helper</option>
                {helpers.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
              </select>
            </div>
          </>
        )}

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </Modal>
  );
};

export default AttendanceEditModal;