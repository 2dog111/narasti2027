import { narastikrasnodarConfig, type SiteConfig } from '@/sites/narastikrasnodar/site.config';

const registry: Record<string, SiteConfig> = {
  narastikrasnodar: narastikrasnodarConfig,
};

const activeKey = import.meta.env.SITE_PROFILE || 'narastikrasnodar';
export const site: SiteConfig = registry[activeKey] ?? narastikrasnodarConfig;

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('tel:') || path.startsWith('#')) {
    return path;
  }
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function tgUrl(text?: string): string {
  const base = `https://t.me/${site.tgHandle}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function waUrl(text?: string): string {
  const base = `https://wa.me/${site.waNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
