import type { Fragancia, Resena, EntradaGlosario } from '@/types/perfume'

export interface MarcaInfo {
  slug: string
  nombre: string
  pais: string
  fundacion: number
  fundador: string
  sede: string
  historia: string
  filosofia: string
  perfumistasIconicos: string[]
  fragranciasIconicas: string[]
  imagen: string
}

export const MARCAS_INFO: Record<string, MarcaInfo> = {
  "dior": {
    slug: "dior",
    nombre: "Dior",
    pais: "Francia",
    fundacion: 1946,
    fundador: "Christian Dior",
    sede: "París, Francia",
    historia: "Dior fue fundada en 1946 por Christian Dior en París, revolucionando la moda con su 'New Look'. La división de perfumería nació casi simultáneamente con Miss Dior en 1947, que rendía homenaje a la hermana del diseñador. Desde entonces, Parfums Christian Dior se ha posicionado como una de las casas más prestigiosas del mundo, combinando elegancia francesa con innovación olfativa.",
    filosofia: "Lujo accesible y elegancia atemporal. Cada fragancia cuenta una historia de feminidad, masculinidad o sofisticación universal.",
    perfumistasIconicos: ["François Demachy", "Edmond Roudnitska", "Jean-Claude Ellena"],
    fragranciasIconicas: ["Sauvage", "J'adore", "Miss Dior", "Fahrenheit"],
    imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200"
  },
  "chanel": {
    slug: "chanel",
    nombre: "Chanel",
    pais: "Francia",
    fundacion: 1910,
    fundador: "Coco Chanel",
    sede: "París, Francia",
    historia: "Casa fundada por Gabrielle 'Coco' Chanel en 1910. En 1921 lanzaron Chanel No. 5, el perfume más icónico del siglo XX, en colaboración con el perfumista Ernest Beaux. Chanel revolucionó la perfumería al introducir aldehídos sintéticos y al firmar perfumes con un nombre y un número, alejándose de los nombres florales tradicionales.",
    filosofia: "Minimalismo refinado. 'La elegancia es rechazo', decía Coco. Cada fragancia es una declaración de estilo atemporal.",
    perfumistasIconicos: ["Ernest Beaux", "Jacques Polge", "Olivier Polge"],
    fragranciasIconicas: ["No. 5", "Bleu de Chanel", "Coco Mademoiselle", "Allure"],
    imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200"
  },
  "ysl": {
    slug: "ysl",
    nombre: "YSL",
    pais: "Francia",
    fundacion: 1961,
    fundador: "Yves Saint Laurent",
    sede: "París, Francia",
    historia: "Yves Saint Laurent fundó su casa de moda en 1961 y lanzó su primer perfume, Y, en 1964. Conocido por su audacia y rebeldía, YSL ha creado fragancias controvertidas e icónicas como Opium (1977), que generó escándalo por su nombre y campaña publicitaria. La marca representa la fusión entre arte, moda y sensualidad.",
    filosofia: "Provocación sofisticada. Fragancias que rompen las reglas y celebran la libertad individual.",
    perfumistasIconicos: ["Jean-Louis Sieuzac", "Anne Flipo", "Dominique Ropion"],
    fragranciasIconicas: ["Opium", "Black Opium", "Libre", "La Nuit de l'Homme"],
    imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200"
  },
  "creed": {
    slug: "creed",
    nombre: "Creed",
    pais: "Reino Unido",
    fundacion: 1760,
    fundador: "James Henry Creed",
    sede: "París (originalmente Londres)",
    historia: "Casa Creed fue fundada en Londres en 1760 como sastrería real, atendiendo a la realeza británica y europea. Eventualmente se mudaron a París y se convirtieron en una de las casas de perfumería más antiguas y prestigiosas del mundo. Cada Creed es elaborado a mano siguiendo técnicas centenarias, usando materias primas de la más alta calidad.",
    filosofia: "Tradición artesanal y exclusividad. Perfumería como arte centenario, sin compromiso en ingredientes ni proceso.",
    perfumistasIconicos: ["Olivier Creed", "Erwin Creed"],
    fragranciasIconicas: ["Aventus", "Green Irish Tweed", "Royal Oud", "Silver Mountain Water"],
    imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200"
  },
  "lattafa": {
    slug: "lattafa",
    nombre: "Lattafa",
    pais: "Emiratos Árabes",
    fundacion: 1980,
    fundador: "Familia Lattafa",
    sede: "Sharjah, Emiratos Árabes",
    historia: "Lattafa Perfumes nació en los Emiratos Árabes Unidos como una casa familiar dedicada a la perfumería árabe tradicional. Se ha convertido en una de las marcas más reconocidas del Medio Oriente, famosa por crear fragancias inspiradas en perfumes occidentales de lujo a precios accesibles, con una calidad sorprendente y una longevidad excepcional.",
    filosofia: "Lujo árabe accesible. La esencia de la perfumería oriental al alcance de todos.",
    perfumistasIconicos: ["Equipo interno"],
    fragranciasIconicas: ["Oud for Glory", "Khamrah", "Yara", "Asad"],
    imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200"
  },
  "al-haramain": {
    slug: "al-haramain",
    nombre: "Al Haramain",
    pais: "Arabia Saudita",
    fundacion: 1970,
    fundador: "Familia Al Haramain",
    sede: "Dubái, Emiratos Árabes",
    historia: "Al Haramain Perfumes fue fundada en 1970 y se ha convertido en una de las casas de perfumería árabe más respetadas del mundo. Su nombre significa 'las dos mezquitas sagradas' en árabe. La marca es conocida por su uso magistral del oud, ámbar y rosa de Taif, ofreciendo composiciones profundas que capturan la esencia del lujo del Medio Oriente.",
    filosofia: "Devoción a la perfumería árabe pura. Cada fragancia honra siglos de tradición olfativa oriental.",
    perfumistasIconicos: ["Maestros perfumistas árabes anónimos"],
    fragranciasIconicas: ["Amber Oud", "L'Aventure", "Junoon", "Madinah"],
    imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200"
  },
  "carolina-herrera": {
    slug: "carolina-herrera",
    nombre: "Carolina Herrera",
    pais: "Venezuela",
    fundacion: 1981,
    fundador: "Carolina Herrera",
    sede: "Nueva York, Estados Unidos",
    historia: "Carolina Herrera, diseñadora venezolana, fundó su casa de moda en Nueva York en 1981. Su primer perfume, Carolina Herrera, fue lanzado en 1988 con notas florales blancas. La marca se ha distinguido por sus frascos de diseño icónico —como el famoso stiletto de Good Girl— y por capturar la elegancia sofisticada de la mujer moderna.",
    filosofia: "Sofisticación contemporánea con un toque latino. Frascos que son obras de arte por sí mismos.",
    perfumistasIconicos: ["Louise Turner", "Quentin Bisch"],
    fragranciasIconicas: ["Good Girl", "212", "CH", "Bad Boy"],
    imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200"
  },
  "giorgio-armani": {
    slug: "giorgio-armani",
    nombre: "Giorgio Armani",
    pais: "Italia",
    fundacion: 1975,
    fundador: "Giorgio Armani",
    sede: "Milán, Italia",
    historia: "Giorgio Armani fundó su casa de moda en 1975 en Milán. La división de perfumería comenzó en 1982 con Armani pour Homme. En 1996 lanzó Acqua di Giò, uno de los perfumes masculinos más vendidos de toda la historia. Armani Beauty ha definido la elegancia mediterránea y minimalista en la perfumería contemporánea.",
    filosofia: "Elegancia minimalista italiana. Frescura mediterránea y sofisticación urbana.",
    perfumistasIconicos: ["Alberto Morillas", "Annick Menardo"],
    fragranciasIconicas: ["Acqua di Giò", "Sì", "Code", "My Way"],
    imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200"
  },
  "versace": {
    slug: "versace",
    nombre: "Versace",
    pais: "Italia",
    fundacion: 1978,
    fundador: "Gianni Versace",
    sede: "Milán, Italia",
    historia: "Gianni Versace fundó su casa en 1978 en Milán, revolucionando la moda con un estilo audaz, sensual y barroco. Tras el trágico asesinato de Gianni en 1997, su hermana Donatella tomó el liderazgo creativo. Las fragancias Versace reflejan la esencia de la marca: opulencia mediterránea, sensualidad y poder.",
    filosofia: "Hedonismo italiano. Fragancias para ser vistas, sentidas y recordadas.",
    perfumistasIconicos: ["Aurelien Guichard", "Alberto Morillas"],
    fragranciasIconicas: ["Eros", "Bright Crystal", "Dylan Blue", "Pour Homme"],
    imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200"
  },
  "prada": {
    slug: "prada",
    nombre: "Prada",
    pais: "Italia",
    fundacion: 1913,
    fundador: "Mario Prada",
    sede: "Milán, Italia",
    historia: "Prada fue fundada en 1913 en Milán como una tienda de marroquinería. Bajo el liderazgo de Miuccia Prada desde 1978, la casa se convirtió en una de las marcas de lujo más influyentes del mundo. Su línea de perfumes, lanzada en 2004, refleja el enfoque intelectual y vanguardista de la casa, combinando ingredientes inesperados con una sofisticación discreta.",
    filosofia: "Intelectualidad olfativa. Perfumes que desafían convenciones con una sutileza refinada.",
    perfumistasIconicos: ["Daniela Andrier", "Antoine Maisondieu"],
    fragranciasIconicas: ["Luna Rossa", "Candy", "L'Homme Prada", "Infusion d'Iris"],
    imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200"
  },
  "viktor-rolf": {
    slug: "viktor-rolf",
    nombre: "Viktor&Rolf",
    pais: "Países Bajos",
    fundacion: 1993,
    fundador: "Viktor Horsting & Rolf Snoeren",
    sede: "Amsterdam, Países Bajos",
    historia: "Viktor&Rolf fue fundada en 1993 por los diseñadores holandeses Viktor Horsting y Rolf Snoeren, ambos egresados de la Academia de Arnhem. Conocidos por su enfoque conceptual y artístico de la moda, lanzaron Flowerbomb en 2005, que se convirtió en un éxito masivo. Sus fragancias son extensiones de su visión artística: explosivas, lúdicas y memorables.",
    filosofia: "Arte conceptual hecho fragancia. Frascos esculturales y composiciones explosivas.",
    perfumistasIconicos: ["Carlos Benaïm", "Olivier Polge"],
    fragranciasIconicas: ["Flowerbomb", "Spicebomb", "Bonbon", "Good Fortune"],
    imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200"
  },
  "bissoux-select": {
    slug: "bissoux-select",
    nombre: "Bissoux Select",
    pais: "Paraguay",
    fundacion: 2024,
    fundador: "Bissoux",
    sede: "Ciudad del Este, Paraguay",
    historia: "Bissoux Select es la línea propia de dupes premium de Bissoux, lanzada en 2024 desde Ciudad del Este. Cada fragancia está elaborada con materias primas de alta calidad, capturando la esencia de los perfumes más icónicos del mundo a una fracción del precio. Una propuesta paraguaya para democratizar el acceso a perfumería de calidad.",
    filosofia: "Perfumería accesible sin compromiso de calidad. Hecho en Paraguay con orgullo.",
    perfumistasIconicos: ["Equipo Bissoux"],
    fragranciasIconicas: ["Desert Storm", "Velvet Night", "Aqua Royale"],
    imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200"
  }
}

export const BISSOUX_BRAND = {
  nombre: "Bissoux",
  slogan: "Perfumes · Flatlay · Inspiración",
  tagline: "La referencia de perfumería en Paraguay",
  ubicacion: "Ciudad del Este, Paraguay",
  cobertura: "Envíos a todo el país",
  instagram: "https://instagram.com/bissoux.py",
  tiktok: "https://tiktok.com/@bissoux.py",
  localFisico: true,
  metodoPago: ["Tarjeta", "Transferencia bancaria", "Efectivo"],
  envios: {
    local: "Retiro gratuito en local — Ciudad del Este",
    asuncion: "Gs. 15.000 – 25.000",
    interior: "A consultar según destino"
  }
}

export const DEMO_FRAGANCIAS: Fragancia[] = [
  {
    id: "frag_01",
    slug: "sauvage-dior-edp",
    nombre: "Sauvage",
    marca: { slug: "dior", nombre: "Dior", pais: "Francia" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "masculino",
    familia: "Amaderado Especiado",
    año: 2018,
    perfumista: "François Demachy",
    descripcion: "Sauvage es una fragancia masculina icónica de Dior, lanzada en 2018. Inspirada en la inmensidad de los paisajes desérticos, combina la frescura de la bergamota con la profundidad del ambroxan para crear una fragancia que se convirtió en una de las más vendidas del mundo.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.25186.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.25186.jpg"],
    piramide: {
      salida: [{ slug: "bergamota", nombre: "Bergamota" }],
      corazon: [
        { slug: "lavanda", nombre: "Lavanda" },
        { slug: "pimienta-rosa", nombre: "Pimienta Rosa" },
        { slug: "geranio", nombre: "Geranio" }
      ],
      fondo: [
        { slug: "ambroxan", nombre: "Ambroxan" },
        { slug: "cedro", nombre: "Cedro" },
        { slug: "vainilla", nombre: "Vainilla" }
      ]
    },
    acordes: [
      { nombre: "Amaderado", porcentaje: 85 },
      { nombre: "Especiado", porcentaje: 72 },
      { nombre: "Fresco", porcentaje: 61 },
      { nombre: "Ámbar", porcentaje: 45 }
    ],
    metricas: {
      longevidad: 8.2,
      sillage: 7.5,
      precioCalidad: 6.1,
      rating: 4.5,
      totalVotos: 1234,
      totalReseñas: 312
    },
    ocasiones: ["casual", "noche"],
    temporadas: ["otoño", "invierno"],
    disponiblePY: true,
    precioPYG: { min: 280000, max: 350000, bissoux: 299000 },
    comunidadPY: { loTienen: 847, loQuieren: 1203, loProbaron: 456 }
  },
  {
    id: "frag_02",
    slug: "lattafa-oud-for-glory",
    nombre: "Oud for Glory",
    marca: { slug: "lattafa", nombre: "Lattafa", pais: "Emiratos Árabes" },
    categoria: "arabe",
    concentracion: "EDP",
    genero: "unisex",
    familia: "Oriental Amaderado",
    año: 2019,
    perfumista: null,
    descripcion: "Oud for Glory de Lattafa es una fragancia oriental profunda y envolvente que encarna la esencia de la perfumería árabe. Con su potente corazón de oud y una estela de ámbar y sándalo, es una de las fragancias más buscadas por quienes descubren el mundo de los perfumes árabes.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.56623.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.56623.jpg"],
    piramide: {
      salida: [
        { slug: "azafran", nombre: "Azafrán" },
        { slug: "canela", nombre: "Canela" }
      ],
      corazon: [
        { slug: "oud", nombre: "Oud" },
        { slug: "rosa", nombre: "Rosa" },
        { slug: "jazmin", nombre: "Jazmín" }
      ],
      fondo: [
        { slug: "ambar", nombre: "Ámbar" },
        { slug: "sandalo", nombre: "Sándalo" },
        { slug: "almizcle", nombre: "Almizcle" }
      ]
    },
    acordes: [
      { nombre: "Oud", porcentaje: 90 },
      { nombre: "Oriental", porcentaje: 85 },
      { nombre: "Amaderado", porcentaje: 70 },
      { nombre: "Especiado", porcentaje: 65 }
    ],
    metricas: {
      longevidad: 9.5,
      sillage: 9.0,
      precioCalidad: 9.2,
      rating: 4.7,
      totalVotos: 876,
      totalReseñas: 198
    },
    ocasiones: ["noche", "formal", "romantico"],
    temporadas: ["otoño", "invierno"],
    disponiblePY: true,
    precioPYG: { min: 130000, max: 160000, bissoux: 145000 },
    comunidadPY: { loTienen: 523, loQuieren: 891, loProbaron: 234 }
  },
  {
    id: "frag_03",
    slug: "bleu-de-chanel-edp",
    nombre: "Bleu de Chanel",
    marca: { slug: "chanel", nombre: "Chanel", pais: "Francia" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "masculino",
    familia: "Amaderado Aromático",
    año: 2016,
    perfumista: "Olivier Polge",
    descripcion: "Bleu de Chanel EDP es la versión más profunda y sofisticada del icónico Bleu. Combina la frescura cítrica con una base amaderada rica y cremosa que lo hace perfecto para cualquier ocasión. Uno de los masculinos más versátiles y apreciados de los últimos años.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [
        { slug: "limon", nombre: "Limón" },
        { slug: "menta", nombre: "Menta" },
        { slug: "pomelo", nombre: "Pomelo" }
      ],
      corazon: [
        { slug: "jengibre", nombre: "Jengibre" },
        { slug: "nuez-moscada", nombre: "Nuez Moscada" },
        { slug: "jazmin", nombre: "Jazmín" }
      ],
      fondo: [
        { slug: "sandalo", nombre: "Sándalo" },
        { slug: "pachuli", nombre: "Pachulí" },
        { slug: "vetiver", nombre: "Vetiver" }
      ]
    },
    acordes: [
      { nombre: "Amaderado", porcentaje: 78 },
      { nombre: "Fresco", porcentaje: 68 },
      { nombre: "Especiado", porcentaje: 55 },
      { nombre: "Cítrico", porcentaje: 42 }
    ],
    metricas: {
      longevidad: 8.5,
      sillage: 7.8,
      precioCalidad: 6.5,
      rating: 4.6,
      totalVotos: 2103,
      totalReseñas: 487
    },
    ocasiones: ["trabajo", "casual", "formal"],
    temporadas: ["todo_año"],
    disponiblePY: true,
    precioPYG: { min: 320000, max: 400000, bissoux: 345000 },
    comunidadPY: { loTienen: 1102, loQuieren: 1543, loProbaron: 678 }
  },
  {
    id: "frag_04",
    slug: "good-girl-carolina-herrera-edp",
    nombre: "Good Girl",
    marca: { slug: "carolina-herrera", nombre: "Carolina Herrera", pais: "Venezuela" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "femenino",
    familia: "Floral Amaderado",
    año: 2016,
    perfumista: "Louise Turner",
    descripcion: "Good Girl de Carolina Herrera es una fragancia dual que juega con la dualidad de la mujer moderna: floral y oscura al mismo tiempo. Su icónico frasco en forma de stiletto la convirtió en un objeto de deseo. Potente, sensual y muy duradera.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.41660.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.41660.jpg"],
    piramide: {
      salida: [
        { slug: "almendra", nombre: "Almendra" },
        { slug: "cafe", nombre: "Café" }
      ],
      corazon: [
        { slug: "jazmin-sambac", nombre: "Jazmín Sambac" },
        { slug: "iris", nombre: "Iris" },
        { slug: "rosa", nombre: "Rosa" }
      ],
      fondo: [
        { slug: "haba-tonka", nombre: "Haba Tonka" },
        { slug: "sandalo", nombre: "Sándalo" },
        { slug: "pachuli", nombre: "Pachulí" }
      ]
    },
    acordes: [
      { nombre: "Floral", porcentaje: 75 },
      { nombre: "Gourmand", porcentaje: 68 },
      { nombre: "Amaderado", porcentaje: 60 },
      { nombre: "Dulce", porcentaje: 55 }
    ],
    metricas: {
      longevidad: 8.3,
      sillage: 7.6,
      precioCalidad: 7.2,
      rating: 4.3,
      totalVotos: 1654,
      totalReseñas: 356
    },
    ocasiones: ["noche", "casual", "formal"],
    temporadas: ["todo_año"],
    disponiblePY: true,
    precioPYG: { min: 230000, max: 290000, bissoux: 265000 },
    comunidadPY: { loTienen: 734, loQuieren: 1089, loProbaron: 412 }
  },
  {
    id: "frag_05",
    slug: "al-haramain-amber-oud",
    nombre: "Amber Oud",
    marca: { slug: "al-haramain", nombre: "Al Haramain", pais: "Arabia Saudita" },
    categoria: "arabe",
    concentracion: "EDP",
    genero: "unisex",
    familia: "Oriental Ambarado",
    año: 2017,
    perfumista: null,
    descripcion: "Amber Oud de Al Haramain es una joya de la perfumería árabe que combina el poder del oud con la calidez envolvente del ámbar. Ideal para quienes buscan una fragancia profunda, sensual y de larga duración. Una de las más vendidas en Bissoux.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.49877.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.49877.jpg"],
    piramide: {
      salida: [
        { slug: "bergamota", nombre: "Bergamota" },
        { slug: "cardamomo", nombre: "Cardamomo" }
      ],
      corazon: [
        { slug: "oud", nombre: "Oud" },
        { slug: "rosa-turca", nombre: "Rosa Turca" },
        { slug: "azafran", nombre: "Azafrán" }
      ],
      fondo: [
        { slug: "ambar", nombre: "Ámbar" },
        { slug: "vainilla", nombre: "Vainilla" },
        { slug: "almizcle-blanco", nombre: "Almizcle Blanco" }
      ]
    },
    acordes: [
      { nombre: "Ámbar", porcentaje: 92 },
      { nombre: "Oud", porcentaje: 80 },
      { nombre: "Oriental", porcentaje: 75 },
      { nombre: "Dulce", porcentaje: 60 }
    ],
    metricas: {
      longevidad: 9.0,
      sillage: 8.5,
      precioCalidad: 9.0,
      rating: 4.6,
      totalVotos: 654,
      totalReseñas: 143
    },
    ocasiones: ["noche", "romantico", "formal"],
    temporadas: ["otoño", "invierno"],
    disponiblePY: true,
    precioPYG: { min: 150000, max: 180000, bissoux: 165000 },
    comunidadPY: { loTienen: 312, loQuieren: 567, loProbaron: 189 }
  },
  {
    id: "frag_06",
    slug: "flowerbomb-viktor-rolf-edp",
    nombre: "Flowerbomb",
    marca: { slug: "viktor-rolf", nombre: "Viktor&Rolf", pais: "Países Bajos" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "femenino",
    familia: "Floral Oriental",
    año: 2005,
    perfumista: "Carlos Benaïm",
    descripcion: "Flowerbomb de Viktor&Rolf es una explosión floral que cautiva desde el primer spray. Una de las fragancias femeninas más icónicas del siglo XXI, con su mezcla de flores intensas y una base cálida y envolvente. Perfecta para regalar y para las noches de invierno.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.3187.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.3187.jpg"],
    piramide: {
      salida: [
        { slug: "bergamota", nombre: "Bergamota" },
        { slug: "te-verde", nombre: "Té Verde" }
      ],
      corazon: [
        { slug: "orquidea", nombre: "Orquídea" },
        { slug: "jazmin", nombre: "Jazmín" },
        { slug: "rosa", nombre: "Rosa" },
        { slug: "freesia", nombre: "Freesia" }
      ],
      fondo: [
        { slug: "pachuli", nombre: "Pachulí" },
        { slug: "musgo-de-roble", nombre: "Musgo de Roble" },
        { slug: "almizcle", nombre: "Almizcle" }
      ]
    },
    acordes: [
      { nombre: "Floral", porcentaje: 90 },
      { nombre: "Dulce", porcentaje: 65 },
      { nombre: "Gourmand", porcentaje: 55 },
      { nombre: "Powdery", porcentaje: 48 }
    ],
    metricas: {
      longevidad: 8.8,
      sillage: 8.0,
      precioCalidad: 6.3,
      rating: 4.4,
      totalVotos: 2341,
      totalReseñas: 521
    },
    ocasiones: ["noche", "formal", "romantico"],
    temporadas: ["otoño", "invierno"],
    disponiblePY: true,
    precioPYG: { min: 270000, max: 340000, bissoux: 295000 },
    comunidadPY: { loTienen: 678, loQuieren: 1234, loProbaron: 389 }
  },
  {
    id: "frag_07",
    slug: "acqua-di-gio-armani-edt",
    nombre: "Acqua di Giò",
    marca: { slug: "giorgio-armani", nombre: "Giorgio Armani", pais: "Italia" },
    categoria: "diseñador",
    concentracion: "EDT",
    genero: "masculino",
    familia: "Fresco Acuático",
    año: 1996,
    perfumista: "Alberto Morillas",
    descripcion: "Acqua di Giò es uno de los perfumes masculinos más vendidos de la historia. Fresco, marino y limpio, evoca el Mediterráneo en verano. Perfecto para el calor paraguayo y para el uso diario en la oficina sin resultar invasivo.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.5.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.5.jpg"],
    piramide: {
      salida: [
        { slug: "bergamota", nombre: "Bergamota" },
        { slug: "limon", nombre: "Limón" },
        { slug: "mandarina", nombre: "Mandarina" }
      ],
      corazon: [
        { slug: "jazmin", nombre: "Jazmín" },
        { slug: "romero", nombre: "Romero" },
        { slug: "persimmon", nombre: "Persimmon" }
      ],
      fondo: [
        { slug: "cedro", nombre: "Cedro" },
        { slug: "musgo-de-roble", nombre: "Musgo de Roble" },
        { slug: "almizcle-blanco", nombre: "Almizcle Blanco" }
      ]
    },
    acordes: [
      { nombre: "Fresco", porcentaje: 88 },
      { nombre: "Acuático", porcentaje: 82 },
      { nombre: "Cítrico", porcentaje: 70 },
      { nombre: "Amaderado", porcentaje: 40 }
    ],
    metricas: {
      longevidad: 6.5,
      sillage: 6.0,
      precioCalidad: 8.2,
      rating: 4.2,
      totalVotos: 3456,
      totalReseñas: 723
    },
    ocasiones: ["trabajo", "casual"],
    temporadas: ["primavera", "verano"],
    disponiblePY: true,
    precioPYG: { min: 180000, max: 230000, bissoux: 199000 },
    comunidadPY: { loTienen: 1234, loQuieren: 876, loProbaron: 892 }
  },
  {
    id: "frag_08",
    slug: "dupe-sauvage-bissoux",
    nombre: "Desert Storm",
    marca: { slug: "bissoux-select", nombre: "Bissoux Select", pais: "Paraguay" },
    categoria: "dupe",
    concentracion: "EDP",
    genero: "masculino",
    familia: "Amaderado Especiado",
    año: 2024,
    perfumista: null,
    descripcion: "Desert Storm es el dupe premium de Bissoux Select inspirado en Sauvage de Dior. Elaborado con materias primas de alta calidad, captura la esencia fresca y amaderada del original a una fracción del precio. Ideal para quienes quieren ese perfil olfativo sin invertir en el original.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.25186.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.25186.jpg"],
    piramide: {
      salida: [{ slug: "bergamota", nombre: "Bergamota" }],
      corazon: [
        { slug: "lavanda", nombre: "Lavanda" },
        { slug: "pimienta", nombre: "Pimienta" }
      ],
      fondo: [
        { slug: "cedro", nombre: "Cedro" },
        { slug: "almizcle", nombre: "Almizcle" }
      ]
    },
    acordes: [
      { nombre: "Amaderado", porcentaje: 80 },
      { nombre: "Fresco", porcentaje: 70 },
      { nombre: "Especiado", porcentaje: 60 }
    ],
    metricas: {
      longevidad: 7.5,
      sillage: 7.0,
      precioCalidad: 9.8,
      rating: 4.5,
      totalVotos: 234,
      totalReseñas: 89
    },
    ocasiones: ["casual", "trabajo", "noche"],
    temporadas: ["todo_año"],
    disponiblePY: true,
    precioPYG: { min: 80000, max: 90000, bissoux: 85000 },
    comunidadPY: { loTienen: 189, loQuieren: 345, loProbaron: 123 }
  },
  {
    id: "frag_09",
    slug: "j-adore-dior-edp",
    nombre: "J'adore",
    marca: { slug: "dior", nombre: "Dior", pais: "Francia" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "femenino",
    familia: "Floral",
    año: 1999,
    perfumista: "François Demachy",
    descripcion: "J'adore es una joya floral clásica de Dior, celebrada por su composición floral absoluta.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [{ slug: "bergamota", nombre: "Bergamota" }],
      corazon: [{ slug: "jazmin", nombre: "Jazmín" }],
      fondo: [{ slug: "almizcle", nombre: "Almizcle" }]
    },
    acordes: [{ nombre: "Floral", porcentaje: 95 }],
    metricas: { longevidad: 8.5, sillage: 8.0, precioCalidad: 7.0, rating: 4.5, totalVotos: 2000, totalReseñas: 450 },
    ocasiones: ["noche", "formal"],
    temporadas: ["todo_año"],
    disponiblePY: true,
    precioPYG: { min: 250000, max: 320000, bissoux: 280000 },
    comunidadPY: { loTienen: 654, loQuieren: 987, loProbaron: 321 }
  },
  {
    id: "frag_10",
    slug: "creed-aventus-edp",
    nombre: "Aventus",
    marca: { slug: "creed", nombre: "Creed", pais: "Reino Unido" },
    categoria: "nicho",
    concentracion: "EDP",
    genero: "masculino",
    familia: "Frutado Amaderado",
    año: 2010,
    perfumista: "Olivier Creed",
    descripcion: "Aventus es una leyenda de la perfumería nicho, famosa por su nota de piña tropical.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [{ slug: "pina", nombre: "Piña" }],
      corazon: [{ slug: "jacaranda", nombre: "Jacarandá" }],
      fondo: [{ slug: "almizcle", nombre: "Almizcle" }]
    },
    acordes: [{ nombre: "Frutado", porcentaje: 80 }],
    metricas: { longevidad: 9.0, sillage: 8.5, precioCalidad: 6.5, rating: 4.7, totalVotos: 3500, totalReseñas: 812 },
    ocasiones: ["casual", "trabajo"],
    temporadas: ["todo_año"],
    disponiblePY: false,
    precioPYG: { min: 450000, max: 550000, bissoux: null },
    comunidadPY: { loTienen: 234, loQuieren: 1203, loProbaron: 456 }
  },
  {
    id: "frag_11",
    slug: "eros-versace-edp",
    nombre: "Eros",
    marca: { slug: "versace", nombre: "Versace", pais: "Italia" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "masculino",
    familia: "Aromático",
    año: 2012,
    perfumista: "Aurelien Guichard",
    descripcion: "Eros es una fragancia sensual y poderosa, perfecta para noches memorables.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [{ slug: "menta", nombre: "Menta" }],
      corazon: [{ slug: "jazmin", nombre: "Jazmín" }],
      fondo: [{ slug: "cedro", nombre: "Cedro" }]
    },
    acordes: [{ nombre: "Aromático", porcentaje: 75 }],
    metricas: { longevidad: 8.0, sillage: 8.5, precioCalidad: 7.5, rating: 4.4, totalVotos: 1800, totalReseñas: 420 },
    ocasiones: ["noche"],
    temporadas: ["todo_año"],
    disponiblePY: true,
    precioPYG: { min: 200000, max: 280000, bissoux: 240000 },
    comunidadPY: { loTienen: 445, loQuieren: 678, loProbaron: 234 }
  },
  {
    id: "frag_12",
    slug: "black-opium-ysl-edp",
    nombre: "Black Opium",
    marca: { slug: "ysl", nombre: "YSL", pais: "Francia" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "femenino",
    familia: "Oriental Gourmand",
    año: 2014,
    perfumista: "Anne Flipo",
    descripcion: "Black Opium es una fragancia sofisticada y sensual con notas de café y vainilla.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [{ slug: "cafe", nombre: "Café" }],
      corazon: [{ slug: "flor-blanca", nombre: "Flor Blanca" }],
      fondo: [{ slug: "vainilla", nombre: "Vainilla" }]
    },
    acordes: [{ nombre: "Gourmand", porcentaje: 85 }],
    metricas: { longevidad: 8.5, sillage: 8.0, precioCalidad: 7.0, rating: 4.5, totalVotos: 2100, totalReseñas: 489 },
    ocasiones: ["noche"],
    temporadas: ["todo_año"],
    disponiblePY: true,
    precioPYG: { min: 220000, max: 300000, bissoux: 260000 },
    comunidadPY: { loTienen: 512, loQuieren: 834, loProbaron: 287 }
  },
  {
    id: "frag_13",
    slug: "luna-rossa-prada-edt",
    nombre: "Luna Rossa",
    marca: { slug: "prada", nombre: "Prada", pais: "Italia" },
    categoria: "diseñador",
    concentracion: "EDT",
    genero: "masculino",
    familia: "Amaderado Aromático",
    año: 1997,
    perfumista: "Antoine Maisondieu",
    descripcion: "Luna Rossa es un clásico italiano con un perfil fresco y amaderado.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [{ slug: "limon", nombre: "Limón" }],
      corazon: [{ slug: "ambroxan", nombre: "Ambroxan" }],
      fondo: [{ slug: "cedro", nombre: "Cedro" }]
    },
    acordes: [{ nombre: "Amaderado", porcentaje: 70 }],
    metricas: { longevidad: 7.5, sillage: 7.0, precioCalidad: 7.5, rating: 4.3, totalVotos: 1456, totalReseñas: 334 },
    ocasiones: ["trabajo", "casual"],
    temporadas: ["primavera", "verano"],
    disponiblePY: true,
    precioPYG: { min: 180000, max: 240000, bissoux: 210000 },
    comunidadPY: { loTienen: 378, loQuieren: 567, loProbaron: 198 }
  },
  {
    id: "frag_14",
    slug: "opium-ysl-edp",
    nombre: "Opium",
    marca: { slug: "ysl", nombre: "YSL", pais: "Francia" },
    categoria: "diseñador",
    concentracion: "EDP",
    genero: "femenino",
    familia: "Oriental Especiado",
    año: 1977,
    perfumista: "Jean-Claude Ellena",
    descripcion: "Opium es un clásico controvertido y fascinante de YSL, con un perfil oriental profundo.",
    imagen: "https://fimgs.net/mdimg/perfume/375x500.32697.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.32697.jpg"],
    piramide: {
      salida: [{ slug: "clavo", nombre: "Clavo" }],
      corazon: [{ slug: "canela", nombre: "Canela" }],
      fondo: [{ slug: "almizcle", nombre: "Almizcle" }]
    },
    acordes: [{ nombre: "Oriental", porcentaje: 90 }],
    metricas: { longevidad: 9.0, sillage: 9.0, precioCalidad: 8.0, rating: 4.6, totalVotos: 2845, totalReseñas: 623 },
    ocasiones: ["noche"],
    temporadas: ["otoño", "invierno"],
    disponiblePY: true,
    precioPYG: { min: 240000, max: 320000, bissoux: 280000 },
    comunidadPY: { loTienen: 423, loQuieren: 712, loProbaron: 289 }
  }
]

export const DEMO_RESENAS: Resena[] = [
  {
    id: "rev_01",
    usuario: {
      username: "marisolcde",
      ciudad: "Ciudad del Este",
      avatar: null,
      totalReseñas: 23
    },
    fragancia: {
      slug: "lattafa-oud-for-glory",
      nombre: "Oud for Glory",
      marca: "Lattafa"
    },
    rating: 5,
    metricas: { longevidad: 10, sillage: 9, precioCalidad: 10 },
    texto: "Lo uso todos los días, dura más de 12 horas fácil. Lo pedí por Instagram a Bissoux y llegó en 2 días perfectamente embalado con papel burbuja. El mejor árabe que probé en mi vida y a ese precio es una locura.",
    tags: ["Árabe", "Duración bestial", "Noche", "Precio/calidad"],
    ocasionUso: "noche",
    util: 47,
    creadoEn: "2025-03-15T18:00:00Z"
  },
  {
    id: "rev_02",
    usuario: {
      username: "rodrigo_asu",
      ciudad: "Asunción",
      avatar: null,
      totalReseñas: 11
    },
    fragancia: {
      slug: "sauvage-dior-edp",
      nombre: "Sauvage",
      marca: "Dior"
    },
    rating: 4,
    metricas: { longevidad: 8, sillage: 8, precioCalidad: 6 },
    texto: "Clásico que nunca falla. La proyección es brutal las primeras 3 horas. Llegó rápido desde CDE, bien protegido con mucho cuidado en el embalaje. Lo recomiendo para la oficina o salidas.",
    tags: ["Diseñador", "Oficina", "Todo el año", "Confiable"],
    ocasionUso: "trabajo",
    util: 31,
    creadoEn: "2025-02-28T10:00:00Z"
  },
  {
    id: "rev_03",
    usuario: {
      username: "vale.perfumes",
      ciudad: "Encarnación",
      avatar: null,
      totalReseñas: 8
    },
    fragancia: {
      slug: "good-girl-carolina-herrera-edp",
      nombre: "Good Girl",
      marca: "Carolina Herrera"
    },
    rating: 5,
    metricas: { longevidad: 9, sillage: 8, precioCalidad: 8 },
    texto: "Lo recibí en 3 días en Encarnación, venía perfectamente embalado. El perfume es una locura, todo el mundo me pregunta qué uso. Ya es mi favorito para salidas nocturnas.",
    tags: ["Diseñador", "Noche", "Regalo", "Envío rápido"],
    ocasionUso: "noche",
    util: 28,
    creadoEn: "2025-01-20T14:00:00Z"
  }
]

export const DEMO_GLOSARIO: EntradaGlosario[] = [
  {
    slug: "piramide-olfativa",
    termino: "Pirámide olfativa",
    categoria: "estructura",
    definicion: "La estructura de un perfume en 3 capas que se perciben en distintos momentos: notas de salida (lo primero que olés, dura 15-30 min), notas de corazón (el alma del perfume, 2-4 hs) y notas de fondo (lo que queda en tu piel horas después).",
    ejemplo: "En Sauvage de Dior: bergamota arriba, lavanda en el medio, cedro y ambroxan al final."
  },
  {
    slug: "sillage",
    termino: "Sillage",
    pronunciacion: "si-yash",
    categoria: "intensidad",
    definicion: "La estela olfativa que dejás al pasar. Un sillage alto significa que la gente nota tu perfume al entrar a un cuarto. Uno discreto solo lo notás vos o alguien muy cerca.",
    ejemplo: "Los perfumes árabes como Oud for Glory tienen sillage muy alto. Acqua di Giò tiene sillage discreto — ideal para oficina."
  },
  {
    slug: "longevidad",
    termino: "Longevidad",
    categoria: "intensidad",
    definicion: "Cuánto tiempo dura el perfume en tu piel. Depende de la concentración, las notas de fondo y tu tipo de piel. La piel seca y el calor reducen la longevidad.",
    ejemplo: "Los EDP duran más que los EDT. Los perfumes árabes suelen ser los más duraderos — 8 a 12 horas fácil."
  },
  {
    slug: "edp-edt",
    termino: "EDP vs EDT",
    categoria: "intensidad",
    definicion: "La concentración de aceites perfumados. EDP (Eau de Parfum) tiene 15-20% de aceite y dura 6-8 horas. EDT (Eau de Toilette) tiene 5-15% y dura 3-5 horas. A más concentración, más duración y más intensidad.",
    ejemplo: "Bleu de Chanel EDP dura más y es más profundo que el Bleu de Chanel EDT, aunque el perfil olfativo es similar."
  },
  {
    slug: "oud",
    termino: "Oud (عود)",
    categoria: "arabe",
    definicion: "La nota más valiosa de la perfumería árabe. Proviene de la madera de agarwood infectada con un hongo específico. Olor terroso, oscuro, ahumado y único. Es el 'oro negro' de la perfumería — muy potente y muy duradero.",
    ejemplo: "Lattafa Oud for Glory y Al Haramain Amber Oud son ejemplos perfectos del oud en toda su expresión."
  },
  {
    slug: "dupe",
    termino: "Dupe",
    categoria: "mercado",
    definicion: "Una fragancia inspirada en otra más cara. No es una copia ilegal — es una fragancia independiente con perfil olfativo similar, elaborada con sus propias materias primas. Los dupes premium de Bissoux usan ingredientes de calidad.",
    ejemplo: "Desert Storm de Bissoux Select es un dupe premium inspirado en Sauvage de Dior, a menos de un tercio del precio."
  },
  {
    slug: "layering",
    termino: "Layering",
    categoria: "mercado",
    definicion: "La técnica de combinar dos o más perfumes para crear tu fragancia única. Muy popular en la cultura árabe. Bissoux enseña esta técnica en sus redes con combinaciones probadas.",
    ejemplo: "Un fresco como Acqua di Giò de base + un oriental como Amber Oud encima crea una combinación única y personalizada."
  },
  {
    slug: "nicho-vs-disenador",
    termino: "Nicho vs Diseñador",
    categoria: "mercado",
    definicion: "Diseñador: grandes casas de moda (Dior, Chanel, YSL) con producción masiva y muy accesibles. Nicho: casas independientes enfocadas en perfumería pura (Creed, Maison Margiela, Amouage) con menor producción y mayor exclusividad.",
    ejemplo: "Sauvage es diseñador. Aventus de Creed es nicho. Ambos son excelentes, pero apuntan a experiencias distintas."
  }
]
