import { LinkedCard } from "../../../components/LinkedCard";
import type { IPrinter } from "../../../Interfaces/IPrinters";

export const PrinterCard = ({ printer }: {printer: IPrinter}) => {

    return (
            <LinkedCard to={`/printer/${printer.id}`}>
                <div className="card-art" style={{ color: 'blue' }} />
                <h3>{printer.name}</h3>
                <p><strong>{printer.type.name}</strong></p>
            </LinkedCard>
        );
}