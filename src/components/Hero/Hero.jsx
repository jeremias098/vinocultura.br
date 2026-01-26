import { site } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/config/site";
import { buildWhatsAppLink } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/utils/links";
import "./Hero.css";

export default function Hero() {
  const waLink = buildWhatsAppLink(site.links.whatsappNumber, site.whatsapp.defaultMessage);

  return (
    <section id="top" className="hero">
      <div className="hero__bg">
        <picture className="hero__imageWrap" aria-hidden="true">
          <source media="(max-width: 980px)" srcSet="/images/hero/hero_mobile_1080x1350.webp" type="image/webp" />
          <source srcSet="/images/hero/hero_desktop_1920x1080.webp" type="image/webp" />
          <source media="(max-width: 980px)" srcSet="/images/hero/hero_mobile_1080x1350.jpg" type="image/jpeg" />
          <img className="hero__image" src="/images/hero/hero_desktop_1920x1080.jpg" alt={site.brand} />
        </picture>
        <div className="hero__overlay" aria-hidden="true" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">{site.content.hero.eyebrow}</p>
          <h1 className="hero__title">{site.content.hero.title}</h1>
          <p className="hero__subtitle">{site.content.hero.subtitle}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href={waLink} target="_blank" rel="noreferrer">
              Organize seu evento
            </a>
            <a className="btn btn--ghost" href={waLink} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </a>
            <a className="btn btn--link" href={site.links.ifoodUrl} target="_blank" rel="noreferrer">
              Comprar no iFood
            </a>
          </div>

          <div className="hero__badges" aria-label="Destaques">
            <div className="badge"><span className="badge__dot" /> Sofisticado, mas próximo</div>
            <div className="badge"><span className="badge__dot" /> Curadoria e experiência sensorial</div>
            <div className="badge"><span className="badge__dot" /> Eventos privados e agenda mensal</div>
          </div>
        </div>

        <div className="hero__side card" aria-label="Destaque Vinocultura">
          <p className="hero__sideTitle">Tinto y Tinta</p>
          <p className="hero__sideSub">Vinho, arte e gastronomia</p>
        </div>
      </div>
    </section>
  );
}
