export interface CanonEntry {
  title: string;
  type: 'pelicula' | 'especial';
  year: string;
  canonStatus: 'Canon Oficial' | 'Canon / Final Alternativo' | 'Crossover Canónico';
  description: string;
  chronology?: string;
}

export interface Series {
  id: string;
  title: string;
  japaneseTitle: string;
  year: string;
  episodes: string;
  protagonist: string;
  summary: string;
  logo: string;
  accentColor: string;
  canonMedia?: CanonEntry[];
}

export interface EraInfo {
  id: string;
  name: string;
  period: string;
  emperor: string;
  description: string;
  namingReason: string;
  themeColor: string;
  series: Series[];
}

export const ERAS_DATA: EraInfo[] = [
  {
    id: "showa",
    name: "Era Showa",
    period: "1971 - 1989 (y películas de los 90s)",
    emperor: "Emperador Hirohito (Era Showa, 'Paz Ilustrada')",
    description: "La era fundacional y clásica de Kamen Rider. Se caracteriza por un tono más oscuro y de espionaje/terror de ciencia ficción: los protagonistas son humanos que fueron secuestrados y convertidos en cíborgs (Kaizō Ningen) en contra de su voluntad por organizaciones malignas globales, pero logran escapar antes del lavado de cerebro para usar ese mismo poder maligno en defensa de la justicia y la libertad humana.",
    namingReason: "Lleva el nombre del período Showa (昭和) del calendario imperial japonés bajo el reinado del emperador Hirohito. Aunque las películas Shin, ZO y J se estrenaron en los años 90 (cronológicamente inicios de Heisei), Toei y Shotaro Ishinomori las clasifican como parte del canon Showa debido a su producción conceptual con el creador original y su fidelidad a la naturaleza biológica/cíborg del héroe.",
    themeColor: "#22c55e",
    series: [
      {
        id: "kamen-rider-1971",
        title: "Kamen Rider (Ichigo & Nigo)",
        japaneseTitle: "仮面ライダー",
        year: "1971 - 1973",
        episodes: "98 episodios",
        protagonist: "Takeshi Hongo / Hayato Ichimonji",
        summary: "Takeshi Hongo, un prodigioso estudiante y motociclista, es secuestrado por la organización terrorista Shocker para ser convertido en un cíborg mutante con forma de saltamontes. Hongo escapa antes del lavado de cerebro y jura proteger la libertad del mundo bajo el nombre de Kamen Rider. Más tarde se le une Hayato Ichimonji (Kamen Rider 2), naciendo la leyenda de los Double Riders.",
        logo: "/logos/logo-1971.webp",
        accentColor: "#22c55e",
        canonMedia: [
          {
            title: "Go Go Kamen Rider",
            type: "pelicula",
            year: "1971",
            canonStatus: "Canon Oficial",
            description: "Versión extendida teatral del episodio 13 donde Takeshi Hongo y Hayato Ichimonji consolidan la resistencia frente a Shocker.",
            chronology: "Entre episodios 13 y 14"
          },
          {
            title: "Kamen Rider vs. Shocker",
            type: "pelicula",
            year: "1972",
            canonStatus: "Canon Oficial",
            description: "Los Riders 1 y 2 combaten al científico traidor de Shocker y al kaijin Zanbronzio en la base del Monte Fuji.",
            chronology: "Entre episodios 52 y 53"
          },
          {
            title: "Kamen Rider vs. Gel-Shocker",
            type: "pelicula",
            year: "1972",
            canonStatus: "Canon Oficial",
            description: "El nacimiento de la facción Gel-Shocker y el mortífero Isoginchak con la aparición de los 6 Shocker Riders.",
            chronology: "Entre episodios 84 y 85"
          }
        ]
      },
      {
        id: "kamen-rider-v3",
        title: "Kamen Rider V3",
        japaneseTitle: "仮面ライダーV3",
        year: "1973 - 1974",
        episodes: "52 episodios",
        protagonist: "Shiro Kazami / Joji Yuki (Riderman)",
        summary: "Tras presenciar el asesinato de su familia a manos de Destron (sucesora de Shocker), Shiro Kazami es mortalmente herido. Los Riders 1 y 2 lo reconstruyen quirúrgicamente como Kamen Rider V3, combinando la 'Fuerza' de Nigo y la 'Técnica' de Ichigo con 26 armas y habilidades secretas.",
        logo: "/logos/logo-v3.webp",
        accentColor: "#ef4444",
        canonMedia: [
          {
            title: "Kamen Rider V3 vs. Destron Mutants",
            type: "pelicula",
            year: "1973",
            canonStatus: "Canon Oficial",
            description: "V3 se alía con los Riders 1 y 2 para frustrar el cañón de radiación mortal de Destron en la isla Shikoku.",
            chronology: "Entre episodios 21 y 22"
          }
        ]
      },
      {
        id: "kamen-rider-x",
        title: "Kamen Rider X",
        japaneseTitle: "仮面ライダーX",
        year: "1974",
        episodes: "35 episodios",
        protagonist: "Keisuke Jin",
        summary: "Keisuke Jin es atacado por la siniestra organización G.O.D. Su padre científico, al borde de la muerte, lo somete a una cirugía experimental convirtiéndolo en el 'Kaisorg' Kamen Rider X, diseñado para combatir en las profundidades acuáticas con su versátil arma Ridol.",
        logo: "/logos/logo-x.webp",
        accentColor: "#38bdf8",
        canonMedia: [
          {
            title: "Five Riders vs. King Dark",
            type: "pelicula",
            year: "1974",
            canonStatus: "Canon Oficial",
            description: "Kamen Rider X recibe el refuerzo de Ichigo, Nigo, V3 y Riderman para detener el despertar del gigantesco King Dark.",
            chronology: "Entre episodios 26 y 27"
          }
        ]
      },
      {
        id: "kamen-rider-amazon",
        title: "Kamen Rider Amazon",
        japaneseTitle: "仮面ライダーアマゾン",
        year: "1974 - 1975",
        episodes: "24 episodios",
        protagonist: "Daisuke Yamamoto (Amazon)",
        summary: "Un sobreviviente salvaje criado en la selva del Amazonas recibe el brazalete místico GiGi para evitar que caiga en manos del Imperio Geddon. A diferencia de los cíborgs mecánicos tradicionales, Amazon lucha como un guerrero bestial basado en un lagarto monitor con combate visceral y acrobático.",
        logo: "/logos/logo-amazon-new.webp",
        accentColor: "#f97316"
      },
      {
        id: "kamen-rider-stronger",
        title: "Kamen Rider Stronger",
        japaneseTitle: "仮面ライダーストロンガー",
        year: "1975",
        episodes: "39 episodios",
        protagonist: "Shigeru Jo / Yuriko Misaki (Electro-Wave Human Tackle)",
        summary: "Shigeru Jo se une voluntariamente al ejército Black Satan para vengar a su amigo asesinado. Modificado como un cíborg eléctrico con apariencia de escarabajo rinoceronte, se rebela antes del control mental y viaja por Japón castigando el mal con poderes de alta tensión.",
        logo: "/logos/logo-stronger.webp",
        accentColor: "#eab308",
        canonMedia: [
          {
            title: "All Together! Seven Kamen Riders!!",
            type: "especial",
            year: "1976",
            canonStatus: "Canon Oficial",
            description: "Especial emitido en televisión reuniendo formalmente a los 7 primeros Kamen Riders celebrando la caída del Gran Líder de Delza.",
            chronology: "Inmediatamente tras el episodio 39"
          }
        ]
      },
      {
        id: "skyrider",
        title: "Kamen Rider (Skyrider)",
        japaneseTitle: "仮面ライダー (スカイライダー)",
        year: "1979 - 1980",
        episodes: "54 episodios",
        protagonist: "Hiroshi Tsukuba",
        summary: "Un reinicio espiritual de la saga clásica donde el piloto Hiroshi Tsukuba es transformado por el Dr. Shido para enfrentar a Neo-Shocker. Destaca por poseer la habilidad única del 'Sailing Jump', permitiéndole volar por los cielos, siendo respaldado por los 7 Riders legendarios.",
        logo: "/logos/logo-skyrider.webp",
        accentColor: "#84cc16",
        canonMedia: [
          {
            title: "Kamen Rider: Eight Riders vs. Galaxy King",
            type: "pelicula",
            year: "1980",
            canonStatus: "Canon Oficial",
            description: "Skyrider y los 7 veteranos luchan contra el invasor cósmico Rey de la Galaxia y sus monstruos de hidrógeno.",
            chronology: "Entre episodios 23 y 24"
          }
        ]
      },
      {
        id: "kamen-rider-super-1",
        title: "Kamen Rider Super-1",
        japaneseTitle: "仮面ライダースーパー1",
        year: "1980 - 1981",
        episodes: "48 episodios",
        protagonist: "Kazuya Oki",
        summary: "Diseñado como un astronauta cíborg para la exploración del espacio profundo, Kazuya aprende artes marciales chinas (Seken Shaolin Fist) para dominar el uso de sus legendarios 'Five Hands' (cinco pares de guantes con poderes mecánicos, eléctricos, térmicos y de radar) contra el Imperio Dogma.",
        logo: "/logos/logo-super1.png",
        accentColor: "#06b6d4",
        canonMedia: [
          {
            title: "Kamen Rider Super-1: The Movie",
            type: "pelicula",
            year: "1981",
            canonStatus: "Canon Oficial",
            description: "Kazuya Oki defiende la Tierra de la facción Matrice de Dogma y su arma meteorológica, con ayuda de los anteriores Riders.",
            chronology: "Entre episodios 20 y 21"
          }
        ]
      },
      {
        id: "kamen-rider-zx",
        title: "Birth of the 10th! Kamen Riders All Together!! (ZX)",
        japaneseTitle: "10号誕生!仮面ライダー全員集合!!",
        year: "1984",
        episodes: "Especial TV",
        protagonist: "Ryo Murasame",
        summary: "Ryo Murasame es capturado y convertido por el Imperio Badan en el décimo Kamen Rider. Tras recuperar la memoria de su hermana fallecida, combate a Badan con su arsenal ninja y técnicas de camuflaje junto a los nueve Riders que lo precedieron.",
        logo: "/logos/logo-zx.webp",
        accentColor: "#ef4444"
      },
      {
        id: "kamen-rider-black",
        title: "Kamen Rider Black",
        japaneseTitle: "仮面ライダーBLACK",
        year: "1987 - 1988",
        episodes: "51 episodios",
        protagonist: "Kotaro Minami",
        summary: "El culto Gorgom secuestra a dos hermanos adoptivos, Kotaro Minami y Nobuhiko Akizuki, para implantarles las Piedras Rey y forzarlos a luchar a muerte por el trono del Rey de la Creación. Kotaro escapa como Black Sun (Kamen Rider Black), debiendo enfrentar trágicamente a su hermano transformado en Shadow Moon.",
        logo: "/logos/logo-black-new.webp",
        accentColor: "#fbbf24",
        canonMedia: [
          {
            title: "Hurry to Onigashima",
            type: "pelicula",
            year: "1988",
            canonStatus: "Canon Oficial",
            description: "Gorgom secuestra niños con poderes psíquicos en la misteriosa isla del demonio Onigashima.",
            chronology: "Entre episodios 17 y 18"
          },
          {
            title: "Terrifying! The Phantom House of Devil Pass",
            type: "pelicula",
            year: "1988",
            canonStatus: "Canon Oficial",
            description: "Kotaro investiga una mansión embrujada donde Gorgom manipula apariciones espirituales para extender el caos en Tokio.",
            chronology: "Entre episodios 39 y 40"
          }
        ]
      },
      {
        id: "kamen-rider-black-rx",
        title: "Kamen Rider Black RX",
        japaneseTitle: "仮面ライダーBLACK RX",
        year: "1988 - 1989",
        episodes: "47 episodios",
        protagonist: "Kotaro Minami",
        summary: "El Imperio Crisis destruye la Piedra Rey de Kotaro y lo arroja al espacio. La radiación solar transmuta la piedra dándole el poder del 'Hijo del Sol', renaciendo como Black RX con su espada de luz Revolcane y formas alternas (Robo Rider y Bio Rider), cerrando formalmente las series televisivas de Showa.",
        logo: "/logos/logo-black-rx-gold.jpg",
        accentColor: "#22c55e",
        canonMedia: [
          {
            title: "Stay in the World (3D)",
            type: "especial",
            year: "1989",
            canonStatus: "Canon Oficial",
            description: "Especial teatral en 3D donde Crisis revive a los 4 grandes comandantes y Black RX invoca temporalmente sus 4 formas para combatirlos.",
            chronology: "Entre episodios 32 y 33"
          }
        ]
      },
      {
        id: "shin-zo-j",
        title: "Trilogía de Películas 90s: Shin, ZO y J",
        japaneseTitle: "真・ZO・J 劇場版3部作",
        year: "1992 - 1994",
        episodes: "3 Películas",
        protagonist: "Shin Kazamatsuri / Masaru Aso / Kouji Segawa",
        summary: "Producidas directamente junto a Shotaro Ishinomori, exploran el horror corporal y biológico del Rider. Shin Kamen Rider: Prologue (1992, terror bio-mutante adulto), Kamen Rider ZO (1993, diseño cibernético orgánico definitivo) y Kamen Rider J (1994, guerrero de la fuerza vital J-Power capaz de volverse gigante).",
        logo: "/logos/logo-shinja.webp",
        accentColor: "#10b981",
        canonMedia: [
          {
            title: "Shin Kamen Rider: Prologue",
            type: "pelicula",
            year: "1992",
            canonStatus: "Canon Oficial",
            description: "OVA cinematográfica para adultos sobre Shin Kazamatsuri, mutado genéticamente con ADN de saltamontes por el Sindicato ISS.",
            chronology: "Historia independiente del canon biológico"
          },
          {
            title: "Kamen Rider ZO",
            type: "pelicula",
            year: "1993",
            canonStatus: "Canon Oficial",
            description: "Masaru Aso despierta de un coma de 4 años para proteger a Hiroshi Mochizuki del siniestro ser bio-mecánico Doras.",
            chronology: "Película cinematográfica conmemorativa del 20 Aniversario"
          },
          {
            title: "Kamen Rider J",
            type: "pelicula",
            year: "1994",
            canonStatus: "Canon Oficial",
            description: "Kouji Segawa es revivido por los Espíritus de la Tierra con el J-Power, venciendo a Fog Mother como el primer Rider gigante.",
            chronology: "Película cinematográfica Showa clásica"
          }
        ]
      }
    ]
  },
  {
    id: "heisei",
    name: "Era Heisei",
    period: "2000 - 2019 (20 Series divididas en Fase 1 y Fase 2)",
    emperor: "Emperador Akihito (Era Heisei, 'Logro de la Paz')",
    description: "La era dorada de reinvención que resucitó la franquicia para el siglo XXI. Deja atrás a los cíborgs para centrarse en artefactos arcanos, tecnología futurista o magia. Introduce tramas continuas profundas, múltiples Riders con ideologías opuestas combatiendo entre sí, cambio continuo de formas (Form Changes) y los memorables objetos coleccionables que se insertan en los Drivers.",
    namingReason: "Corresponde al mandato del emperador Akihito en Japón. Esta era se divide internamente en dos décadas icónicas: Fase 1 (Kuuga a Decade, donde se establecieron los dramas humanos realistas) y Fase 2 / Neo-Heisei (W a Zi-O, caracterizada por una estética sumamente colorida, narrativa ágil y gadgets icónicos coleccionables).",
    themeColor: "#8b5cf6",
    series: [
      {
        id: "kamen-rider-kuuga",
        title: "Kamen Rider Kuuga",
        japaneseTitle: "仮面ライダークウガ",
        year: "2000 - 2001",
        episodes: "49 episodios",
        protagonist: "Yusuke Godai",
        summary: "El legendario renacimiento de la saga. El bondadoso aventurero Yusuke Godai se coloca el cinturón sagrado Arcle para convertirse en el guerrero Kuuga y proteger las sonrisas de la gente frente al violento juego asesino de la antigua tribu Gurongi.",
        logo: "/logos/logo-kuuga-new.webp",
        accentColor: "#dc2626",
        canonMedia: [
          {
            title: "Kamen Rider Kuuga: Primer Año Nuevo",
            type: "especial",
            year: "2001",
            canonStatus: "Canon Oficial",
            description: "Especial emitido en televisión recapitulando la evolución psicológica de Yusuke Godai y su pacto con el detective Ichijo.",
            chronology: "Entre episodios 46 y 47"
          }
        ]
      },
      {
        id: "kamen-rider-agito",
        title: "Kamen Rider Agito",
        japaneseTitle: "仮面ライダーアギト",
        year: "2001 - 2002",
        episodes: "51 episodios",
        protagonist: "Shouichi Tsugami",
        summary: "Un misterio sobrenatural que entrelaza la vida de tres Riders con orígenes distintos: Shouichi Tsugami (un joven amnésico que despierta el poder biológico de Agito), Ryou Ashihara (el trágico Gills) y Makoto Hikawa (el policía que opera la armadura mecánica G3).",
        logo: "/logos/logo-agito-new.jpg",
        accentColor: "#f59e0b",
        canonMedia: [
          {
            title: "Project G4 (Project G4: The Movie)",
            type: "pelicula",
            year: "2001",
            canonStatus: "Canon Oficial",
            description: "El departamento militar de defensa crea la letal y sacrificable armadura G4 para sustituir a G3, desafiando a Agito y Gills.",
            chronology: "Entre episodios 42 y 43"
          },
          {
            title: "A New Transformation (Aratanaru Henshin)",
            type: "especial",
            year: "2001",
            canonStatus: "Canon Oficial",
            description: "Especial televisivo donde Shouichi supera el miedo a perder el control y desbloquea por primera vez la forma Agito Shining.",
            chronology: "Entre episodios 35 y 36"
          }
        ]
      },
      {
        id: "kamen-rider-ryuki",
        title: "Kamen Rider Ryuki",
        japaneseTitle: "仮面ライダー龍騎",
        year: "2002 - 2003",
        episodes: "50 episodios",
        protagonist: "Shinji Kido",
        summary: "Trece guerreros enmascarados sellan contratos con monstruos del Mirror World y luchan en un despiadado Battle Royale con cartas Advent. 'El que no luche no podrá sobrevivir': solo el último en pie obtendrá un deseo absoluto.",
        logo: "/logos/logo-ryuki-new.webp",
        accentColor: "#ef4444",
        canonMedia: [
          {
            title: "Episode Final",
            type: "pelicula",
            year: "2002",
            canonStatus: "Canon / Final Alternativo",
            description: "Final alternativo oficial producido por Yasuko Kobayashi mostrando el clímax de la Guerra de Riders y la aparición de Kamen Rider Femme y Ryuga.",
            chronology: "Línea temporal alternativa tras episodio 46"
          },
          {
            title: "13 Riders Special",
            type: "especial",
            year: "2002",
            canonStatus: "Canon / Final Alternativo",
            description: "Especial con dos finales interactivos decididos por votación telefónica en directo sobre el destino de Shinji Kido.",
            chronology: "Bucle temporal alternativo de Shiro Kanzaki"
          }
        ]
      },
      {
        id: "kamen-rider-555",
        title: "Kamen Rider 555 (Faiz)",
        japaneseTitle: "仮面ライダー555",
        year: "2003 - 2004",
        episodes: "50 episodios",
        protagonist: "Takumi Inui",
        summary: "La corporación Smart Brain diseña tres Rider Gears impulsados por fotones para salvaguardar a los Orphnoch (la supuesta siguiente etapa evolutiva de la humanidad). Takumi Inui usa el cinturón Faiz Phone para proteger a humanos inocentes en un conflicto cargado de dilemas morales.",
        logo: "/logos/logo-faiz-new.png",
        accentColor: "#e11d48",
        canonMedia: [
          {
            title: "Paradise Lost",
            type: "pelicula",
            year: "2003",
            canonStatus: "Canon / Final Alternativo",
            description: "Película distópica canónica de universo paralelo donde Smart Brain gobierna el 99% del planeta y la resistencia humana lucha con Faiz y Kaixa.",
            chronology: "Continuidad paralela oficial de Faiz"
          },
          {
            title: "Paradise Regained (20th Anniversary)",
            type: "pelicula",
            year: "2024",
            canonStatus: "Canon Oficial",
            description: "Secuela canónica directa de la serie de televisión situada 20 años después, con Takumi Inui regresando como Next Faiz.",
            chronology: "20 años después del episodio 50 de TV"
          }
        ]
      },
      {
        id: "kamen-rider-blade",
        title: "Kamen Rider Blade",
        japaneseTitle: "仮面ライダー剣（ブレイド）",
        year: "2004 - 2005",
        episodes: "49 episodios",
        protagonist: "Kazuma Kenzaki",
        summary: "La organización BOARD desarrolla sistemas de cartas basadas en la baraja de póker para sellar a 52 criaturas inmortales llamadas Undead. Kazuma Kenzaki (Blade) pelea contra el destino de la humanidad, pagando un precio desgarrador por sus camaradas.",
        logo: "/logos/logo-blade-new.webp",
        accentColor: "#3b82f6",
        canonMedia: [
          {
            title: "Missing Ace",
            type: "pelicula",
            year: "2004",
            canonStatus: "Canon / Final Alternativo",
            description: "Situada 4 años después de un final hipotético donde Kenzaki selló a todos los Undead, debiendo regresar tras la liberación de Albino Joker.",
            chronology: "Futuro alternativo post-serie"
          }
        ]
      },
      {
        id: "kamen-rider-hibiki",
        title: "Kamen Rider Hibiki",
        japaneseTitle: "仮面ライダー響鬼",
        year: "2005 - 2006",
        episodes: "48 episodios",
        protagonist: "Hibiki (Hitoshi Hidaka)",
        summary: "Guerreros entrenados conocidos como Oni usan el poder de instrumentos musicales mágicos (tambores taiko, guitarras y trompetas) para purificar a los gigantescos monstruos Makamou que habitan las montañas de Japón, transmitiendo sabiduría a las nuevas generaciones.",
        logo: "/logos/logo-hibiki-new.webp",
        accentColor: "#a855f7",
        canonMedia: [
          {
            title: "The Seven War Oni (Hibiki y los 7 Oni)",
            type: "pelicula",
            year: "2005",
            canonStatus: "Canon Oficial",
            description: "Viaje al período Sengoku explorando el origen legendario de la orden de los guerreros Oni y los ancestros de Hibiki.",
            chronology: "Precuela histórica de la orden Takeshi"
          }
        ]
      },
      {
        id: "kamen-rider-kabuto",
        title: "Kamen Rider Kabuto",
        japaneseTitle: "仮面ライダーカブト",
        year: "2006 - 2007",
        episodes: "49 episodios",
        protagonist: "Tendou Souji",
        summary: "'Aquel que camina por el sendero del cielo para gobernar sobre todo'. Criaturas extraterrestres conocidas como Worms pueden imitar el aspecto y recuerdos humanos y moverse a velocidades hiperlumínicas (Clock Up). Tendou Souji empuña el Kabuto Zecter para erradicarlos.",
        logo: "/logos/logo-kabuto-new.webp",
        accentColor: "#b91c1c",
        canonMedia: [
          {
            title: "God Speed Love",
            type: "pelicula",
            year: "2006",
            canonStatus: "Canon / Final Alternativo",
            description: "Precuela y bucle temporal donde el impacto del meteorito evaporó los mares de la Tierra, explicando el origen del Rider Belt que Tendou recibe de su yo del futuro.",
            chronology: "Bucle causal canónico que origina la serie"
          }
        ]
      },
      {
        id: "kamen-rider-den-o",
        title: "Kamen Rider Den-O",
        japaneseTitle: "仮面ライダー電王",
        year: "2007 - 2008",
        episodes: "49 episodios",
        protagonist: "Ryotaro Nogami",
        summary: "El joven con la peor suerte del mundo, Ryotaro Nogami, viaja en el tren del tiempo DenLiner. Al ser poseído por entrañables y cómicos espíritus Imagin (Momotaros, Urataros, Kintaros y Ryutaros), combate a los monstruos que intentan devorar el curso de la historia.",
        logo: "/logos/logo-deno-new.png",
        accentColor: "#f97316",
        canonMedia: [
          {
            title: "I'm Born! (¡He Nacido!)",
            type: "pelicula",
            year: "2007",
            canonStatus: "Canon Oficial",
            description: "Totalmente integrada con la serie televisiva; Ryotaro viaja a su infancia para recuperar recuerdos robados por el villano Gaoh.",
            chronology: "Entre episodios 27 y 28"
          },
          {
            title: "Final Countdown",
            type: "pelicula",
            year: "2008",
            canonStatus: "Canon Oficial",
            description: "Epílogo canónico oficial tras la serie; el tren fantasma secuestra a Ryotaro y su nieto Kotaro (Kamen Rider New Den-O) llega a rescatarlo.",
            chronology: "Epílogo directo tras episodio 49"
          }
        ]
      },
      {
        id: "kamen-rider-kiva",
        title: "Kamen Rider Kiva",
        japaneseTitle: "仮面ライダーキバ",
        year: "2008 - 2009",
        episodes: "48 episodios",
        protagonist: "Wataru Kurenai / Otoya Kurenai",
        summary: "Narrada simultáneamente en dos líneas de tiempo (1986 y 2008), sigue la batalla entre la raza de vampiros vidriosos Fangire y la familia Kurenai al compás de la música de violines y el destino gótico de Kiva.",
        logo: "/logos/logo-kiva-new.webp",
        accentColor: "#eab308",
        canonMedia: [
          {
            title: "King of the Castle in the Demon World",
            type: "pelicula",
            year: "2008",
            canonStatus: "Canon Oficial",
            description: "Wataru viaja a 1986 conociendo a su padre Otoya en su juventud para sellar juntos al colosal monstruo Legendorga.",
            chronology: "Entre episodios 27 y 28"
          }
        ]
      },
      {
        id: "kamen-rider-decade",
        title: "Kamen Rider Decade",
        japaneseTitle: "仮面ライダーディケイド",
        year: "2009",
        episodes: "31 episodios",
        protagonist: "Tsukasa Kadoya",
        summary: "El 'Destructor de Mundos'. Con los universos Heisei fusionándose caóticamente, Tsukasa Kadoya viaja a través de los nueve mundos Riders usando tarjetas Rider Cards para asumir las formas y poderes de cada héroe anterior.",
        logo: "/logos/logo-decade-new.webp",
        accentColor: "#ec4899",
        canonMedia: [
          {
            title: "All Riders vs. Dai-Shocker",
            type: "pelicula",
            year: "2009",
            canonStatus: "Canon Oficial",
            description: "Tsukasa descubre su pasado como líder de Dai-Shocker y todos los 25 Riders de Showa y Heisei se unen en una batalla colosal.",
            chronology: "Entre episodios 29 y 30"
          },
          {
            title: "Movie War 2010 (Decade x W)",
            type: "pelicula",
            year: "2009",
            canonStatus: "Canon Oficial",
            description: "El auténtico final de Kamen Rider Decade resolviendo el clímax inconcluso de la serie junto al prólogo canónico de Kamen Rider W.",
            chronology: "Final auténtico tras episodio 31"
          }
        ]
      },
      {
        id: "kamen-rider-w",
        title: "Kamen Rider W (Double)",
        japaneseTitle: "仮面ライダーW（ダブル）",
        year: "2009 - 2010",
        episodes: "49 episodios",
        protagonist: "Shotaro Hidari & Philip",
        summary: "Dos detectives forman un solo Kamen Rider en la ventosa ciudad de Fuuto. Insertando dos memorias USB Gaia Memories en el Double Driver, combinan el cuerpo del rudo Shotaro con la mente prodigiosa de Philip.",
        logo: "/logos/logo-w.webp",
        accentColor: "#10b981",
        canonMedia: [
          {
            title: "A to Z / The Gaia Memories of Fate",
            type: "pelicula",
            year: "2010",
            canonStatus: "Canon Oficial",
            description: "Considerada una de las mejores películas de la franquicia; el escuadrón mercenario NEVER ataca Fuuto con las 26 memorias T2 y Kamen Rider Eternal.",
            chronology: "Entre episodios 44 y 45"
          },
          {
            title: "Kamen Rider W Returns (Accel & Eternal)",
            type: "pelicula",
            year: "2011",
            canonStatus: "Canon Oficial",
            description: "Dos películas V-Cinema canónicas profundizando en el matrimonio de Ryu Terui (Accel) y el trágico pasado de Daiki Katsumi (Eternal).",
            chronology: "Epílogo canónico post-serie"
          }
        ]
      },
      {
        id: "kamen-rider-ooo",
        title: "Kamen Rider OOO",
        japaneseTitle: "仮面ライダーOOO（オーズ）",
        year: "2010 - 2011",
        episodes: "48 episodios",
        protagonist: "Eiji Hino & Ankh",
        summary: "Un vagabundo sin deseos propios y un brazo flotante codicioso (el Greed Ankh) se alían para recolectar las Medallas Core de animales. Insertando tres medallas en el OOO Driver, Eiji desata impresionantes combinaciones de poderes instintivos.",
        logo: "/logos/logo-ooo.webp",
        accentColor: "#f59e0b",
        canonMedia: [
          {
            title: "Wonderful: The Shogun and the 21 Core Medals",
            type: "pelicula",
            year: "2011",
            canonStatus: "Canon Oficial",
            description: "Eiji y Ankh son transportados al período Edo combatiendo al alquimista Gara y debutando la forma Tajadol y la combinación BuraKaWani.",
            chronology: "Entre episodios 44 y 45"
          },
          {
            title: "Resurrection of the Core Medals (10th Anniversary)",
            type: "pelicula",
            year: "2022",
            canonStatus: "Canon Oficial",
            description: "Película conmemorativa canónica que concluye de forma desgarradora la promesa entre Eiji y Ankh tras el renacer del Rey OOO original.",
            chronology: "10 años después del final de TV"
          }
        ]
      },
      {
        id: "kamen-rider-fourze",
        title: "Kamen Rider Fourze",
        japaneseTitle: "仮面ライダーフォーゼ",
        year: "2011 - 2012",
        episodes: "48 episodios",
        protagonist: "Gentaro Kisaragi",
        summary: "Para conmemorar el 40 aniversario de la saga y la era espacial, Gentaro Kisaragi promete hacer amistad con todos en su preparatoria. Usando los Astroswitches cósmicos, se transforma en Fourze para vencer a los Zodiarts.",
        logo: "/logos/logo-fourze.jpg",
        accentColor: "#38bdf8",
        canonMedia: [
          {
            title: "Space, Here We Come! (¡El Espacio Ya Llegó!)",
            type: "pelicula",
            year: "2012",
            canonStatus: "Canon Oficial",
            description: "El Kamen Rider Club viaja al satélite espacial de la Fundación OSTO Legacy combatiendo a la flota armada de los Hermanos Espaciales.",
            chronology: "Entre episodios 38 y 39"
          }
        ]
      },
      {
        id: "kamen-rider-wizard",
        title: "Kamen Rider Wizard",
        japaneseTitle: "仮面ライダーウィザード",
        year: "2012 - 2013",
        episodes: "53 episodios",
        protagonist: "Haruto Souma",
        summary: "'La última esperanza'. Haruto sobrevive a un eclipse mortal y adquiere el poder de los anillos mágicos Wizard Rings para contener su propio Phantom interior y salvar a quienes están al borde de la desesperación.",
        logo: "/logos/logo-wizard.webp",
        accentColor: "#ef4444",
        canonMedia: [
          {
            title: "In Magic Land",
            type: "pelicula",
            year: "2013",
            canonStatus: "Canon / Final Alternativo",
            description: "Haruto y Koyomi son transportados al Reino de la Magia donde cada habitante puede transformarse en Kamen Rider Mage.",
            chronology: "Entre episodios 43 y 44"
          }
        ]
      },
      {
        id: "kamen-rider-gaim",
        title: "Kamen Rider Gaim",
        japaneseTitle: "仮面ライダー鎧武（ガイム）",
        year: "2013 - 2014",
        episodes: "47 episodios",
        protagonist: "Kouta Kazuraba",
        summary: "Escrita por Gen Urobuchi. Grupos de baile juvenil compiten con pequeños monstruos Inves, pero al descubrir los Lockseeds de frutas y armaduras samurái, se ven envueltos en una cruenta guerra de facciones por el Fruto Prohibido de Helheim.",
        logo: "/logos/logo-gaim.webp",
        accentColor: "#ea580c",
        canonMedia: [
          {
            title: "Great Soccer Battle! Golden Fruits Cup!",
            type: "pelicula",
            year: "2014",
            canonStatus: "Canon / Final Alternativo",
            description: "El Over Lord Kogane manipula las mentes de los Armored Riders en un mundo pacífico de fútbol para cosechar la Fruta Dorada.",
            chronology: "Entre episodios 37 y 38"
          },
          {
            title: "Gaim Gaiden (Zangetsu, Baron, Duke & Knuckle)",
            type: "pelicula",
            year: "2015",
            canonStatus: "Canon Oficial",
            description: "Serie de películas V-Cinema canónicas profundizando en el pasado de Takatora Kureshima, Kaito Kumon y Ryoma Sengoku.",
            chronology: "Historias paralelas canónicas"
          }
        ]
      },
      {
        id: "kamen-rider-drive",
        title: "Kamen Rider Drive",
        japaneseTitle: "仮面ライダードライブ",
        year: "2014 - 2015",
        episodes: "48 episodios",
        protagonist: "Shinnosuke Tomari",
        summary: "El primer Rider cuyo vehículo principal no es una moto sino un superdeportivo (el Tridoron). El detective de policía Shinnosuke Tomari y su cinturón inteligente Mr. Belt investigan los crímenes del fenómeno de aceleración lenta provocado por los Roidmudes.",
        logo: "/logos/logo-drive.webp",
        accentColor: "#dc2626",
        canonMedia: [
          {
            title: "Surprise Future",
            type: "pelicula",
            year: "2015",
            canonStatus: "Canon Oficial",
            description: "Eiji Tomari (hijo de Shinnosuke) viaja desde el año 2035 para advertir que Mr. Belt se volvió berserker y destruyó el mundo.",
            chronology: "Entre episodios 40 y 41"
          },
          {
            title: "Drive Saga: Chaser, Mach & Heart",
            type: "pelicula",
            year: "2016",
            canonStatus: "Canon Oficial",
            description: "Trilogía V-Cinema canónica explorando la redención de Chase, la boda de Shinnosuke y Kiriko, y la resurrección de Heart como Rider.",
            chronology: "Epílogo canónico post-serie"
          }
        ]
      },
      {
        id: "kamen-rider-ghost",
        title: "Kamen Rider Ghost",
        japaneseTitle: "仮面ライダーゴースト",
        year: "2015 - 2016",
        episodes: "50 episodios",
        protagonist: "Takeru Tenkuji",
        summary: "Asesinado en el primer episodio, Takeru tiene 99 días para recolectar los 15 Eyecons de figuras históricas legendarias (Musashi, Edison, Newton, etc.) para recuperar su vida y derrotar a los invasores Gamma.",
        logo: "/logos/logo-ghost.webp",
        accentColor: "#f97316",
        canonMedia: [
          {
            title: "The 100 Eyecons and Ghost's Fated Moment",
            type: "pelicula",
            year: "2016",
            canonStatus: "Canon Oficial",
            description: "Takeru es transportado al planeta de los héroes gobernado por Kamen Rider Dark Ghost y sus 100 Eyecons reunidos.",
            chronology: "Entre episodios 42 y 43"
          }
        ]
      },
      {
        id: "kamen-rider-ex-aid",
        title: "Kamen Rider Ex-Aid",
        japaneseTitle: "仮面ライダーエグゼイド",
        year: "2016 - 2017",
        episodes: "45 episodios",
        protagonist: "Emu Hojo",
        summary: "Una brillante fusión de medicina y videojuegos retro. Los médicos del CR usan cartuchos Rider Gashats para operar a pacientes infectados con el virus informático Bugster en combates hipercinéticos con barras de vida flotantes.",
        logo: "/logos/logo-ex-aid.webp",
        accentColor: "#ec4899",
        canonMedia: [
          {
            title: "True Ending",
            type: "pelicula",
            year: "2017",
            canonStatus: "Canon Oficial",
            description: "El auténtico desenlace canónico de Ex-Aid donde Emu Hojo debe salvar a una niña atrapada en un juego de realidad virtual VR.",
            chronology: "Epílogo canónico tras episodio 45"
          },
          {
            title: "Trilogy: Another Ending (Brave/Snipe, Para-DX/Poppy, Genm vs Lazer)",
            type: "pelicula",
            year: "2018",
            canonStatus: "Canon Oficial",
            description: "Trilogía de películas V-Cinema que cierran el arco de Kuroto Dan (Kamen Rider Genm) con God Maximum Mighty X.",
            chronology: "Dos años después del final de TV"
          }
        ]
      },
      {
        id: "kamen-rider-build",
        title: "Kamen Rider Build",
        japaneseTitle: "仮面ライダービルド",
        year: "2017 - 2018",
        episodes: "49 episodios",
        protagonist: "Sento Kiryu",
        summary: "Japón queda dividida en tres naciones rivales por el Skywall alienígena de Pandora Box. El físico genio amnésico Sento Kiryu mezcla las propiedades químicas y orgánicas de las Fullbottles en el Build Driver bajo el lema del 'Amor y la Paz'.",
        logo: "/logos/logo-build.webp",
        accentColor: "#2563eb",
        canonMedia: [
          {
            title: "Be The One",
            type: "pelicula",
            year: "2018",
            canonStatus: "Canon Oficial",
            description: "La conspiración de la tribu Blood para destruir el planeta; Sento y Banjo se fusionan creando la forma definitiva Kamen Rider Build Cross-ZBuild.",
            chronology: "Entre episodios 45 y 46"
          },
          {
            title: "Build NEW WORLD: Cross-Z & Grease",
            type: "pelicula",
            year: "2019",
            canonStatus: "Canon Oficial",
            description: "Doble secuela canónica mostrando cómo se adaptan los protagonistas al Nuevo Mundo sin Skywall creado por Sento Kiryu.",
            chronology: "Epílogo tras el final de la serie"
          }
        ]
      },
      {
        id: "kamen-rider-zi-o",
        title: "Kamen Rider Zi-O",
        japaneseTitle: "仮面ライダージオウ",
        year: "2018 - 2019",
        episodes: "49 episodios",
        protagonist: "Sougo Tokiwa",
        summary: "El clímax de la era Heisei. Sougo Tokiwa sueña con ser un rey benevolente, pero está destinado a convertirse en Oma Zi-O, el tirano del tiempo. Usando los Ridewatches, hereda el legado y la historia de los 20 Heisei Riders.",
        logo: "/logos/logo-zi-o.png",
        accentColor: "#7c3aed",
        canonMedia: [
          {
            title: "Over Quartzer",
            type: "pelicula",
            year: "2019",
            canonStatus: "Canon / Final Alternativo",
            description: "El auténtico clímax conmemorativo de Heisei donde el grupo Quartzer intenta reescribir la historia con Kamen Rider Barlckxs.",
            chronology: "Final alternativo / Clímax Heisei"
          },
          {
            title: "Zi-O NEXT TIME: Geiz, Majesty",
            type: "pelicula",
            year: "2020",
            canonStatus: "Canon Oficial",
            description: "Epílogo canónico en la nueva línea temporal pacífica donde Geiz Myokoin despierta el poder de todos los Riders secundarios.",
            chronology: "Epílogo tras el reinicio del multiverso"
          }
        ]
      }
    ]
  },
  {
    id: "reiwa",
    name: "Era Reiwa",
    period: "2019 - Presente",
    emperor: "Emperador Naruhito (Era Reiwa, 'Hermosa Armonía')",
    description: "La era moderna y vanguardista de Kamen Rider. Se enfoca en dilemas del mundo actual como la inteligencia artificial, la realidad virtual, la fama en redes sociales, los realities de supervivencia y la bioética, con trajes estilizados de alta gama y efectos visuales CGI de última generación.",
    namingReason: "Inició formalmente en mayo de 2019 con la abdicación de Akihito y la coronación del emperador Naruhito, marcando la era Reiwa (令和). Kamen Rider Zero-One fue la primera serie producida íntegramente bajo esta nueva denominación histórica.",
    themeColor: "#06b6d4",
    series: [
      {
        id: "kamen-rider-zero-one",
        title: "Kamen Rider Zero-One",
        japaneseTitle: "仮面ライダーゼロワン",
        year: "2019 - 2020",
        episodes: "45 episodios",
        protagonist: "Aruto Hiden",
        summary: "El comediante Aruto hereda la presidencia de Hiden Intelligence y el Zero-One Driver. Debe convivir y defender el sueño de coexistencia entre los androides con IA Humagears y los humanos, combatiendo el hackeo de la red terrorista MetsubouJinrai.net.",
        logo: "/logos/logo-zero-one.webp",
        accentColor: "#eab308",
        canonMedia: [
          {
            title: "REALxTIME",
            type: "pelicula",
            year: "2020",
            canonStatus: "Canon Oficial",
            description: "Película aclamada donde Aruto tiene 60 minutos en tiempo real para evitar que Kamen Rider Eden destruya el planeta mediante nanotecnología.",
            chronology: "Epílogo directo tras episodio 45"
          },
          {
            title: "Zero-One Others: Metsuboujinrai & Vulcan/Valkyrie",
            type: "pelicula",
            year: "2021",
            canonStatus: "Canon Oficial",
            description: "Doble V-Cinema canónico concluyendo trágicamente los arcos de Fuwa, Yua y la red Metsuboujinrai.",
            chronology: "Continuación canónica post-REALxTIME"
          }
        ]
      },
      {
        id: "kamen-rider-saber",
        title: "Kamen Rider Saber",
        japaneseTitle: "仮面ライダーセイバー",
        year: "2020 - 2021",
        episodes: "47 episodios",
        protagonist: "Touma Kamiyama",
        summary: "El novelista Touma y la orden de caballeros Sword of Logos empuñan espadas sagradas elementales y libros mágicos Wonder Ride Books para rescatar partes del mundo real transportadas al fantástico Wonder World.",
        logo: "/logos/logo-saber.png",
        accentColor: "#dc2626",
        canonMedia: [
          {
            title: "The Phoenix Swordsman and the Book of Ruin",
            type: "pelicula",
            year: "2020",
            canonStatus: "Canon Oficial",
            description: "Touma Kamiyama enfrenta a Bacht (Kamen Rider Falchion), el espadachín inmortal del Fénix que busca regresar el mundo a la nada.",
            chronology: "Entre episodios 10 y 11"
          },
          {
            title: "Trio of Deep Sin (Trio del Pecado Profundo)",
            type: "pelicula",
            year: "2022",
            canonStatus: "Canon Oficial",
            description: "Película V-Cinema madura 8 años después donde Touma, Rintaro y Kento enfrentan las consecuencias morales de sus sacrificios pasados.",
            chronology: "8 años después del final de TV"
          }
        ]
      },
      {
        id: "kamen-rider-revice",
        title: "Kamen Rider Revice",
        japaneseTitle: "仮面ライダーリバイス",
        year: "2021 - 2022",
        episodes: "50 episodios",
        protagonist: "Ikki Igarashi & Vice",
        summary: "Temporada del 50 Aniversario. Ikki realiza un pacto con su travieso demonio interior, Vice. Usando los Vistamps con ADN genético de animales mezclados con poderes de Riders pasados, luchan como dos héroes en uno protegiendo a la familia.",
        logo: "/logos/logo-revice.webp",
        accentColor: "#06b6d4",
        canonMedia: [
          {
            title: "Battle Familia",
            type: "pelicula",
            year: "2022",
            canonStatus: "Canon Oficial",
            description: "Un avión secuestrado por el terrorista Azuma (Kamen Rider Daimon) amenaza la vida de los padres de Ikki en el Área 666.",
            chronology: "Entre episodios 44 y 45"
          },
          {
            title: "Revice Forward: Live & Evil & Demons",
            type: "pelicula",
            year: "2023",
            canonStatus: "Canon Oficial",
            description: "V-Cinema epílogo centrado en los hermanos Daiji e Hiromi Kadota combatiendo a la organización terrorista Alicorno.",
            chronology: "Epílogo canónico post-serie"
          }
        ]
      },
      {
        id: "kamen-rider-geats",
        title: "Kamen Rider Geats",
        japaneseTitle: "仮面ライダーギーツ",
        year: "2022 - 2023",
        episodes: "49 episodios",
        protagonist: "Ace Ukiyo",
        summary: "El 'Desire Grand Prix' es un juego de supervivencia donde los participantes se convierten en Riders con máscaras de animales. El invicto Ace Ukiyo (Geats, el zorro blanco) compite para rehacer el mundo a su voluntad y descubrir los secretos de su origen eterno.",
        logo: "/logos/logo-geats.webp",
        accentColor: "#ffffff",
        canonMedia: [
          {
            title: "4 Aces and the Black Fox",
            type: "pelicula",
            year: "2023",
            canonStatus: "Canon Oficial",
            description: "Ace Ukiyo queda dividido en cuatro personalidades dispares por el futuro dios de la calamidad X-Geats (Mera).",
            chronology: "Entre episodios 45 y 46"
          },
          {
            title: "Geats Extra: Gazer, Tycoon meets Shinobi & Buffa",
            type: "especial",
            year: "2023 - 2024",
            canonStatus: "Canon Oficial",
            description: "Serie de especiales TTFC canónicos que exploran los orígenes de la administración del DGP y el destino divino de Ace.",
            chronology: "Historias paralelas canónicas"
          },
          {
            title: "Geats Extra: Kamen Rider Jamato Awaking",
            type: "pelicula",
            year: "2024",
            canonStatus: "Canon Oficial",
            description: "V-Cinema canónico situado tras el final de la serie donde Michinaga (Buffa) y Keiwa deben proteger la coexistencia de los Jamato pacíficos.",
            chronology: "Epílogo directo tras el episodio 49"
          }
        ]
      },
      {
        id: "kamen-rider-gotchard",
        title: "Kamen Rider Gotchard",
        japaneseTitle: "仮面ライダーガッチャード",
        year: "2023 - 2024",
        episodes: "50 episodios",
        protagonist: "Hotaro Ichinose",
        summary: "Alquimia y criaturas artificiales Chemies. Hotaro combina dos cartas Ride Chemy Cards con niveles que sumen exactamente 10 en su GotcharDriver para forjar el bien y liberar a las criaturas de la corrupción de las Tres Hermanas Oscuras.",
        logo: "/logos/logo-gotchard.jpg",
        accentColor: "#0284c7",
        canonMedia: [
          {
            title: "The Future Daybreak (El Amanecer del Futuro)",
            type: "pelicula",
            year: "2024",
            canonStatus: "Canon Oficial",
            description: "Hotaro viaja 20 años hacia un futuro devastado donde conoce a su yo alternativo maduro (Kamen Rider Fire Gotchard Daybreak).",
            chronology: "Entre episodios 44 y 45"
          },
          {
            title: "Kamen Rider The Winter Movie: Gotchard & Geats",
            type: "pelicula",
            year: "2023",
            canonStatus: "Canon Oficial",
            description: "Crossover canónico donde los Chemies son transportados al juego de los Riders de Geats enfrentando al malvado hechicero Lich.",
            chronology: "Entre episodios 15 y 16"
          }
        ]
      },
      {
        id: "kamen-rider-gavv",
        title: "Kamen Rider Gavv",
        japaneseTitle: "仮面ライダーガヴ",
        year: "2024 - 2025",
        episodes: "50 episodios",
        protagonist: "Shoma",
        summary: "El primer Rider cuyo concepto radica en las golosinas y dulces masticables. Shoma, un joven mestizo de otro mundo, produce pequeños monstruos Gochizo comiendo dulces para activar su cinturón Gavv y combatir a los siniestros Granute que devoran la felicidad humana.",
        logo: "/logos/logo-gavv.webp",
        accentColor: "#d946ef",
        canonMedia: [
          {
            title: "Kamen Rider Gavv x Gotchard: Special Autumn Movie",
            type: "especial",
            year: "2024",
            canonStatus: "Canon Oficial",
            description: "Corto cinematográfico canónico donde Shoma se cruza con Hotaro Ichinose probando las golosinas de Japón por primera vez.",
            chronology: "Prólogo introductorio canónico de Gavv"
          }
        ]
      },
      {
        id: "kamen-rider-zeztz",
        title: "Kamen Rider Zeztz",
        japaneseTitle: "仮面ライダーゼッツ",
        year: "2025 - 2026",
        episodes: "50 episodios",
        protagonist: "Por confirmar",
        summary: "Séptima serie de la Era Reiwa, sucesora de Kamen Rider Gavv. Destaca por un enfoque renovado de ciencia ficción y acción estilizada dentro de la nueva etapa de la franquicia.",
        logo: "/logos/logo-zeztz.png",
        accentColor: "#ef4444"
      },
      {
        id: "kamen-rider-myth",
        title: "Kamen Rider My-th",
        japaneseTitle: "仮面ライダーマイス",
        year: "2026 - Presente",
        episodes: "En emisión",
        protagonist: "Por confirmar",
        summary: "Octava serie y entrega actual de la Era Reiwa, sucediendo a Kamen Rider Zeztz en la emisión televisiva de 2026.",
        logo: "/logos/logo-myth.png",
        accentColor: "#38bdf8"
      }
    ]
  }
];
