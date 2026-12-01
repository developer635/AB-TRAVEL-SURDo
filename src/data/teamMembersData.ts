import { Language } from '../types';

export interface TeamMember {
  id: string;
  name: string;
  role: Record<Language, string>;
  experience: Record<Language, string>;
  image: string;
}

export const defaultTeamMembers: TeamMember[] = [
  {
    id: 'dilnoza-rahimova',
    name: 'Dilnoza Rahimova',
    role: { uz: 'Bosh surdo-tarjimon & Loyiha rahbari', ru: 'Главный сурдопереводчик и руководитель проекта', en: 'Lead sign interpreter and project manager' },
    experience: { uz: '12 yillik tajriba', ru: '12 лет опыта', en: '12 years of experience' },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bobur-usmonov',
    name: 'Bobur Usmonov',
    role: { uz: 'Tarixiy obidalar bo‘yicha surdo-gid', ru: 'Сурдопереводчик по историческим памятникам', en: 'Sign guide for historical sites' },
    experience: { uz: '8 yillik tajriba (Xorazm)', ru: '8 лет опыта (Хорезм)', en: '8 years of experience (Khorezm)' },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'shahnoza-alimova',
    name: 'Shahnoza Alimova',
    role: { uz: 'Inklyuziv logistika va xavfsizlik koordinatori', ru: 'Координатор инклюзивной логистики и безопасности', en: 'Inclusive logistics and safety coordinator' },
    experience: { uz: '7 yillik tajriba', ru: '7 лет опыта', en: '7 years of experience' },
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'farhod-karimov',
    name: 'Farhod Karimov',
    role: { uz: 'To‘siqsiz transport va transferlar boshlig‘i', ru: 'Руководитель безбарьерного транспорта и трансферов', en: 'Accessible transport and transfers lead' },
    experience: { uz: '10 yillik tajriba', ru: '10 лет опыта', en: '10 years of experience' },
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
];
