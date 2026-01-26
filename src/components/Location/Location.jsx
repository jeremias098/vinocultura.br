// ✅ CAMBIO 1: Usa rutas relativas (ajusta los puntos según tu carpeta)
import { site } from "../../config/site"; 
import "./Location.css";

export default function Location() {
  return (
    <section id="local" className="section">
      <div className="container location">
        <div>
          {/* ✅ CAMBIO 2: Usamos "?" para que si falta un dato, la web no explote */}
          <h2 className="sectionTitle">{site?.content?.location?.title || "Ubicación"}</h2>
          <p className="sectionLead">{site?.content?.location?.lead}</p>

          <div className="location__meta">
            <div className="metaRow">
              <span className="metaKey">Cidade</span>
              <span className="metaVal">Florianópolis — SC</span>
            </div>
            <div className="metaRow">
              <span className="metaKey">Atendimento</span>
              <span className="metaVal">Local + iFood</span>
            </div>
          </div>
        </div>

        <div className="location__map card" aria-label="Mapa">
          {/* ✅ CAMBIO 3: URL de Google Maps corregida (ejemplo) */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.957545362544!2d-48.5480!3d-27.5948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDM1JzQwLjgiUyA0OMKwMzInNTIuOCJX!5e0!3m2!1ses!2sbr!4v1600000000000!5m2!1ses!2sbr" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }}
            allowFullScreen="" 
            loading="lazy">
          </iframe>
        </div>
      </div>
    </section>
  );
}