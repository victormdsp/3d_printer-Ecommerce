import type { IMaterial, IMaterialType } from "../Interfaces/IMaterials";

const pla: IMaterialType = { id: 1, name: 'PLA', brand: 'Bambu Lab' };
const petg: IMaterialType = { id: 2, name: 'PETG', brand: 'Prusament' };
const resin: IMaterialType = { id: 3, name: 'Resin' };

export const materials: IMaterial[] = [
    {
        id: 1,
        name: 'PLA Matte Teal',
        amount: 750,
        color: '#1f9d8a',
        type: pla
    },
    {
        id: 2,
        name: 'PLA Basic Blue',
        amount: 1000,
        color: '#3454d1',
        type: pla
    },
    {
        id: 3,
        name: 'PETG Translucent Orange',
        amount: 500,
        color: '#e8663d',
        type: petg
    },
    {
        id: 4,
        name: 'PETG Solid Purple',
        amount: 820,
        color: '#6b4fbb',
        type: petg
    },
    {
        id: 5,
        name: 'Standard Resin',
        amount: 1000,
        color: '#27313f',
        type: resin
    },
    {
        id: 6,
        name: 'PLA Silk Yellow',
        amount: 400,
        color: '#d9a400',
        type: pla
    }
]

export const PLA_WHITE = { material: 'PLA White', color: '#ffffff' };
