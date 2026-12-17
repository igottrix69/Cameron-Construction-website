import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { site } from '@/lib/data/site';
import { cn } from '@/lib/utils';

const iconMap = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
} as const;

export function SocialIcons({
  className,
  itemClassName,
  size = 18,
}: {
  className?: string;
  itemClassName?: string;
  size?: number;
}) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {site.social.map((s) => {
        const Icon = iconMap[s.icon as keyof typeof iconMap];
        return (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300',
                itemClassName,
              )}
            >
              <Icon style={{ width: size, height: size }} aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
