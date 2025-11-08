import React, { useState, useMemo } from 'react';
import { Worker, AttendanceData, AdvancesData, AttendanceRecord, CompanyDetails, Rank, Shift, AttendanceStatus } from '../types';
import WorkerRow from './WorkerRow';
import WorkerForm from './WorkerForm';
import WorkerPortal from './WorkerPortal';
import Button from './ui/Button';
import ConfirmationModal from './ConfirmationModal';
import AttendanceSheet from './AttendanceSheet';

interface WorkersViewProps {
  workers: Worker[];
  addWorker: (worker: Omit<Worker, 'id' | 'archived'>) => void;
  updateWorker: (worker: Worker) => void;
  toggleArchiveWorker: (workerId: string) => void;
  deleteWorker: (workerId: string) => void;
  attendance: AttendanceData;
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceData>>;
  advances: AdvancesData;
  setAdvances: React.Dispatch<React.SetStateAction<AdvancesData>>;
  companyDetails: CompanyDetails;
}

type FilterType = 'all' | 'active' | 'archived';

const WorkersView: React.FC<WorkersViewProps> = (props) => {
  const { workers, addWorker, updateWorker, toggleArchiveWorker, deleteWorker, attendance, setAttendance, advances, setAdvances, companyDetails } = props;
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [workerToEdit, setWorkerToEdit] = useState<Worker | null>(null);
  const [filter, setFilter] = useState<FilterType>('active');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [workerToDelete, setWorkerToDelete] = useState<string | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  
  const [portalWorker, setPortalWorker] = useState<Worker | null>(null);
  const [isAttendanceSheetOpen, setIsAttendanceSheetOpen] = useState(false);

  const activeWorkers = useMemo(() => workers.filter(w => !w.archived), [workers]);

  const handleSaveWorker = (workerData: Omit<Worker, 'id' | 'archived'> | Worker) => {
    if ('id' in workerData) {
      updateWorker(workerData);
    } else {
      addWorker(workerData);
    }
    setIsFormOpen(false);
    setWorkerToEdit(null);
  };

  const handleEdit = (worker: Worker) => {
    setWorkerToEdit(worker);
    setIsFormOpen(true);
  };

  const handleDeleteRequest = (workerId: string) => {
    setWorkerToDelete(workerId);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = () => {
    if(workerToDelete) {
        deleteWorker(workerToDelete);
    }
    setWorkerToDelete(null);
    setIsConfirmModalOpen(false);
  };

  const handleSaveDailyAttendance = (dailyUpdate: { [workerId: string]: AttendanceRecord | null }) => {
    const today = new Date().toISOString().split('T')[0];
    setAttendance(prev => {
        const newAttendanceData = { ...prev };
        
        Object.entries(dailyUpdate).forEach(([workerId, record]) => {
            const workerRecords = newAttendanceData[workerId] || [];
            newAttendanceData[workerId] = workerRecords.filter(r => r.date !== today);
            
            if (record) {
                newAttendanceData[workerId].push(record);
            }
        });

        return newAttendanceData;
    });
    setIsAttendanceSheetOpen(false);
  };

  const filteredWorkers = useMemo(() => {
    return workers
      .filter(w => {
        if (filter === 'active') return !w.archived;
        if (filter === 'archived') return w.archived;
        return true;
      })
      .filter(w => w.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [workers, filter, searchTerm]);

  if (portalWorker) {
    return <WorkerPortal 
              worker={portalWorker} 
              allWorkers={workers}
              onBack={() => setPortalWorker(null)}
              allAttendance={attendance[portalWorker.id] || []}
              setAttendanceForWorker={(records) => setAttendance(prev => ({...prev, [portalWorker.id]: records}))}
              allAdvances={advances[portalWorker.id] || []}
              setAdvancesForWorker={(advs) => setAdvances(prev => ({...prev, [portalWorker.id]: advs}))}
              companyDetails={companyDetails}
           />
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Manage Workers</h1>
            <p className="text-gray-500 dark:text-gray-400">Add, edit, and manage your workforce.</p>
        </div>
        <div className="flex space-x-2">
            <Button variant="secondary" onClick={() => setIsAttendanceSheetOpen(true)}>Mark Today's Attendance</Button>
            <Button onClick={() => { setWorkerToEdit(null); setIsFormOpen(true); }}>Add New Worker</Button>
        </div>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        <input 
            type="text" 
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
        />
        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <FilterButton label="Active" filter="active" currentFilter={filter} setFilter={setFilter} />
            <FilterButton label="Archived" filter="archived" currentFilter={filter} setFilter={setFilter} />
            <FilterButton label="All" filter="all" currentFilter={filter} setFilter={setFilter} />
        </div>
      </div>

      <div className="space-y-4">
        {filteredWorkers.map(worker => (
          <WorkerRow 
            key={worker.id} 
            worker={worker}
            todaysAttendance={(attendance[worker.id] || []).find(rec => rec.date === new Date().toISOString().split('T')[0])}
            onEdit={handleEdit}
            onArchive={toggleArchiveWorker}
            onDelete={handleDeleteRequest}
            onViewPortal={setPortalWorker}
          />
        ))}
        {filteredWorkers.length === 0 && <p className="text-center text-gray-500 py-8">No workers match the current filters.</p>}
      </div>

      <WorkerForm 
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setWorkerToEdit(null); }}
        onSave={handleSaveWorker}
        workerToEdit={workerToEdit}
      />
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to permanently delete this worker? All associated data will be removed."
      />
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

const FilterButton: React.FC<{label: string, filter: FilterType, currentFilter: FilterType, setFilter: (f: FilterType) => void}> = 
({ label, filter, currentFilter, setFilter}) => (
    <button 
        onClick={() => setFilter(filter)}
        className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors ${
            currentFilter === filter ? 'bg-primary text-white shadow-md' : 'bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
    >
        {label}
    </button>
);


export default WorkersView;