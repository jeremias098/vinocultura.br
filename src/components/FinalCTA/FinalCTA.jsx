import { site } from "../../config/site";
import { buildWhatsAppLink } from "../../utils/links";
import "./FinalCTA.css";

export default function FinalCTA() {
  // Añadimos un console.log para que veas en la consola (F12) qué está llegando
  console.log("Datos de site:", site);

  // Usamos el operador ?. para evitar que explote si algo no existe
  const whatsappNumber = site?.links?.whatsappNumber;
  const defaultMessage = site?.whatsapp?.defaultMessage || ""; 
  
  const waLink = (whatsappNumber && buildWhatsAppLink) 
    ? buildWhatsAppLink(whatsappNumber, defaultMessage) 
    : "#";

  return (
    <section className="section">
      <div className="container">
        <div className="final card">
          <div>
            {/* El ?. evita el error de "undefined" */}
            <h2 className="final__title">{site?.content?.finalCta?.title || "Contacto"}</h2>
            <p className="final__desc">{site?.content?.finalCta?.desc}</p>
          </div>

          <div className="final__actions">
            <a className="btn btn--primary" href={waLink} target="_blank" rel="noreferrer">
              Fale conosco no WhatsApp
            </a>
            <a className="btn btn--ghost" href={site?.links?.ifoodUrl || "#"} target="_blank" rel="noreferrer">
              Comprar vinho no iFood
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}