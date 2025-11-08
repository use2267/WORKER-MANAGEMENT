import React, { useState, useEffect } from 'react';
import { Worker, Rank } from '../types';
import { RANKS } from '../constants';
import Button from './ui/Button';
import Sheet from './ui/Sheet';
import { UserIcon, BriefcaseIcon, DollarSignIcon, PhoneIcon, CnicIcon, CalendarIcon, MapPinIcon, CpuIcon } from './ui/Icons';

interface WorkerFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (worker: Omit<Worker, 'id' | 'archived'> | Worker) => void;
  workerToEdit?: Worker | null;
}

const initialWorkerState: Omit<Worker, 'id' | 'archived'> = {
  name: '',
  rank: Rank.Helper,
  salary: 0,
  photo: '',
  fatherName: '',
  cnic: '',
  mobile: '',
  joiningDate: new Date().toISOString().split('T')[0],
  address: '',
  machineId: '',
};

const WorkerForm: React.FC<WorkerFormProps> = ({ isOpen, onClose, onSave, workerToEdit }) => {
  const [worker, setWorker] = useState<Omit<Worker, 'id' | 'archived'>>(initialWorkerState);

  useEffect(() => {
    if (workerToEdit) {
      setWorker(workerToEdit);
    } else {
      setWorker(initialWorkerState);
    }
  }, [workerToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setWorker(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setWorker(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(worker);
    onClose();
  };

  return (
    <Sheet isOpen={isOpen} onClose={onClose} title={workerToEdit ? 'Edit Worker' : 'Add New Worker'}>
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
         <div className="flex-grow overflow-y-auto space-y-4 no-scrollbar pr-4 -mr-4">
            {/* Photo Upload */}
            <div className="flex flex-col items-center justify-start space-y-4 pt-2">
                <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                    {worker.photo ? <img src={worker.photo} alt={worker.name} className="w-full h-full object-cover" /> : <UserIcon className="w-16 h-16 text-gray-400" />}
                </div>
                <input 
                  type="file" 
                  id="photo-upload" 
                  accept="image/*" 
                  onChange={handleFileChange} 
                  className="hidden" 
                />
                <label 
                  htmlFor="photo-upload"
                  className="cursor-pointer text-sm text-primary hover:underline"
                >
                  {worker.photo ? 'Change Photo' : 'Upload Photo'}
                </label>
            </div>

            {/* Form Fields */}
            <InputGroup icon={<UserIcon />} label="Full Name" name="name" value={worker.name} onChange={handleChange} required />
            <InputGroup icon={<UserIcon />} label="Father's Name" name="fatherName" value={worker.fatherName} onChange={handleChange} />
            
            <SelectGroup icon={<BriefcaseIcon />} name="rank" value={worker.rank} onChange={handleChange}>
              {RANKS.map(r => <option key={r} value={r}>{r}</option>)}
            </SelectGroup>

            <InputGroup icon={<DollarSignIcon />} label="Monthly Salary" name="salary" type="number" value={worker.salary.toString()} onChange={handleChange} required />
            <InputGroup icon={<CnicIcon />} label="CNIC" name="cnic" value={worker.cnic} onChange={handleChange} />
            <InputGroup icon={<PhoneIcon />} label="Mobile Number" name="mobile" value={worker.mobile} onChange={handleChange} />
            <InputGroup icon={<CalendarIcon />} label="Joining Date" name="joiningDate" type="date" value={worker.joiningDate} onChange={handleChange} required />
            <InputGroup icon={<CpuIcon />} label="Machine ID" name="machineId" value={worker.machineId || ''} onChange={handleChange} />
            <InputGroup icon={<MapPinIcon />} label="Address" name="address" value={worker.address} onChange={handleChange} />
          </div>

        <div className="flex-shrink-0 flex justify-end space-x-2 pt-6 mt-4 border-t border-gray-200 dark:border-gray-700">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">{workerToEdit ? 'Save Changes' : 'Add Worker'}</Button>
        </div>
      </form>
    </Sheet>
  );
};

const InputGroup = ({ icon, label, ...props }: { icon: React.ReactNode, label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className={`flex items-center border-b border-gray-300 dark:border-gray-600 py-2 my-2 ${props.className}`}>
        {icon}
        <input className="ml-3 appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none" aria-label={label} placeholder={label} {...props} />
    </div>
);

const SelectGroup = ({ icon, children, ...props }: { icon: React.ReactNode, children: React.ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>) => (
    <div className="flex items-center border-b border-gray-300 dark:border-gray-600 py-2 my-2">
        {icon}
        <select className="ml-3 appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none" {...props}>
            {children}
        </select>
    </div>
);

export default WorkerForm;