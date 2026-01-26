import { site } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/config/site";
import { buildWhatsAppLink } from "/Users/jere9/Desktop/VINO_CULTURA/vinocultura/src/utils/links";
import "./FloatingWhatsApp.css";

export default function FloatingWhatsApp() {
  const waLink = buildWhatsAppLink(
    site.links.whatsappNumber,
    site.whatsapp.defaultMessage
  );

  return (
    <a
      href={waLink}
      className="floatWA"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        className="waIcon"
      />
    </a>
  );
}
