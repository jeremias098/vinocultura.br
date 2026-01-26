import { site } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/config/site";
import { buildWhatsAppLink } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/utils/links";
import "./PrivateEvents.css";

export default function PrivateEvents() {
  const waLink = buildWhatsAppLink(site.links.whatsappNumber, site.whatsapp.defaultMessage);

  return (
    <section id="eventos" className="section">
      <div className="container">
        <div className="private card">
          <h2 className="sectionTitle">{site.content.privateEvents.title}</h2>
          <p className="sectionLead">{site.content.privateEvents.lead}</p>

          <ul className="private__list">
            <li>Curadoria de vinhos para o perfil do grupo</li>
            <li>Condução guiada (didática e sofisticada)</li>
            <li>Formato flexível: experiências sensoriais e harmonizações</li>
            
          </ul>

          <div className="private__actions">
            <a className="btn btn--primary" href={waLink} target="_blank" rel="noreferrer">
              Organizar evento no WhatsApp
            </a>
            <a className="btn btn--ghost" href={waLink} target="_blank" rel="noreferrer">
              Tirar dúvidas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}