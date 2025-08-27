
import React from 'react';
// FIX: Changed import from 'import type' to a regular import because GuardianStatus is used as a value.
import { GuardianStatus } from '../types';
import { Header } from './Header';
import { Toggle } from './Toggle';

interface DashboardProps {
    status: GuardianStatus;
    isLockdown: boolean;
    setIsLockdown: (isLockdown: boolean) => void;
    threatsNeutralized: number;
    charityChestAmount: number;
    currentDomain: string;
    setCurrentDomain: (domain: string) => void;
    onWhitelistToggle: (domain: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
    status,
    isLockdown,
    setIsLockdown,
    threatsNeutralized,
    charityChestAmount,
    currentDomain,
    setCurrentDomain,
    onWhitelistToggle
}) => {
    const isWhitelisted = status === GuardianStatus.Dormant && !isLockdown;

    return (
        <div className="flex flex-col h-full bg-guardian-dark">
            <Header status={status} />
            <main className="flex-grow p-6 flex flex-col justify-between">
                <div className="space-y-6">
                    <div className="p-6 bg-guardian-darker rounded-lg text-center shadow-lg">
                        <p className="text-sm text-guardian-light uppercase tracking-wider">Threats Neutralized (Session)</p>
                        <p className="text-5xl font-bold text-white tracking-tighter my-2">{threatsNeutralized}</p>
                        <p className="text-guardian-blue font-semibold">
                            Charity Chest: ${charityChestAmount.toFixed(2)}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-guardian-darker rounded-lg p-4 space-y-3 shadow-lg">
                           <p className="text-xs text-guardian-gray uppercase font-bold text-center">Simulated Domain</p>
                            <input
                                type="text"
                                value={currentDomain}
                                onChange={(e) => setCurrentDomain(e.target.value)}
                                className="w-full bg-guardian-dark text-white p-2 rounded border border-white/20 focus:outline-none focus:ring-2 focus:ring-guardian-blue text-center"
                                placeholder="Enter a domain to simulate"
                            />
                            <button
                                onClick={() => onWhitelistToggle(currentDomain)}
                                className={`w-full text-center py-2 px-4 rounded transition-colors font-semibold text-white ${
                                    isWhitelisted 
                                    ? 'bg-guardian-gray hover:bg-guardian-gray/80' 
                                    : 'bg-guardian-blue hover:bg-guardian-blue/80'
                                }`}
                            >
                                {isWhitelisted ? 'Remove from Whitelist' : 'Whitelist this Domain'}
                            </button>
                        </div>
                    </div>
                </div>
                
                <div className="bg-guardian-darker rounded-lg p-4 shadow-lg">
                    <Toggle 
                        label="Lockdown Mode"
                        enabled={isLockdown}
                        onChange={setIsLockdown}
                        danger
                    />
                </div>
            </main>
        </div>
    );
};
