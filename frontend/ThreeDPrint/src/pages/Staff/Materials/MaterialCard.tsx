import { LinkedCard } from "../../../components/LinkedCard";
import type { IMaterial } from "../../../Interfaces/IMaterials";

export const MaterialCard = ({ material }: { material: IMaterial }) => {
    const { id, name, amount, color, type } = material;

    return (
            <LinkedCard to={`/materials/${id}`}>
                <div className="card-art" style={{ color: color }} />
                <h3>{name}</h3>
                <p><strong>{type.name}{type.brand ? ` – ${type.brand}` : ''}</strong></p>
                <p>{amount} g in stock</p>
            </LinkedCard>
        );
}
