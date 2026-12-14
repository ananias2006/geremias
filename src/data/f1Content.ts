import type { ServiceCategory, ServiceItem } from '../utils/f1Logic';

export interface HeroSlide {
  id: string;
  indexLabel: string;
  eyebrow: string;
  headlineTop: string;
  headlineHighlight: string;
  description: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  mediaAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'fachada-f1',
    indexLabel: '01',
    eyebrow: 'F1 AUTO CENTER · Ibaiti e Região',
    headlineTop: 'SEU CARRO SEMPRE EM',
    headlineHighlight: 'BOAS MÃOS.',
    description:
      'Manutenção automotiva, segurança e desempenho para você dirigir com tranquilidade.',
    mediaType: 'video',
    mediaSrc:
      '/assets/aistudio/Day_to_morning_clouds_transition_efeab9a1_39c7971e.mp4',
    posterSrc: '/assets/images/f1-night-poster.jpg',
    mediaAlt: 'Fachada iluminada da F1 AUTO CENTER em Ibaiti com transição dia e noite',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todos os Serviços' },
  { id: 'mecanica', label: 'Mecânica & Motor' },
  { id: 'rodagem', label: 'Pneus & Rodagem' },
  { id: 'climatizacao', label: 'Climatização & Gerais' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'manutencao-automotiva',
    number: '01',
    title: 'MANUTENÇÃO AUTOMOTIVA',
    stripLabel: 'Manutenção automotiva',
    description:
      'Cuidados e manutenção para manter seu veículo em boas condições de funcionamento.',
    category: 'mecanica',
    image: '/src/assets/images/f1_workshop_about_1797272403192.jpg',
    imageAlt: 'Oficina moderna da F1 AUTO CENTER realizando manutenção automotiva',
    visualType: 'photo',
    featured: true,
  },
  {
    id: 'freios',
    number: '02',
    title: 'FREIOS',
    stripLabel: 'Freios',
    description:
      'Serviços relacionados ao sistema de freios, fundamentais para a segurança do veículo.',
    category: 'rodagem',
    image: '/src/assets/images/f1_service_brakes_1797272403884.jpg',
    imageAlt: 'Disco ventilado e pinça de freio vermelha de alta performance',
    visualType: 'photo',
  },
  {
    id: 'troca-de-oleo',
    number: '03',
    title: 'TROCA DE ÓLEO',
    stripLabel: 'Troca de óleo',
    description:
      'Manutenção preventiva para ajudar a proteger o motor e preservar seu funcionamento.',
    category: 'mecanica',
    image: '/src/assets/images/f1_service_oil_1797272404362.jpg',
    imageAlt: 'Troca de óleo sintético em motor automotivo',
    visualType: 'photo',
  },
  {
    id: 'pneus',
    number: '04',
    title: 'PNEUS',
    stripLabel: 'Pneus',
    description:
      'Soluções em pneus para mais segurança e estabilidade na estrada.',
    category: 'rodagem',
    image: '/src/assets/images/f1_service_tires_1797272404432.jpg',
    imageAlt: 'Pneu esportivo de alta aderência e roda de liga leve',
    visualType: 'photo',
  },
  {
    id: 'alinhamento-balanceamento',
    number: '05',
    title: 'ALINHAMENTO E BALANCEAMENTO',
    stripLabel: 'Alinhamento e balanceamento',
    description:
      'Mais estabilidade, dirigibilidade e conforto durante a condução.',
    category: 'rodagem',
    image: '/src/assets/images/f1_service_alignment_1797272404757.jpg',
    imageAlt: 'Sistema de alinhamento a laser e balanceamento de precisão',
    visualType: 'photo',
  },
  {
    id: 'ar-condicionado',
    number: '06',
    title: 'AR-CONDICIONADO',
    stripLabel: 'Ar-condicionado',
    description:
      'Serviços para cuidar do sistema de climatização do seu veículo.',
    category: 'climatizacao',
    imageAlt: 'Sistema de climatização e ar-condicionado automotivo',
    visualType: 'climate-turbine',
  },
  {
    id: 'servicos-gerais',
    number: '07',
    title: 'SERVIÇOS GERAIS',
    stripLabel: 'Serviços gerais',
    description:
      'Conte com a F1 AUTO CENTER para outras necessidades de manutenção automotiva.',
    category: 'climatizacao',
    image: '/assets/images/f1-night-poster.jpg',
    imageAlt: 'Estrutura completa da F1 AUTO CENTER com três boxes de atendimento',
    visualType: 'photo',
  },
];

export interface PillarItem {
  number: string;
  title: string;
  detail: string;
  iconKey: 'services' | 'location' | 'all-in-one' | 'safety';
}

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Variedade de serviços automotivos.',
    detail:
      'Soluções da manutenção preventiva à rodagem, cobrindo as principais necessidades do seu carro.',
    iconKey: 'services',
  },
  {
    number: '02',
    title: 'Atendimento em Ibaiti e região.',
    detail:
      'Localização estratégica na Avenida Alice Pereira Goulart para receber motoristas de toda a região.',
    iconKey: 'location',
  },
  {
    number: '03',
    title: 'Praticidade em encontrar diferentes soluções em um só lugar.',
    detail:
      'Resolva freios, óleo, pneus, alinhamento, ar-condicionado e serviços gerais sem deslocamentos.',
    iconKey: 'all-in-one',
  },
  {
    number: '04',
    title: 'Compromisso com o cuidado e a segurança do seu veículo.',
    detail:
      'Atenção dedicada em cada etapa para você voltar à estrada com mais tranquilidade.',
    iconKey: 'safety',
  },
];

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#localizacao', label: 'Localização' },
];

export const COMPANY_INFO = {
  name: 'F1 AUTO CENTER',
  tagline: 'Seu carro sempre em boas mãos.',
  address: 'Avenida Alice Pereira Goulart, Ibaiti – Paraná',
  shortLocation: 'Ibaiti – PR',
  serviceArea: 'Ibaiti e toda a região',
};
