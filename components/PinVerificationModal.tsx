import React, { useState, useRef, useEffect } from 'react';
import Modal from './ui/Modal';
import Button from './ui/Button';

interface PinVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onVerify: (pin: string) => Promise<boolean>;
  onSuccess: () => void;
}

const PinVerificationModal: React.FC<PinVerificationModalProps> = ({ isOpen, onClose, title, message, onVerify, onSuccess }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isOpen) {
      setPin(['', '', '', '']);
      setError('');
      // Delay focus to allow modal to transition in
      setTimeout(() => inputsRef.current[0]?.focus(), 100);
    }
  }, [isOpen]);
  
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
        handleVerify();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 4);
    if (pastedData.length === 4) {
        const newPin = pastedData.split('');
        setPin(newPin);
        inputsRef.current[3]?.focus();
    }
  };

  const handleVerify = async () => {
    const fullPin = pin.join('');
    if (fullPin.length !== 4) {
      setError('Please enter a 4-digit PIN.');
      return;
    }
    
    setIsVerifying(true);
    setError('');
    const success = await onVerify(fullPin);
    setIsVerifying(false);

    if (success) {
      onSuccess();
    } else {
      setError('Incorrect PIN. Please try again.');
      setPin(['', '', '', '']);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      inputsRef.current[0]?.focus();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className={`text-center ${isShaking ? 'animate-shake' : ''}`}>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{message}</p>
        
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
        
        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleVerify} disabled={isVerifying}>
            {isVerifying ? 'Verifying...' : 'Confirm'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PinVerificationModal;