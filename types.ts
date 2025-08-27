
export enum GuardianStatus {
    Dormant = 'DORMANT',
    Active = 'ACTIVE',
    Threat = 'THREAT NEUTRALIZED',
    Lockdown = 'LOCKDOWN',
}

export interface Charity {
    id: string;
    name: string;
    description: string;
}
