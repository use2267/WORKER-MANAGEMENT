import React, { useState, useRef, useEffect } from 'react';
import Button from './ui/Button';
import { LockIcon } from './ui/Icons';
import { CompanyDetails } from '../types';

interface LockScreenProps {
    onPinUnlock: (pin: string) => Promise<boolean>;
    companyDetails: CompanyDetails;
}

const LockScreen: React.FC<LockScreenProps> = ({ onPinUnlock, companyDetails }) => {
    return (
        <div className="fixed inset-0 bg-background-light dark:bg-background-dark z-50 flex flex-col items-center justify-center p-4">
            <PinUnlockView 
                onUnlock={onPinUnlock} 
                companyDetails={companyDetails}
            />
        </div>
    );
};

const PinUnlockView: React.FC<{ onUnlock: (pin: string) => Promise<boolean>, companyDetails: CompanyDetails }> = ({ onUnlock, companyDetails }) => {
    const [pin, setPin] = useState(['', '', '', '']);
    const [error, setError] = useState('');
    const [isUnlocking, setIsUnlocking] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const { value } = e.target;
        if (/^[0-9]$/.test(value) || value === '') {
            const newPin = [...pin];
            newPin[index] = value;
            setPin(newPin);
            setError('');

            if (value !== '' && index < 3) {
                inputsRef.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && pin[index] === '' && index > 0) {
            inputsRef.current[index - 1]?.focus();
        } else if (e.key === 'Enter') {
            handleUnlock();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 4);
        if (pastedData.length === 4) {
            const newPin = pastedData.split('');
            setPin(newPin);
            inputsRef.current[3]?.focus();
        }
    };

    const handleUnlock = async () => {
        const fullPin = pin.join('');
        if (fullPin.length !== 4) {
            setError('Please enter a 4-digit PIN.');
            return;
        }

        setIsUnlocking(true);
        setError('');
        const success = await onUnlock(fullPin);
        setIsUnlocking(false);

        if (!success) {
            setError('Incorrect PIN. Please try again.');
            setPin(['', '', '', '']);
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
            inputsRef.current[0]?.focus();
        }
    };
    
    return (
        <div className={`w-full max-w-sm text-center ${isShaking ? 'animate-shake' : ''}`}>
            {companyDetails.logo ? (
                <img src={companyDetails.logo} alt="Company Logo" className="w-24 h-24 object-contain mx-auto mb-4" />
            ) : (
                <div className="mx-auto mb-4 text-primary w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full">
                    <LockIcon className="w-8 h-8"/>
                </div>
            )}
            <h1 className="text-2xl font-bold mb-1">{companyDetails.factoryName}</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Application Locked</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter your 4-digit PIN to unlock.</p>
            
            <div className="flex justify-center gap-3 mb-4" onPaste={handlePaste}>
                {pin.map((digit, index) => (
                    <input
                        key={index}
// Fix: Add curly braces to ref callback to ensure void return type
                        ref={el => { inputsRef.current[index] = el; }}
                        type="password"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className="w-14 h-16 text-3xl text-center font-bold bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary transition"
                        inputMode="numeric"
                        pattern="[0-9]*"
                    />
                ))}
            </div>
            
            {error && <p className="text-danger mb-4">{error}</p>}
            
            <Button onClick={handleUnlock} disabled={isUnlocking} className="w-full mb-4">
                {isUnlocking ? 'Unlocking...' : 'Unlock'}
            </Button>
        </div>
    );
};


export default LockScreen;