import { site } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/config/site";
import { buildWhatsAppLink } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/utils/links";
import "./Experiences.css";

const items = [
  {
    title: "Masterclass de Vinhos",
    desc:
      "Aulas guiadas para aprender sobre vinhos de forma clara, prática e envolvente — ideal para quem quer começar sem complicação.",
    image: {
      webp: "/images/ofertas/ofertas_square_1080x1080.webp",
      jpg: "/images/ofertas/ofertas_square_1080x1080.jpg"
    }
  },
  {
    title: "Degustações Guiadas",
    desc:
      "Experiências sensoriais conduzidas, com curadoria especial e histórias por trás de cada vinho.",
    image: {
      webp: "/images/eventos/eventos_square_1080x1080.webp",
      jpg: "/images/eventos/eventos_square_1080x1080.jpg"
    }
  },
  {
    title: "Eventos Especiais",
    desc:
      "Encontros exclusivos como o Tinto y Tinta, unindo vinho, arte e gastronomia em um formato memorável.",
    image: {
      webp: "/images/eventos/eventos_desktop_1200x675.webp",
      jpg: "/images/eventos/eventos_desktop_1200x675.jpg"
    }
  }
];

export default function Experiences() {
  const waLink = buildWhatsAppLink(site.links.whatsappNumber, site.whatsapp.defaultMessage);

  return (
    <section id="experiencias" className="section">
      <div className="container">
        <h2 className="sectionTitle">{site.content.experiences.title}</h2>
        <p className="sectionLead">{site.content.experiences.lead}</p>

        <div className="expGrid">
          {items.map((it) => (
            <article key={it.title} className="expCard card">
              <div className="expCard__media" aria-hidden="true">
                <picture>
                  <source srcSet={it.image.webp} type="image/webp" />
                  <img className="expCard__img" src={it.image.jpg} alt="" loading="lazy" />
                </picture>
              </div>

              <h3 className="expCard__title">{it.title}</h3>
              <p className="expCard__desc">{it.desc}</p>
              <a className="expCard__cta" href={waLink} target="_blank" rel="noreferrer">
                Quero participar →
              </a>
            </article>
          ))}
        </div>

        <div className="expCTA card">
          <div>
            <p className="expCTA__title">Quer uma recomendação rápida?</p>
            <p className="expCTA__desc">
              Fale conosco no WhatsApp e indique se você quer masterclass, degustação ou evento privado.
            </p>
          </div>
          <a className="btn btn--primary" href={waLink} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}