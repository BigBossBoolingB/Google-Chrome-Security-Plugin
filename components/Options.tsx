
import React, { useState } from 'react';
import { Header } from './Header';
import type { Charity } from '../types';
import { GuardianStatus } from '../types';
import { TrashIcon, HeartIcon } from './icons';

interface OptionsProps {
    whitelistedDomains: string[];
    onAddWhitelist: (domain: string) => void;
    onRemoveWhitelist: (domain: string) => void;
    charities: Charity[];
    selectedCharity: Charity;
    setSelectedCharity: (charity: Charity) => void;
    charityChestAmount: number;
}

export const Options: React.FC<OptionsProps> = ({
    whitelistedDomains,
    onAddWhitelist,
    onRemoveWhitelist,
    charities,
    selectedCharity,
    setSelectedCharity,
    charityChestAmount,
}) => {
    const [newDomain, setNewDomain] = useState('');

    const handleAdd = () => {
        if (newDomain.trim()) {
            onAddWhitelist(newDomain.trim());
            setNewDomain('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-guardian-dark">
            <Header status={GuardianStatus.Dormant} isOptionsPage={true} />
            <main className="flex-grow p-6 overflow-y-auto space-y-8">
                {/* Charity Chest Section */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><HeartIcon className="w-6 h-6 text-guardian-blue"/>Charity Chest</h2>
                    <div className="bg-guardian-darker p-4 rounded-lg space-y-4">
                        <div className="text-center">
                            <p className="text-sm text-guardian-light">Accumulated Amount</p>
                            <p className="text-3xl font-bold text-guardian-blue">${charityChestAmount.toFixed(2)}</p>
                        </div>
                        <div>
                            <label htmlFor="charity-select" className="block text-sm font-medium text-guardian-light mb-1">Selected Charity</label>
                            <select
                                id="charity-select"
                                value={selectedCharity.id}
                                onChange={(e) => {
                                    const newCharity = charities.find(c => c.id === e.target.value);
                                    if (newCharity) setSelectedCharity(newCharity);
                                }}
                                className="w-full bg-guardian-dark border border-white/20 rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-guardian-blue"
                            >
                                {charities.map(charity => (
                                    <option key={charity.id} value={charity.id}>{charity.name}</option>
                                ))}
                            </select>
                            <p className="text-xs text-guardian-gray mt-2">{selectedCharity.description}</p>
                        </div>
                        <button className="w-full bg-guardian-blue text-white font-bold py-2 px-4 rounded hover:bg-guardian-blue/80 transition-colors">
                            Simulate Monthly Donation
                        </button>
                    </div>
                </section>

                {/* Whitelist Section */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-4">Trusted Domains</h2>
                    <div className="bg-guardian-darker p-4 rounded-lg">
                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={newDomain}
                                onChange={(e) => setNewDomain(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
                                className="flex-grow bg-guardian-dark text-white p-2 rounded border border-white/20 focus:outline-none focus:ring-2 focus:ring-guardian-blue"
                                placeholder="e.g., my-bank.com"
                            />
                            <button onClick={handleAdd} className="bg-guardian-blue text-white font-bold py-2 px-4 rounded hover:bg-guardian-blue/80 transition-colors">
                                Add
                            </button>
                        </div>
                        <ul className="space-y-2 max-h-40 overflow-y-auto">
                            {whitelistedDomains.length > 0 ? whitelistedDomains.map(domain => (
                                <li key={domain} className="flex justify-between items-center bg-guardian-dark p-2 rounded">
                                    <span className="text-guardian-light">{domain}</span>
                                    <button onClick={() => onRemoveWhitelist(domain)} className="text-guardian-gray hover:text-guardian-red p-1">
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </li>
                            )) : (
                                <p className="text-center text-guardian-gray text-sm py-4">No trusted domains yet.</p>
                            )}
                        </ul>
                    </div>
                </section>
            </main>
        </div>
    );
};
