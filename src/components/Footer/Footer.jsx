import { site } from "../../config/site";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">{site.brand}</p>
          <p className="footer__meta">{site.city} • Enoteca & Experiências</p>
        </div>

        <div className="footer__links">
          <a href={site.links.ifoodUrl} target="_blank" rel="noreferrer">iFood</a>
          <a href={site.links.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
