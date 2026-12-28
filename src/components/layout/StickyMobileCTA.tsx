import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-ivory/95 px-3 py-2.5 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <a
          href={BUSINESS.contact.phoneHref}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 bg-white py-2.5 text-xs font-semibold text-ink"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call Studio</span>
        </a>
        <a
          href={buildWhatsAppUrl(
            'Namaste Khushi Digital Studio! I would like to check wedding photography availability.',
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-vermilion py-2.5 text-xs font-semibold text-white shadow-sm"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </div>
  );
}
