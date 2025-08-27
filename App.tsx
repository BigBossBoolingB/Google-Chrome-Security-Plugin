
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { Options } from './components/Options';
import type { Charity } from './types';
import { GuardianStatus } from './types';
import { CHARITIES } from './constants';

const App: React.FC = () => {
    const [status, setStatus] = useState<GuardianStatus>(GuardianStatus.Active);
    const [isLockdown, setIsLockdown] = useState<boolean>(false);
    const [threatsNeutralized, setThreatsNeutralized] = useState<number>(0);
    const [currentDomain, setCurrentDomain] = useState<string>('example-threat.com');
    const [whitelistedDomains, setWhitelistedDomains] = useState<string[]>(['trusted-site.com', 'google.com']);
    const [selectedCharity, setSelectedCharity] = useState<Charity>(CHARITIES[0]);
    const [charityChestAmount, setCharityChestAmount] = useState<number>(0.00);

    const DONATION_PER_THREAT = 0.01;

    const updateStatus = useCallback(() => {
        if (isLockdown) {
            setStatus(GuardianStatus.Lockdown);
        } else if (whitelistedDomains.includes(currentDomain)) {
            setStatus(GuardianStatus.Dormant);
        } else {
            setStatus(GuardianStatus.Active);
        }
    }, [isLockdown, whitelistedDomains, currentDomain]);

    useEffect(() => {
        updateStatus();
    }, [updateStatus]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (status === GuardianStatus.Active) {
                setThreatsNeutralized(prev => prev + Math.floor(Math.random() * 3) + 1);
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [status]);
    
    useEffect(() => {
        setCharityChestAmount(threatsNeutralized * DONATION_PER_THREAT);
    }, [threatsNeutralized]);

    const handleWhitelistToggle = (domain: string) => {
        setWhitelistedDomains(prev =>
            prev.includes(domain) ? prev.filter(d => d !== domain) : [...prev, domain]
        );
    };
    
    const handleAddWhitelist = (domain: string) => {
        if (domain && !whitelistedDomains.includes(domain)) {
            setWhitelistedDomains(prev => [...prev, domain]);
        }
    };
    
    const handleRemoveWhitelist = (domain: string) => {
        setWhitelistedDomains(prev => prev.filter(d => d !== domain));
    };

    return (
        <div className="bg-guardian-dark text-guardian-light font-sans antialiased">
            <div className="w-[380px] h-[600px] mx-auto overflow-hidden flex flex-col shadow-2xl shadow-black/50">
                <HashRouter>
                    <Routes>
                        <Route path="/" element={
                            <Dashboard
                                status={status}
                                isLockdown={isLockdown}
                                setIsLockdown={setIsLockdown}
                                threatsNeutralized={threatsNeutralized}
                                charityChestAmount={charityChestAmount}
                                currentDomain={currentDomain}
                                setCurrentDomain={setCurrentDomain}
                                onWhitelistToggle={handleWhitelistToggle}
                            />
                        } />
                        <Route path="/options" element={
                            <Options
                                whitelistedDomains={whitelistedDomains}
                                onAddWhitelist={handleAddWhitelist}
                                onRemoveWhitelist={handleRemoveWhitelist}
                                charities={CHARITIES}
                                selectedCharity={selectedCharity}
                                setSelectedCharity={setSelectedCharity}
                                charityChestAmount={charityChestAmount}
                            />
                        } />
                    </Routes>
                </HashRouter>
            </div>
        </div>
    );
};

export default App;
