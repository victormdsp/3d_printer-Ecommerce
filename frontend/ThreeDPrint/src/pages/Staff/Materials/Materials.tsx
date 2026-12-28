import { useEffect, useState } from "react";
import type { IMaterial } from "../../../Interfaces/IMaterials";
import { SearchFilter } from "../../../components/SearchFilter";
import { MaterialCard } from "./MaterialCard";
import { materials as materialList } from "../../../data/materials";

export const Materials = () => {
    const [materials, setMaterials] = useState<IMaterial[]>([]);

    // Setting template data
    useEffect(() => {
        setMaterials(materialList);
    }, []);

    return (
        <section>
              <h1>Materials</h1>
              <SearchFilter apiFunction={() => {}}/>
              {materials.length ? (
                <div className="grid">
                  {materials.map((material) => <MaterialCard key={material.id} material={material} />)}
                </div>
              ) : (
                <p>No materials found.</p>
              )}
            </section>
    );
}
