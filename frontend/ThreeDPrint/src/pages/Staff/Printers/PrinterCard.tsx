import { LinkedCard } from "../../../components/LinkedCard";
import type { IPrinter } from "../../../Interfaces/IPrinters";

export const PrinterCard = ({id, name, type}: IPrinter) => {

    return (
            <LinkedCard to={`/printer/${id}`}>
                <div className="card-art" style={{ color: 'blue' }} />
                <h3>{name}</h3>
                <p><strong>{type.name}</strong></p>
            </LinkedCard>
        );
}