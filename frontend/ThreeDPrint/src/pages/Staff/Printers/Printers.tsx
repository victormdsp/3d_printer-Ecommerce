import { useEffect, useState } from "react";
import type { IPrinter } from "../../../Interfaces/IPrinters";
import { SearchFilter } from "../../../components/SearchFilter";
import { PrinterCard } from "./PrinterCard";

export const Printers = () => {
    const [printers, setPrinters] = useState<IPrinter[]>([]);

    return (
        <section>
              <h1>Printers</h1>
              <SearchFilter apiFunction={() => {}}/>
              {printers.length ? (
                <div className="grid">
                  {printers.map((p) => <PrinterCard key={p.id} id={p.id} name={p.name} type={p.type} />)}
                </div>
              ) : (
                <p>No printers found.</p>
              )}
            </section>
    );
}