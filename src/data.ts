import { ServiceItem, ProductItem, StatItem } from './types';

export const initialServices: ServiceItem[] = [
  {
    id: 's1',
    name: 'Corte Kairos',
    description: 'Un corte de cabello personalizado precedido por una consulta de estilo y finalizado con lavado y peinado editorial.',
    duration: '45 MIN',
    price: 25.00,
    icon: 'content_cut'
  },
  {
    id: 's2',
    name: 'Afeitado Tradicional',
    description: 'Ritual de toallas calientes, espuma clásica y navaja de barbero para la máxima suavidad y cuidado de la piel.',
    duration: '30 MIN',
    price: 20.00,
    icon: 'water_drop'
  },
  {
    id: 's3',
    name: 'Perfilado de Barba',
    description: 'Esculpido y alineación de barba con terminación de aceites esenciales y bálsamos premium de origen orgánico.',
    duration: '35 MIN',
    price: 18.00,
    icon: 'brush'
  },
  {
    id: 's4',
    name: 'Tratamiento Facial VIP',
    description: 'Exfoliación profunda con carbón activado, mascarilla hidratante y masaje facial relajante.',
    duration: '60 MIN',
    price: 50.00,
    icon: 'spa'
  }
];

export const initialProducts: ProductItem[] = [
  {
    id: 'p1',
    name: "Aceite de Barba 'Nocturno'",
    price: 32.00,
    description: 'Una mezcla artesanal de aceites esenciales de sándalo y cedro para una hidratación profunda y brillo natural.',
    category: 'barba',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMRjhaEeLuJx2d-RrRe06A7QCN_KzC5gzG-g0Jsfvj8YOvx_TPldBElBJDIaMODr1qRHKhii-GiVjThmF-qdp5UjRO1db61PAzBuv2OT4yQ7WgQhCpic_dUT6ChQ4-rgkggk99j4eDoKFMiFeNreRISUc5eOlxgjYoyI7q-ZqGmKSaHwBVW0HJgFcMOgXW98yluVYkogLRvg_DrblFOOqZ5VEiRbCE8gyawmCUfHy6YGMY5nab8rdDQY_7STRfNIMBOuz5Q9ArOe0z',
    badge: 'Best Seller',
    stock: 18
  },
  {
    id: 'p2',
    name: "Pomada Mate 'Escultor'",
    price: 28.00,
    description: 'Fijación fuerte y acabado mate natural. Perfecta para estilos texturizados que duran todo el día.',
    category: 'cabello',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlIWu9Kxb72FE68LGo8f02pFJsSPbdK7LPDGlg3FbRXB4sHlOzKIsol975CMSgW5qAdx7K1lmFtnBN3gQjaOdhUE3Sm8imTqT6bkjrhdJvEDwTLvruA9yDW5ibC32ZSk1O_eZh5n5YVa6JHmzflIG6MBOL-M-uu0JjJO_4y8MV06yb2YHHV056j1q4gjpUA-iq_hxHkUpxeCyI2uurI716XIcDYa7Mlu3VoScvbLhXfJawB8zz8eDEGdRwrQyasEYT_HFcGvbXpE_R',
    stock: 14
  },
  {
    id: 'p3',
    name: "Navaja Clásica 'Ébano'",
    price: 120.00,
    description: 'Herramienta de precisión con mango de madera de ébano real y acero inoxidable templado.',
    category: 'accesorios',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbI0bEq_B9SHTvRMbsF3cyWzm6QoiAGhu39JXoRS0smcADYY70Wkw7DmcygJCq3Sm-tI3S5NXroV_wAq1qpMZhJpI-0WPFamdASKaS592o6d2nzZnLZV5usiGImSaUbwqC4c4Na0Q4NpyQp-JeybiwbF-morva6AxWZLmLsaD5HqbtPIykkXMFutSZp-FbXq1QICVxZLVp6JtJ23cTi-eOiGE_GoFLUIZSoCfXa_iT1UzqQ_TNbPHFdpahYI_aODpYEW2FaeFZfVIh',
    badge: 'Edición Limitada',
    stock: 5
  },
  {
    id: 'p4',
    name: 'Bálsamo Revitalizante',
    price: 24.00,
    description: 'Control ligero y nutrición diaria con manteca de karité y extractos cítricos.',
    category: 'barba',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7zd8Mq5lrfW0NpMbVVNrfsa6EIy2zq8RxY01_gp9vSnHdBeP8yYgam4srwSexSwRPFq0_UwBYC6U3RzoLuazAUjIcDv7PzUcMrwzTvDH8y7ahmeAcBQIOlqjt0h3O1Yfw5lr-_UEEvlhE9x7uJRsCcnfCcrp1IdhxRLq2XWCoiI_V2pM88WDMZOmGjENkFVKgp0IgSw26ujesmV0XVGeaevpPtiq6WJm_XUDbOdl4NfPsPbnMDuVEWsVLtzR2R8fvFtfkFT_6Fkei',
    stock: 22
  },
  {
    id: 'p5',
    name: 'Champú Carbón Activo',
    price: 22.00,
    description: 'Limpieza profunda que elimina impurezas sin resecar el cuero cabelludo.',
    category: 'cabello',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9eeWMC8yhe9EmJRb5L-gXz2FDoJosaGch5_ZrNrIz9pxgiz-zGlG3Mg8NC3WRWFZ6E0eeyVlYP4rnAJZfrgGQD6iLUKlHuDK-9d0qXBcMZCbyFQSQLpKf3neVi94kjEOdWUJUn2BaW33ZjmRMUoG5YdP1tRSTE-gNYtHouk5mrVFsaG2U2KcKMrDTLGxUBhofTPsyCTNSw6bTDgwmdDX_2ISl4oxHlxg0kRD8ErwLp3Rxg8hfkywmfDsbR6VZot-CHXaNEWCjhxIg',
    stock: 31
  },
  {
    id: 'p6',
    name: "Neceser de Piel 'Viajero'",
    price: 85.00,
    description: 'Cuero de plena flor curtido al vegetal, diseñado para durar toda una vida de aventuras.',
    category: 'accesorios',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6rswfn7AtH1rU-184DtQj4I0pQaiFO_yAbQgq4XfiUZEme_wlKRNyzDKgYsXr6XcuAzyzkLHsb_I3rV5jlHWmPCHbfptVXqhCNaY52gBASc4fW2eH3PfxsusXmUAt_-LQMSZgrgMxvOQ0OPGOMUFaSwgy1eCcxEk6hhs3AcOH54fyc7DA2bBP4fR_Lz17LpRJaOLsAcDLa7tWD71Yb5MnZRQjNsIrKlrJ-5-NmVtuCJfOINghcJQ-iUBhSupS9w5hYse83fLprtLL',
    stock: 2,
    isLowStock: true
  }
];

export const initialStats: StatItem[] = [
  {
    id: 'stat1',
    label: '+12% hoy',
    value: '$1,240.00',
    icon: 'payments',
    colorClass: 'bg-primary-fixed text-primary'
  },
  {
    id: 'stat2',
    label: '4 pendientes',
    value: '12',
    icon: 'calendar_month',
    colorClass: 'bg-secondary-container text-secondary'
  },
  {
    id: 'stat3',
    label: 'Nuevos Clientes (Semana)',
    value: '8',
    icon: 'group',
    colorClass: 'bg-tertiary-container text-on-primary-container'
  }
];

export const barberList = [
  { id: 'b1', name: 'Marco Rossi', title: 'Master Barber' },
  { id: 'b2', name: 'Julián Vázquez', title: 'Stylist & Colorist' },
  { id: 'b3', name: 'Nicolás Silva', title: 'Beard Specialist' }
];
