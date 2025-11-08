import React, { useState, useMemo, useEffect } from 'react';
import { Party, Design, Lot, Payment, CompanyDetails, BankAccount } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';
import ConfirmationModal from './ConfirmationModal';
import { generateLotBillPDF } from '../services/reportService';
import { PlusIcon, UserIcon, PhoneIcon, BriefcaseIcon, DollarSignIcon, CalendarIcon, CreditCardIcon } from './ui/Icons';

// Define props for the main detail view
interface PartyDetailViewProps {
    party: Party;
    lots: Lot[];
    designs: Design[];
    payments: Payment[];
    updateParty: (data: Party) => void;
    deleteParty: (id: string) => void;
    addLot: (data: Omit<Lot, 'id'>) => void;
    updateLot: (data: Lot) => void;
    deleteLot: (id: string) => void;
    addPayment: (data: Omit<Payment, 'id'>) => void;
    updatePayment: (data: Payment) => void;
    deletePayment: (id: string) => void;
    isClosing: boolean;
    onBack: () => void;
    companyDetails: CompanyDetails;
    bankAccounts: BankAccount[];
}

const initialLotState: Omit<Lot, 'id'> = { lotNumber: '', partyId: '', designId: '', quantity: 0, date: new Date().toISOString().split('T')[0], status: 'Pending' };
const initialPartyState: Omit<Party, 'id'> = { name: '', companyName: '', contactPerson: '', mobile: '', openingBalance: 0 };


const PartyDetailView: React.FC<PartyDetailViewProps> = (props) => {
    const { party, lots, designs, payments, updateParty, deleteParty, addLot, updateLot, deleteLot, addPayment, updatePayment, deletePayment, isClosing, onBack, companyDetails, bankAccounts } = props;

    const [isPartyFormOpen, setPartyFormOpen] = useState(false);
    const [partyToEdit, setPartyToEdit] = useState<Party | null>(null);
    const [isLotFormOpen, setLotFormOpen] = useState(false);
    const [lotToEdit, setLotToEdit] = useState<Lot | Omit<Lot, 'id'> | null>(null);
    const [isPaymentFormOpen, setPaymentFormOpen] = useState(false);
    const [paymentToEdit, setPaymentToEdit] = useState<Payment | null>(null);
    const [itemToDelete, setItemToDelete] = useState<{id: string; type: 'lot' | 'payment' | 'party'} | null>(null);

    const designMap = useMemo(() => new Map(designs.map(d => [d.id, d])), [designs]);
    const lotsForParty = useMemo(() => lots.filter(lot => lot.partyId === party.id), [lots, party.id]);
    const paymentsForParty = useMemo(() => payments.filter(p => p.partyId === party.id), [payments, party.id]);

    const handleGenerateBill = (lot: Lot) => {
        const design = designMap.get(lot.designId);
        if (party && design) {
            generateLotBillPDF(lot, party, design, lotsForParty, paymentsForParty, designs, companyDetails, bankAccounts);
        } else {
            alert("Could not generate bill. Party or Design not found.");
        }
    }

    const handlePartySave = (data: Party) => {
        updateParty(data);
        setPartyFormOpen(false);
    }

    const handleLotSave = (data: Omit<Lot, 'id'> | Lot) => {
        if ('id' in data && data.id) {
            updateLot(data as Lot);
        } else {
            addLot(data);
        }
        setLotFormOpen(false);
    };

    const handlePaymentSave = (data: Omit<Payment, 'id'> | Payment) => {
        if ('id' in data) {
            updatePayment(data as Payment);
        } else {
            addPayment(data);
        }
        setPaymentFormOpen(false);
    }
    
    const confirmDelete = () => {
        if (!itemToDelete) return;
        switch(itemToDelete.type) {
            case 'lot': deleteLot(itemToDelete.id); break;
            case 'payment': deletePayment(itemToDelete.id); break;
            case 'party': deleteParty(itemToDelete.id); break; // onBack is called by App.tsx
        }
        setItemToDelete(null);
    }
    
    const financialSummary = useMemo(() => {
        const totalLotsValue = lotsForParty.reduce((sum, lot) => {
            const design = designMap.get(lot.designId);
            return sum + (lot.quantity * (design?.pieceRate || 0));
        }, 0);
        const totalPayments = paymentsForParty.reduce((sum, p) => sum + p.amount, 0);
        const currentBalance = party.openingBalance + totalLotsValue - totalPayments;
        return { totalLotsValue, totalPayments, currentBalance };
    }, [party, lotsForParty, paymentsForParty, designMap]);


    return (
        <div className={`fixed inset-0 bg-background-light dark:bg-background-dark z-50 p-4 sm:p-6 space-y-6 overflow-y-auto no-scrollbar ${isClosing ? 'animate-slideOut' : 'animate-slideIn'}`}>
            <div className="flex justify-between items-center">
                <Button variant="ghost" onClick={onBack}>&larr; Back to All Parties</Button>
            </div>
            <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                        <h2 className="text-2xl font-bold">{party.name}</h2>
                        <p className="text-gray-500 dark:text-gray-400">{party.companyName}</p>
                        <p>Contact: {party.contactPerson} ({party.mobile})</p>
                    </div>
                    <div className="flex space-x-2 flex-shrink-0">
                        <Button variant="secondary" onClick={() => {setPartyToEdit(party); setPartyFormOpen(true);}}>Edit Party</Button>
                        <Button variant="danger" onClick={() => setItemToDelete({id: party.id, type: 'party'})}>Delete Party</Button>
                    </div>
                </div>
            </div>
            
            <FinancialSummary party={party} summary={financialSummary} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PaymentsList payments={paymentsForParty} onAdd={() => { setPaymentToEdit(null); setPaymentFormOpen(true); }} onEdit={(p) => { setPaymentToEdit(p); setPaymentFormOpen(true); }} onDelete={(id) => setItemToDelete({id, type: 'payment'})} />
                <LotsList lots={lotsForParty} onAdd={() => {setLotToEdit({ ...initialLotState, partyId: party.id }); setLotFormOpen(true);}} onEdit={(l) => {setLotToEdit(l); setLotFormOpen(true)}} onDelete={(id) => setItemToDelete({id, type: 'lot'})} onGenerateBill={handleGenerateBill} designMap={designMap} />
            </div>

            {isPartyFormOpen && <PartyForm isOpen={isPartyFormOpen} onClose={() => setPartyFormOpen(false)} onSave={handlePartySave} partyToEdit={partyToEdit} />}
            {isLotFormOpen && <LotForm isOpen={isLotFormOpen} onClose={() => setLotFormOpen(false)} onSave={handleLotSave} lotToEdit={lotToEdit} parties={[party]} designs={designs} />}
            {isPaymentFormOpen && <PaymentForm isOpen={isPaymentFormOpen} onClose={() => setPaymentFormOpen(false)} onSave={handlePaymentSave} paymentToEdit={paymentToEdit} partyId={party.id} />}
            <ConfirmationModal isOpen={!!itemToDelete} onClose={() => setItemToDelete(null)} onConfirm={confirmDelete} title="Confirm Deletion" message="Are you sure you want to delete this item? This action is permanent." />
        </div>
    );
};

// All sub-components from the old PartiesView are moved here

const FinancialSummary = ({ party, summary }: { party: Party, summary: { totalLotsValue: number, totalPayments: number, currentBalance: number } }) => (
    <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
        <h3 className="text-xl font-bold mb-4">Financial Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <StatBox label="Opening Balance" value={`PKR ${party.openingBalance.toLocaleString()}`} />
            <StatBox label="Total Bill Amount" value={`PKR ${summary.totalLotsValue.toLocaleString()}`} />
            <StatBox label="Payments Received" value={`PKR ${summary.totalPayments.toLocaleString()}`} color="text-success" />
            <StatBox label="Current Balance Due" value={`PKR ${summary.currentBalance.toLocaleString()}`} color="text-danger" isLarge />
        </div>
    </div>
);

const StatBox = ({ label, value, color = '', isLarge = false }: {label: string, value: string | number, color?: string, isLarge?: boolean}) => (
    <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800 ${isLarge ? 'col-span-2 md:col-span-4' : ''}`}>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className={`font-bold ${color} ${isLarge ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{value}</p>
    </div>
);


const LotsList = ({ lots, onAdd, onEdit, onDelete, onGenerateBill, designMap }: { lots: Lot[], onAdd: () => void, onEdit: (lot: Lot) => void, onDelete: (id: string) => void, onGenerateBill: (lot: Lot) => void, designMap: Map<string, Design> }) => (
    <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Lots</h3>
            {onAdd && <Button onClick={onAdd}><PlusIcon/> Add Lot</Button>}
        </div>
        <div className="space-y-2 max-h-96 overflow-y-auto no-scrollbar">
        {lots.length === 0 ? <p className="text-center text-gray-500 py-8">No lots for this party.</p> :
         lots.map(lot => (
            <div key={lot.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 space-y-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-bold">{lot.lotNumber}</h4>
                        <p className="text-sm">Design: {designMap.get(lot.designId)?.designNumber || 'N/A'}</p>
                        <p className="text-sm">Qty: {lot.quantity.toLocaleString()}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${lot.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>{lot.status}</span>
                </div>
                <div className="flex justify-end space-x-1">
                    <Button size="sm" variant="ghost" onClick={() => onGenerateBill(lot)}>Bill</Button>
                    {onEdit && <Button size="sm" variant="ghost" onClick={() => onEdit(lot)}>Edit</Button>}
                    {onDelete && <Button size="sm" variant="danger" onClick={() => onDelete(lot.id)}>Del</Button>}
                </div>
            </div>
        ))}
        </div>
    </div>
);


const PaymentsList = ({ payments, onAdd, onEdit, onDelete }: { payments: Payment[], onAdd: () => void, onEdit: (p: Payment) => void, onDelete: (id: string) => void }) => (
    <div className="p-6 rounded-2xl bg-content-light dark:bg-content-dark shadow-lg">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Payments</h3>
            {onAdd && <Button onClick={onAdd}><PlusIcon/> Add Payment</Button>}
        </div>
        <div className="space-y-2 max-h-96 overflow-y-auto no-scrollbar">
        {payments.length === 0 ? <p className="text-center text-gray-500 py-8">No payments recorded.</p> :
         payments.map(payment => (
            <div key={payment.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 flex justify-between items-center">
                <div>
                    <p className="font-bold text-success">PKR {payment.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">{new Date(payment.date).toLocaleDateString()}</p>
                </div>
                <div className="flex space-x-1">
                    {onEdit && <Button size="sm" variant="ghost" onClick={() => onEdit(payment)}>Edit</Button>}
                    {onDelete && <Button size="sm" variant="danger" onClick={() => onDelete(payment.id)}>Del</Button>}
                </div>
            </div>
        ))}
        </div>
    </div>
);

const PartyForm = ({ isOpen, onClose, onSave, partyToEdit }: { isOpen: boolean, onClose: () => void, onSave: (data: Party) => void, partyToEdit: Party | null }) => {
    const [data, setData] = useState<Party>(partyToEdit || { ...initialPartyState, id: '' });
    useEffect(() => { if (partyToEdit) setData(partyToEdit) }, [partyToEdit, isOpen]);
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
        <Modal isOpen={isOpen} onClose={onClose} title={partyToEdit ? 'Edit Party' : 'Add Party'}>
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


const LotForm = ({ isOpen, onClose, onSave, lotToEdit, parties, designs }: { isOpen: boolean, onClose: () => void, onSave: (data: Omit<Lot, 'id'> | Lot) => void, lotToEdit: Omit<Lot, 'id'> | Lot | null, parties: Party[], designs: Design[] }) => {
    const [data, setData] = useState<Omit<Lot, 'id'> | Lot>(initialLotState);
    useEffect(() => { 
        if (lotToEdit) {
            setData(lotToEdit)
        } else {
            setData(initialLotState);
        }
    }, [lotToEdit, isOpen]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setData(prev => ({...prev, [e.target.name]: e.target.value}));
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...data,
            quantity: parseInt(String(data.quantity), 10) || 0
        });
    };
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={lotToEdit && 'id' in lotToEdit && lotToEdit.id ? 'Edit Lot' : 'Add Lot'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup icon={<BriefcaseIcon/>} label="Lot Number" name="lotNumber" value={data.lotNumber} onChange={handleChange} required />
                <SelectGroup label="Party" name="partyId" value={data.partyId} onChange={handleChange} options={parties.map(p => ({value: p.id, label: p.name}))} required disabled={!!data.partyId} />
                <SelectGroup label="Design" name="designId" value={data.designId} onChange={handleChange} options={designs.map(d => ({value: d.id, label: d.designNumber}))} required />
                <InputGroup icon={<BriefcaseIcon/>} label="Quantity" name="quantity" type="number" value={data.quantity.toString()} onChange={handleChange} required />
                <InputGroup icon={<CalendarIcon/>} label="Date" name="date" type="date" value={data.date} onChange={handleChange} required />
                <SelectGroup label="Status" name="status" value={data.status} onChange={handleChange} options={[{value: 'Pending', label: 'Pending'}, {value: 'Completed', label: 'Completed'}]} required />
                <div className="flex justify-end space-x-2 pt-4"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit">Save</Button></div>
            </form>
        </Modal>
    );
};

const PaymentForm = ({ isOpen, onClose, onSave, paymentToEdit, partyId }: { isOpen: boolean, onClose: () => void, onSave: (data: Omit<Payment, 'id'> | Payment) => void, paymentToEdit: Payment | null, partyId: string }) => {
    const initialPaymentState = { partyId, amount: 0, date: new Date().toISOString().split('T')[0] };
    const [data, setData] = useState(paymentToEdit || initialPaymentState);
    useEffect(() => { 
        if(isOpen) {
            if (paymentToEdit) setData(paymentToEdit)
            else setData(initialPaymentState)
        }
    }, [paymentToEdit, isOpen]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setData(prev => ({...prev, [e.target.name]: e.target.value}));
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData = {
            ...data,
            amount: parseFloat(String(data.amount)) || 0
        };
        onSave(paymentToEdit ? { ...finalData, id: (paymentToEdit as Payment).id } : finalData);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={paymentToEdit ? 'Edit Payment' : 'Add Payment'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup icon={<CreditCardIcon/>} label="Amount Received" name="amount" type="number" value={data.amount.toString()} onChange={handleChange} required />
                <InputGroup icon={<CalendarIcon/>} label="Payment Date" name="date" type="date" value={data.date} onChange={handleChange} required />
                <div className="flex justify-end space-x-2 pt-4"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit">Save Payment</Button></div>
            </form>
        </Modal>
    )
};

const InputGroup = ({ icon, label, ...props }: { icon: React.ReactNode, label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="flex items-center border-b border-gray-300 dark:border-gray-600 py-2">
        {icon}
        <input className="ml-3 appearance-none bg-transparent border-none w-full text-gray-700 dark:text-gray-300 mr-3 py-1 px-2 leading-tight focus:outline-none" placeholder={label} {...props} />
    </div>
);

const SelectGroup = ({ label, name, value, onChange, options, ...props }: { label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: {value: string, label: string}[] } & React.SelectHTMLAttributes<HTMLSelectElement>) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <select name={name} value={value} onChange={onChange} className="mt-1 block w-full p-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg" {...props}>
            <option value="">-- Select {label} --</option>
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);

export default PartyDetailView;