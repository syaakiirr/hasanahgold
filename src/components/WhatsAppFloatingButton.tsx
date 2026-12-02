import { MessageCircle } from 'lucide-react';
import WhatsAppLink from './WhatsAppLink';
import { useLanguage } from '../contexts/LanguageContext';

export default function WhatsAppFloatingButton() {
  const { tr } = useLanguage();
  return (
    <WhatsAppLink className="floating-whatsapp" aria-label={tr('Hubungi Hasanah Gold melalui WhatsApp', 'Contact Hasanah Gold on WhatsApp')}>
      <MessageCircle size={22} aria-hidden="true" />
      <span>WhatsApp</span>
    </WhatsAppLink>
  );
}
