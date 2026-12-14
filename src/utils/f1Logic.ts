export const WHATSAPP_NUMBER = '5544991349171';
export const WHATSAPP_DISPLAY = '(44) 99134-9171';
export const MAPS_SHORT_URL = 'https://maps.app.goo.gl/5Z3B2dqDgAKLBf3G7';
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Avenida+Alice+Pereira+Goulart,+Ibaiti,+Parana,+Brasil&t=&z=16&ie=UTF8&iwloc=&output=embed';

export type ServiceCategory = 'all' | 'mecanica' | 'rodagem' | 'climatizacao';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  stripLabel: string;
  description: string;
  category: Exclude<ServiceCategory, 'all'>;
  image?: string;
  imageAlt: string;
  visualType: 'photo' | 'climate-turbine';
  featured?: boolean;
}

export function buildWhatsAppUrl(serviceName?: string): string {
  const baseMessage = serviceName
    ? `Olá! Gostaria de solicitar um orçamento na F1 AUTO CENTER para o serviço: ${serviceName}.`
    : 'Olá! Gostaria de solicitar um orçamento na F1 AUTO CENTER em Ibaiti.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMessage)}`;
}

export function resolveSlideIndex(
  currentIndex: number,
  delta: number,
  totalSlides: number
): number {
  if (totalSlides <= 0) return 0;
  const normalized = (currentIndex + delta) % totalSlides;
  return normalized < 0 ? normalized + totalSlides : normalized;
}

export function evaluateSwipeGesture(
  dragDeltaX: number,
  velocityX: number = 0,
  thresholdPx: number = 48
): -1 | 0 | 1 {
  const effectiveMovement = dragDeltaX + velocityX * 120;
  if (effectiveMovement <= -thresholdPx) {
    return 1; // Swipe left -> next slide
  }
  if (effectiveMovement >= thresholdPx) {
    return -1; // Swipe right -> previous slide
  }
  return 0;
}

export function filterServicesByCategory(
  services: readonly ServiceItem[],
  category: ServiceCategory
): ServiceItem[] {
  if (category === 'all') {
    return [...services];
  }
  return services.filter((service) => service.category === category);
}
