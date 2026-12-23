import type { Plan } from "./tipos";

export const CASA: Plan[] = [
  {
    slug: "perro-salta-a-las-visitas",
    title: "Tu perro les salta a las visitas",
    resumen:
      "Para volver a abrir la puerta sin pedir disculpas: un recibimiento que lo ayude a mantener las patas en el piso.",
    categoria: "casa",
    duracion: "3 a 5 semanas",
    teEntendemos: [
      "Suena el timbre y ya sabés lo que viene: “perdón, perdón, es bueno, solo quiere saludar”. Hay gente que dejó de venir, o vos dejaste de invitar, y eso también pesa.",
      "Tu perro no es maleducado. Está contento y no sabe qué hacer con tanta emoción. Le vamos a mostrar otra manera de decir hola.",
    ],
    quePasa: [
      "Salta para llegar a la cara, que es donde los perros se saludan. Y siempre pasa algo: lo miran, le hablan, lo empujan con las manos. Para él, todo eso es atención.",
      "La puerta, además, junta ruido, sorpresa y gente nueva en cinco segundos. Es de los momentos más difíciles de su día.",
    ],
    necesitas: [
      "Un frasco con premios al lado de la puerta",
      "Una rejita de bebé o una correa, para darle espacio",
      "Una manta en un lugar con vista a la entrada",
      "Dos amigos con paciencia",
    ],
    etapas: [
      {
        titulo: "El piso está lleno de cosas buenas",
        cuando: "Semana 1",
        pasos: [
          "Cuando llegues vos, tirá unos bocaditos al piso antes de que salte. Agachate y saludalo abajo.",
          "Premiá los saludos con cuatro patas apoyadas, con caricias suaves en el pecho.",
          "Que toda la familia haga lo mismo. Si uno festeja el salto, se confunde.",
        ],
        listo: "Cuando entrás, mira el piso o se queda abajo esperando.",
      },
      {
        titulo: "Un lugar para mirar",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Enseñale que en su manta aparecen cosas ricas: va, premio; se queda, otro premio.",
          "Sumá golpecitos en la puerta, abrirla y cerrarla, saludar a nadie. Premiá en la manta.",
          "Practicá cuando no esperás a nadie, tres minutos por vez.",
        ],
        listo: "Escucha un golpecito y va hacia la manta.",
      },
      {
        titulo: "Visitas de verdad",
        cuando: "Semanas 4 y 5",
        pasos: [
          "Antes de abrir, dejalo detrás de la rejita con algo para lamer.",
          "Que la visita entre, se siente y charle. Abrí cuando él esté más tranquilo.",
          "Pedile a la persona que lo salude agachada y corta la caricia si se acelera.",
          "Si son muchos o hay chicos, que se quede con su mordedor en otro ambiente. Está perfecto.",
        ],
        listo: "Saluda, huele y se va a hacer otra cosa.",
      },
    ],
    dudas: [
      {
        q: "Hay visitas que dicen “dejalo, no me molesta”",
        a: "Agradeceles y pediles una mano: “lo estamos ayudando a saludar tranquilo, ¿lo acariciás cuando está abajo?”. A la gente le gusta colaborar cuando sabe cómo.",
      },
      {
        q: "¿Sirve darle la espalda?",
        a: "A veces, pero lo deja sin saber qué hacer y se frustra. Mostrarle una alternativa funciona mejor que retirarle la atención.",
      },
    ],
    pediAyuda:
      "Si además ladra con el cuerpo tenso, gruñe o se esconde cuando entra gente, puede ser miedo y no alegría. Mirá el plan de miedo a desconocidos o escribinos.",
  },
  {
    slug: "perro-ladra-al-timbre",
    title: "Tu perro ladra apenas suena el timbre",
    resumen:
      "El delivery, el vecino, el timbre de la tele. Un plan para que ese sonido signifique otra cosa.",
    categoria: "casa",
    duracion: "3 a 4 semanas",
    teEntendemos: [
      "Estás en una reunión, suena el timbre y se arma un concierto. O recién se durmió el bebé. Uno termina poniendo cartelitos en la puerta y pidiéndole al delivery que mande un mensaje.",
      "Es muy cansador, y gritarle “¡basta!” solo suma ruido. Hay otra salida y se practica en ratitos.",
    ],
    quePasa: [
      "Te está avisando que llegó alguien. Desde su lógica está haciendo un trabajo importante, y cada vez que ladra pasa algo: la puerta se abre o la persona se va.",
      "El timbre es siempre igual, y eso juega a favor: un sonido claro es fácil de asociar con algo nuevo.",
    ],
    necesitas: [
      "Una grabación de tu timbre en el celular",
      "Premios chiquitos y ricos",
      "Un frasco o alfombra lejos de la puerta",
    ],
    etapas: [
      {
        titulo: "Timbre es igual a fiesta en la cocina",
        cuando: "Semana 1",
        pasos: [
          "Poné la grabación muy bajita y enseguida tirá premios en la alfombra.",
          "Repetí cinco veces, dos veces por día.",
          "Subí el volumen apenas cuando ya mire la alfombra al escucharlo.",
        ],
        listo: "Escucha la grabación y sale para la cocina.",
      },
      {
        titulo: "El timbre de verdad",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Pedile a alguien que toque a una hora acordada, varias veces, sin entrar.",
          "Ante cada timbrazo, vayan juntos a la alfombra y premio.",
          "Si ladra una o dos veces, no pasa nada: “gracias, ya escuché”, y lo acompañás a su lugar.",
        ],
        listo: "Ladra una vez y va solo a la alfombra.",
      },
      {
        titulo: "Abrir la puerta",
        cuando: "Semana 4",
        pasos: [
          "Dejale un puñado de bocaditos para buscar y andá a abrir.",
          "Volvé cada tanto a premiarlo mientras atendés, cada vez más espaciado.",
          "Los días en que esperes muchas entregas, ponele música y algo para masticar lejos de la puerta.",
        ],
        listo: "Podés recibir un paquete y hablar normal.",
      },
    ],
    dudas: [
      {
        q: "Quiero que avise, no que deje de ladrar",
        a: "Se puede. Un par de ladridos y después a la alfombra es un acuerdo buenísimo para todos.",
      },
      {
        q: "¿Y los collares antiladrido?",
        a: "Tapan el aviso sin resolver lo que siente y pueden sumarle miedo a la puerta o a las visitas. Con este camino llegás a un perro más tranquilo de verdad.",
      },
    ],
    pediAyuda:
      "Si intenta morder a quien entra o tarda mucho en volver a la calma, sumá una rejita desde hoy y escribinos.",
  },
  {
    slug: "perro-destruye-cosas",
    title: "Tu perro rompe todo cuando se aburre",
    resumen:
      "Zapatillas, almohadones, el control remoto. Cómo cubrir lo que necesita para que tu casa sobreviva.",
    categoria: "casa",
    duracion: "3 a 4 semanas",
    teEntendemos: [
      "Llegás cansado y encontrás el almohadón nuevo hecho nieve. La plata, el enojo, y encima esa cara que parece de culpa. Es muy difícil no estallar.",
      "Esa carita no es culpa: es que vio tu cara y se preocupó. Él no hizo una maldad, resolvió su aburrimiento con lo que tenía cerca. Vamos a darle mejores opciones.",
    ],
    quePasa: [
      "Romper, masticar y escarbar son necesidades, como para nosotros mirar una serie o charlar con alguien. Si no tiene dónde hacerlo, usa los muebles.",
      "Un paseo largo cansa las patas, pero la cabeza también quiere trabajar. Diez minutos de olfato pueden dejarlo más satisfecho que media hora de pelota.",
    ],
    necesitas: [
      "Cajas de cartón, rollos de papel, toallas viejas",
      "Un juguete rellenable resistente",
      "Mordedores seguros para su tamaño",
      "Un cajón o placard donde guardar tus tesoros",
    ],
    etapas: [
      {
        titulo: "Salvar la casa",
        cuando: "Días 1 a 3",
        pasos: [
          "Levantá lo que te importa. No es rendirse: es sacar tentaciones mientras aprende.",
          "Limitá el espacio cuando queda solo, con cama, agua y cosas permitidas.",
          "Anotá qué rompe, cuándo y dónde. Madera, tela y papel cuentan cosas distintas de lo que busca.",
        ],
        listo: "Pasan dos días sin destrozos.",
      },
      {
        titulo: "Un menú de actividades",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Dale parte de su comida en una caja con papeles, para que rompa y busque.",
          "Rellená un juguete con su alimento humedecido y congelalo.",
          "Hacé un paseo diario donde pueda oler sin apuro.",
          "Rotá los juguetes: tres afuera, el resto guardado. Cada semana parecen nuevos.",
        ],
        listo: "Elige sus cosas cuando se las dejás a mano.",
      },
      {
        titulo: "Una rutina que se sostenga",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Armá una actividad antes de cada ausencia: paseo tranquilo, pis, juguete rellenado.",
          "Devolvé objetos de a uno a su lugar, primero cuando estás en casa.",
          "Festejalo cuando lo ves con su mordedor. Solemos mirar cuando hace lío y olvidarnos cuando está bárbaro.",
        ],
        listo: "Volvés y encontrás un perro dormido y un juguete vacío.",
      },
    ],
    dudas: [
      {
        q: "Rompió algo hace dos horas, ¿le muestro lo que hizo?",
        a: "No puede unir tu enojo con algo que pasó hace rato. Solo aprende que a veces llegás de mal humor. Respirá, juntá, y mirá qué se puede ajustar mañana.",
      },
      {
        q: "¿Son seguros los cartones?",
        a: "Para la mayoría, sí, sin ganchos ni cinta y con vos mirando. Si se los traga, elegí otra actividad.",
      },
    ],
    pediAyuda:
      "Si rompe solo puertas y ventanas, y únicamente cuando te vas, puede ser angustia por quedarse solo: mirá ese plan. Si tragó algo, llamá al veterinario.",
  },
  {
    slug: "perro-roba-comida",
    title: "Tu perro roba comida de la mesada",
    resumen:
      "La milanesa que desapareció en dos segundos. Cómo hacer que el piso sea mejor negocio que la mesada.",
    categoria: "casa",
    duracion: "3 a 4 semanas",
    teEntendemos: [
      "Te diste vuelta para buscar la sal y ya no había milanesa. Da risa contarlo después, pero en el momento querés llorar, sobre todo si era la cena de todos.",
      "Quedate tranquilo: no lo hace a escondidas por pícaro. Encontró un lugar donde a veces hay tesoros, y cualquiera volvería.",
    ],
    quePasa: [
      "Alcanza con que una vez haya encontrado un pedazo de pollo para que revise la mesada cien veces. Es como una maquinita: cada tanto paga, y eso engancha muchísimo.",
      "Así que el plan tiene dos partes: que la mesada deje de pagar, y que el piso pague muy bien.",
    ],
    necesitas: [
      "Mesada despejada (sí, es la parte más difícil)",
      "Un tacho con tapa firme",
      "Una alfombrita para la cocina",
      "Premios chiquitos",
    ],
    etapas: [
      {
        titulo: "Cerrar la maquinita",
        cuando: "Semana 1",
        pasos: [
          "Guardá todo, aunque salgas de la cocina medio minuto.",
          "Usá una rejita si vas a cocinar algo tentador y no podés mirarlo.",
          "Avisá en casa: un solo olvido cuenta como premio gordo.",
        ],
        listo: "Pasa una semana sin encontrar nada arriba.",
      },
      {
        titulo: "La alfombra que paga",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Poné la alfombrita a dos metros de donde cocinás y premialo cada vez que la pise.",
          "Mientras cortás verduras, tirale un bocadito cada tanto, siempre ahí.",
          "Alargá el tiempo entre premios de a poco.",
        ],
        listo: "Cuando empezás a cocinar, va a la alfombra por su cuenta.",
      },
      {
        titulo: "Con comida de verdad",
        cuando: "Semana 4",
        pasos: [
          "Dejá algo poco tentador en la mesada, al fondo, y premialo por quedarse en su lugar.",
          "Subí la dificultad de a poco, siempre con vos presente.",
          "Terminá con algo para lamer en la alfombra mientras ustedes cenan.",
        ],
        listo: "Podés cocinar con él cerca y sin vigilarlo.",
      },
    ],
    dudas: [
      {
        q: "¿Y si lo encuentro con algo en la boca?",
        a: "Cambiáselo por algo mejor, sin correrlo. Si lo perseguís, traga más rápido y la próxima se esconde.",
      },
      {
        q: "¿Tendrá hambre?",
        a: "Puede ser. Revisá porciones con el veterinario, sobre todo si el apetito aumentó de golpe o toma medicación.",
      },
    ],
    pediAyuda:
      "Chocolate, uvas y pasas, cebolla, ajo, masa cruda con levadura, alcohol y productos con xilitol son peligrosos. Si comió algo de eso, llamá al veterinario enseguida.",
  },
  {
    slug: "perro-pide-comida-en-la-mesa",
    title: "Tu perro no los deja comer tranquilos",
    resumen:
      "Llora, apoya la pata, mira fijo. Un plan para volver a cenar en paz con él cerca y contento.",
    categoria: "casa",
    duracion: "3 semanas",
    teEntendemos: [
      "Se sientan a comer y aparece esa mirada. Después la pata, el llantito, el ladrido. Alguien afloja y le da un pedacito “para que se calle”, y todos sabemos cómo sigue.",
      "No hay nada que reprocharse: darle algo a quien querés es un gesto de cariño. Solo vamos a cambiar el lugar y el momento.",
    ],
    quePasa: [
      "Insiste porque alguna vez funcionó. Y si funcionó recién después de ladrar, aprendió que hay que ladrar.",
      "La hora de la comida también es cuando están todos juntos. Quedarse afuera de eso cuesta. Tener su propio plan lo hace sentir parte.",
    ],
    necesitas: [
      "Una cama o manta a dos metros de la mesa",
      "Algo que dure: juguete rellenado, alfombra para lamer, mordedor",
      "Un acuerdo familiar de tres semanas",
    ],
    etapas: [
      {
        titulo: "Su propia cena",
        cuando: "Semana 1",
        pasos: [
          "Prepará su juguete antes de sentarte y dáselo en la manta apenas empiecen.",
          "Levantate cada tanto a premiarlo ahí, antes de que venga él.",
          "Si se acerca, acompañalo de vuelta con buena onda y dejale otro bocadito.",
        ],
        listo: "Al ver que ponés la mesa, mira hacia su manta.",
      },
      {
        titulo: "Un poco más de tiempo",
        cuando: "Semana 2",
        pasos: [
          "Espaciá las visitas a la manta: cada dos minutos, después cada cinco.",
          "Si quieren compartirle algo apto, guárdenlo y dénselo en su manta al final.",
          "Los días con visitas, reforzá más seguido.",
        ],
        listo: "Termina su juguete y se queda recostado.",
      },
      {
        titulo: "Sobremesa con siesta",
        cuando: "Semana 3",
        pasos: [
          "Alterná juguete largo con premio suelto.",
          "Un paseo corto antes de la cena ayuda a que llegue relajado.",
          "Cuando lo vean dormido durante la comida, disfrútenlo: eso era lo que buscaban.",
        ],
        listo: "Cenan y charlan sin interrupciones.",
      },
    ],
    dudas: [
      {
        q: "Mi suegra le sigue dando de la mesa",
        a: "Dale un trabajo: que sea la encargada de llevarle el premio a la manta. Disfruta ella y el plan sigue en pie.",
      },
      {
        q: "Los primeros días insiste más, ¿es normal?",
        a: "Sí. Está probando si la vieja estrategia todavía sirve. Reforzá más seguido en la manta y en unos días afloja.",
      },
    ],
    pediAyuda:
      "Si gruñe cuando alguien se mueve cerca de la comida o hay chicos comiendo a su altura, separá los espacios y mirá el plan de cuidado de la comida.",
  },
  {
    slug: "perro-ladra-en-el-balcon-o-patio",
    title: "Tu perro ladra en el balcón, la ventana o el patio",
    resumen:
      "Quejas de vecinos y nervios de punta. Cómo ayudarlo a mirar la calle sin tener que contestarle a todo.",
    categoria: "casa",
    duracion: "4 semanas",
    teEntendemos: [
      "Un mensaje en el grupo del edificio, una nota en la puerta, la mirada en el ascensor. Vivir con miedo a que ladre es horrible, y uno termina enojado con el perro y con los vecinos.",
      "Contarle al vecino que lo estás trabajando suele aflojar mucho. Y mientras tanto, acá va el cómo.",
    ],
    quePasa: [
      "Desde la ventana ve pasar perros, gente y motos todo el día. Ladra, se van. Para él, los echó. Son veinte victorias diarias que lo dejan cada vez más alerta.",
      "Parece entretenido, pero es un trabajo estresante. Muchos perros descansan mejor cuando alguien les baja la persiana.",
    ],
    necesitas: [
      "Vinilo esmerilado, cortina o una media sombra",
      "Música tranquila o ruido blanco",
      "Premios y un frasco cerca de la ventana",
      "Actividades de olfato para el patio",
    ],
    etapas: [
      {
        titulo: "Bajar el volumen del mundo",
        cuando: "Semana 1",
        pasos: [
          "Tapá la vista a la altura de sus ojos y corré los muebles que usa de mirador.",
          "Poné música suave en las horas de más movimiento.",
          "Que salga al balcón o patio acompañado, no solo durante horas.",
        ],
        listo: "Ladra bastante menos solo con estos cambios.",
      },
      {
        titulo: "Avisar y venir",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Cuando ladre, acercate tranquilo, decile “gracias” y tirale bocaditos lejos de la ventana.",
          "Practicá ese “gracias” también en momentos de calma, para que tenga fuerza.",
          "Premiá cada vez que mira afuera y no ladra. Hay muchas más de las que creés.",
        ],
        listo: "Al escuchar “gracias”, se despega de la ventana.",
      },
      {
        titulo: "Mirar sin contestar",
        cuando: "Semana 4",
        pasos: [
          "Siéntense juntos unos minutos con la ventana abierta en un horario tranquilo.",
          "Pasa alguien, premio. Pasa otro, premio.",
          "Armá un rincón de olfato en el patio: hojas secas o pasto con bocaditos escondidos.",
        ],
        listo: "Mira pasar a alguien y sigue echado al sol.",
      },
    ],
    dudas: [
      {
        q: "Ladra cuando no estoy, ¿cómo sé qué le pasa?",
        a: "Grabalo. Si ladra hacia la calle cada tanto, es alerta. Si ladra o llora sin parar desde que te vas, es otra cosa: mirá el plan de ansiedad por separación.",
      },
      {
        q: "¿Qué les digo a los vecinos?",
        a: "Algo simple y honesto: “estamos trabajando en esto, si en tal horario te molesta mucho avisame”. Te da información útil y baja la tensión.",
      },
    ],
    pediAyuda:
      "Si no logra calmarse, golpea el vidrio o existe riesgo de que salte, cerrá el acceso hoy mismo y escribinos.",
  },
  {
    slug: "perro-adulto-hace-pis-adentro",
    title: "Tu perro adulto volvió a hacer pis adentro",
    resumen:
      "Ya había aprendido y de golpe marca o se le escapa. Cómo encontrar el motivo y acompañarlo.",
    categoria: "casa",
    duracion: "4 semanas",
    teEntendemos: [
      "Pensabas que esta etapa ya había pasado. Y ahora olés el sillón, movés muebles, te da vergüenza que venga gente. Es frustrante, sobre todo porque sabés que él sabe.",
      "Justamente por eso conviene mirarlo con curiosidad. Cuando un adulto que ya había aprendido cambia, casi siempre algo cambió primero.",
    ],
    quePasa: [
      "Puede ser físico: infección, dolor, edad, medicación. Puede ser emocional: una mudanza, un bebé, otro animal, horarios nuevos. O puede ser marcaje, que son chorritos en lugares verticales para dejar su firma cuando algo lo inquieta.",
      "Ninguna de esas opciones es venganza. Los perros no hacen pis para cobrarse nada.",
    ],
    necesitas: [
      "Turno con el veterinario y análisis de orina",
      "Limpiador enzimático",
      "Un registro de lugares, horarios y cantidad",
      "Más salidas por un tiempo",
    ],
    etapas: [
      {
        titulo: "Descartar y observar",
        cuando: "Semana 1",
        pasos: [
          "Empezá por el veterinario. Si hay algo físico, ningún plan funciona hasta tratarlo.",
          "Anotá si son charcos o chorritos, si es dormido o despierto, y qué pasó antes.",
          "Limpiá a fondo con enzimático. La lavandina deja un olor que puede invitarlo a volver.",
        ],
        listo: "Tenés resultado médico y una idea del patrón.",
      },
      {
        titulo: "Volver a lo que funcionaba",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Sumá dos salidas cortas por día y premiá afuera como cuando era cachorro.",
          "Cerrá por un tiempo los ambientes donde repite.",
          "En los lugares que marcaba, poné su cama o jueguen ahí: cambia el sentido del lugar.",
        ],
        listo: "Pasan cinco días sin episodios.",
      },
      {
        titulo: "Atender lo que lo inquieta",
        cuando: "Semana 4",
        pasos: [
          "Si hubo un cambio en casa, devolvele rutinas: mismos horarios, mismo paseo, su lugar intocable.",
          "Si marca por perros que ve desde la ventana, tapale la vista.",
          "Abrí los ambientes de a uno.",
        ],
        listo: "Recorre la casa relajado y pide salir.",
      },
    ],
    dudas: [
      {
        q: "¿La castración termina con el marcaje?",
        a: "Puede reducirlo en algunos machos, no en todos, y si hay ansiedad detrás hace falta trabajar eso también. Conversalo con tu veterinario.",
      },
      {
        q: "Hace pis cuando lo saludo, ¿qué es?",
        a: "Suele ser emoción o timidez, y no lo controla. Saludalo de costado, bajito y sin inclinarte sobre él. Con confianza se va yendo.",
      },
    ],
    pediAyuda:
      "Si toma mucha más agua, se despierta mojado, le cuesta hacer o hay sangre, adelantá la consulta veterinaria.",
  },
  {
    slug: "perro-hace-pozos-en-el-jardin",
    title: "Tu perro convierte el jardín en un campo de pozos",
    resumen:
      "Plantas arrancadas y tierra por todos lados. Cómo darle permiso para cavar sin perder el jardín.",
    categoria: "casa",
    duracion: "3 semanas",
    teEntendemos: [
      "Plantaste algo con cariño el domingo y el lunes había un cráter. Lo tapás, y al otro día está de nuevo, justo ahí, como si te lo hiciera a propósito.",
      "Sabemos lo que da ver el esfuerzo arruinado. La salida más simple no es que deje de cavar, sino que tenga dónde hacerlo.",
    ],
    quePasa: [
      "Cavar es un comportamiento natural, y en algunas razas es casi una profesión. Puede hacerlo por aburrimiento, para refrescarse, para guardar algo, por olores bajo tierra o para salir.",
      "Mirá el lugar: pozos a la sombra hablan de calor; junto al cerco, de querer salir; repartidos por todos lados, de energía sin destino.",
    ],
    necesitas: [
      "Un sector propio: arenero, cantero viejo o un rincón delimitado",
      "Juguetes y mordedores para enterrar",
      "Sombra y agua fresca",
      "Piedras grandes o un cerquito para las plantas",
    ],
    etapas: [
      {
        titulo: "Entender el motivo",
        cuando: "Días 1 a 4",
        pasos: [
          "Observá cuándo cava y qué pasó antes.",
          "Asegurale sombra, agua y un lugar fresco para echarse.",
          "Protegé las plantas con cerquito o piedras mientras aprende.",
        ],
        listo: "Sabés en qué momento del día lo hace más.",
      },
      {
        titulo: "Inaugurar su pozo",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Enterrá apenas un juguete en su sector, con él mirando, e invitalo a buscar.",
          "Hacelo cada vez más profundo. Cavá un poco vos también: se entusiasma.",
          "Cada mañana escondé algo nuevo, para que su rincón sea siempre el más interesante.",
        ],
        listo: "Va a su sector a ver qué hay.",
      },
      {
        titulo: "Que elija bien solo",
        cuando: "Semana 3",
        pasos: [
          "Si arranca en otro lado, invitalo contento a su pozo y festejá cuando siga ahí.",
          "Sumá paseos con olfato y tiempo compartido en el jardín.",
          "Sacá las protecciones de las plantas de a una.",
        ],
        listo: "Las plantas sobreviven una semana entera.",
      },
    ],
    dudas: [
      {
        q: "¿Funciona taparle el pozo con piedras o algo que le desagrade?",
        a: "Va a cavar al lado. Mientras la necesidad siga, busca otro lugar. Por eso le damos uno que sí.",
      },
      {
        q: "No tengo jardín, ¿puede cavar igual?",
        a: "Una caja grande con trapos o papeles y bocaditos funciona muy bien, incluso en un departamento.",
      },
    ],
    pediAyuda:
      "Si cava junto al cerco para escaparse, reforzalo hoy y pensá qué busca afuera: compañía, olores, o huir de un ruido. Si no lo descubrís, escribinos.",
  },
];
