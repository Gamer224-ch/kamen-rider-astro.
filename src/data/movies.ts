export interface MovieSpecialItem {
  id: string;
  title: string;
  japaneseTitle?: string;
  releaseYear: string;
  type: "Película Cinematográfica" | "Especial de TV" | "V-Cinema / Película Directa a Video" | "Serie Web / Streaming Exclusiva" | "Crossover Masivo / Taisen";
  era: "Showa" | "Heisei (Fase 1)" | "Heisei (Fase 2 / Neo-Heisei)" | "Reiwa" | "Reinicio / Adulto";
  canonStatus: "Canon Oficial" | "Línea Temporal Alternativa / Multiverso" | "Hito Histórico Conmemorativo";
  durationOrEpisodes: string;
  featuredRiders: string[];
  accentColor: string;
  synopsis: string;
  highlights: string[];
  importance: string;
}

export const moviesSpecialsData: MovieSpecialItem[] = [
  // --- ERA SHOWA ---
  {
    id: "go-go-kamen-rider",
    title: "Go Go Kamen Rider",
    japaneseTitle: "ゴーゴー仮面ライダー",
    releaseYear: "1971",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "25 min (Toei Manga Matsuri)",
    featuredRiders: ["Takeshi Hongo (Kamen Rider 1)"],
    accentColor: "#22c55e",
    synopsis: "La primera incursión cinematográfica en pantalla grande de la franquicia Kamen Rider en el festival Toei Manga Matsuri. Takeshi Hongo enfrenta al siniestro mutante Tokageron y a un ejército de Kaijins revividos de Shocker.",
    highlights: [
      "Primera aparición de Kamen Rider en celuloide cinematográfico de 35mm",
      "Combate culminante en el estadio con la primera demostración del legendario Rider Kick en pantalla gigante"
    ],
    importance: "El inicio histórico de la tradición de películas cinematográficas veraniegas de Toei."
  },
  {
    id: "kamen-rider-vs-shocker",
    title: "Kamen Rider vs. Shocker",
    japaneseTitle: "仮面ライダー対ショッカー",
    releaseYear: "1972",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "32 min",
    featuredRiders: ["Hayato Ichimonji (Kamen Rider 2)", "Takeshi Hongo (Kamen Rider 1)"],
    accentColor: "#ef4444",
    synopsis: "Shocker secuestra al eminente físico Dr. Daidōji para robar los planos de la poderosa arma antisísmica GX. Hongo e Ichimonji luchan hombro a hombro como el legendario Doble Rider contra Zanbronzzo y un batallón revivido.",
    highlights: [
      "Primera película que presenta formalmente a los 'Double Riders' (1 y 2) luchando juntos en el cine",
      "Coreografía acrobática a caballo y persecuciones a motor de alto impacto"
    ],
    importance: "Consolidó la fórmula de unión de héroes que definiría el tokusatsu por medio siglo."
  },
  {
    id: "kamen-rider-vs-hell-ambassador",
    title: "Kamen Rider vs. The Ambassador from Hell",
    japaneseTitle: "仮面ライダー対じごく大使",
    releaseYear: "1972",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "46 min",
    featuredRiders: ["Takeshi Hongo (Kamen Rider 1)", "Hayato Ichimonji (Kamen Rider 2)"],
    accentColor: "#fbbf24",
    synopsis: "El Embajador del Infierno usa el cañón destructivo de superrayo solar de Shocker para arrasar Tokio. Takeshi Hongo cae en una trampa en el monte Fuji debiendo superar una emboscada masiva para salvar a la capital japonesa.",
    highlights: [
      "Filmada en espectaculares paisajes naturales de las faldas del Monte Fuji",
      "Aparición del temible Kamikiri Kid y batalla aérea motorizada"
    ],
    importance: "Hito cumbre de la primera serie original de 1971."
  },
  {
    id: "kamen-rider-v3-movie",
    title: "Kamen Rider V3: The Movie",
    japaneseTitle: "仮面ライダーV3",
    releaseYear: "1973",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "25 min",
    featuredRiders: ["Shiro Kazami (V3)", "Kamen Rider 1", "Kamen Rider 2"],
    accentColor: "#10b981",
    synopsis: "Destron desata al temible monstruo lanzallamas Cannon Buffalo para aniquilar la iglesia donde se resguardan secretos atómicos. V3 recibe el apoyo heroico de sus 'hermanos mayores' Rider 1 y 2.",
    highlights: [
      "Inolvidables acrobacias en la cima de chimeneas industriales y canteras con dinamita real",
      "Demostración de los '26 Secretos de V3'"
    ],
    importance: "Elevó la intensidad del peligro y el uso de pirotecnia práctica en el cine japonés."
  },
  {
    id: "five-riders-vs-king-dark",
    title: "Five Riders vs. King Dark",
    japaneseTitle: "五人ライダー対キングダーク",
    releaseYear: "1974",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "29 min",
    featuredRiders: ["Keisuke Jin (Kamen Rider X)", "Rider 1", "Rider 2", "V3", "Riderman"],
    accentColor: "#3b82f6",
    synopsis: "El siniestro coloso King Dark de G.O.D. envía a sus monstruos mitológicos revividos para apoderarse de Tokio. Keisuke Jin une fuerzas con los cuatro Riders precedentes formando el primer escuadrón de 5 Riders de la historia.",
    highlights: [
      "Primera vez que Riderman lucha en pantalla cinematográfica junto a sus compañeros",
      "Aparición monumental del mecha gigante King Dark sentado en su trono"
    ],
    importance: "Estableció el concepto de 'Generaciones de Riders' coordinadas."
  },
  {
    id: "all-together-seven-kamen-riders",
    title: "All Together! Seven Kamen Riders!!",
    japaneseTitle: "全員集合!7人の仮面ライダー!!",
    releaseYear: "1976",
    type: "Especial de TV",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "45 min (Especial de Año Nuevo)",
    featuredRiders: ["Stronger", "Amazon", "X", "Riderman", "V3", "Rider 2", "Rider 1"],
    accentColor: "#f59e0b",
    synopsis: "Especial televisivo transmitido para celebrar el año nuevo y el final de la primera era de Kamen Rider tras la caída del Ejército Delza en Stronger. Los 7 héroes humanos se quitan el casco ante Tobei Tachibana.",
    highlights: [
      "Aparición de todos los actores originales civiles sin cascos juntos en pantalla",
      "Tributo al mentor legendario Tobei Tachibana ('Oyasan')"
    ],
    importance: "El cierre apoteósico de la primera época dorada (1971-1976)."
  },
  {
    id: "eight-riders-vs-galaxy-king",
    title: "Kamen Rider: Eight Riders vs. Galaxy King",
    japaneseTitle: "仮面ライダー 8人ライダーVS銀河王",
    releaseYear: "1980",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "45 min",
    featuredRiders: ["Hiroshi Tsukuba (Skyrider)", "Los 7 Riders Legendarios"],
    accentColor: "#84cc16",
    synopsis: "El extraterrestre Rey Galáctico viaja a la Tierra escapando de una supernova para robar la fórmula de energía de hidrógeno del profesor Kudo. Skyrider y los 7 veteranos emprenden una ofensiva combinada en las montañas.",
    highlights: [
      "Uso espectacular del 'Sailing Jump' (vuelo de Skyrider) en combates aéreos",
      "Ocho héroes sincronizando sus patadas y ataques definitivos simultáneamente"
    ],
    importance: "La mayor producción fílmica del reinicio de 1979."
  },
  {
    id: "birth-of-10th-zx-special",
    title: "Birth of the 10th! Kamen Riders All Together!! (ZX)",
    japaneseTitle: "10号誕生!仮面ライダー全員集合!!",
    releaseYear: "1984",
    type: "Especial de TV",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "46 min",
    featuredRiders: ["Ryo Murasame (Kamen Rider ZX)", "Los 9 Riders Clásicos"],
    accentColor: "#ef4444",
    synopsis: "Ryo Murasame es convertido por el Imperio Badan en el décimo cíborg supremo. Tras ser rescatado y recuperar su conciencia, se une a los 9 Riders legendarios para destruir el arma de distorsión espacial de Badan.",
    highlights: [
      "Única aparición televisiva protagónica de Kamen Rider ZX",
      "Arsenal ninja futurista: shurikens cibernéticos, bombas de humo y cadena electromagnética"
    ],
    importance: "Consagró a Kamen Rider ZX como el décimo Rider oficial del canon Showa."
  },
  {
    id: "kamen-rider-black-movies",
    title: "Kamen Rider Black: Hurry to Onigashima & Evil Pass",
    japaneseTitle: "仮面ライダーBLACK 鬼ヶ島へ急行せよ / 恐怖!悪魔峠の館",
    releaseYear: "1988",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "2 películas (25 min c/u)",
    featuredRiders: ["Kotaro Minami (Kamen Rider Black)"],
    accentColor: "#fbbf24",
    synopsis: "Doble entrega cinematográfica donde Kotaro Minami viaja primero a la Isla del Diablo para rescatar niños dotados de poderes telequinéticos secuestrados por Gorgom, y luego desentraña una mansión diabólica de fantasmas creados con biotecnología.",
    highlights: [
      "Persecuciones a máxima velocidad con la moto inteligente Battle Hopper y Road Sector",
      "Atmósfera de terror gótico y suspense psicológico"
    ],
    importance: "Ampliaron la popularidad arrolladora de Kotaro Minami en las salas de cine."
  },
  {
    id: "kamen-rider-black-rx-3d",
    title: "Kamen Rider Black RX: Stay in the World (3D)",
    japaneseTitle: "仮面ライダーBLACK RX 3Dワールド",
    releaseYear: "1989",
    type: "Especial de TV",
    era: "Showa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "17 min (Cortometraje 3D para parques temáticos)",
    featuredRiders: ["Kotaro Minami (Black RX, Robo Rider, Bio Rider)", "Kamen Rider Black"],
    accentColor: "#22c55e",
    synopsis: "El Imperio Crisis crea un dispositivo dimensional para atrapar a Kotaro. En esta dimensión imposible, Black RX lucha mano a mano con sus formas alternas (Robo Rider y Bio Rider) e insólitamente con su yo del pasado, Kamen Rider Black.",
    highlights: [
      "Primera producción filmada en tecnología estereoscópica 3D de la franquicia",
      "La única vez donde Black y Black RX aparecen juntos luchando en el mismo plano"
    ],
    importance: "Pieza de culto histórica que despide las transmisiones clásicas de la televisión japonesa."
  },

  // --- TRILOGÍA DE PELÍCULAS DE LOS 90 (FASCÍCULO DE CINE OSCURO) ---
  {
    id: "shin-kamen-rider-prologue",
    title: "Shin Kamen Rider: Prologue",
    japaneseTitle: "真・仮面ライダー 序章（プロローグ）",
    releaseYear: "1992",
    type: "V-Cinema / Película Directa a Video",
    era: "Reinicio / Adulto",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "88 min",
    featuredRiders: ["Shin Kazamatsuri (Kamen Rider Shin)"],
    accentColor: "#15803d",
    synopsis: "Proyecto dirigido al público adulto concebido personalmente por Shotaro Ishinomori. El piloto de motocross Shin Kazamatsuri es objeto de experimentación genética celular con ADN de saltamontes. Cuando experimenta dolor o ira, muta a través de una desgarradora transformación orgánica sin trajes mecánicos.",
    highlights: [
      "Calificación para adultos por violencia gráfica explícita, decapitación y mutación orgánica",
      "Ausencia total de cinturón de transformación; el Rider es un mutante biológico puro"
    ],
    importance: "La visión más visceral, terrorífica y pura de la idea original de Ishinomori."
  },
  {
    id: "kamen-rider-zo",
    title: "Kamen Rider ZO",
    japaneseTitle: "仮面ライダーZO",
    releaseYear: "1993",
    type: "Película Cinematográfica",
    era: "Reinicio / Adulto",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "48 min",
    featuredRiders: ["Masaru Aso (Kamen Rider ZO)"],
    accentColor: "#047857",
    synopsis: "Dirigida por el aclamado maestro de los efectos especiales Keita Amemiya. Masaru Aso despierta de un coma en el bosque guiado por una llamada telepática para proteger a Hiroshi, el hijo de su creador, del letal organismo biomecánico Doras.",
    highlights: [
      "Efectos prácticos con animatrónica, marionetas y stop-motion de nivel maestro",
      "Diseño estilizado con toques biomecánicos de pulido brillo insectoide"
    ],
    importance: "Película conmemorativa del 20 aniversario, elogiada mundialmente por su artesanía visual."
  },
  {
    id: "kamen-rider-j",
    title: "Kamen Rider J",
    japaneseTitle: "仮面ライダーJ",
    releaseYear: "1994",
    type: "Película Cinematográfica",
    era: "Reinicio / Adulto",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "47 min",
    featuredRiders: ["Kouji Segawa (Kamen Rider J)"],
    accentColor: "#059669",
    synopsis: "El reportero ecologista Kouji Segawa es asesinado por los emisarios de Fog Mother mientras defendía a una niña inocente. Los espíritus de la Tierra lo reviven infundiéndole el sagrado 'J-Power' para detener el canibalismo planetario de Fog.",
    highlights: [
      "Transformación en 'Jumbo Formation', el primer y único Kamen Rider de tamaño colosal gigante (40 metros)",
      "Batalla monumental contra la nave nodriza viviente Fog Mother"
    ],
    importance: "Cierra la trilogía cinematográfica de los años 90 previa al salto al siglo XXI."
  },
  {
    id: "kamen-rider-world",
    title: "Kamen Rider World (3D)",
    japaneseTitle: "仮面ライダーワールド",
    releaseYear: "1994",
    type: "Película Cinematográfica",
    era: "Showa",
    canonStatus: "Hito Histórico Conmemorativo",
    durationOrEpisodes: "9 min",
    featuredRiders: ["ZO", "J", "Shin", "Black RX", "Kamen Rider 1"],
    accentColor: "#0ea5e9",
    synopsis: "El temible monstruo mutante Shadow Moon revive junto a un contingente de bestias de ZO y J. Kamen Rider J y ZO unen sus fuerzas, convocando el respaldo de Shin, Black RX y Kamen Rider 1.",
    highlights: [
      "Jumbo J combatiendo junto a ZO en tamaño real",
      "Reunión de los 5 últimos Riders de la era clásica en una misma pantalla"
    ],
    importance: "Celebración que unió a los héroes de Amemiya e Ishinomori."
  },

  // --- ERA HEISEI (FASE 1) ---
  {
    id: "agito-project-g4",
    title: "Kamen Rider Agito: Project G4",
    japaneseTitle: "劇場版 仮面ライダーアギト PROJECT G4",
    releaseYear: "2001",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "70 min",
    featuredRiders: ["Agito", "G3-X", "Gills", "G4 (Antagonista militar)"],
    accentColor: "#f59e0b",
    synopsis: "Las Fuerzas de Autodefensa de Japón roban los planos descartados del traje policial G3 para construir G4: una armadura militar letal que sobrecarga la mente de su usuario hasta la muerte para anticipar ataques de los Señores Antiguos.",
    highlights: [
      "Conflicto moral desgarrador entre el policía Makoto Hikawa y el teniente Shiro Mizuki",
      "La primera película cinematográfica de la Era Heisei, estableciendo el récord de taquilla de la época"
    ],
    importance: "Inauguró la era de superproducciones fílmicas modernas con temáticas adultas y políticas."
  },
  {
    id: "ryuki-episode-final",
    title: "Kamen Rider Ryuki: Episode Final",
    japaneseTitle: "劇場版 仮面ライダー龍騎 EPISODE FINAL",
    releaseYear: "2002",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Línea Temporal Alternativa / Multiverso",
    durationOrEpisodes: "77 min",
    featuredRiders: ["Ryuki", "Knight", "Femme", "Ryuga", "Ouja", "Zolda"],
    accentColor: "#ef4444",
    synopsis: "Quedan solo seis Riders con vida en la Guerra de los Espejos. Mientras el tiempo límite se agota, aparece Kamen Rider Femme buscando venganza y una versión oscura nacida del reflejo del propio Shinji Kido: Kamen Rider Ryuga.",
    highlights: [
      "Aparición de Kamen Rider Femme, la primera mujer Rider oficial cinematográfica de la franquicia",
      "Duelo espejo antológico entre Ryuki Survive y Ryuga"
    ],
    importance: "Uno de los finales alternativos oficiales más influyentes del cine de superhéroes asiático."
  },
  {
    id: "faiz-paradise-lost",
    title: "Kamen Rider 555: Paradise Lost",
    japaneseTitle: "劇場版 仮面ライダー555 パラダイス・ロスト",
    releaseYear: "2003",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Línea Temporal Alternativa / Multiverso",
    durationOrEpisodes: "81 min",
    featuredRiders: ["Takumi Inui (Faiz)", "Kaixa", "Psyga", "Orga"],
    accentColor: "#e11d48",
    synopsis: "En un futuro postapocalíptico alternativo, Smart Brain domina el planeta entero y los humanos supervivientes viven hacinados en campamentos de refugiados. Takumi Inui ha desaparecido amnésico, mientras Smart Brain crea los cinturones del Emperador: Psyga y Orga.",
    highlights: [
      "Contó con el récord mundial Guinness de la época convocando a 10,000 extras en el Saitama Super Arena",
      "Peter Ho interpretó a Kamen Rider Psyga, el primer Rider angloparlante oficial de la historia"
    ],
    importance: "Ampliamente catalogada como una de las mejores películas distópicas de tokusatsu de todos los tiempos."
  },
  {
    id: "blade-missing-ace",
    title: "Kamen Rider Blade: Missing Ace",
    japaneseTitle: "劇場版 仮面ライダー剣 MISSING ACE",
    releaseYear: "2004",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Línea Temporal Alternativa / Multiverso",
    durationOrEpisodes: "84 min",
    featuredRiders: ["Blade", "Garren", "Chalice", "Leangle", "Glaive", "Larc", "Lance"],
    accentColor: "#3b82f6",
    synopsis: "Cuatro años después de que Kenzaki sellara al último Undead, un nuevo monstruo albino rompe los sellos liberando a las criaturas. Un nuevo trío de Riders novatos reclutados por la reformada BOARD entra en acción junto a los veteranos.",
    highlights: [
      "Debut del trío Glaive, Larc y Lance",
      "Final alternativo donde Kenzaki toma un rumbo diferente al de la serie televisiva"
    ],
    importance: "Exploración de la vida civil posterior a la guerra de cartas."
  },
  {
    id: "kabuto-god-speed-love",
    title: "Kamen Rider Kabuto: God Speed Love",
    japaneseTitle: "劇場版 仮面ライダーカブト GOD SPEED LOVE",
    releaseYear: "2006",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "65 min",
    featuredRiders: ["Kabuto", "Gatack", "TheBee", "Drake", "Sasword", "Caucasus", "Hercus", "Ketaros"],
    accentColor: "#b91c1c",
    synopsis: "En un 1999 alternativo donde el impacto de un meteorito secó los océanos terrestres, la humanidad se divide en facciones rebeldes contra ZECT. Tendou Souji ejecuta un Clock Up orbital hiperespacial con un cometa de hielo para reescribir la historia.",
    highlights: [
      "Bucle causal canónico: explica el origen del cinturón que Tendou recibe en el pasado de la serie de TV",
      "Aparición del legendario Kamen Rider Caucasus con la rosa dorada"
    ],
    importance: "Película conmemorativa del 35 aniversario con soberbia dirección de ciencia ficción espacial."
  },
  {
    id: "den-o-im-born",
    title: "Kamen Rider Den-O: I'm Born!",
    japaneseTitle: "劇場版 仮面ライダー電王 俺、誕生!",
    releaseYear: "2007",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "66 min",
    featuredRiders: ["Ryotaro Nogami (Den-O)", "Zeronos", "Gaoh"],
    accentColor: "#f97316",
    synopsis: "El temible ladrón del tiempo Gaoh secuestra el tren DenLiner y viaja a la era feudal de Japón para desenterrar el legendario tren GaohLiner que puede borrar la historia del universo. Ryotaro viaja a su infancia para recuperar sus recuerdos perdidos.",
    highlights: [
      "Debut de 'Wing Form' con el príncipe Sieg",
      "Totalmente integrada cronológicamente entre los episodios 27 y 28 de la serie"
    ],
    importance: "Desató el arrollador fenómeno de taquilla de Den-O que generó secuelas durante años."
  },
  {
    id: "decade-all-riders-vs-dai-shocker",
    title: "Kamen Rider Decade: All Riders vs. Dai-Shocker",
    japaneseTitle: "劇場版 仮面ライダーディケイド オールライダー対大ショッカー",
    releaseYear: "2009",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 1)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "66 min",
    featuredRiders: ["Decade", "Diend", "Kuuga", "Todos los 25 Riders principales de Showa y Heisei", "Kamen Rider W (Debut)"],
    accentColor: "#ec4899",
    synopsis: "Tsukasa Kadoya llega a su verdadero mundo de origen, descubriendo que era el Gran Líder Supremo de Dai-Shocker, una confederación de todos los imperios villanos del multiverso. Todos los Riders de la historia se congregan en una llanura para la mayor batalla campal jamás filmada.",
    highlights: [
      "Aparición sorpresa histórica debut de Kamen Rider W (Double) antes del estreno de su serie",
      "Primera reunión masiva de todos los Riders de Showa y Heisei en el mismo ejército"
    ],
    importance: "El hito fundacional del formato 'All Riders' que transformó el cine tokusatsu moderno."
  },

  // --- ERA HEISEI (FASE 2 / NEO-HEISEI) ---
  {
    id: "w-forever-a-to-z",
    title: "Kamen Rider W: Forever A to Z / The Gaia Memories of Fate",
    japaneseTitle: "仮面ライダーW FOREVER AtoZ/運命のガイアメモリ",
    releaseYear: "2010",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 2 / Neo-Heisei)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "100 min",
    featuredRiders: ["W (Shotaro & Philip)", "Accel", "Eternal (Katsumi Daido)", "Kamen Rider OOO (Debut)"],
    accentColor: "#10b981",
    synopsis: "El escuadrón mercenario no-muerto NEVER, liderado por Katsumi Daido (Kamen Rider Eternal), asalta Fuuto con las 26 Gaia Memories T2 de nueva generación para transformar a toda la ciudad en zombis necróticos. Shotaro y Philip deben alcanzar la forma 'CycloneJokerGoldXtreme'.",
    highlights: [
      "Ampliamente aclamada por los fanáticos como la mejor película de la Era Heisei Fase 2",
      "El villano Katsumi Daido se convirtió en una leyenda de la franquicia",
      "Aparición debut de Eiji Hino (Kamen Rider OOO)"
    ],
    importance: "Cine de acción impecable filmado nativamente en 3D y con profundo impacto emocional."
  },
  {
    id: "mega-max-movie-war",
    title: "Kamen Rider × Kamen Rider Fourze & OOO: Movie War Mega Max",
    japaneseTitle: "仮面ライダー×仮面ライダー フォーゼ&オーズ MOVIE大戦MEGA MAX",
    releaseYear: "2011",
    type: "Crossover Masivo / Taisen",
    era: "Heisei (Fase 2 / Neo-Heisei)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "95 min",
    featuredRiders: ["Fourze", "OOO", "W", "Los 7 Riders Legendarios de Showa", "Kamen Rider Aqua"],
    accentColor: "#06b6d4",
    synopsis: "La corporación Foundation X roba los misteriosos meteoritos Solu del espacio. Una trama de cinco actos entrelazados reúne a los 7 Riders clásicos infiltrados por el mundo, a Shotaro y Philip en Fuuto, el emotivo reencuentro de Eiji Hino con Ankh, y la amistad cósmica de Gentaro Kisaragi.",
    highlights: [
      "Obra maestra del director de acción y artes marciales Koichi Sakamoto",
      "Coreografías civiles a mano limpia de altísima intensidad sin dobles de riesgo",
      "Reencuentro canónico crucial entre Eiji y Ankh"
    ],
    importance: "El estándar dorado de las películas de invierno 'Movie War'."
  },
  {
    id: "super-hero-taisen",
    title: "Kamen Rider × Super Sentai: Super Hero Taisen",
    japaneseTitle: "仮面ライダー×スーパー戦隊 スーパーヒーロー大戦",
    releaseYear: "2012",
    type: "Crossover Masivo / Taisen",
    era: "Heisei (Fase 2 / Neo-Heisei)",
    canonStatus: "Hito Histórico Conmemorativo",
    durationOrEpisodes: "89 min",
    featuredRiders: ["Decade", "Fourze", "Gokaigers", "Go-Busters", "Cientos de héroes"],
    accentColor: "#8b5cf6",
    synopsis: "Tsukasa Kadoya asume el mando del Gran Shocker para aniquilar a los escuadrones Super Sentai, mientras el Capitán Marvelous toma control del Gran Zangyack para exterminar a los Kamen Riders. Tras una guerra épica de engaños, ambos bandos de héroes se unen contra la alianza del mal.",
    highlights: [
      "Reunión de casi 500 héroes en pantalla entre Kamen Riders y Rangers de Super Sentai",
      "Combate de cabinas y fusiones de robots colosales con motos gigantes"
    ],
    importance: "Inauguró la multimillonaria saga anual de festivales de primavera 'Taisen'."
  },
  {
    id: "heisei-vs-showa-movie-war",
    title: "Heisei Rider vs. Showa Rider: Kamen Rider Taisen feat. Super Sentai",
    japaneseTitle: "平成ライダー対昭和ライダー 仮面ライダー大戦 feat.スーパー戦隊",
    releaseYear: "2014",
    type: "Crossover Masivo / Taisen",
    era: "Heisei (Fase 2 / Neo-Heisei)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "98 min",
    featuredRiders: ["Takeshi Hongo (Rider 1)", "Kouta Kazuraba (Gaim)", "15 Heisei Riders", "15 Showa Riders"],
    accentColor: "#f97316",
    synopsis: "Takeshi Hongo regresa personalmente para juzgar la valía de los Riders de la era moderna: '¡Ustedes no saben lo que es la verdadera aflicción!'. El conflicto moral entre las convicciones del pasado y la esperanza del futuro desata una colisión directa entre 15 Showa Riders y 15 Heisei Riders.",
    highlights: [
      "El legendario actor Hiroshi Fujioka retomó a Takeshi Hongo en cine 38 años después",
      "Votación pública en Japón donde los fanáticos decidieron el final de la película"
    ],
    importance: "El debate definitivo entre el espíritu de sacrificio Showa y la diversidad Heisei."
  },
  {
    id: "heisei-generations-final",
    title: "Kamen Rider Heisei Generations FINAL: Build & Ex-Aid with Legend Riders",
    japaneseTitle: "仮面ライダー平成ジェネレーションズ FINAL ビルド&エグゼイドwithレジェンドライダー",
    releaseYear: "2017",
    type: "Crossover Masivo / Taisen",
    era: "Heisei (Fase 2 / Neo-Heisei)",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "91 min",
    featuredRiders: ["Build", "Ex-Aid", "Ghost", "Gaim", "Fourze", "OOO"],
    accentColor: "#ef4444",
    synopsis: "La máquina Enigma fusiona los mundos paralelos de Build y Ex-Aid amenazando con la destrucción de la realidad en 24 horas. Los científicos Sento Kiryu y Emu Hojo son respaldados por el regreso triunfal de leyendas como Eiji Hino, Gentaro Kisaragi y Kouta Kazuraba.",
    highlights: [
      "Retorno de los actores originales de OOO, Fourze y Gaim para cerrar sus arcos narrativos",
      "Una de las películas más emotivas y aclamadas de toda la historia de Toei"
    ],
    importance: "Considerada por la crítica especializada como el pináculo narrativo de la Era Heisei Fase 2."
  },
  {
    id: "heisei-generations-forever",
    title: "Kamen Rider Heisei Generations FOREVER",
    japaneseTitle: "平成仮面ライダー20作記念 仮面ライダー平成ジェネレーションズ FOREVER",
    releaseYear: "2018",
    type: "Película Cinematográfica",
    era: "Heisei (Fase 2 / Neo-Heisei)",
    canonStatus: "Hito Histórico Conmemorativo",
    durationOrEpisodes: "100 min",
    featuredRiders: ["Zi-O", "Build", "Los 20 Kamen Riders Protagonistas Heisei"],
    accentColor: "#a855f7",
    synopsis: "El Time Jacker Tid viaja al año 2000 para borrar de la memoria humana el concepto mismo de los Kamen Riders, tratando de convertirlos en una simple 'ficción de televisión'. Sougo Tokiwa y Sento Kiryu descubren el poder de los recuerdos y los corazones de los millones de niños y adultos que crecieron con ellos.",
    highlights: [
      "Aparición sorpresa histórica del actor Takeru Satoh regresando como Ryotaro Nogami (Den-O)",
      "Tributo conmovedor a los 20 años continuos de la Era Heisei"
    ],
    importance: "La carta de amor definitiva a dos décadas ininterrumpidas de heroísmo Heisei."
  },

  // --- SERIES WEB / SPIN-OFFS ÚNICOS Y REINICIOS ---
  {
    id: "kamen-rider-amazons-series",
    title: "Kamen Rider Amazons (Temporadas 1 & 2 + Película The Last Judgement)",
    japaneseTitle: "仮面ライダーアマゾンズ / THE LAST JUDGEMENT",
    releaseYear: "2016 - 2018",
    type: "Serie Web / Streaming Exclusiva",
    era: "Reinicio / Adulto",
    canonStatus: "Línea Temporal Alternativa / Multiverso",
    durationOrEpisodes: "2 Temporadas (26 episodios) + Película Final (100 min) en Amazon Prime",
    featuredRiders: ["Haruka Mizusawa (Amazon Omega)", "Jin Takayama (Amazon Alpha)", "Amazon Neo"],
    accentColor: "#16a34a",
    synopsis: "Reinicio hiperviolento y filosófico exclusivo para adultos producido para Amazon Prime Video por Yasuko Kobayashi. Cuatro mil células mutantes carnívoras con forma humana escapan de los laboratorios de Nozama Pharmacy. Dos hombres con visiones opuestas del valor de la vida se enfrentan a muerte en una tragedia caníbal.",
    highlights: [
      "Calificación +18 con violencia visceral, mutilaciones, dilemas éticos y sangre a raudales",
      "Duelo filosófico antológico entre el salvaje Jin Takayama y el pacífico Haruka Mizusawa"
    ],
    importance: "Demostró que Kamen Rider puede competir en el mercado de streaming global con drama adulto de primer nivel."
  },
  {
    id: "kamen-rider-black-sun",
    title: "Kamen Rider Black Sun (Serie de Aniversario)",
    japaneseTitle: "仮面ライダーBLACK SUN",
    releaseYear: "2022",
    type: "Serie Web / Streaming Exclusiva",
    era: "Reinicio / Adulto",
    canonStatus: "Línea Temporal Alternativa / Multiverso",
    durationOrEpisodes: "10 episodios (Amazon Prime Video)",
    featuredRiders: ["Kotaro Minami (Black Sun)", "Nobuhiko Akizuki (Shadow Moon)"],
    accentColor: "#eab308",
    synopsis: "Reinvención sociopolítica madura y cruda de la serie clásica de 1987 dirigida por el aclamado cineasta Kazuya Shiraishi para celebrar los 50 años de la saga. Ambientada en un Japón donde los Kaijin son una minoría discriminada por el gobierno conservador, Kotaro Minami y Nobuhiko Akizuki lideran caminos divergentes por la liberación mutante.",
    highlights: [
      "Protagonizada por dos estrellas del cine dramático japonés: Hidetoshi Nishijima y Tomoya Nakamura",
      "Crítica social explícita a la xenofobia, los crímenes de odio y la manipulación política de estado",
      "Música y diseño sonoro desgarrador con trajes hiperrealistas de escarabajo biomecánico"
    ],
    importance: "Una obra de autor monumental que trascendió las fronteras del tokusatsu tradicional."
  },
  {
    id: "shin-kamen-rider-2023",
    title: "Shin Kamen Rider (Película de Hideaki Anno)",
    japaneseTitle: "シン・仮面ライダー",
    releaseYear: "2023",
    type: "Película Cinematográfica",
    era: "Reinicio / Adulto",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "121 min",
    featuredRiders: ["Takeshi Hongo (Kamen Rider)", "Hayato Ichimonji (Kamen Rider No. 2)", "Ichiro Midorikawa (Kamen Rider 0)"],
    accentColor: "#dc2626",
    synopsis: "La culminación del proyecto 'Shin Japan Heroes Universe' concebida y dirigida por Hideaki Anno (director de Evangelion y Shin Godzilla). Una reinterpretación cinematográfica hiperestilizada, melancólica y fiel al manga original de 1971 de Shotaro Ishinomori, explorando el aislamiento de Hongo y la trágica búsqueda de felicidad impuesta por Shocker.",
    highlights: [
      "Homenaje milimétrico a los ángulos de cámara, efectos prácticos y vestuario de la serie de 1971 con tecnología de punta",
      "Combates aéreos y acrobáticos brutales entre los Augments y los Double Riders"
    ],
    importance: "Estrenada en cines de todo el mundo y en streaming global, consagrando el legado eterno de Shotaro Ishinomori."
  },
  {
    id: "kamen-rider-the-first-and-the-next",
    title: "Kamen Rider The First & The Next",
    japaneseTitle: "仮面ライダー THE FIRST / THE NEXT",
    releaseYear: "2005 - 2007",
    type: "Película Cinematográfica",
    era: "Reinicio / Adulto",
    canonStatus: "Línea Temporal Alternativa / Multiverso",
    durationOrEpisodes: "2 Películas (90 min y 99 min)",
    featuredRiders: ["Takeshi Hongo (Rider 1)", "Hayato Ichimonji (Rider 2)", "Shiro Kazami (V3)"],
    accentColor: "#059669",
    synopsis: "Reinvención moderna y cinematográfica para cines con trajes de cuero blindado, motos de carreras profesionales y acción marcial coreografiada al estilo de Hong Kong. 'The Next' introdujo una terrorífica subtrama de horror 'J-Horror' inspirada en The Ring con una cantante pop maldita y la aparición de V3.",
    highlights: [
      "Diseños de trajes ultraestilizados creados por Yasushi Nirasawa e Izubuchi",
      "Coreografías marciales a mano limpia y saltos de moto de extrema destreza"
    ],
    importance: "Revolucionó el diseño estético de los cascos y trajes de combate en el siglo XXI."
  },
  {
    id: "futo-pi-anime-special",
    title: "FUUTO PI: The Portrait of Kamen Rider Skull",
    japaneseTitle: "風都探偵 仮面ライダースカルの肖像",
    releaseYear: "2024",
    type: "Película Cinematográfica",
    era: "Reiwa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "85 min (Largometraje de Anime en Cine)",
    featuredRiders: ["Shotaro Hidari", "Philip", "Sokichi Narumi (Kamen Rider Skull)"],
    accentColor: "#64748b",
    synopsis: "Adaptación cinematográfica animada del aclamado arco del manga Fuuto PI. Narra la noche donde Shotaro conoció a su mentor, el legendario detective 'hardboiled' Sokichi Narumi (Kamen Rider Skull), desentrañando la noche de la 'Begin's Night' con material inédito.",
    highlights: [
      "Primer largometraje cinematográfico de anime formal de la franquicia Kamen Rider en salas de cine",
      "Homenaje al personaje inmortalizado por Koji Kikkawa"
    ],
    importance: "Expansión histórica de la franquicia en el terreno de las películas de anime de alta gama."
  },
  {
    id: "beyond-generations-reiwa",
    title: "Kamen Rider: Beyond Generations",
    japaneseTitle: "仮面ライダー ビヨンド・ジェネレーションズ",
    releaseYear: "2021",
    type: "Película Cinematográfica",
    era: "Reiwa",
    canonStatus: "Canon Oficial",
    durationOrEpisodes: "97 min",
    featuredRiders: ["Revice (Ikki & Vice)", "Saber (Touma Kamiyama)", "Kamen Rider Century (Año 2071)", "Takeshi Hongo (1971)"],
    accentColor: "#ec4899",
    synopsis: "Película conmemorativa del 50 aniversario que conecta tres siglos: 1971 (el origen de Shocker con Takeshi Hongo), 2021 (el presente con Revice y Saber) y 2071 (el futuro de la Tierra con Kamen Rider Century).",
    highlights: [
      "Mamiya Fujioka (hijo del actor original Hiroshi Fujioka) interpretó al joven Takeshi Hongo de 1971",
      "Aparición del viajero temporal Kamen Rider Century"
    ],
    importance: "El puente generacional que celebró medio siglo ininterrumpido de legado heroico."
  }
];
