export type ProjectImage = {
  src: string
  alt: string
  shape?: 'tall' | 'story' // 4:5 placa or 9:16 historia; default is a wide collage
}
export type ProjectResult = { value: string; label: string }
export type ProjectVideo = { src: string; poster?: string; alt: string }

export type Project = {
  id: string
  index: string
  client: string
  kind: string
  accent: string // tailwind text/bg color token name
  description: string
  objective: string
  highlights: string[]
  results?: ProjectResult[] // big number + what it measures
  images: ProjectImage[]
  videos?: ProjectVideo[] // vertical 9:16 reels, muted, side by side
}

export const PROJECTS: Project[] = [
  {
    id: 'complejo-sol',
    index: '01',
    client: 'Complejo Sol',
    kind: 'Meta Ads + contenido',
    accent: 'ember',
    description:
      'Cabañas en Santa Cruz del Lago, a minutos de Carlos Paz. Grabo en el complejo, armo los reels, historias y carruseles, y manejo las campañas que llevan las consultas directo al WhatsApp.',
    objective:
      'Llenar los findes largos y el verano con reservas directas, sin comisión de portales.',
    highlights: [],
    results: [
      { value: '906', label: 'consultas por WhatsApp en 6 semanas' },
      { value: '$378', label: 'costó cada consulta' },
    ],
    images: [
      {
        src: '/projects/complejosol-1.webp',
        alt: 'Complejo Sol — portada del carrusel “Fechas para escaparse”',
        shape: 'story',
      },
      {
        src: '/projects/complejosol-2.webp',
        alt: 'Complejo Sol — placa del finde largo de diciembre',
        shape: 'story',
      },
      {
        src: '/projects/complejosol-3.webp',
        alt: 'Complejo Sol — historia en el hidro con el logo',
        shape: 'story',
      },
    ],
    videos: [
      {
        src: '/projects/complejosol-4-v2.mp4',
        poster: '/projects/complejosol-4-poster.jpg',
        alt: 'Complejo Sol — reel “Vos solo llegás”',
      },
      {
        src: '/projects/complejosol-5-v2.mp4',
        poster: '/projects/complejosol-5-poster.jpg',
        alt: 'Complejo Sol — reel “Vos y yo acá”',
      },
    ],
  },
  {
    id: 'alba-deco',
    index: '02',
    client: 'Alba Deco',
    kind: 'Meta Ads + contenido',
    accent: 'acid',
    description:
      'Cerámica hecha a mano con tienda online. Hice las fotos y los reels de las tazas, y reordené la pauta: menos plata por día, concentrada en pocos videos, y por primera vez una campaña para quienes ya conocían la marca.',
    objective: 'Bajar lo que cuesta en anuncios cada venta de la tienda.',
    highlights: [],
    results: [
      { value: '−43%', label: 'costo en anuncios de cada venta' },
      { value: 'Doble', label: 'de visitas que terminan comprando' },
      { value: '$9', label: 'en ventas por cada $1 en anuncios' },
    ],
    images: [
      {
        src: '/projects/albadeco-fotos.webp',
        alt: 'Alba Deco — fotos de producto de la colección de Navidad',
      },
    ],
    videos: [
      {
        src: '/projects/albadeco-r1.mp4',
        poster: '/projects/albadeco-r1-poster.jpg',
        alt: 'Alba Deco — reel “una taza para cada día de la semana”',
      },
      {
        src: '/projects/albadeco-r2.mp4',
        poster: '/projects/albadeco-r2-poster.jpg',
        alt: 'Alba Deco — reel navideño “color al tocar”',
      },
      {
        src: '/projects/albadeco-r3.mp4',
        poster: '/projects/albadeco-r3-poster.jpg',
        alt: 'Alba Deco — reel “solo necesito mi taza fav”',
      },
      {
        src: '/projects/albadeco-r4.mp4',
        poster: '/projects/albadeco-r4-poster.jpg',
        alt: 'Alba Deco — video de la taza gatito navideño',
      },
      {
        src: '/projects/albadeco-r5.mp4',
        poster: '/projects/albadeco-r5-poster.jpg',
        alt: 'Alba Deco — video de la taza con sorpresa adentro',
      },
    ],
  },
  {
    id: 'berth',
    index: '03',
    client: 'Berth',
    kind: 'Meta Ads + campañas',
    accent: 'amber',
    description:
      'Marca de ropa con tienda online. Armé las campañas por fecha de punta a punta (Día del Amigo, Liquidación de invierno y Coastal Club): concepto, placas, públicos y resultados medidos contra las ventas reales de la tienda.',
    objective: 'Convertir las visitas de Instagram en ventas de la tienda.',
    highlights: [],
    results: [
      { value: '$2,42', label: 'en ventas por cada $1 en anuncios' },
      { value: '−50%', label: 'costo de cada visita a la tienda' },
      { value: '+83%', label: 'más clics en los anuncios' },
    ],
    images: [
      {
        src: '/projects/berth-coastal.webp',
        alt: 'Berth — portada de la campaña The Coastal Club',
        shape: 'tall',
      },
      {
        src: '/projects/berth-vigo.webp',
        alt: 'Berth — anuncio de producto de The Coastal Club',
        shape: 'tall',
      },
      {
        src: '/projects/berth-50.webp',
        alt: 'Berth — placa “La segunda prenda, al 50%” de Día del Amigo',
        shape: 'tall',
      },
      {
        src: '/projects/berth-carta.webp',
        alt: 'Berth — historia “Querida amiga” de Día del Amigo',
        shape: 'story',
      },
      {
        src: '/projects/berth-calendario.webp',
        alt: 'Berth — historia “48 horas de amistad” de Día del Amigo',
        shape: 'story',
      },
      {
        src: '/projects/berth-chat.webp',
        alt: 'Berth — historia con el chat entre amigas de Día del Amigo',
        shape: 'story',
      },
    ],
  },
  {
    id: 'amnesia',
    index: '04',
    client: 'Amnesia',
    kind: 'Manejo de redes + rebranding',
    accent: 'acid',
    description:
      'Rediseño completo de la identidad de marca: paleta, tipografía y aplicaciones. Diseño de publicaciones, acciones de marketing y producción de contenido.',
    objective: 'Modernizar la imagen de la marca para impulsar su crecimiento.',
    highlights: [],
    images: [
      {
        src: '/projects/amnesia-1.webp',
        alt: 'Amnesia — grilla de contenido “buzo o suéter”',
      },
      {
        src: '/projects/amnesia-2.webp',
        alt: 'Amnesia — sorteo campera puffer, collage halftone',
      },
      {
        src: '/projects/amnesia-7.webp',
        alt: 'Amnesia — promo 10% acumulable con cualquier promoción',
      },
    ],
    videos: [
      {
        src: '/projects/amnesia-4.mp4',
        poster: '/projects/amnesia-4-poster.jpg',
        alt: 'Amnesia — reel de contenido',
      },
      {
        src: '/projects/amnesia-5.mp4',
        poster: '/projects/amnesia-5-poster.jpg',
        alt: 'Amnesia — reel de contenido',
      },
    ],
  },
  {
    id: 'marea',
    index: '05',
    client: 'Marea',
    kind: 'Community management + contenido',
    accent: 'amber',
    description:
      'Community manager: acercamiento al público de la marca, creación de contenido y acciones administrativas de marketing.',
    objective: 'Humanización de la marca — mostrar lo que hay detrás.',
    highlights: [
      'Desfile Paseo del Jockey — 28 sep. 2024',
      'Dirección de looks sobre la nueva colección',
      'Cobertura backstage y muestra digital',
      'Concepto: “fluí como la marea”',
    ],
    images: [
      {
        src: '/projects/marea-1.webp',
        alt: 'Marea — desfile Paseo del Jockey, backstage y looks',
      },
      {
        src: '/projects/marea-4.webp',
        alt: 'Marea — carta de bienvenida a la familia (cliente H2O)',
      },
      {
        src: '/projects/marea-5.webp',
        alt: 'Marea — carta de agradecimiento al cliente FitnessGroup',
      },
    ],
    videos: [
      {
        src: '/projects/marea-2-v2.mp4',
        poster: '/projects/marea-2-poster.jpg',
        alt: 'Marea — reel del desfile',
      },
      {
        src: '/projects/marea-3.mp4',
        poster: '/projects/marea-3-poster.jpg',
        alt: 'Marea — reel del desfile',
      },
    ],
  },
  {
    id: 'meta-ads',
    index: '06',
    client: 'Meta Ads',
    kind: 'Publicidad pagada',
    accent: 'ember',
    description:
      'Proyecto de publicidad en Meta Ads para promociones específicas en fechas particulares.',
    objective: 'Lograr más clicks y más ventas con segmentación por fecha.',
    highlights: [
      'Segmentación por audiencia y fecha',
      'Creatividades por promoción',
      'Optimización por CTR y conversión',
    ],
    images: [
      {
        src: '/projects/metaads-1.webp',
        alt: 'Meta Ads — campaña promo Mes de Mayo, liquidación 50% off',
      },
      {
        src: '/projects/metaads-2.webp',
        alt: 'Meta Ads — campaña Día del Padre para Amnesia, dirección western',
      },
      {
        src: '/projects/metaads-3.webp',
        alt: 'Meta Ads — promo Día del Amigo 2x1 para Amnesia',
      },
    ],
  },
]

export const SERVICES = [
  'Estrategia de marketing digital',
  'Gestión de redes sociales',
  'Branding e identidad visual',
  'Producción de contenido',
  'Publicidad en Meta Ads',
  'Diseño gráfico',
  'Desarrollo de campañas',
]
