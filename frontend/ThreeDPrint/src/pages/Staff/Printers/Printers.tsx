import { useEffect, useState } from "react";
import type { IPrinter } from "../../../Interfaces/IPrinters";
import { SearchFilter } from "../../../components/SearchFilter";
import { PrinterCard } from "./PrinterCard";
import { printers as printerList } from "../../../data/printers";

export const Printers = () => {
    const [printers, setPrinters] = useState<IPrinter[]>([]);

    // Setting template data
    useEffect(() => {
        setPrinters(printerList);
    }, []);

    return (
        <section>
              <h1>Printers</h1>
              <SearchFilter apiFunction={() => {}}/>
              {printers.length ? (
                <div className="grid">
                  {printers.map((p) => <PrinterCard key={p.id} printer={p} />)}
                </div>
              ) : (
                <p>No printers found.</p>
              )}
            </section>
    );
}