import { useEffect, useState } from "react";
import api from "./services/api";

function Mobs() {
    const [mobs, setMobs] = useState([]);
    // Corregido: inicializar como true (booleano)
    const [loading, setLoading] = useState(true); 

    useEffect(() => {
        const obtenerMobs = async () => {
            try {
                const response = await api.get("entities.json");
                // Asegúrate de que la respuesta sea un array
                setMobs(response.data);
            } catch (error) {
                console.error("Error al obtener mobs:", error);
            } finally {
                setLoading(false);
            }
        };
        obtenerMobs();
    }, []);

    if (loading) return <p>Cargando entidades de Minecraft...</p>;

    return (
        <div className="Content">
            <main className="Main">
                <header>
                    <h1>Entidades del Juego</h1>
                </header>
                <div className="Tarjet">
                    {
                        mobs.map((mob) => (
                            <article key={mob.type}>
                                <h2>ID: {mob.type}</h2>
                                <img src={`/entities/${mob.type}.png`} alt="" />
                                <p><strong>Nombre:</strong> {mob.name}</p>
                                <p><strong>Tipo:</strong> {mob.text_type}</p>
                            </article>
                        ))}
                </div>
            </main>
        </div>
    );
}

export default Mobs;