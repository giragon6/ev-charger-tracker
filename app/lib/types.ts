export type Charger = {
    id: number;
    isInService: boolean; 
}

export type ChargerPort = {
    id: number;
    chargerId: string;
    status: PortStatus;
    user: User | null;
}

export type User = {
    id: number;
    name: string;
    email: string;
}

enum PortStatus {
    InUse = "IN_USE",
    Claimed = "CLAIMED",
    Available = "AVAILABLE",
    OutOfService = "OUT_OF_SERVICE"
}