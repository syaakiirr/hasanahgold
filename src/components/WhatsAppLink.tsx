import type { AnchorHTMLAttributes } from 'react';
import { whatsappUrl } from '../data/business';
import { useLanguage } from '../contexts/LanguageContext';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> & { subject?: string; code?: string };

export default function WhatsAppLink({ subject, code, className = 'button', children, ...props }: Props) {
  const { lang, tr } = useLanguage();
  return (
    <a {...props} className={className} href={whatsappUrl(subject, code, lang)} target="_blank" rel="noopener noreferrer">
      {children ?? tr('Tanya di WhatsApp', 'Enquire on WhatsApp')}
    </a>
  );
}
