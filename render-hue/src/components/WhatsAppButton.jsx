import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_URL = 'https://wa.me/923187397043';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
