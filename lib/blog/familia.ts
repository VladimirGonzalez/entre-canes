import type { Plan } from "./tipos";

export const FAMILIA: Plan[] = [
  {
    slug: "adoptaste-un-perro-adulto",
    title: "Adoptaste un perro: las primeras semanas",
    resumen:
      "No come, se esconde o te sigue a todos lados. Cómo darle tiempo y ayudarlo a sentir que llegó a casa.",
    categoria: "familia",
    duracion: "3 meses",
    teEntendemos: [
      "Le abriste tu casa y esperabas un perro feliz. En cambio está abajo de la mesa, no te mira y vos te preguntás si le caés mal. O pensás, bajito, si no te habrás equivocado.",
      "Esas dudas las tiene muchísima gente, y no te hacen mala persona. Los dos se están conociendo. Lo que ves hoy todavía no es tu perro: es tu perro asustado.",
    ],
    quePasa: [
      "Perdió todo lo que conocía, incluso si no era bueno. No sabe si se queda, cuáles son las reglas ni si puede confiar. Hay perros que se apagan y otros que se aceleran.",
      "Como orientación se suele hablar de 3 días para aterrizar, 3 semanas para agarrar la rutina y 3 meses para sentirse en casa. Cada uno tiene su reloj.",
    ],
    necesitas: [
      "Un rincón propio, tranquilo, donde nadie lo moleste",
      "Arnés bien ajustado y chapita desde el primer minuto",
      "Turno con el veterinario",
      "Expectativas chiquitas",
    ],
    etapas: [
      {
        titulo: "Aterrizar",
        cuando: "Días 1 a 3",
        pasos: [
          "Poca gente, pocas palabras, pocos ambientes.",
          "Dejale agua y comida cerca de su rincón, y andate para que coma tranquilo.",
          "Sentate en el piso, de costado, a leer. Que él decida si se acerca.",
          "Salidas cortas, siempre con correa y puertas dobles: es cuando más se escapan.",
        ],
        listo: "Come y duerme, aunque sea en su rincón.",
      },
      {
        titulo: "Rutina que da confianza",
        cuando: "Semanas 1 a 3",
        pasos: [
          "Mismos horarios de comida, paseo y descanso.",
          "Inventá un juego simple: su nombre, un bocadito.",
          "Caricias solo si las busca, cortas, en el pecho.",
          "Practicá ausencias de segundos desde el principio.",
        ],
        listo: "Te espera a la hora del paseo y descansa a la vista.",
      },
      {
        titulo: "Conocerse de verdad",
        cuando: "Meses 2 y 3",
        pasos: [
          "Sumá de a uno: una visita, una plaza, un amigo perro.",
          "Pueden aparecer conductas nuevas. Es porque se anima a mostrarse.",
          "Descubrí qué le gusta: oler, jugar, tomar sol, estar al lado. Hacelo todos los días.",
        ],
        listo: "Se despatarra a dormir en el medio del living.",
      },
    ],
    dudas: [
      {
        q: "¿Lo baño apenas llega?",
        a: "Si no hay una urgencia de salud, esperá. Un baño el primer día es un montón para alguien que todavía no te conoce.",
      },
      {
        q: "¿Le presento a toda la familia el fin de semana?",
        a: "Mejor de a una o dos personas, más adelante. Van a tener toda la vida para quererlo.",
      },
    ],
    pediAyuda:
      "Si pasan dos días sin comer, el veterinario. Si después de unas semanas sigue muy asustado o aparecen gruñidos, escribinos: acompañar a tiempo hace que muchas adopciones salgan adelante.",
  },
  {
    slug: "perro-y-bebe-en-camino",
    title: "Viene un bebé: cómo preparar a tu perro",
    resumen:
      "Tu primer “hijo” también va a vivir un cambio enorme. Un plan para llegar tranquilos, antes y después del parto.",
    categoria: "familia",
    duracion: "Desde el embarazo hasta los primeros meses",
    teEntendemos: [
      "Entre la cuna, los estudios y los consejos de todo el mundo, aparece esa pregunta que da culpa: ¿y con el perro, qué hacemos? Quizás alguien ya te sugirió regalarlo.",
      "Podés querer a los dos y cuidarlos a los dos. Con un poco de preparación, la mayoría de las familias encuentra su ritmo.",
    ],
    quePasa: [
      "Para él van a cambiar los olores, los horarios, los ruidos y tu atención, todo junto. Si se adelantan los cambios de a poco, no los une con la llegada del bebé.",
      "Un bebé llora, se mueve raro y huele distinto. Es normal que le dé curiosidad o un poco de inquietud.",
    ],
    necesitas: [
      "Una rejita para el cuarto del bebé",
      "Una cama para tu perro en cada ambiente donde vayan a estar",
      "Grabaciones de llanto de bebé",
      "Alguien que pueda pasearlo los primeros días",
    ],
    etapas: [
      {
        titulo: "Ensayar la vida nueva",
        cuando: "Durante el embarazo",
        pasos: [
          "Ajustá de a poco horarios y paseos a lo que va a ser posible después.",
          "Armá el cuarto con tiempo y dejalo oler. Poné la rejita ya.",
          "Pasá llantos grabados muy bajito mientras come algo rico.",
          "Practicá que descanse en su cama mientras vos estás en el sillón con las manos ocupadas.",
        ],
        listo: "Se relaja en su cama aunque suene un llanto.",
      },
      {
        titulo: "La llegada",
        cuando: "Primeros días",
        pasos: [
          "Que entre primero alguien a saludarlo con calma y sin bebé en brazos.",
          "Después, sentados y con él en correa floja, dejalo oler el aire a distancia. Premios y voz suave.",
          "No hace falta que lo toque ni que se acerque. Hay tiempo.",
          "Asegurale un paseo diario, aunque lo haga otro.",
        ],
        listo: "Huele, pierde interés y se va a acostar.",
      },
      {
        titulo: "Un equipo nuevo",
        cuando: "Primeros meses",
        pasos: [
          "Que pasen cosas lindas cuando el bebé está presente: mientras das la teta o la mamadera, él tiene su mordedor.",
          "Un adulto despierto y atento siempre que estén en el mismo ambiente. Si no se puede, rejita.",
          "Guardale cinco minutos por día solo para él.",
          "Pensá con tiempo en el gateo: un lugar donde el bebé no llegue.",
        ],
        listo: "Elige descansar cerca de ustedes, relajado.",
      },
    ],
    dudas: [
      {
        q: "¿Sirve llevarle antes una mantita con el olor del bebé?",
        a: "No hace daño y a algunos les da curiosidad. Lo que más ayuda es haber ensayado los cambios antes y la calma de los adultos.",
      },
      {
        q: "Siento que lo estoy abandonando",
        a: "Estás haciendo un trabajo enorme durmiendo poco. Un paseo de diez minutos con vos vale mucho para él. Pedí ayuda sin culpa.",
      },
    ],
    pediAyuda:
      "Si tu perro ya gruñó o mordió a chicos, cuida la comida o es muy miedoso, consultanos durante el embarazo. Un bebé y un perro nunca quedan solos, por bueno que sea el perro.",
  },
  {
    slug: "presentar-perro-nuevo-al-de-casa",
    title: "Cómo presentar un perro nuevo al que ya tenés",
    resumen:
      "La primera impresión importa. Un plan para que se conozcan sin presión y se hagan compañeros a su tiempo.",
    categoria: "familia",
    duracion: "3 a 6 semanas",
    teEntendemos: [
      "Lo trajiste con la ilusión de que fueran amigos y el tuyo te mira como si lo hubieras traicionado. O directamente no sabés cómo hacer la presentación y te da miedo que salga mal.",
      "Es normal que al principio no se adoren. Pensá en recibir a alguien desconocido a vivir en tu pieza. Con espacio y buena onda, se acomoda.",
    ],
    quePasa: [
      "Tu perro tiene sus lugares, sus rutinas y a vos. El nuevo no conoce nada y está nervioso. Encerrarlos juntos “para que se arreglen” les pide demasiado.",
      "Los perros se conocen mejor en movimiento, oliendo de costado, en un lugar que no es de ninguno.",
    ],
    necesitas: [
      "Otra persona que ayude",
      "Dos arneses y correas de 3 metros",
      "Rejitas para separar ambientes",
      "Camas, platos y juguetes para cada uno",
    ],
    etapas: [
      {
        titulo: "Primero, afuera",
        cuando: "Día 1",
        pasos: [
          "Encuéntrense en una plaza tranquila. Caminen en paralelo, a varios metros, en la misma dirección.",
          "Acerquen de a poco si los dos están sueltos.",
          "Dejalos olerse tres segundos, llamalos alegres y sigan caminando.",
          "Entren juntos a casa, con comida y juguetes guardados.",
        ],
        listo: "Caminan cerca sin mirarse fijo.",
      },
      {
        titulo: "Convivir con espacios",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Cada uno come, duerme y mastica en su lugar, separados.",
          "Ratitos juntos con un adulto presente y descansos con rejita.",
          "Mantené las rutinas de siempre con el que ya estaba.",
          "Cuando no puedas mirarlos, que estén separados.",
        ],
        listo: "Se ignoran con tranquilidad. Eso ya es un éxito.",
      },
      {
        titulo: "Hacer cosas juntos",
        cuando: "Semanas 3 a 6",
        pasos: [
          "Paseos compartidos, buscar bocaditos en un patio amplio, siestas en el mismo ambiente.",
          "Si juegan, mirá que se turnen y hagan pausas. Si uno solo persigue, llamalos a descansar.",
          "Dedicale a cada uno un rato a solas con vos.",
        ],
        listo: "Se buscan, o conviven relajados sin buscarse.",
      },
    ],
    dudas: [
      {
        q: "El mío le gruñó al nuevo, ¿lo reto?",
        a: "Le pidió espacio con educación. Agrandá la distancia y ayudá al nuevo a respetarlo. Los cachorros, sobre todo, necesitan que alguien les marque la pausa.",
      },
      {
        q: "¿Macho y hembra se llevan mejor?",
        a: "Suele ser más sencillo, aunque pesa más el carácter, la edad y la energía de cada uno. Si no están castrados, hablalo con el veterinario.",
      },
    ],
    pediAyuda:
      "Si hubo una pelea, si uno vive escondido o se quedan duros mirándose, separalos y escribinos antes de volver a intentar.",
  },
  {
    slug: "convivencia-perro-y-gato",
    title: "Que tu perro y tu gato puedan convivir",
    resumen:
      "De la persecución por el pasillo a compartir el sillón, o al menos el living. Paso a paso y sin apuro.",
    categoria: "familia",
    duracion: "4 a 10 semanas",
    teEntendemos: [
      "El gato vive arriba de la heladera, el perro llora mirándolo y vos estás en el medio haciendo de árbitro. Sentís que alguno de los dos la pasa mal por tu culpa.",
      "Hacer convivir a dos especies distintas es un gran proyecto, y casi siempre se puede lograr una paz cómoda. Amigos, ojalá. Tranquilos, seguro que vale la pena.",
    ],
    quePasa: [
      "Lo que se mueve rápido invita a perseguir. El gato corre, el perro va atrás, el gato corre más. Los dos practican justo lo que no queremos.",
      "Además hablan distinto idioma: una cola que se mueve no quiere decir lo mismo para cada uno. Necesitan tiempo para traducirse.",
    ],
    necesitas: [
      "Un ambiente solo para el gato, con todo lo suyo",
      "Estantes, muebles o rascadores altos",
      "Una rejita y correa liviana",
      "Premios para los dos",
    ],
    etapas: [
      {
        titulo: "Olerse sin verse",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Cada uno en su zona, con la puerta cerrada.",
          "Intercambiá mantitas y dales algo rico sobre el olor del otro.",
          "Rotá los espacios para que recorran la casa sin cruzarse.",
          "Serviles la comida a cada lado de la puerta, a la distancia en que coman tranquilos.",
        ],
        listo: "Comen los dos cerca de la puerta cerrada.",
      },
      {
        titulo: "Verse con una rejita",
        cuando: "Semanas 3 a 5",
        pasos: [
          "Perro con correa floja, lejos; gato libre de irse. Se ven, premios para ambos.",
          "Premiá al perro cada vez que deja de mirar al gato o te mira a vos.",
          "Sesiones de dos minutos, después de un paseo.",
        ],
        listo: "El perro puede echarse y el gato, lavarse.",
      },
      {
        titulo: "Mismo ambiente",
        cuando: "Semana 6 en adelante",
        pasos: [
          "Perro con correa liviana y algo para masticar. El gato elige si baja.",
          "Asegurá siempre rutas de escape altas para el gato.",
          "Si el gato corre, llamá al perro contento y premialo por quedarse.",
          "Solos en casa, separados, durante varios meses.",
        ],
        listo: "Comparten un ambiente sin estar pendientes uno del otro.",
      },
    ],
    dudas: [
      {
        q: "El gato le pegó un manotazo, ¿está mal?",
        a: "Es su forma de pedir distancia. Dale más altura y más salidas, y ayudá al perro a alejarse. Revisá que no haya rasguños en los ojos.",
      },
      {
        q: "¿Cualquier perro puede vivir con un gato?",
        a: "La mayoría puede aprender a convivir. Algunos tienen un instinto de caza muy fuerte y en esos casos la separación permanente es la opción más responsable.",
      },
    ],
    pediAyuda:
      "Si el perro se queda fijo, temblando, no come y no puede dejar de mirarlo, o ya lo lastimó, no los juntes. Escribinos y lo evaluamos.",
  },
  {
    slug: "perro-mayor-cuidados-y-actividades",
    title: "Tu perro se está poniendo viejito",
    resumen:
      "Duerme más, escucha menos, le cuesta subir. Cómo adaptar la casa y los días para que siga disfrutando.",
    categoria: "familia",
    duracion: "Para toda esta etapa",
    teEntendemos: [
      "Le descubriste canas en el hocico, tarda en levantarse y a veces se queda mirando una pared. Te da ternura y también un miedo del que cuesta hablar.",
      "No podemos frenar el tiempo. Sí podemos hacer que esta etapa sea cómoda, interesante y llena de compañía. Para él, eso es casi todo.",
    ],
    quePasa: [
      "Pueden bajar el oído y la vista, doler las articulaciones y cambiar el sueño. Algunos se desorientan, caminan de noche o se vuelven más pegotes.",
      "Mucho de lo que llamamos “cosas de la edad” es dolor o tiene tratamiento. Vale la pena preguntarlo, siempre.",
    ],
    necesitas: [
      "Controles veterinarios más seguidos, por ejemplo cada seis meses",
      "Alfombras o caminos antideslizantes",
      "Una cama mullida, fácil de subir y bajar",
      "Juegos de olfato suaves",
    ],
    etapas: [
      {
        titulo: "Una casa más amable",
        cuando: "Semana 1",
        pasos: [
          "Poné alfombras donde resbala y una rampa o escaloncito donde salta.",
          "Levantá apenas los platos si le cuesta agacharse.",
          "Dejá una luz tenue de noche y no cambies los muebles de lugar.",
          "Filmalo caminando y levantándose: al veterinario le sirve mucho.",
        ],
        listo: "Se mueve por la casa con más seguridad.",
      },
      {
        titulo: "Días a su medida",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Cambiá un paseo largo por tres cortos, con mucho para oler.",
          "Escondé bocaditos en una toalla enrollada o por el living.",
          "Sumá salidas al baño, sobre todo a la noche y temprano.",
          "Si oye poco, enseñale señales con la mano: palma abierta, premio.",
        ],
        listo: "Se despierta con ganas de su actividad del día.",
      },
      {
        titulo: "Seguir compartiendo",
        cuando: "Siempre",
        pasos: [
          "Avisale antes de tocarlo si no escucha o no ve bien: una vibración en el piso, una mano que se deja oler.",
          "Cuidalo de cachorros intensos y de visitas que lo abruman.",
          "Hacé masajes suaves si los disfruta.",
          "Anotá sus días buenos. Te ayuda a mirar esta etapa con claridad.",
        ],
        listo: "Tiene más días buenos que malos.",
      },
    ],
    dudas: [
      {
        q: "¿Un perro viejo puede aprender?",
        a: "Claro, y le hace muy bien. Aprender mantiene la cabeza activa. Ejercicios cortos, fáciles y con premios blandos.",
      },
      {
        q: "Camina de noche y parece perdido",
        a: "Puede ser dolor, ganas de hacer pis o un deterioro cognitivo. Contáselo al veterinario: hay formas de aliviarlo.",
      },
    ],
    pediAyuda:
      "Si deja de comer, se cae, cambia de carácter o respira distinto, consultá pronto. Y si lo que necesitás es charlar sobre cómo acompañarlo, también estamos.",
  },
];
