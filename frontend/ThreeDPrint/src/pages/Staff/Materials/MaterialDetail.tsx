import { useParams } from "react-router-dom";

export const MaterialDetail = () => {
    const { id } = useParams();

    return (
        <section>
            <h1>Material {id}</h1>
        </section>
    );
}
