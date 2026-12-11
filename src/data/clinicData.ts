export type PetType = 'Perro' | 'Gato' | 'Exótico' | 'Animal de granja';

export interface TrustPillar {
  id: string;
  icon: string;
  title: string;
  description: string;
  variant: 'accent' | 'primary';
}

export interface ClinicService {
  id: string;
  icon: string;
  title: string;
  description: string;
  whatsappText: string;
  isUrgent?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  alt: string;
  story: string;
}

export interface TestimonialItem {
  id: string;
  initial: string;
  author: string;
  neighborhood: string;
  quote: string;
}

export const CLINIC_CONTACT = {
  name: 'Clínica Veterinaria Sanimal',
  locationShort: 'Chía, Cundinamarca',
  locationFull: 'Chía, Cundinamarca, Colombia',
  address: 'Calle 8 # 5-21 (Barrio El Campín, cerca del Colegio Nacional Diversificado), Chía, Cundinamarca, Colombia.',
  addressShort: 'Calle 8 # 5-21, Barrio El Campín',
  whatsappNumber: '573144939225',
  whatsappDisplay: '+57 314 4939225',
  landlineHref: 'tel:6018630237',
  landlineDisplay: '(601) 863 0237',
  email: 'clinicaveterinariasanimal@gmail.com',
  hoursRegular: 'Lunes a Sábado: 8:00 AM a 6:00 PM',
  hoursUrgency: 'Solo Urgencias: Nocturno, Domingos y Festivos (con llamada previa).',
  facebookUrl: 'https://www.facebook.com',
  instagramUrl: 'https://www.instagram.com',
} as const;

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrBL2x1h50K7iFwao1qem0ZU3KzHUY8V_0bv04Ml-rpumgXxu6yamJDbxMDqJa3oYMDfPpCFTfna76ge0xftHTXj_Wef08wgX_kT-k3X33THcoAXUno366PDBOPGzSIEWteeZOIXNDTeOsmzjmY-1XhznrFkOoDonHCfSgWIzSs8z9Xsc5oEkzl77lLwfdqxaVFDpcnEPY7Rd7gJhrwb25OzBIMqktgOjCDH0FjZPdAPzq3z5fO7',
  alt: 'Médico veterinario de Clínica Sanimal sonriendo junto a un perro feliz y un gato tranquilo',
};

export const ABOUT_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrCNd9HsuyFI2RucoZ_rh7k0VdTNVDiVpSCVfhWixvlkB9xrzcbkKc7Wf9DBuF0xLD92_iPJqhWLZKNGZYeqH7ctXOE8gF6OpaQ9u3NkvZrylwSunY5dQH0oqs1yJeBnK6zpssU_bjqT7ZciHMdpIH3mHojZarKAXq-qGfw8Z__jrAY5HwpshkZ7V6yne_e0p9zyvVxUJYN9NPzBc0FJ7_yJhfDqXRnp2C5W0VxQTX6AC-4fvEY77Wj0aBI',
  alt: 'Equipo médico veterinario de Sanimal atendiendo con delicadeza a una mascota en un consultorio luminoso',
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'urgencias',
    icon: 'emergency',
    title: 'Urgencias 24 Horas',
    description: 'Nocturno, domingos y festivos con llamada previa para atención inmediata.',
    variant: 'accent',
  },
  {
    id: 'especies',
    icon: 'pets',
    title: 'Todas las Especies',
    description: 'Perros, gatos, especies exóticas y animales de granja en un solo lugar.',
    variant: 'primary',
  },
  {
    id: 'hospitalizacion',
    icon: 'local_hospital',
    title: 'Hospitalización 24/7',
    description: 'Observación y acompañamiento médico permanente en su recuperación.',
    variant: 'primary',
  },
  {
    id: 'etica',
    icon: 'favorite',
    title: 'Ética y Vocación',
    description: 'Medicina transparente con precios al alcance de toda la comunidad.',
    variant: 'accent',
  },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'consulta-general',
    icon: 'stethoscope',
    title: 'Consulta General',
    description: 'Atención médico veterinaria para mascotas convencionales, exóticas y animales de granja.',
    whatsappText: 'Hola Sanimal, quiero consultar por Consulta General.',
  },
  {
    id: 'cirugia-especializada',
    icon: 'surgical',
    title: 'Cirugía Especializada',
    description: 'Cirugía de tejidos, profilaxis dental, ortopedia y procedimientos quirúrgicos integrales.',
    whatsappText: 'Hola Sanimal, quiero consultar por Cirugía Especializada.',
  },
  {
    id: 'hospitalizacion-24h',
    icon: 'monitor_heart',
    title: 'Hospitalización 24 Horas',
    description: 'Observación y acompañamiento permanente para una rápida y completa recuperación.',
    whatsappText: 'Hola Sanimal, quiero consultar por Hospitalización 24 Horas.',
  },
  {
    id: 'planes-preventivos',
    icon: 'vaccines',
    title: 'Planes Médicos Preventivos',
    description: 'Planes sanitarios, vacunación, alimentación y cuidados generales.',
    whatsappText: 'Hola Sanimal, quiero consultar por Planes Médicos Preventivos.',
  },
  {
    id: 'urgencias-24h',
    icon: 'medical_services',
    title: 'Urgencias 24 Horas',
    description: 'Atención inmediata ante cualquier emergencia (horario nocturno, domingos y festivos con llamada previa).',
    whatsappText: 'URGENCIA Sanimal, necesito atención inmediata.',
    isUrgent: true,
  },
  {
    id: 'belleza-pet-shop',
    icon: 'content_cut',
    title: 'Belleza de Mascotas & Pet Shop',
    description: 'Baño y arreglo de perros y gatos al gusto de sus propietarios.',
    whatsappText: 'Hola Sanimal, quiero consultar por Belleza de Mascotas & Pet Shop.',
  },
  {
    id: 'guarderia',
    icon: 'home_health',
    title: 'Guardería Canina y Felina',
    description: 'Estadía por días, semanas o meses con acompañamiento veterinario permanente.',
    whatsappText: 'Hola Sanimal, quiero consultar por Guardería Canina y Felina.',
  },
  {
    id: 'adiestramiento-paseador',
    icon: 'directions_walk',
    title: 'Adiestramiento y Paseador Canino',
    description: 'Enseñanza de obediencia básica y servicio profesional de paseador.',
    whatsappText: 'Hola Sanimal, quiero consultar por Adiestramiento y Paseador Canino.',
  },
];

export const CLINIC_VALUES: string[] = [
  'Lineamientos éticos y medicina basada en evidencia',
  'Precios justos al alcance de las familias de Chía',
  'Trato amoroso y consultorios libres de afán',
  'Acompañamiento cercano en cada recuperación',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'consulta-felina',
    title: 'Consulta Felina Sin Estrés',
    category: 'Felinos',
    imageUrl: '/assets/aistudio/566e99_59ab75b2b9724bf4afa8ba5992e61a3b_mv2_c9548ebb.jpg',
    alt: 'Gatito gris y blanco tranquilo y protegido en brazos durante su visita en Clínica Sanimal',
    story: 'Manejo suave y espacios calmados diseñados para reducir la ansiedad durante cada visita felina.',
  },
  {
    id: 'cocker-negro-spa',
    title: 'Spa y Belleza Canina',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_3819a06cfb954df9920eb6b6f5db8ea3_mv2_66f5e649.jpg',
    alt: 'Cocker Spaniel negro recién bañado con pañoleta rosada y moños en Clínica Sanimal',
    story: 'Baño, cepillado y arreglo personalizado con productos suaves para cuidar la piel y el brillo del pelaje.',
  },
  {
    id: 'cachorro-primer-bano',
    title: 'Primer Baño y Arreglo',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_b04213c4302840efa98d73da925f9cc1_mv2_df344e3a.jpg',
    alt: 'Cachorro negro con pañoleta roja de huellitas y moños rojos tras su baño en Sanimal',
    story: 'Acompañamos con paciencia y cariño el primer baño de los cachorros para que disfruten cada visita.',
  },
  {
    id: 'control-cachorro-golden',
    title: 'Primer Control Preventivo',
    category: 'Caninos',
    imageUrl: '/assets/aistudio/566e99_b3817e18cdf340d099126b937a2924a7_mv2_80327253.jpg',
    alt: 'Cachorro Golden Retriever en mesa de consulta preventiva en Clínica Veterinaria Sanimal',
    story: 'Esquemas completos de vacunación, desparasitación y orientación nutricional para cachorros.',
  },
  {
    id: 'amigos-guarderia',
    title: 'Compañeros de Guardería',
    category: 'Guardería',
    imageUrl: '/assets/aistudio/566e99_243ca03832f8467a9e3f7402cdf93504_mv2_11f21abc.jpg',
    alt: 'Schnauzer con pañoleta rosada y perro gris peludo descansando juntos en la guardería de Sanimal',
    story: 'Estadía cómoda, socialización cuidada y acompañamiento veterinario permanente mientras viajas.',
  },
  {
    id: 'boyero-berna',
    title: 'Baño para Razas Grandes',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_9c577893aedf4925aec509063b6e217c_mv2_619f8e9e.jpg',
    alt: 'Boyero de Berna recién bañado y cepillado con pañoleta roja en Clínica Sanimal',
    story: 'Deslanado y cuidado especializado de manto doble para perros de razas grandes y medianas.',
  },
  {
    id: 'husky-sanimal',
    title: 'Cuidado de Pelaje Husky',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_317ddd1be6204b5f8f78f092de30ccb9_mv2_88e4690e.jpg',
    alt: 'Husky siberiano feliz con pañoleta morada en la entrada de Clínica Veterinaria Sanimal',
    story: 'Baño profundo, secado controlado y cepillado profesional para mantener su pelaje sano y fresco.',
  },
  {
    id: 'labrador-senior',
    title: 'Cuidado y Cariño Senior',
    category: 'Caninos',
    imageUrl: '/assets/aistudio/566e99_748324326e6a400485e7cf61feb78464_mv2_0e4de7dd.jpg',
    alt: 'Labrador negro senior con pañoleta rosada y moños en Clínica Veterinaria Sanimal',
    story: 'Controles geriátricos, baño suave y atención dedicada para consentir a nuestros pacientes mayores.',
  },
  {
    id: 'schnauzer-pañoleta-roja',
    title: 'Corte y Arreglo Schnauzer',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_91e35b76828d493091194debacb86936_mv2_a58dde64.jpg',
    alt: 'Schnauzer recién peluqueado con pañoleta roja de lunares en Clínica Sanimal',
    story: 'Estética canina al gusto de cada familia respetando el confort y las características de cada raza.',
  },
  {
    id: 'cocker-dorado',
    title: 'Peluquería Canina Integral',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_8b4f96a16148463099aeacef438ecc07_mv2_e31ffad3.jpg',
    alt: 'Cocker Spaniel dorado con pañoleta fucsia de huellitas después de su baño en Sanimal',
    story: 'Limpieza de oídos, corte de uñas, baño cosmético o medicado y un acabado impecable.',
  },
  {
    id: 'shih-tzu-descanso',
    title: 'Cuidado de Manto Largo',
    category: 'Guardería',
    imageUrl: '/assets/aistudio/566e99_f8f5ad98c9634c499b68c87569997ed8_mv2_a3bf4032.jpg',
    alt: 'Shih Tzu crema descansando plácidamente sobre el sillón de Clínica Sanimal',
    story: 'Espacios tranquilos y cepillado delicado para que los pacientes de pelo largo estén siempre cómodos.',
  },
  {
    id: 'terrier-abrigo',
    title: 'Descanso en Guardería',
    category: 'Guardería',
    imageUrl: '/assets/aistudio/566e99_5428b2895e2c4e768b98ea7e47497b62_mv2_55b17935.jpg',
    alt: 'Perrito pequeño abrigado descansando tranquilo durante su estadía en Sanimal',
    story: 'Supervisión constante y descanso cálido adaptado al ritmo y las rutinas de cada mascota.',
  },
  {
    id: 'cachorro-schnauzer-hueso',
    title: 'Recreación y Bienestar',
    category: 'Guardería',
    imageUrl: '/assets/aistudio/566e99_6b2941f8a1d248128ad90553d2d79437_mv2_32338bf6.jpg',
    alt: 'Cachorro Schnauzer disfrutando con su hueso en el patio de Clínica Sanimal',
    story: 'Momentos de juego, hidratación y descanso supervisado en nuestras áreas seguras en Chía.',
  },
  {
    id: 'schnauzer-azul',
    title: 'Baño y Corte Profesional',
    category: 'Estética',
    imageUrl: '/assets/aistudio/566e99_2e7d86e3e12443e5874fe441640202c8_mv2_58aef988.jpg',
    alt: 'Schnauzer gris plateado con pañoleta azul tras su sesión de peluquería en Sanimal',
    story: 'Listo para volver a casa limpio, relajado y luciendo su mejor estilo tras su paso por Sanimal.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'carolina-mendez',
    initial: 'C',
    author: 'Carolina Méndez',
    neighborhood: 'Barrio El Campín, Chía',
    quote:
      '“Llegamos de urgencia un domingo en la noche con nuestro labrador y nos atendieron con una calma y un amor increíbles. Siempre nos mantuvieron informados.”',
  },
  {
    id: 'andres-torres',
    initial: 'A',
    author: 'Andrés Felipe Torres',
    neighborhood: 'Vereda Bojacá, Chía',
    quote:
      '“Mi gata estuvo tres días en hospitalización y salió completamente recuperada. Se nota la vocación del equipo y los precios son muy justos.”',
  },
  {
    id: 'marcela-patino',
    initial: 'M',
    author: 'Marcela Patiño',
    neighborhood: 'Centro de Chía',
    quote:
      '“Llevamos a nuestros dos perros a peluquería y guardería cuando viajamos. Regresan felices, limpios y muy bien cuidados por veterinarios.”',
  },
];

export const QUICK_TIME_SUGGESTIONS: string[] = [
  'Hoy en la tarde',
  'Mañana 9:00 AM',
  'Sábado 10:30 AM',
];

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
