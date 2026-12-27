interface IPrinterType {
    id: number;
    description: string;
    name: string;
}

interface IPrinter {
    id: number;
    name: string;
    type: IPrinterType;
};

export type { IPrinter, IPrinterType };