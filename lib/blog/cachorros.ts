import type { Plan } from "./tipos";

export const CACHORROS: Plan[] = [
  {
    slug: "primeros-dias-cachorro-en-casa",
    title: "Los primeros 7 días con tu cachorro en casa",
    resumen:
      "Un plan día por día para que tu cachorro se sienta seguro y vos llegues entero al fin de semana.",
    categoria: "cachorros",
    duracion: "7 días",
    teEntendemos: [
      "Lo esperaste con toda la ilusión y ahora estás durmiendo de a ratos, con el trapo en la mano y preguntándote si lo estás haciendo bien. Es normal. Casi todas las familias pasan por esa mezcla de ternura y agotamiento la primera semana.",
      "No hace falta que esta semana aprenda nada en especial. Alcanza con que descubra que tu casa es un lugar seguro y que vos sos alguien en quien puede confiar. Todo lo demás se construye arriba de eso.",
    ],
    quePasa: [
      "Hasta hace unos días dormía pegado a su mamá y a sus hermanos. De golpe cambiaron los olores, los ruidos, la comida y la compañía. Que llore, que te siga a todos lados o que coma poco el primer día es su forma de decir que todavía no entiende dónde está.",
      "Además es un bebé: duerme entre 16 y 20 horas por día. Muchas veces lo que parece un cachorro imparable es un cachorro pasado de sueño.",
    ],
    necesitas: [
      "Una cama o manta en un rincón tranquilo, cerca de donde estén ustedes",
      "El mismo alimento que venía comiendo",
      "Dos o tres cosas para morder de distinta textura",
      "Un sector con pañales o diario, lejos de la cama y la comida",
    ],
    etapas: [
      {
        titulo: "Llegar y aterrizar",
        cuando: "Días 1 y 2",
        pasos: [
          "Mostrale primero un solo ambiente. Una casa entera es demasiado para el primer día.",
          "Sentate en el piso y dejá que se acerque él. Si se va a dormir a otro lado, está perfecto.",
          "Postergá las visitas. Ya va a haber tiempo de presentarlo.",
          "De noche, poné su cama al lado de la tuya para que te huela y te escuche.",
        ],
        listo: "Come, duerme profundo en algún momento del día y se acerca a buscarte.",
      },
      {
        titulo: "Una rutina que se pueda adivinar",
        cuando: "Días 3 a 5",
        pasos: [
          "Repetí siempre el mismo orden: se despierta, va al sector del pis, come, juega un ratito, duerme.",
          "Cada vez que haga pis en su lugar, festejalo con voz suave y un bocadito.",
          "Decí su nombre y dale algo rico cuando te mire. Cinco veces, dos o tres veces por día.",
          "Tocalo con cariño en orejas, patas y panza, de a segundos y con premio. Si se aparta, frená ahí.",
        ],
        listo: "Mira cuando escucha su nombre y empieza a ir solo hacia su cama o su sector.",
      },
      {
        titulo: "Primeros ratitos de independencia",
        cuando: "Días 6 y 7",
        pasos: [
          "Dejale algo rico para morder y andá a otro ambiente unos segundos. Volvé antes de que se preocupe.",
          "Sumá de a poco sonidos cotidianos: la licuadora lejos, la tele, el lavarropas.",
          "Agendá la visita al veterinario para definir vacunas y desparasitación.",
        ],
        listo: "Puede quedarse un minuto entretenido sin salir corriendo a buscarte.",
      },
    ],
    dudas: [
      {
        q: "¿Lo dejo llorar para que se acostumbre?",
        a: "Acompañalo. Un cachorro que recibe respuesta cuando la necesita gana seguridad, y con seguridad es mucho más fácil que después se quede solo tranquilo.",
      },
      {
        q: "¿Puede salir si no tiene todas las vacunas?",
        a: "Consultalo con tu veterinario según tu zona. Mientras tanto puede conocer el mundo a upa, en bolso o en auto: mirar, oler el aire y escuchar también cuenta.",
      },
    ],
    pediAyuda:
      "Si pasa un día sin comer, vomita, tiene diarrea o lo ves muy decaído, llamá al veterinario en el momento: en cachorros chiquitos conviene no esperar.",
  },
  {
    slug: "cachorro-hacer-pis-afuera",
    title: "Tu cachorro hace pis por toda la casa",
    resumen:
      "Cómo ayudarlo a aprender dónde hacer sus necesidades, sin enojos y sin vivir con el trapo en la mano.",
    categoria: "cachorros",
    duracion: "4 a 6 semanas",
    teEntendemos: [
      "Limpiás uno y a los diez minutos hay otro. Volvés de la calle y lo hace apenas entra. Es desesperante, sobre todo cuando ya probaste de todo y sentís que te está tomando el pelo.",
      "La buena noticia es que no lo hace para molestarte y que esto se resuelve. Lo que más ayuda es cambiar la pregunta: en lugar de “¿cómo hago para que no haga adentro?”, “¿cómo lo ayudo a acertar más veces?”.",
    ],
    quePasa: [
      "Un cachorro chico todavía no controla bien la vejiga. Cuando siente ganas, faltan segundos. Tampoco nace sabiendo que la alfombra y el pasto son cosas distintas: los dos son blandos y absorben.",
      "Aprende por repetición. Cada vez que hace en el lugar correcto y pasa algo lindo, ese lugar gana puntos.",
    ],
    necesitas: [
      "Premios muy chiquitos siempre a mano, cerca de la puerta",
      "Limpiador enzimático, que saca el olor de verdad",
      "Pañales o una bandeja, si todavía no puede salir",
      "Una libreta o el celular para anotar horarios",
    ],
    etapas: [
      {
        titulo: "Descubrir su reloj",
        cuando: "Días 1 a 4",
        pasos: [
          "Anotá cuándo come, duerme, juega y hace. En pocos días vas a ver un patrón.",
          "Llevalo a su lugar al despertarse, después de comer, después de jugar y antes de dormir.",
          "Entre medio, probá cada una o dos horas si es muy chiquito.",
          "Limpiá los accidentes con calma y sin decirle nada: es información para ajustar horarios.",
        ],
        listo: "Ya podés anticipar al menos la mitad de sus pises.",
      },
      {
        titulo: "Que acertar valga la pena",
        cuando: "Semanas 1 a 3",
        pasos: [
          "Acompañalo al lugar y esperá quieto, sin jugar ni hablarle mucho.",
          "Apenas termina, premio ahí mismo. Si esperás a entrar, para él el premio es por entrar.",
          "Después del pis, regalale unos minutos de paseo u olfato. Así no aprende que hacer rápido termina la diversión.",
          "Cuando no puedas mirarlo, dejalo en un espacio chico y cómodo con su sector a mano.",
        ],
        listo: "Pasa tres o cuatro días seguidos casi sin accidentes.",
      },
      {
        titulo: "Dar más espacio y más tiempo",
        cuando: "Semanas 4 a 6",
        pasos: [
          "Abrí un ambiente nuevo por vez y visitalo con él los primeros días.",
          "Estirá los horarios de a 15 o 20 minutos.",
          "Si usás pañales y ya puede salir, acercalos de a poco a la puerta hasta que el lugar sea la calle.",
        ],
        listo: "Te avisa o espera en la puerta, y los accidentes son la excepción.",
      },
    ],
    dudas: [
      {
        q: "¿Por qué hace apenas entramos de la calle?",
        a: "Afuera hay tanto para mirar que se olvida, y adentro se relaja. Buscá un rincón tranquilo cerca de casa, quedate quieto unos minutos y premiá en grande cuando salga.",
      },
      {
        q: "¿Y si lo encuentro justo haciendo adentro?",
        a: "Invitalo con voz alegre a su lugar y premialo si termina ahí. Si se asusta cuando lo ves hacer, va a aprender a esconderse, y ahí se complica más.",
      },
    ],
    pediAyuda:
      "Si hace muchas veces muy poquito, le duele, hay sangre o venía bien y de golpe retrocedió, consultá al veterinario. Una infección urinaria se ve exactamente así.",
  },
  {
    slug: "cachorro-muerde-manos-y-ropa",
    title: "Tu cachorro te muerde las manos y la ropa",
    resumen:
      "Dientes como agujas, brazos marcados y paciencia al límite: un plan para pasar esta etapa jugando mejor.",
    categoria: "cachorros",
    duracion: "3 a 5 semanas",
    teEntendemos: [
      "Tenés los brazos llenos de rayones, los chicos ya no quieren bajar los pies del sillón y alguien te dijo que “si no lo cortás ahora, va a ser agresivo”. Es para asustarse, y encima duele.",
      "Respirá: morder en esta etapa es tan normal como que un bebé se lleve todo a la boca. No te salió un perro malo. Te tocó un cachorro que explora con lo que tiene.",
    ],
    quePasa: [
      "Muerde para jugar, para conocer, porque le molestan las encías y también cuando está cansado. Tus manos se mueven, hacen ruido y reaccionan: son el mejor juguete de la casa.",
      "Si mirás la hora, es probable que el peor momento sea a la tardecita. Casi siempre ahí hay sueño acumulado, no maldad.",
    ],
    necesitas: [
      "Un juguete largo de tela o soga, para que tu mano quede lejos",
      "Mordedores blandos que se puedan enfriar en la heladera",
      "Una alfombra de olfato o una caja con papeles y bocaditos",
      "Un rincón de descanso tranquilo",
    ],
    etapas: [
      {
        titulo: "Ofrecer algo mejor que tu mano",
        cuando: "Semana 1",
        pasos: [
          "Dejá un juguete en cada ambiente, así siempre tenés uno a mano.",
          "Cuando se acerca con ganas de morder, mové el juguete por el piso antes de que llegue a tu piel.",
          "Si te agarra la mano, dejala floja y quieta y acercale el juguete. Lo quieto aburre; lo que se mueve gana.",
          "Festejá cada vez que elige el juguete.",
        ],
        listo: "Busca el juguete por su cuenta varias veces al día.",
      },
      {
        titulo: "Leer el cansancio",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Después de 45 minutos a una hora despierto, invitalo a descansar con algo para lamer o morder.",
          "Bajá la intensidad cuando lo veas acelerado: buscar bocaditos en el piso calma más que correr.",
          "Armá la siesta de la tarde antes de su peor horario.",
        ],
        listo: "Las “horas locas” duran menos y aparecen menos seguido.",
      },
      {
        titulo: "Jugar con pausas",
        cuando: "Semanas 3 a 5",
        pasos: [
          "Jugá a tirar de la soga 15 segundos, quedate quieto, y cuando afloje, seguí jugando.",
          "Premiá las caricias tranquilas: una mano acaricia, la otra da un bocadito.",
          "Si algún mordisco se va de fuerza, hacé una pausa corta y amable, y volvé con un juego más tranquilo.",
          "Con chicos, que tiren bocaditos al piso o jueguen con un juguete largo, siempre con un adulto al lado.",
        ],
        listo: "La boca es más suave y puede frenar en medio del juego.",
      },
    ],
    dudas: [
      {
        q: "¿Sirve gritar “¡ay!” fuerte?",
        a: "A algunos los frena y a muchos los enciende más. Es más confiable quedarse quieto y ofrecer algo para morder.",
      },
      {
        q: "¿Cuándo se le pasa?",
        a: "Suele bajar mucho cuando termina de cambiar los dientes, alrededor de los 6 o 7 meses. Con este plan vas a notar alivio bastante antes.",
      },
    ],
    pediAyuda:
      "Si gruñe con el cuerpo duro, muerde al tocarlo en un lugar puntual o cuidando comida u objetos, escribinos. Es otra situación y se trabaja distinto.",
  },
  {
    slug: "socializar-cachorro",
    title: "Cómo mostrarle el mundo a tu cachorro",
    resumen:
      "Socializar no es que lo toque todo el mundo. Un plan tranquilo para que crezca curioso y confiado.",
    categoria: "cachorros",
    duracion: "6 semanas",
    teEntendemos: [
      "Leíste que hay una “ventana” que se cierra y ahora sentís que corrés contra el reloj. Que si no conoce cien perros antes de los cuatro meses, arruinaste todo. Es mucha presión para alguien que solo quiere hacerlo bien.",
      "Podés aflojar. Importa mucho más que las experiencias sean lindas a que sean muchas. Diez encuentros tranquilos valen más que cien encimados.",
    ],
    quePasa: [
      "Entre las 3 y las 14 semanas, aproximadamente, los cachorros aceptan con más facilidad lo nuevo. Lo que viven bien en esa etapa les queda como “esto es normal”. Después también se aprende, solo que más despacio.",
      "Socializar es que pueda ver una bici, un señor con gorra o un perro grande y seguir con lo suyo. No necesita saludar a todos.",
    ],
    necesitas: [
      "Bocaditos muy ricos y chiquitos",
      "Un bolso, mochila o tus brazos, si todavía no camina por la calle",
      "Una lista de cosas para conocer: superficies, sonidos, personas, objetos",
      "El visto bueno de tu veterinario sobre dónde puede pisar",
    ],
    etapas: [
      {
        titulo: "Mirar desde lejos",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Elegí una salida corta por día: una plaza desde un banco, la vereda de una escuela, una avenida a media cuadra.",
          "Cuando mire algo nuevo, dale un bocadito. Mirar y que pase algo rico: esa es toda la receta.",
          "Fijate en su cuerpo. Si está suelto y come, van bien. Si se achica o deja de comer, alejate unos metros.",
          "En casa, mostrale pisos distintos: una manta, un cartón, una rejilla, pasto.",
        ],
        listo: "Mira cosas nuevas con curiosidad y vuelve a vos por su premio.",
      },
      {
        titulo: "Acercarse si él quiere",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Pedile a la gente que se agache de costado y lo deje acercarse. Si no va, se saluda de lejos y listo.",
          "Buscá uno o dos perros adultos sanos, vacunados y pacientes. Encuentros de pocos minutos, con pausas.",
          "Sumá sonidos grabados a volumen bajito mientras come: truenos, motos, bebés.",
        ],
        listo: "Se acerca por decisión propia y sabe retirarse cuando tuvo suficiente.",
      },
      {
        titulo: "Vida real en dosis chicas",
        cuando: "Semanas 5 y 6",
        pasos: [
          "Llevalo a tomar algo con vos 15 minutos, a la puerta del veterinario solo para comer un premio, a dar una vuelta en auto.",
          "Alterná un día movido con uno tranquilo. Dormir también es parte del aprendizaje.",
          "Reservá momentos en los que ve perros o gente y sigue de largo con vos, muy premiado.",
        ],
        listo: "Puede estar un rato en un lugar nuevo y relajarse.",
      },
    ],
    dudas: [
      {
        q: "Mi cachorro ya tiene 6 meses, ¿llegué tarde?",
        a: "Para nada. Se hace el mismo camino, con más distancia y más paciencia. Los perros aprenden toda la vida.",
      },
      {
        q: "¿Lo llevo al canil así se acostumbra?",
        a: "Conviene esperar. Suele haber muchos perros sueltos y poca chance de irse. Un solo amigo tranquilo le enseña más que diez desconocidos.",
      },
    ],
    pediAyuda:
      "Si se asusta de casi todo, tarda mucho en recuperarse o no puede comer en la calle, no lo expongas más: escribinos y armamos un plan a su medida.",
  },
  {
    slug: "cachorro-llora-de-noche",
    title: "Tu cachorro llora de noche",
    resumen:
      "Para que los dos vuelvan a dormir: compañía primero e independencia después, de a poquito.",
    categoria: "cachorros",
    duracion: "2 a 3 semanas",
    teEntendemos: [
      "Son las tres de la mañana, mañana trabajás y el cachorro llora otra vez. Ya escuchaste “ignoralo” y “no lo metas en la pieza”, y se te parte el alma. O te enojás y después te sentís mal por haberte enojado.",
      "Las dos cosas son humanas. Dormir mal nos cambia el humor a todos. Este plan busca que descansen los dos desde la primera noche posible, sin que nadie tenga que aguantar llorando.",
    ],
    quePasa: [
      "Para un cachorro, quedarse solo en la oscuridad es una situación de peligro. Llorar es la forma que tiene de llamar a su grupo, y su grupo ahora sos vos.",
      "También puede tener ganas de hacer pis, frío, hambre o haber dormido demasiado a última hora. Antes de pensar en “mañas”, vale la pena revisar eso.",
    ],
    necesitas: [
      "Una cama con bordes o una caja grande y abrigada",
      "Una remera tuya usada",
      "Su sector de pis cerca",
      "Algo blando para morder o lamer antes de dormir",
    ],
    etapas: [
      {
        titulo: "Dormir cerca",
        cuando: "Noches 1 a 5",
        pasos: [
          "Poné su cama pegada a la tuya, a una altura donde puedas bajar la mano.",
          "Última hora del día: juego suave, pis, algo para lamer, luces bajas. Siempre en el mismo orden.",
          "Si se despierta inquieto, llevalo a hacer pis en silencio y volvé a acostarlo.",
          "Si solo busca contacto, apoyale la mano y hablale bajito.",
        ],
        listo: "Se vuelve a dormir en pocos minutos cuando te siente cerca.",
      },
      {
        titulo: "Dormir de corrido",
        cuando: "Noches 6 a 12",
        pasos: [
          "Cená vos, y que él coma su última porción unas tres horas antes de dormir. El agua, siempre disponible.",
          "Corré la salida nocturna de a 20 o 30 minutos si viene durmiendo bien.",
          "De día, practicá siestas en esa misma cama mientras hacés otra cosa cerca.",
        ],
        listo: "Duerme tramos de cuatro o cinco horas.",
      },
      {
        titulo: "Un lugar propio, si lo querés",
        cuando: "Semana 3 en adelante",
        pasos: [
          "Alejá la cama medio metro cada dos o tres noches, hacia donde quieras que duerma.",
          "Si una noche se inquieta, volvé un paso y quedate ahí unos días más.",
          "Si te gusta que duerma en tu pieza, dejalo. No genera ningún problema.",
        ],
        listo: "Se acuesta solo en su lugar cuando se apagan las luces.",
      },
    ],
    dudas: [
      {
        q: "Si voy cuando llora, ¿lo malcrío?",
        a: "Responderle le enseña que está a salvo. Los cachorros que se sienten seguros van necesitando cada vez menos, no más.",
      },
      {
        q: "¿Puede dormir en mi cama?",
        a: "Es una decisión de tu casa. Si te gusta, cuidá que pueda bajar sin lastimarse. Si preferís que no, ofrecele una cama igual de cómoda al lado.",
      },
    ],
    pediAyuda:
      "Si llora con dolor, tiene diarrea o de día tampoco puede quedarse ni un segundo sin vos, consultanos o hablá con tu veterinario.",
  },
  {
    slug: "acostumbrar-cachorro-a-quedarse-solo",
    title: "Prepará a tu cachorro para quedarse solo",
    resumen:
      "Se acerca el lunes y tenés que volver a trabajar. Cómo enseñarle, con tiempo, que siempre volvés.",
    categoria: "cachorros",
    duracion: "4 semanas",
    teEntendemos: [
      "Te tomaste unos días para recibirlo y ahora tenés que volver a tu vida. Te da culpa cerrar la puerta y miedo de lo que vas a encontrar al volver. A todos los que quieren a su perro les pasa.",
      "Quedarse solo se puede enseñar, igual que cualquier otra cosa. Y cuanto más suave sea el comienzo, más tranquilos van a estar los dos.",
    ],
    quePasa: [
      "Los perros son sociales y los cachorros todavía más. La soledad no les sale naturalmente: necesitan descubrir, muchas veces y en dosis chiquitas, que irte es aburrido y que volver es seguro.",
      "El error más común es pasar de estar 24 horas juntos a cuatro horas de golpe. El salto es tan grande que se asusta, y ese susto queda.",
    ],
    necesitas: [
      "Un espacio cómodo, con su cama, agua y sector de pis",
      "Juguetes rellenables o algo para lamer",
      "Una cámara o un celular viejo para mirarlo",
      "Alguien de confianza que pueda cubrir las primeras semanas",
    ],
    etapas: [
      {
        titulo: "Puertas que no significan nada",
        cuando: "Semana 1",
        pasos: [
          "Andá al baño, a la cocina, a buscar algo, y volvé. Decenas de veces por día, sin anunciarlo.",
          "Premiá los momentos en que descansa sin estar pegado a vos.",
          "Usá una rejita o puerta entornada: te ve, te huele, y está del otro lado con algo rico.",
        ],
        listo: "Sigue en lo suyo cuando te levantás.",
      },
      {
        titulo: "Salidas de segundos",
        cuando: "Semana 2",
        pasos: [
          "Dejale el juguete rellenado, salí 10 segundos y volvé tranquilo.",
          "Repetí mezclando tiempos: 10 segundos, 30, 15, un minuto, 20 segundos.",
          "Agarrá las llaves y sentate a leer. Ponete la campera y cociná. Así las pistas dejan de anunciar tu partida.",
        ],
        listo: "En la cámara se lo ve comiendo o acostado, no mirando la puerta.",
      },
      {
        titulo: "De minutos a una hora",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Salí después de que hizo pis, comió y jugó: con sueño es mucho más fácil.",
          "Avanzá a 5, 10, 20, 40 minutos. Pasada la media hora tranquila, suele costar menos.",
          "Si un día se inquieta, al siguiente probá la mitad del tiempo.",
          "Mientras tanto, que no se quede solo más de lo que ya puede: familia, vecinos o un paseador ayudan.",
        ],
        listo: "Se duerme cuando te vas.",
      },
    ],
    dudas: [
      {
        q: "¿Me despido o me voy sin que me vea?",
        a: "Despedite con naturalidad, con la misma frase corta de siempre. Desaparecer a escondidas puede hacer que te vigile más.",
      },
      {
        q: "¿Cuántas horas puede quedarse un cachorro?",
        a: "De chiquito, muy pocas: además de la compañía está la vejiga. Hasta los 3 o 4 meses conviene que alguien lo vea cada dos o tres horas.",
      },
    ],
    pediAyuda:
      "Si llora sin parar, babea, rompe la puerta o no toca la comida cuando te vas, frená los ensayos y escribinos. Cuanto antes se acompaña, más simple es.",
  },
  {
    slug: "cachorro-collar-arnes-y-correa",
    title: "Primeros paseos: arnés y correa sin pelea",
    resumen:
      "Se planta, muerde la correa o sale disparado. Cómo hacer que el equipo de paseo sea una buena noticia.",
    categoria: "cachorros",
    duracion: "2 a 3 semanas",
    teEntendemos: [
      "Imaginaste paseos de película y te encontraste con un cachorro hecho estatua en la vereda, o colgado de la correa a mordiscones mientras los vecinos miran. Un poco de vergüenza da, sí.",
      "Nadie le avisó que caminar atado era parte del trato. Con unos días de práctica en casa, la cosa cambia muchísimo.",
    ],
    quePasa: [
      "El arnés es algo raro que se le mete por la cabeza y la correa es una fuerza que lo frena sin explicación. Es lógico que se rasque, se congele o quiera masticarla.",
      "Y la calle, para alguien que mide veinte centímetros, es ruidosa y enorme. Muchas veces lo que parece capricho es que necesita un minuto para mirar.",
    ],
    necesitas: [
      "Un arnés en forma de H o Y, que deje libres los hombros",
      "Correa liviana de 2 o 3 metros",
      "Bocaditos blandos",
      "Un pasillo o patio para practicar",
    ],
    etapas: [
      {
        titulo: "El arnés trae cosas ricas",
        cuando: "Días 1 a 4",
        pasos: [
          "Mostrale el arnés, premio. Guardalo. Repetí varias veces.",
          "Sostené la abertura y poné el bocadito del otro lado, para que meta la cabeza él.",
          "Abrochalo unos segundos mientras come, y sacalo.",
          "Subí el tiempo de a poco, siempre haciendo algo lindo mientras lo tiene puesto.",
        ],
        listo: "Se acerca cuando ve el arnés.",
      },
      {
        titulo: "Caminar juntos en casa",
        cuando: "Días 5 a 9",
        pasos: [
          "Enganchá la correa y dejá que la arrastre un ratito, mirándolo.",
          "Agarrala floja, caminá dos pasos y premiá cuando venga con vos, al lado de tu pierna.",
          "Cambiá de dirección avisándole con un ruidito alegre, y premiá cuando te siga.",
          "Si muerde la correa, ofrecele un juguete para llevar en la boca.",
        ],
        listo: "Te sigue por el pasillo con la correa formando una sonrisa.",
      },
      {
        titulo: "La calle, a su ritmo",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Primeras salidas de 5 a 10 minutos, en la cuadra más tranquila.",
          "Dejalo oler. Oler es su forma de leer el barrio y lo relaja.",
          "Si se frena, frená con él, dejalo mirar y seguí cuando afloje. Invitalo con la voz.",
          "Terminá antes de que se canse.",
        ],
        listo: "Camina con la cola suelta y se da vuelta a mirarte cada tanto.",
      },
    ],
    dudas: [
      {
        q: "¿Collar o arnés?",
        a: "Para pasear, arnés: reparte la presión y cuida el cuello. El collar puede quedar para la chapita con tu teléfono.",
      },
      {
        q: "¿Cuánto tiene que caminar?",
        a: "Mejor varias salidas cortas que una larga. Más que los metros importa que huela, mire y vuelva contento. Tu veterinario puede orientarte según su tamaño.",
      },
    ],
    pediAyuda:
      "Si tiembla, se tira al piso cada vez que salen o quiere volver corriendo a casa, bajá la exigencia y escribinos: puede ser miedo y se trabaja distinto.",
  },
  {
    slug: "perro-adolescente-no-hace-caso",
    title: "Tu perro adolescente parece haberse olvidado de todo",
    resumen:
      "Entre los 6 y los 18 meses cambia todo. Qué le pasa y cómo volver a sentir que están en el mismo equipo.",
    categoria: "cachorros",
    duracion: "6 semanas",
    teEntendemos: [
      "Venían bárbaro. Venía cuando lo llamabas, caminaba al lado tuyo, y de un día para el otro te mira como si no te conociera. Muchas familias piensan que hicieron algo mal, y muchas se cansan justo acá.",
      "No retrocediste y no perdiste a tu perro. Está creciendo. Esta etapa pasa, y la forma en que lo acompañes ahora te va a devolver un adulto buenísimo.",
    ],
    quePasa: [
      "Su cerebro y sus hormonas están en plena obra. Le cuesta más controlar impulsos, el mundo huele mucho más interesante y pueden aparecer miedos que no tenía.",
      "Lo que aprendió sigue ahí, solo que le cuesta más usarlo cuando hay mucho alrededor. Necesita ejercicios más fáciles y mejores motivos, igual que cualquier adolescente.",
    ],
    necesitas: [
      "Premios de mejor calidad que los que venías usando",
      "Una correa larga de 5 metros",
      "Juegos de olfato y cosas para masticar",
      "Paciencia por tandas (y alguien con quien turnarse)",
    ],
    etapas: [
      {
        titulo: "Aflojar y reconectar",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Volvé a lo fácil: su nombre, venir en casa, seguirte tres pasos. Premiá todo.",
          "Regalale cada día un paseo solo para oler, sin objetivos.",
          "Guardá lo que no quieras que rompa. Menos tentaciones, menos discusiones.",
          "Anotá qué lo acelera y a qué hora.",
        ],
        listo: "Te mira más seguido sin que se lo pidas.",
      },
      {
        titulo: "Aprender a bajar",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Después de cada actividad intensa, ofrecé masticar, lamer o buscar bocaditos.",
          "Premiá en silencio cuando se acuesta solo. La calma también se refuerza.",
          "Cuidá el sueño: un adolescente cansado se porta como un cachorro de tres meses.",
        ],
        listo: "Puede pasar de jugar a descansar en unos minutos.",
      },
      {
        titulo: "Volver al mundo con red",
        cuando: "Semanas 5 y 6",
        pasos: [
          "Usá la correa larga en espacios abiertos para que tenga libertad sin riesgo.",
          "Llamalo cuando sea fácil que venga, premialo y dejalo volver a lo que hacía.",
          "Elegí amigos perros con los que juega bien, en encuentros cortos.",
          "Si un día sale todo mal, volvé a casa sin drama. Mañana es otro día.",
        ],
        listo: "Elige volver a vos aun cuando hay cosas interesantes cerca.",
      },
    ],
    dudas: [
      {
        q: "¿Me está desafiando?",
        a: "No. Está distraído, inquieto o sobrepasado. Pensarlo así cambia todo: en vez de ponerte firme, le hacés más fácil acertar.",
      },
      {
        q: "¿La castración lo calma?",
        a: "Depende de cada perro, y en algunos casos los miedos pueden aumentar. Charlalo con tu veterinario mirando su caso, no solo la edad.",
      },
    ],
    pediAyuda:
      "Si aparecen gruñidos, mordidas o miedos fuertes que antes no estaban, consultanos pronto. Es una edad muy agradecida para acompañar.",
  },
];
