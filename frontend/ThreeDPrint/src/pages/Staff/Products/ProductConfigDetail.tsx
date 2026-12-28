import { Link, useParams } from "react-router-dom";
import { ModelViewer } from "../../Product/ModelViewer";
import { getStaffProducts } from "../../../data/staffProducts";
import { materials } from "../../../data/materials";

export const ProductConfigDetail = () => {
    const { id } = useParams();
    const product = getStaffProducts().find((p) => p.id === Number(id));

    if (!product) return <p>Product not found. <Link to="/productsConf">Back to products</Link></p>;

    return (
        <section>
            <ModelViewer model={{ color: product.color, modelUrl: product.modelUrl, modelFormat: product.modelFormat }} />
            <h1>{product.name}</h1>
            <p>Total: {product.totalAmount ?? '—'} g</p>
            {product.materials ? (
                <ul>
                    {product.materials.map((m) => (
                        <li key={m.id}>
                            {m.amount} g {materials.find((x) => x.id === m.id)?.name ?? 'Unknown material'}
                        </li>
                    ))}
                </ul>
            ) : null}
        </section>
    );
}
