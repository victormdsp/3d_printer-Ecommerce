import type { IPrinter } from "../../../Interfaces/IPrinters";

export const PrinterDetail = (printer: IPrinter) => {

    return (
        <section>
            <h1>{printer.name}</h1>
        </section>
    );
}
