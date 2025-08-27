
import React from 'react';
import { useNavigate } from 'react-router-dom';
// FIX: Changed import from 'import type' to a regular import because GuardianStatus is used as a value.
import { GuardianStatus } from '../types';
import { ShieldIcon, SettingsIcon, ArrowLeftIcon } from './icons';

interface HeaderProps {
    status: GuardianStatus;
    isOptionsPage?: boolean;
}

const statusConfig = {
    [GuardianStatus.Active]: { color: 'text-guardian-blue', text: 'PROTECTING' },
    [GuardianStatus.Dormant]: { color: 'text-guardian-gray', text: 'DORMANT' },
    [GuardianStatus.Lockdown]: { color: 'text-guardian-red', text: 'LOCKDOWN' },
    [GuardianStatus.Threat]: { color: 'text-guardian-red', text: 'THREAT' }, // Not used directly in header, but defined
};

export const Header: React.FC<HeaderProps> = ({ status, isOptionsPage = false }) => {
    const navigate = useNavigate();
    const config = statusConfig[status];

    return (
        <header className="bg-guardian-darker/50 p-4 flex justify-between items-center border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2">
                {isOptionsPage ? (
                    <button onClick={() => navigate('/')} className="text-guardian-light hover:text-white transition-colors">
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                ) : (
                    <ShieldIcon className={`w-8 h-8 ${config.color}`} />
                )}
                <div>
                    <h1 className="text-lg font-bold text-white">Guardian</h1>
                    <p className={`text-xs font-semibold tracking-widest ${config.color}`}>{isOptionsPage ? 'SETTINGS' : config.text}</p>
                </div>
            </div>
            {!isOptionsPage && (
                <button onClick={() => navigate('/options')} className="text-guardian-light hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
                    <SettingsIcon className="w-6 h-6" />
                </button>
            )}
        </header>
    );
};
