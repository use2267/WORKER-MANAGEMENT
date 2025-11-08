import React, { useState, useMemo, useEffect } from 'react';
import { Party, Design, Lot } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';
import ConfirmationModal from './ConfirmationModal';
import { PlusIcon, UserIcon, PhoneIcon, BriefcaseIcon, DollarSignIcon } from './ui/Icons';

type PartiesViewProps = {
    parties: Party[];
    addParty: (data: Omit<Party, 'id'>) => void;
    designs: Design[];
    addDesign: (data: Omit<Design, 'id'>) => void;
    lots: Lot[];
    addLot: (data: Omit<Lot, 'id'>) => void;
    setSelectedPartyId: (id: string | null) => void;
};

type ActiveTab = 'parties' | 'lots' | 'designs';

const initialPartyState: Omit<Party, 'id'> = { name: '', companyName: '', contactPerson: '', mobile: '', openingBalance: 0 };

const PartiesView: React.FC<PartiesViewProps> = (props) => {
    const { parties, addParty, designs, addDesign, lots, setSelectedPartyId } = props;
    const [activeTab, setActiveTab] = useState<ActiveTab>('parties');
    
    const [isPartyFormOpen, setPartyFormOpen] = useState(false);
    const [isDesignFormOpen, setDesignFormOpen] = useState(false);
    
    const [itemToDelete, setItemToDelete] = useState<{id: string; type: ActiveTab} | null>(null);

    const partyMap = useMemo(() => new Map(parties.map(p => [p.id, p])), [parties]);
    const designMap = useMemo(() => new Map(designs.map(d => [d.id, d])), [designs]);


    const handlePartySave = (data: Omit<Party, 'id'> | Party) => {
        addParty(data as Omit<Party, 'id'>);
        setPartyFormOpen(false);
    }
    
    const handleDesignSave = (data: Omit<Design, 'id'> | Design) => {
        addDesign(data as Omit<Design, 'id'>);
        setDesignFormOpen(false);
    }

    const renderContent = () => {
        switch(activeTab) {
            case 'lots': return <AllLotsList lots={lots} partyMap={partyMap} designMap={designMap} />;
            case 'parties': return <PartiesList parties={parties} onAdd={() => {setPartyFormOpen(true)}} onViewParty={setSelectedPartyId} />;
            case 'designs': return <DesignsList designs={designs} onAdd={() => {setDesignFormOpen(true)}} />;
        }
    };
    
    // Deletion will now be handled inside the detail view, so confirmDelete is not needed here.

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl sm:text-3xl font-bold">Parties & Lots</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage clients, designs, and work orders.</p>
            </header>
            <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-6">
                    <TabButton title="Parties" tab="parties" activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton title="All Lots" tab="lots" activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton title="All Designs" tab="designs" activeTab={activeTab} setActiveTab={setActiveTab} />
                </nav>
            </div>
            {renderContent()}

            {isPartyFormOpen && <PartyForm isOpen={isPartyFormOpen} onClose={() => setPartyFormOpen(false)} onSave={handlePartySave} />}
            {isDesignFormOpen && <DesignForm isOpen={isDesignFormOpen} onClose={() => setDesignFormOpen(false)} onSave={handleDesignSave} />}
            <ConfirmationModal isOpen={!!itemToDelete} onClose={() => setItemToDelete(null)} onConfirm={() => {}} title="Confirm Deletion" message="Are you sure you want to delete this item? This action is permanent." />
        </div>
    );
};

const TabButton = ({ title, tab, activeTab, setActiveTab }: { title: string, tab: ActiveTab, activeTab: ActiveTab, setActiveTab: (tab: ActiveTab) => void }) => (
    <button onClick={() => setActiveTab(tab)} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'}`}>
        {title}
    </button>
);

const AllLotsList = ({ lots, partyMap, designMap }: { lots: Lot[], partyMap: Map<string, Party>, designMap: Map<string, Design> }) => (
    <div className="p-2 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
        <div className="flex justify-between items-center mb-4 px-4 pt-4">
            <h3 className="text-xl font-bold">All Lots</h3>
        </div>
        <div className="space-y-2 max-h-[65vh] overflow-y-auto no-scrollbar">
        {lots.length === 0 ? <p className="text-center text-gray-500 py-8">No lots found.</p> :
         lots.map(lot => (
            <div key={lot.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-bold">{lot.lotNumber} <span className="text-sm font-normal text-gray-500">for {partyMap.get(lot.partyId)?.name || 'N/A'}</span></h4>
                        <p className="text-sm">Design: {designMap.get(lot.designId)?.designNumber || 'N/A'} | Qty: {lot.quantity.toLocaleString()}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${lot.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>{lot.status}</span>
                </div>
            </div>
        ))}
        </div>
    </div>
);

const PartiesList = ({ parties, onAdd, onViewParty }: { parties: Party[], onAdd: () => void, onViewParty: (id: string) => void }) => (
    <div className="space-y-4">
        <div className="flex justify-end"><Button onClick={onAdd} className="w-full sm:w-auto"><PlusIcon/> Add Party</Button></div>
        {parties.length === 0 ? <p className="text-center text-gray-500 py-8">No parties found. Click 'Add Party' to begin.</p> :
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {parties.map(party => (
                <div key={party.id} onClick={() => onViewParty(party.id)} className="bg-content-light dark:bg-content-dark rounded-lg shadow p-4 space-y-2 cursor-pointer transition-all hover:shadow-lg hover:scale-105">
                    <h3 className="font-bold text-lg">{party.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{party.companyName}</p>
                    <hr className="dark:border-gray-700"/>
                    <div className="text-sm">
                        <p>Contact: {party.contactPerson}</p>
                        <p>Mobile: {party.mobile}</p>
                    </div>
                </div>
            ))}
        </div>}
    </div>
);

const DesignsList = ({ designs, onAdd }: { designs: Design[], onAdd: () => void }) => (
    <div className="space-y-4">
        <div className="flex justify-end"><Button onClick={onAdd} className="w-full sm:w-auto"><PlusIcon/> Add Design</Button></div>
        {designs.length === 0 ? <p className="text-center text-gray-500 py-8">No designs found.</p> :
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {designs.map(design => (
                <div key={design.id} className="bg-content-light dark:bg-content-dark rounded-lg shadow p-4 space-y-2 flex flex-col">
                    <div className="flex-grow space-y-2">
                        {design.photo && <img src={design.photo} alt={design.designNumber} className="w-full h-40 object-cover rounded-md mb-2"/>}
                        <h3 className="font-bold text-lg">Design #{design.designNumber}</h3>
                        <p>Piece Rate: PKR {design.pieceRate.toLocaleString()}</p>
                    </div>
                </div>
            ))}
        </div>}
    </div>
);


const PartyForm = ({ isOpen, onClose, onSave }: { isOpen: boolean, onClose: () => void, onSave: (data: Omit<Party, 'id'>) => void }) => {
    const [data, setData] = useState(initialPartyState);
    useEffect(() => {
      if (isOpen) setData(initialPartyState);
    }, [isOpen]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setData(prev => ({...prev, [e.target.name]: e.target.value}));
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData = {
            ...data,
            openingBalance: parseFloat(String(data.openingBalance)) || 0
        };
        onSave(finalData);
    }
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={'Add Party'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup icon={<BriefcaseIcon/>} label="Party Name" name="name" value={data.name} onChange={handleChange} required />
                <InputGroup icon={<BriefcaseIcon/>} label="Company Name" name="companyName" value={data.companyName} onChange={handleChange} required />
                <InputGroup icon={<UserIcon/>} label="Contact Person" name="contactPerson" value={data.contactPerson} onChange={handleChange} required />
                <InputGroup icon={<PhoneIcon/>} label="Mobile" name="mobile" value={data.mobile} onChange={handleChange} required />
                <InputGroup icon={<DollarSignIcon/>} label="Opening Balance" name="openingBalance" type="number" value={data.openingBalance.toString()} onChange={handleChange} required />
                <div className="flex justify-end space-x-2 pt-4"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit">Save</Button></div>
            </form>
        </Modal>
    );
};

const DesignForm = ({ isOpen, onClose, onSave }: { isOpen: boolean, onClose: () => void, onSave: (data: Omit<Design, 'id'>) => void }) => {
    const initialDesignState = { designNumber: '', pieceRate: 0, photo: '' };
    const [data, setData] = useState(initialDesignState);
     useEffect(() => {
      if (isOpen) setData(initialDesignState);
    }, [isOpen]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setData(prev => ({...prev, [e.target.name]: e.target.value}));
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setData(prev => ({ ...prev, photo: reader.result as string }));
            reader.readAsDataURL(file);
        }
    };
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData = {
            ...data,
            pieceRate: parseFloat(String(data.pieceRate)) || 0
        };
        onSave(finalData);
    };
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={'Add Design'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup icon={<BriefcaseIcon/>} label="Design Number" name="designNumber" value={data.designNumber} onChange={handleChange} required />
                <InputGroup icon={<DollarSignIcon/>} label="Piece Rate" name="pieceRate" type="number" value={data.pieceRate.toString()} onChange={handleChange} required />
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Suit Photo</label>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="mt-1 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    {data.photo && <img src={data.photo} className="w-24 h-24 mt-2 object-cover rounded" alt="Design preview" />}
                </div>
                <div className="flex justify-end space-x-2 pt-4"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit">Save</Button></div>
            </form>
        </Modal>
    );
};


const InputGroup = ({ icon, label, ...props }: { icon: React.ReactNode, label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="flex items-center border-b border-gray-300 dark:border-gray-600 py-2">
        {icon}
        <input className="ml-3 appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none" placeholder={label} {...props} />
    </div>
);

export default PartiesView;