interface IMaterialType {
    id: number;
    name: string;
    brand?: string;
}

interface IMaterial {
    id: number;
    name: string;
    amount: number;
    color: string;
    type: IMaterialType;
};

export type { IMaterial, IMaterialType };
