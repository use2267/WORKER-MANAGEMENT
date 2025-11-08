
import React, { useState, useEffect } from 'react';
import Modal from './ui/Modal';
import Button from './ui/Button';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
    }
  }, [isOpen]);

  const handleConfirmClick = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onConfirm();
      onClose();
    }
  };

  const messages = [
    'Are you sure?',
    'This action is irreversible. Are you absolutely sure?',
    'Final confirmation. There is no going back.'
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="text-center">
        <p className="text-lg mb-4">{message}</p>
        <p className="text-md text-gray-500 dark:text-gray-400 mb-6">{messages[step - 1]}</p>
        <div className="flex justify-center items-center space-x-4">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button variant="danger" onClick={handleConfirmClick}>
                {step < 3 ? `Confirm (${step}/3)` : 'Confirm Permanently'}
            </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
