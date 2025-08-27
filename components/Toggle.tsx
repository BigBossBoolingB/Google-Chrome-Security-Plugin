
import React from 'react';

interface ToggleProps {
    label: string;
    enabled: boolean;
    onChange: (enabled: boolean) => void;
    danger?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ label, enabled, onChange, danger = false }) => {
    const bgClass = enabled ? (danger ? 'bg-guardian-red' : 'bg-guardian-blue') : 'bg-gray-600';

    return (
        <label className="flex items-center justify-between cursor-pointer">
            <span className="text-white font-semibold text-lg">{label}</span>
            <div className="relative">
                <input type="checkbox" className="sr-only" checked={enabled} onChange={(e) => onChange(e.target.checked)} />
                <div className={`block w-14 h-8 rounded-full transition ${bgClass}`}></div>
                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition ${enabled ? 'translate-x-6' : ''}`}></div>
            </div>
        </label>
    );
};
