import { site } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/config/site";
import "./About.css";

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container about">
        <div>
          <h2 className="sectionTitle">{site.content.about.title}</h2>
          <p className="sectionLead">{site.content.about.lead}</p>
        </div>

        <div 
          className="about__stats card"
          style={{
            backgroundImage: 'url(/images/about/About.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="stat">
            <p className="stat__value">Desde 03/2025</p>
            <p className="stat__label">Em funcionamento</p>
          </div>
          <div className="stat">
            <p className="stat__value">Experiências</p>
            <p className="stat__label">Catas • Masterclass • Eventos</p>
          </div>
          <div className="stat">
            <p className="stat__value">Curadoria</p>
            <p className="stat__label">Vinhos do mundo</p>
          </div>
        </div>
      </div>
    </section>
  );
}