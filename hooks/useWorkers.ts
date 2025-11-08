import { Worker } from '../types';
import { useLocalStorage } from './useLocalStorage';

export const useWorkers = () => {
  const [workers, setWorkers] = useLocalStorage<Worker[]>('workers', []);

  const addWorker = (newWorkerData: Omit<Worker, 'id' | 'archived'>) => {
    const newWorker: Worker = {
      ...newWorkerData,
      id: new Date().getTime().toString(), // Simple unique ID
      archived: false,
    };
    setWorkers(prev => [...prev, newWorker]);
  };

  const updateWorker = (updatedWorker: Worker) => {
    setWorkers(prev => prev.map(w => w.id === updatedWorker.id ? updatedWorker : w));
  };

  const toggleArchiveWorker = (workerId: string) => {
    setWorkers(prev => prev.map(w => w.id === workerId ? { ...w, archived: !w.archived } : w));
  };

  const deleteWorker = (workerId: string) => {
    setWorkers(prev => prev.filter(w => w.id !== workerId));
  };

  return { workers, setWorkers, addWorker, updateWorker, toggleArchiveWorker, deleteWorker };
};
