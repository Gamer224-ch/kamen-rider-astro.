export interface MangaComicItem {
  id: string;
  title: string;
  japaneseTitle?: string;
  author: string;
  illustrator?: string;
  releaseYear: string;
  volumes?: string;
  format: "Manga" | "Cómic Americano" | "Webcomic / Manhwa";
  canonType: "Original de Shotaro Ishinomori" | "Canon Oficial / Secuela Directa" | "Reinvención / Spin-off Canónico" | "Adaptación Oficial Internacional";
  eraRelation: "Showa" | "Heisei" | "Reiwa" | "Multiverso";
  coverImage?: string;
  accentColor: string;
  synopsis: string;
  keyFeatures: string[];
  historicalImpact: string;
}

export const mangasComicsData: MangaComicItem[] = [
  {
    id: "kamen-rider-1971-ishinomori",
    title: "Kamen Rider (Manga Original)",
    japaneseTitle: "仮面ライダー",
    author: "Shotaro Ishinomori",
    illustrator: "Shotaro Ishinomori",
    releaseYear: "1971",
    volumes: "4 volúmenes (Bessatsu Shōnen Sunday / Shōnen Magazine)",
    format: "Manga",
    canonType: "Original de Shotaro Ishinomori",
    eraRelation: "Showa",
    coverImage: "/mangas/manga-kamen-rider-1971.jpg",
    accentColor: "#22c55e",
    synopsis: "La génesis primordial escrita e ilustrada de puño y letra por el creador de la franquicia, el legendario mangaka Shotaro Ishinomori. Takeshi Hongo es secuestrado por la siniestra organización secreta Shocker para ser transformado en un cíborg saltamontes con fuerza y agilidad sobrehumanas. A diferencia del tono tokiwa de la serie de TV, el manga es notablemente más oscuro, melancólico, filosófico y sangriento.",
    keyFeatures: [
      "Takeshi Hongo muere trágicamente en la batalla contra Shocker en el volumen 2 tras recibir un disparo mortal en la cabeza",
      "Hayato Ichimonji (Kamen Rider 2) toma el relevo vengando a Hongo",
      "Aparecen los 12 Shocker Riders con bufandas de colores distintos",
      "Al final, el cerebro incorpóreo de Takeshi Hongo es rescatado y lucha telepáticamente junto a Ichimonji"
    ],
    historicalImpact: "Es la piedra angular de toda la mitología. Establece las bases visuales, la anatomía cibernética y el dolor existencial del 'Kaizo Ningen' (humano modificado)."
  },
  {
    id: "kamen-rider-black-manga",
    title: "Kamen Rider Black (Manga)",
    japaneseTitle: "仮面ライダーBlack",
    author: "Shotaro Ishinomori",
    illustrator: "Shotaro Ishinomori",
    releaseYear: "1987 - 1988",
    volumes: "6 volúmenes (Weekly Shōnen Sunday)",
    format: "Manga",
    canonType: "Original de Shotaro Ishinomori",
    eraRelation: "Showa",
    coverImage: "/mangas/manga-black.jpg",
    accentColor: "#fbbf24",
    synopsis: "Ishinomori volvió a dibujar personalmente las aventuras de Kotaro Minami coincidiendo con el estreno de la serie de TV de 1987. No obstante, el manga posee una dimensión de horror corporal y drama trágico incomparablemente más profunda: Kotaro no viste una armadura cibernética de cuero, sino que muta biológicamente en un grotesco monstruo saltamontes humanoide con piel quitinosa real.",
    keyFeatures: [
      "Transformación biológica visceral en lugar de un traje tecnológico",
      "Gorgom es retratado como una conspiración milenaria de élites mundiales políticas y ocultistas",
      "Viajes por el mundo (Nueva York, Europa, Japón) huyendo del culto",
      "Batalla final cruda y desoladora contra su hermano adoptivo Nobuhiko (Shadow Moon)"
    ],
    historicalImpact: "Considerada por la crítica como la obra magna de Ishinomori dentro de la franquicia Kamen Rider, explorando el horror psicológico, la soledad y la maldición del poder mutante."
  },
  {
    id: "kamen-rider-spirits",
    title: "Kamen Rider Spirits & Shin Spirits",
    japaneseTitle: "仮面ライダーSPIRITS / 新・仮面ライダーSPIRITS",
    author: "Kenichi Muraeda & Shotaro Ishinomori",
    illustrator: "Kenichi Muraeda",
    releaseYear: "2001 - Presente",
    volumes: "SPIRITS: 16 volúmenes | Shin SPIRITS: 38+ volúmenes (Monthly Shōnen Magazine)",
    format: "Manga",
    canonType: "Canon Oficial / Secuela Directa",
    eraRelation: "Showa",
    coverImage: "/mangas/manga-spirits.jpg",
    accentColor: "#ef4444",
    synopsis: "La cumbre del cómic japonés de Kamen Rider supervisada estrechamente por Ishimori Productions. Llena las lagunas canónicas entre los 10 primeros Riders clásicos de Showa (desde Kamen Rider 1 hasta Kamen Rider ZX). Profundiza de forma minuciosa en los orígenes de cada héroe veterano y desata la guerra total definitiva contra el Imperio Badan.",
    keyFeatures: [
      "Protagonizado formalmente por Ryo Murasame (Kamen Rider ZX) como el décimo Rider",
      "Dibuja con lujo de detalle hiperrealista las modificaciones cibernéticas de V3, Riderman, X, Amazon, Stronger, Skyrider y Super-1",
      "Explica qué ocurrió con cada héroe en el lapso temporal posterior al fin de sus series de televisión",
      "Escenas de combate masivas contra comandantes revividos de Shocker, Destron, Delza y Badan"
    ],
    historicalImpact: "El manga más extenso, reverenciado y premiado de la franquicia, catalogado como la biblia definitiva de los 10 Riders legendarios de la era Showa."
  },
  {
    id: "fuuto-pi",
    title: "Futo PI (Fuuto Tantei / Detectives de Fuuto)",
    japaneseTitle: "風都探偵 (Fuuto Tantei)",
    author: "Riku Sanjo (Guionista original de la serie de TV)",
    illustrator: "Masaki Sato",
    releaseYear: "2017 - Presente",
    volumes: "16+ volúmenes (Big Comic Spirits)",
    format: "Manga",
    canonType: "Canon Oficial / Secuela Directa",
    eraRelation: "Heisei",
    coverImage: "/mangas/manga-futo-pi.jpg",
    accentColor: "#10b981",
    synopsis: "Secuela canónica oficial y directa de la aclamada serie de televisión 'Kamen Rider W' (Double). Escrita por el mismo creador y guionista principal de la serie, Riku Sanjo. Shotaro Hidari y Philip continúan resolviendo casos en la Agencia de Detectives Narumi en la Ciudad del Viento (Fuuto) cuando un nuevo sindicato criminal comienza a distribuir Gaia Memories mejoradas con la aparición de la misteriosa joven Tokime.",
    keyFeatures: [
      "100% canónico dentro de la línea de tiempo oficial de Kamen Rider W",
      "Introduce la nueva forma 'FangTrigger' y 'FangMetal', además de armas y Dopants inéditos",
      "Adaptado a una exitosa serie de Anime en 2022 distribuida globalmente",
      "Explora con madurez detectivesca 'hardboiled' crímenes urbanos y la psicología de Philip y Shotaro"
    ],
    historicalImpact: "El primer caso en la historia donde un manga secuela canónica de Kamen Rider recibe una adaptación al anime oficial por Toei Animation y Studio KAI."
  },
  {
    id: "kamen-rider-kuuga-manga",
    title: "Kamen Rider Kuuga (Manga Reboot)",
    japaneseTitle: "仮面ライダークウガ",
    author: "Toshiki Inoue (Guionista de Agito y 555)",
    illustrator: "Hitotsu Yokoshima (Diseños por Shinichiro Shirakura)",
    releaseYear: "2014 - Presente",
    volumes: "22+ volúmenes (HERO'S / Comiplex)",
    format: "Manga",
    canonType: "Reinvención / Spin-off Canónico",
    eraRelation: "Heisei",
    coverImage: "/mangas/manga-kuuga.jpg",
    accentColor: "#dc2626",
    synopsis: "Una reinvención moderna y madura del renacimiento de la Era Heisei. Conecta de forma orgánica e inesperada el universo de 'Kamen Rider Kuuga' con el de 'Kamen Rider Agito', respondiendo a la conexión que en la serie televisiva del 2001 solo fue mencionada sutilmente por el escuadrón G3 de la policía.",
    keyFeatures: [
      "Crossover continuo donde conviven Yusuke Godai (Kuuga), Shouichi Tsugami (Agito) y Makoto Hikawa (G3)",
      "Tono mucho más oscuro, policial y crudo en los asesinatos rituales del juego Guebueru de los Gurongi",
      "Desarrollo profundo de los misterios de las civilizaciones milenarias de Linto y Gurongi"
    ],
    historicalImpact: "Una de las lecturas más populares para fanáticos veteranos de la era Heisei Fase 1, cruzando dos de las series más veneradas de la franquicia."
  },
  {
    id: "kamen-rider-shin-prologue-manga",
    title: "Shin Kamen Rider: Shocker Side (Manga Prequel)",
    japaneseTitle: "真の安らぎはこの世になく-シン・仮面ライダー SHOCKER SIDE-",
    author: "Hideaki Anno & Kyu Sumiyoshi",
    illustrator: "Yow Mutsuki",
    releaseYear: "2022 - 2024",
    volumes: "4 volúmenes (Weekly Young Jump)",
    format: "Manga",
    canonType: "Canon Oficial / Secuela Directa",
    eraRelation: "Reiwa",
    coverImage: "/mangas/manga-shocker-side.jpg",
    accentColor: "#3b82f6",
    synopsis: "Precuela oficial directa de la película 'Shin Kamen Rider' (2023) dirigida por Hideaki Anno (creador de Evangelion). Relata el trágico y retorcido origen de la organización Shocker (Sustainable Happiness Organization with Computational Knowledge Embedded Remodeling) y la vida de Ichiro Midorikawa antes de transformarse en Kamen Rider No. 0 (Butterfly Augment).",
    keyFeatures: [
      "Explora el dolor y la filosofía de la felicidad humana según la superinteligencia artificial J (Habitat)",
      "Muestra la creación y el trasfondo de los Augments: Kumo (Araña), Komori (Murciélago), Hachi (Avispa) y Kamakiri-Ebi",
      "Profundiza en la relación familiar entre el Dr. Hiroshi Midorikawa, su hija Ruriko y su hijo Ichiro"
    ],
    historicalImpact: "Pieza canónica fundamental para comprender al 100% los motivos de los antagonistas de la aclamada película cinematográfica Shin Kamen Rider."
  },
  {
    id: "kamen-rider-zero-one-titan-comics",
    title: "Kamen Rider Zero-One (Titan Comics)",
    japaneseTitle: "Kamen Rider: Zero-One",
    author: "Brandon Easton (Marvel / DC / Transformers)",
    illustrator: "Hendry Prasetya (Mighty Morphin Power Rangers)",
    releaseYear: "2022 - 2023",
    volumes: "4 números / Miniserie gráfica recopilatoria",
    format: "Cómic Americano",
    canonType: "Adaptación Oficial Internacional",
    eraRelation: "Reiwa",
    coverImage: "/mangas/manga-zero-one.jpg",
    accentColor: "#eab308",
    synopsis: "El primer cómic estadounidense oficial en formato comic-book grapado occidental publicado por Titan Comics en asociación directa con Toei Company. Ambientado en el universo de la serie que inauguró la Era Reiwa (Kamen Rider Zero-One), Aruto Hiden enfrenta a una nueva amenaza ciberterrorista mientras lidera Hiden Intelligence.",
    keyFeatures: [
      "Cómic a todo color estilo estadounidense por el aclamado dibujante Hendry Prasetya",
      "Introduce a una nueva villana original creada para el cómic: Ragnarok",
      "Aruto Hiden y su secretaria Humagear Izu enfrentan dilemas de inteligencia artificial con acción cinematográfica occidental",
      "Portadas variantes de artistas estelares como Derrick Chew, InHyuk Lee y Ejikure"
    ],
    historicalImpact: "Marcó un hito histórico de expansión transmedia internacional, siendo el primer proyecto de cómic oficial de Kamen Rider producido en Estados Unidos con aprobación de Toei."
  },
  {
    id: "kamen-rider-amazon-manga",
    title: "Kamen Rider Amazon (Manga)",
    japaneseTitle: "仮面ライダーアマゾン",
    author: "Shotaro Ishinomori",
    illustrator: "Shotaro Ishinomori",
    releaseYear: "1974 - 1975",
    volumes: "1 volumen (TV Magazine / Kodansha)",
    format: "Manga",
    canonType: "Original de Shotaro Ishinomori",
    eraRelation: "Showa",
    coverImage: "/mangas/manga-amazon.jpg",
    accentColor: "#f97316",
    synopsis: "La salvaje versión en viñetas de Daisuke Yamamoto (Amazon). Criado en la selva amazónica tras un accidente aéreo, el anciano chamán Bago le implanta el brazalete místico GiGi en el brazo antes de morir a manos de Gorgos (el Demonio de Diez Caras). En Tokio, Amazon se comunica por instintos primitivos mientras despedaza a los monstruos de Geddon con sus garras y mordiscos.",
    keyFeatures: [
      "Trazo expresivo y feral con el sello inconfundible de Ishinomori",
      "Acento en el choque cultural entre un niño salvaje y la moderna y deshumanizada urbe de Tokio",
      "Combate sangriento con el Dai Setsudan (Gran Corte Seccionador)"
    ],
    historicalImpact: "Una de las obras más distintivas y atrevidas del autor, rompiendo con el héroe tecnológico urbano tradicional."
  },
  {
    id: "kamen-rider-amazons-gaiden-hotarubi",
    title: "Kamen Rider Amazons Gaiden: Hotarubi",
    japaneseTitle: "仮面ライダーアマゾンズ外伝 蛍火",
    author: "Shinjiro & Yasuko Kobayashi (Supervisión)",
    illustrator: "Shinjiro",
    releaseYear: "2018 - 2020",
    volumes: "5 volúmenes (Morning Two / Kodansha)",
    format: "Manga",
    canonType: "Canon Oficial / Secuela Directa",
    eraRelation: "Heisei",
    coverImage: "/mangas/manga-amazons-hotarubi.jpg",
    accentColor: "#16a34a",
    synopsis: "Secuela y spin-off oficial directo de la aclamada serie para adultos 'Kamen Rider Amazons' (2016). Situada tras los eventos de la serie, sigue a un nuevo protagonista, Hotaru, y a un grupo de Amazons que intentan sobrevivir ocultos en las sombras mientras el equipo de exterminio de Nozama y nuevas amenazas biológicas los cazan sin piedad.",
    keyFeatures: [
      "Expande el oscuro y sangriento universo de Kamen Rider Amazons tras las dos temporadas",
      "Introduce nuevos diseños de Amazons y dilemas morales sobre el hambre y la humanidad",
      "Mantiene el tono visceral, adulto y trágico característico de la obra de Yasuko Kobayashi"
    ],
    historicalImpact: "Pieza fundamental para los seguidores de Amazons que conecta y profundiza el destino de los sobrevivientes."
  },
  {
    id: "tojima-wants-to-be-a-kamen-rider",
    title: "Tojima Wants to Be a Kamen Rider",
    japaneseTitle: "東島丹三郎は仮面ライダーになりたい",
    author: "Yokusaru Shibata (en colaboración con Ishimori Pro y Toei)",
    illustrator: "Yokusaru Shibata",
    releaseYear: "2018 - Presente",
    volumes: "15+ volúmenes (Hero's / Comiplex)",
    format: "Manga",
    canonType: "Reinvención / Spin-off Canónico",
    eraRelation: "Showa",
    coverImage: "/mangas/manga-tojima.jpg",
    accentColor: "#22c55e",
    synopsis: "Tanzaburo Tojima es un hombre de 40 años que ha dedicado toda su vida a entrenar su cuerpo y espíritu con el único sueño de convertirse en un auténtico Kamen Rider. Justo cuando está a punto de rendirse, descubre que la organización maligna Shocker existe en la vida real, poniéndose una máscara de juguete de Ichigo para enfrentarlos.",
    keyFeatures: [
      "Comedia de acción con un profundo amor y respeto por la era clásica de Kamen Rider (1971)",
      "Incluye fanáticos apasionados que asumen los roles de V3, Riderman y Electro-Wave Human Tackle",
      "Adaptado a una exitosa serie de Anime oficial"
    ],
    historicalImpact: "Un fenómeno de culto que celebra la pasión de los fanáticos adultos por el espíritu heroico original de Shotaro Ishinomori."
  }
];
