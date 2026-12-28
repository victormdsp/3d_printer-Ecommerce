import type { IPrinter } from "../Interfaces/IPrinters";

export const printers: IPrinter[] = [
    {
        id: 1,
        name: 'BambooLabMini',
        type: {
            id: 1,
            description: 'Bamboo Lab A1 mini',
            name: 'Bamboo Lab'
        }
    },
    {
        id: 2,
        name: 'CobraS3',
        type: {
            id: 2,
            description: 'Cobra S3 mini',
            name: 'Cobra'
        }
    },
    {
        id: 3,
        name: 'BambooLabMini2',
        type: {
            id: 1,
            description: 'Bamboo Lab A1 mini',
            name: 'Bamboo Lab'
        }
    }
]