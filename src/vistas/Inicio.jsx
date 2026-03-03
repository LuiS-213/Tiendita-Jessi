import "./inicio.css"
function Inicio() {
  return (
    <div className="inicio">
      
      

     
      <h1>MINECRAFT</h1>
      <p>"Explora, construye, sueña… este mundo es tuyo."</p>

   
      <div className="cards">

        <div className="card">
          <h2>Aventura</h2>
          <p>Descubre mundos infinitos y enfréntate a desafíos únicos.</p>
        </div>

        <div className="card">
          <h2>Construcción</h2>
          <p>Deja volar tu creatividad con bloques y diseños ilimitados.</p>
        </div>

        <div className="card">
          <h2>Supervivencia</h2>
          <p>Reúne recursos, fabrica herramientas y sobrevive a la noche.</p>
        </div>
        
      </div>
    </div>
  );
}

export default Inicio;