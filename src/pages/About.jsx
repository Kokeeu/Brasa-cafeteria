import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about__hero">
        <h1 className="about__headline">Tostamos en la oscuridad porque el cafe no necesita luz para ser bueno.</h1>
      </div>
      <div className="about__content">
        <div className="about__col">
          <p className="about__body">BRASA comenzo en 2019 en un almacen reconvertido en el distrito norte de Estocolmo. El nombre viene del proceso mas antiguo del mundo del cafe: carbonizar el grano hasta que suene.</p>
          <p className="about__body">No hacemos blends. Cada lote es un solo origen,sin mezcla de partes. Esto significa que cada cafe tiene una historia visible en la taza.</p>
        </div>
        <div className="about__col">
          <p className="about__body">El proceso es simple: comprar grano verde de alta calidad, tostar con precision enourmo, vender antes de que se oxide. Sin capital de riesgo, sin expansion innecesaria, sin promesa de experiencia de terceros.</p>
          <p className="about__body">La paleta es simple. La tipografia es ajustada. El cafe es oscuro. El resto es tiempo y clima.</p>
        </div>
      </div>
      <div className="about__stats">
        <div className="about__stat"><span className="about__stat-num">2019</span><span className="about__stat-label">Fundada</span></div>
        <div className="about__stat"><span className="about__stat-num">34</span><span className="about__stat-label">Origenes</span></div>
        <div className="about__stat"><span className="about__stat-num">01</span><span className="about__stat-label">Tostadora</span></div>
        <div className="about__stat"><span className="about__stat-num">06</span><span className="about__stat-label">Ciudades de envio</span></div>
      </div>
    </section>
  );
}
export default About;