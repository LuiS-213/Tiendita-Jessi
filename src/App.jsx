import { useState } from "react"
import "./App.css"
import Estructuras from "./vistas/Estructuras"
import Biomas from "./vistas/Biomas"
import Inicio from "./vistas/Inicio"
import Mobs from "./vistas/Mobs"
import encabezado from "./vistas/encabezado"


function App() {
  const [vista, setVista] = useState("Inicio")

  return (
    
    <div className="layout">

      <div className="Pestañas">
        <h2>Minecraft</h2>

        <button onClick={() => setVista("Inicio")}>Inicio</button>
        <button onClick={() => setVista(" Mobs")}>Mobs</button>
        <button onClick={() => setVista("Biomas")}>Biomas</button>
        <button onClick={() => setVista("Estructuras")}> Estructuras</button>
      
      </div>
 
      <div className="contenido">
      

        {vista === "Inicio" && <Inicio />}
        {vista === "Mobs" && <Mobs />}
        {vista === "Biomas" && <Biomas />}
        {vista === "Estructuras" && <Estructuras />}

       
      </div>
    </div>
  )
}

export default App