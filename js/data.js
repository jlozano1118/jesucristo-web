/* =========================================================
   Datos: versículos (Reina-Valera 1909, dominio público,
   con tildes y ortografía actualizadas)
   ========================================================= */

const VERSES = [
  {
    id: "juan316",
    ref: "Juan 3:16",
    tema: "amor",
    temaLabel: "Amor",
    icon: "❤",
    short: "El amor más grande de la historia.",
    text: "Porque de tal manera amó Dios al mundo, que haya dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
    reflection: "El corazón del evangelio en una sola frase: Dios no se quedó lejos, entregó lo más valioso por amor a ti."
  },
  {
    id: "fil413",
    ref: "Filipenses 4:13",
    tema: "fuerza",
    temaLabel: "Fuerza",
    icon: "⚡",
    short: "Tu fuerza viene de Cristo.",
    text: "Todo lo puedo en Cristo que me fortalece.",
    reflection: "Pablo lo escribió desde una prisión. No es una frase de autoayuda: es la certeza de que Cristo sostiene en la abundancia y en la escasez."
  },
  {
    id: "stg15",
    ref: "Santiago 1:5",
    tema: "sabiduria",
    temaLabel: "Sabiduría",
    icon: "💡",
    short: "Pide sabiduría y te será dada.",
    text: "Y si alguno de vosotros tiene falta de sabiduría, demándela a Dios, el cual da a todos abundantemente, y no zahiere; y le será dada.",
    reflection: "Dios no te reprocha por no saber. Da con generosidad a quien le pide con fe."
  },
  {
    id: "isa4031",
    ref: "Isaías 40:31",
    tema: "fuerza",
    temaLabel: "Fuerza",
    icon: "🦅",
    short: "Alas como de águila.",
    text: "Mas los que esperan a Jehová tendrán nuevas fuerzas; levantarán las alas como águilas, correrán, y no se cansarán, caminarán, y no se fatigarán.",
    reflection: "Esperar en Dios no es quedarse quieto: es renovar las fuerzas para volar por encima de la tormenta."
  },
  {
    id: "jos19",
    ref: "Josué 1:9",
    tema: "fe",
    temaLabel: "Fe",
    icon: "🛡",
    short: "Esfuérzate y sé valiente.",
    text: "Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en dondequiera que fueres.",
    reflection: "La valentía no es ausencia de miedo, sino la seguridad de que Dios va contigo a donde vayas."
  },
  {
    id: "efe6",
    ref: "Efesios 6:10-18",
    tema: "fe",
    temaLabel: "Fe",
    icon: "⚔",
    short: "La armadura completa de Dios.",
    verses: [
      [10, "Por lo demás, hermanos míos, confortaos en el Señor, y en la potencia de su fortaleza."],
      [11, "Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo."],
      [12, "Porque no tenemos lucha contra sangre y carne; sino contra principados, contra potestades, contra señores del mundo, gobernadores de estas tinieblas, contra malicias espirituales en los aires."],
      [13, "Por tanto, tomad toda la armadura de Dios, para que podáis resistir en el día malo, y estar firmes, habiendo acabado todo."],
      [14, "Estad pues firmes, ceñidos vuestros lomos de verdad, y vestidos de la cota de justicia."],
      [15, "Y calzados los pies con el apresto del evangelio de paz;"],
      [16, "Sobre todo, tomando el escudo de la fe, con que podáis apagar todos los dardos de fuego del maligno."],
      [17, "Y tomad el yelmo de salud, y la espada del Espíritu; que es la palabra de Dios;"],
      [18, "Orando en todo tiempo con toda deprecación y súplica en el Espíritu, y velando en ello con toda instancia y suplicación por todos los santos."]
    ],
    reflection: "La batalla es espiritual, y Dios no te deja desarmado: verdad, justicia, paz, fe, salvación y su Palabra. Y todo, envuelto en oración."
  }
];

// Texto plano de Efesios 6 para lectura y memorización
VERSES.find(v => v.id === "efe6").text =
  VERSES.find(v => v.id === "efe6").verses.map(v => v[1]).join(" ");

const ARMOR = [
  {
    id: "cinturon",
    nombre: "Cinturón de la verdad",
    ref: "Efesios 6:14",
    cita: "Estad pues firmes, ceñidos vuestros lomos de verdad…",
    sentido: "La verdad sostiene todo lo demás. Vivir en la verdad de Cristo te mantiene firme.",
    svg: '<rect x="6" y="18" width="36" height="12" rx="3"/><rect x="19" y="15" width="10" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="3"/>'
  },
  {
    id: "coraza",
    nombre: "Coraza de justicia",
    ref: "Efesios 6:14",
    cita: "…y vestidos de la cota de justicia.",
    sentido: "Protege el corazón. La justicia de Cristo te cubre donde tú solo no podrías.",
    svg: '<path d="M10 8 L24 4 L38 8 L40 22 C40 34 32 42 24 45 C16 42 8 34 8 22 Z"/><path d="M24 10 V38" stroke="#0b1020" stroke-width="2"/>'
  },
  {
    id: "calzado",
    nombre: "Calzado del evangelio",
    ref: "Efesios 6:15",
    cita: "Y calzados los pies con el apresto del evangelio de paz.",
    sentido: "Listo para avanzar y llevar paz a donde vayas.",
    svg: '<path d="M14 6 H24 V28 L40 32 C44 33 44 40 40 40 H8 C6 40 6 38 6 36 L10 28 Z"/>'
  },
  {
    id: "escudo",
    nombre: "Escudo de la fe",
    ref: "Efesios 6:16",
    cita: "Sobre todo, tomando el escudo de la fe, con que podáis apagar todos los dardos de fuego del maligno.",
    sentido: "La fe apaga los dardos de la duda, el miedo y la mentira.",
    svg: '<path d="M24 4 L42 10 C42 28 36 38 24 44 C12 38 6 28 6 10 Z"/><path d="M24 12 V36 M15 21 H33" stroke="#0b1020" stroke-width="3"/>'
  },
  {
    id: "yelmo",
    nombre: "Yelmo de la salvación",
    ref: "Efesios 6:17",
    cita: "Y tomad el yelmo de salud…",
    sentido: "Guarda tu mente: tu salvación está segura en Cristo.",
    svg: '<path d="M8 28 C8 14 16 6 24 6 C32 6 40 14 40 28 V40 H30 V30 H18 V40 H8 Z"/><path d="M24 2 V10" stroke="currentColor" stroke-width="4"/>'
  },
  {
    id: "espada",
    nombre: "Espada del Espíritu",
    ref: "Efesios 6:17",
    cita: "…y la espada del Espíritu; que es la palabra de Dios.",
    sentido: "La única arma de ataque: la Palabra de Dios, viva y eficaz.",
    svg: '<path d="M22 2 H26 L27 30 H21 Z"/><rect x="13" y="30" width="22" height="4" rx="2"/><rect x="21.5" y="34" width="5" height="9" rx="1"/><circle cx="24" cy="45" r="2.5"/>'
  }
];

const TYPED_PHRASES = [
  "El Camino, la Verdad y la Vida",
  "La Luz del Mundo",
  "El Buen Pastor",
  "El Pan de Vida",
  "Rey de reyes y Señor de señores"
];
