import { MessageCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

interface WhatsAppButtonProps {
  href?: string;
  message?: string;
  label?: string;
  variant?: 'primary' | 'dark' | 'outline' | 'peach';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

const VARIANT_MAP = {
  primary: 'bg-vermilion text-white hover:bg-[#950e17] shadow-sm',
  dark: 'bg-ink text-white hover:bg-[#2a2a2a]',
  outline: 'border border-ink/25 bg-transparent text-ink hover:bg-ink hover:text-white',
  peach: 'bg-peach text-ink hover:bg-peachLight',
};

const SIZE_MAP = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-sm gap-2.5',
};

export function WhatsAppButton({
  href,
  message = 'Namaste Khushi Digital Studio! I would like to enquire about wedding photography.',
  label = 'Enquire on WhatsApp',
  variant = 'primary',
  size = 'md',
  className,
  onClick,
}: WhatsAppButtonProps) {
  const finalHref = href || buildWhatsAppUrl(message);

  return (
    <a
      href={finalHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-all duration-300',
        VARIANT_MAP[variant],
        SIZE_MAP[size],
        className,
      )}
    >
      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
      <span>{label}</span>
    </a>
  );
}
