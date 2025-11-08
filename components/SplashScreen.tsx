import React from 'react';
import { CompanyDetails } from '../types';

interface SplashScreenProps {
    isHiding: boolean;
    companyDetails: CompanyDetails;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ isHiding, companyDetails }) => {
    return (
        <div 
            className={`fixed inset-0 bg-background-light dark:bg-background-dark z-50 flex flex-col items-center justify-center transition-opacity duration-500 ${isHiding ? 'opacity-0' : 'opacity-100'}`}
        >
            <div className="flex flex-col items-center justify-center text-center">
                <p className="text-4xl lg:text-5xl font-bold font-poppins text-gray-800 dark:text-gray-200 mb-4 animate-text-focus-in">{companyDetails.factoryName}</p>
                <div className="animate-fadeIn" style={{ animationDelay: '1s', animationFillMode: 'both' }}>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Developed By</p>
                    <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">MUHAMMAD AWAIS</p>
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;