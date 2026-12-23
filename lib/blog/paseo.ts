import type { Plan } from "./tipos";

export const PASEO: Plan[] = [
  {
    slug: "perro-tira-de-la-correa",
    title: "Tu perro tira de la correa y volvés agotado",
    resumen:
      "Paseos que terminan con el hombro dolorido y mal humor. Un plan para que caminar juntos vuelva a ser lindo.",
    categoria: "paseo",
    duracion: "4 a 6 semanas",
    teEntendemos: [
      "Salís a despejarte y volvés con el brazo dormido, contracturado y pensando “mañana que lo saque otro”. A veces hasta empezás a sacarlo menos, y después te sentís culpable por eso.",
      "Tiene sentido que te canse. Y no es que tu perro te falte el respeto: es que nadie le contó que vos caminás a cuatro kilómetros por hora.",
    ],
    quePasa: [
      "Los perros caminan más rápido que nosotros y el mundo de olores está adelante. Tira, llega al árbol, y listo: tirar funcionó. Lo repite porque le da resultado.",
      "La idea del plan es dar vuelta esa cuenta: que la correa floja sea lo que lo lleva a los lugares que le gustan.",
    ],
    necesitas: [
      "Arnés cómodo, con enganche adelante si tira mucho",
      "Correa fija de 2,5 a 3 metros (las extensibles mantienen siempre tensión)",
      "Bocaditos en una riñonera",
      "Diez minutos extra, sin apuro",
    ],
    etapas: [
      {
        titulo: "Encontrarse al lado",
        cuando: "Semana 1, en casa o patio",
        pasos: [
          "Caminá y dejá caer un bocadito junto a tu pierna cada dos o tres pasos.",
          "Cuando te busque con la mirada, premio en el mismo lugar.",
          "Hacé curvas y cambios de ritmo, como si jugaran.",
          "Sesiones de tres minutos, dos veces por día.",
        ],
        listo: "Se ubica solo cerca tuyo cuando empezás a caminar.",
      },
      {
        titulo: "La calle más aburrida del barrio",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Antes de salir, esperá un minuto en la puerta con bocaditos en el piso para que baje la excitación.",
          "Premiá seguido mientras la correa esté floja. Al principio, muy seguido.",
          "Cuando se tense, frená con suavidad. Apenas afloje o te mire, seguí hacia donde quería ir.",
          "Alterná un tramo de caminar juntos con un tramo de “andá a oler”.",
        ],
        listo: "Hacen media cuadra con la correa floja varias veces por paseo.",
      },
      {
        titulo: "Sumar vida real",
        cuando: "Semanas 4 a 6",
        pasos: [
          "Pasá a calles un poco más movidas, premiando más otra vez.",
          "Usá el entorno como premio: tres pasos con correa floja y vamos al árbol.",
          "Espaciá los bocaditos de a poco, sin sacarlos del todo.",
          "Los días de apuro, usá otro enganche o arnés y no practiques: así no se mezclan los aprendizajes.",
        ],
        listo: "Volvés de pasear con ganas de salir mañana.",
      },
    ],
    dudas: [
      {
        q: "¿Un collar de ahorque o de púas lo soluciona más rápido?",
        a: "Puede frenar el tirón porque duele o molesta, y ese malestar suele quedar asociado a lo que ve en ese momento: perros, gente, bicis. Preferimos un camino que no deje ese costo.",
      },
      {
        q: "¿Si frena todo el tiempo no llegamos nunca?",
        a: "Los primeros días, puede ser que no lleguen a la esquina. Mirá el reloj en vez del recorrido: veinte minutos de vereda bien olida lo cansan igual.",
      },
    ],
    pediAyuda:
      "Si te tiró o temés que te lastime, escribinos antes de seguir. Hay equipos y ejercicios para que pasees seguro desde el primer día.",
  },
  {
    slug: "perro-ladra-a-otros-perros-con-correa",
    title: "Tu perro les ladra a otros perros cuando va con correa",
    resumen:
      "Cruzar de vereda, pedir perdón, volver con el corazón en la boca. Un plan para que ambos respiren.",
    categoria: "paseo",
    duracion: "8 a 12 semanas",
    teEntendemos: [
      "Salís a las once de la noche para no cruzarte con nadie. Conocés de memoria qué perro vive en cada cuadra. Cuando explota, sentís todas las miradas encima y querés que te trague la tierra.",
      "No estás solo en esto y no tenés “un perro malo”. En casa es un amor, ¿no? Eso es real. Lo que pasa en la calle también tiene explicación y se puede acompañar.",
    ],
    quePasa: [
      "La mayoría de los perros que ladran con correa tienen miedo o frustración. Atados no pueden alejarse ni acercarse, así que ladran. El otro perro sigue su camino y él piensa: “funcionó”.",
      "Todo depende de la distancia. A veinte metros puede mirar y pensar; a cinco ya no. Vamos a trabajar siempre del lado donde todavía puede pensar.",
    ],
    necesitas: [
      "Arnés y correa de 3 metros",
      "Premios excepcionales que solo aparezcan cuando hay perros (pollo, queso)",
      "Lugares abiertos donde puedas ver de lejos",
      "Un registro simple: a qué distancia lo vio y cómo estuvo",
    ],
    etapas: [
      {
        titulo: "Bajar la presión",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Buscá horarios y recorridos tranquilos. Cada día sin explotar es descanso para su cuerpo.",
          "Practicá en casa un giro alegre: “¡vamos!”, media vuelta y lluvia de premios.",
          "Reemplazá algunos paseos por juegos de olfato en casa. No pasa nada si un día no salen lejos.",
          "Averiguá su distancia cómoda: dónde ve al otro perro y todavía come.",
        ],
        listo: "El giro le sale automático y contento en lugares fáciles.",
      },
      {
        titulo: "Perro a lo lejos, cosas ricas",
        cuando: "Semanas 3 a 7",
        pasos: [
          "Ubicate lejos, donde pasen perros cada tanto. Ve uno, empieza el pollo. Se va, se termina.",
          "Repetí hasta que, al ver un perro, te mire como diciendo “¿y mi premio?”. Ese es el momento mágico.",
          "Después dejá que mire y premiá cuando él vuelva a vos por su cuenta.",
          "Acortá la distancia de a uno o dos metros, solo si viene relajado.",
        ],
        listo: "Ve un perro a su distancia cómoda y te busca con el cuerpo suelto.",
      },
      {
        titulo: "Cruces de la vida real",
        cuando: "Semana 8 en adelante",
        pasos: [
          "Hacé curvas amplias al cruzar, nunca de frente. Entre perros es la forma educada.",
          "Si aparece uno de golpe, usá el giro alegre o tirá un puñado de premios al pasto.",
          "Caminá en paralelo con un perro tranquilo conocido, a buena distancia y en la misma dirección.",
        ],
        listo: "La mayoría de los cruces pasan sin que nadie se entere.",
      },
    ],
    dudas: [
      {
        q: "¿Darle comida no es premiar el ladrido?",
        a: "No. Estás cambiando la emoción: el otro perro pasa a anunciar algo bueno. Cuando se siente mejor, ladra menos.",
      },
      {
        q: "¿Y si explota igual?",
        a: "Alejate con calma y dale tiempo. No arruinaste nada: solo quedaron demasiado cerca. Al siguiente, un poco más lejos.",
      },
    ],
    pediAyuda:
      "Si mordió, se da vuelta y te muerde la correa o a vos, o te sentís superado, escribinos. Este es uno de los casos donde más se nota tener compañía.",
  },
  {
    slug: "perro-no-viene-cuando-lo-llamo",
    title: "Lo llamás y no viene",
    resumen:
      "Construí un llamado que valga la pena: que venir a vos sea lo mejor que le pasó en el día.",
    categoria: "paseo",
    duracion: "6 semanas",
    teEntendemos: [
      "Lo llamás una vez, dos, cinco. Subís la voz, la gente mira, él sigue oliendo. Y si está cerca de una calle, el susto te dura todo el día.",
      "Da bronca y da miedo. Lo bueno es que el llamado se construye, a cualquier edad, y es de los ejercicios más divertidos de practicar juntos.",
    ],
    quePasa: [
      "Pensá qué pasó las últimas veces que vino: ¿se terminó el paseo?, ¿le pusiste la correa?, ¿lo bañaste? Si venir corta la fiesta, tarda en venir. Es pura lógica.",
      "Además, puede que nunca lo haya practicado con olores y perros cerca. No te ignora: todavía no sabe hacerlo en ese lugar.",
    ],
    necesitas: [
      "Una palabra nueva, sin historia (“¡acá!”, “¡vení vení!”, un silbido)",
      "Premios de primera, solo para esto",
      "Correa larga de 5 a 10 metros con arnés",
      "Un espacio cerrado o muy tranquilo",
    ],
    etapas: [
      {
        titulo: "La palabra mágica",
        cuando: "Semana 1, en casa",
        pasos: [
          "Decí la palabra nueva y dale algo increíble, aunque ya esté al lado tuyo. Diez veces por día.",
          "Después decila desde otro ambiente y festejá cuando aparezca.",
          "Jugá a las escondidas en familia: uno llama, premio, llama el otro.",
        ],
        listo: "Al escucharla, sale corriendo a buscarte.",
      },
      {
        titulo: "Afuera con correa larga",
        cuando: "Semanas 2 a 4",
        pasos: [
          "Esperá a que termine de oler y llamalo cuando ya levantó la cabeza.",
          "Cuando gire hacia vos, animalo, retrocedé unos pasos y premiá con varios bocaditos seguidos.",
          "Tomale suave el arnés, premio, y “¡andá!”. Que venir no signifique que se terminó.",
          "Si no viene, acercate vos sin enojo y la próxima probá más fácil.",
        ],
        listo: "Viene 8 de cada 10 veces en lugares tranquilos.",
      },
      {
        titulo: "Con el mundo alrededor",
        cuando: "Semanas 5 y 6",
        pasos: [
          "Sumá distracciones de a una: gente lejos, después un perro lejos.",
          "Variá el premio: comida, un juguete, correr juntos, volver a lo que estaba haciendo.",
          "Guardá la palabra para cuando valga la pena. Para volver a casa, buscalo caminando.",
        ],
        listo: "Deja un olor interesante para volver con vos.",
      },
    ],
    dudas: [
      {
        q: "Tardó diez minutos en venir, ¿lo reto?",
        a: "Recibilo bien siempre, aunque por dentro estés furioso. Lo último que hizo fue venir, y eso es lo que queremos que se repita.",
      },
      {
        q: "¿Cuándo lo puedo soltar?",
        a: "En lugares cerrados y seguros, cuando venga muy bien con la correa larga. Cerca de calles, dejala puesta aunque sea un crack: un susto alcanza.",
      },
    ],
    pediAyuda:
      "Si se escapa seguido, persigue animales o el lugar donde viven no es seguro, escribinos y lo trabajamos con vos en tu barrio.",
  },
  {
    slug: "perro-come-cosas-de-la-calle",
    title: "Tu perro come cualquier cosa de la calle",
    resumen:
      "Huesos, servilletas, vaya a saber qué. Cómo pasar de meterle la mano en la boca a que te lo cambie contento.",
    categoria: "paseo",
    duracion: "4 a 6 semanas",
    teEntendemos: [
      "Pasear mirando el piso como un detector de metales, meterle los dedos en la boca, pensar en veneno o en un hueso astillado. Es agotador vivir los paseos en alerta.",
      "Es un miedo con motivo, y por eso este plan arranca por la seguridad. Después le enseñamos algo muy útil: que dejar cosas conviene.",
    ],
    quePasa: [
      "Los perros son buscadores de comida por naturaleza. Encontrar algo en el piso es como encontrar plata en la calle.",
      "Si cada vez que agarra algo se lo sacamos rápido, aprende a tragar más rápido. No es terquedad: es apuro por no perderlo.",
    ],
    necesitas: [
      "Premios mejores que un pan viejo",
      "Correa de 2 a 3 metros",
      "Un bozal canasta, si es un tema de riesgo (con el tiempo de adaptación que necesita)",
      "Objetos y comidas aburridas para practicar",
    ],
    etapas: [
      {
        titulo: "Cambiar siempre conviene",
        cuando: "Semana 1, en casa",
        pasos: [
          "Dale un juguete aburrido, acercale algo riquísimo y, cuando suelte, dáselo. Después devolvele el juguete.",
          "Repetí con objetos cada vez más interesantes. Siempre recibe algo mejor.",
          "Poné una palabra justo antes de ofrecer: “¿cambiamos?”.",
        ],
        listo: "Suelta al escuchar la palabra y te mira esperando.",
      },
      {
        titulo: "Ver algo y mirarte",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Con la correa puesta, poné un trozo de pan lejos de su alcance. Cuando deje de mirarlo y te mire, premio de lujo.",
          "Armá un recorrido con varios “tesoros” y premiá cada vez que elige seguir con vos.",
          "Agregá una frase alegre, como “dejalo y vení”, cuando ya le sale solo.",
        ],
        listo: "Pasa al lado de comida en el piso y te busca.",
      },
      {
        titulo: "En la vereda",
        cuando: "Semanas 4 a 6",
        pasos: [
          "Elegí calles limpias y evitá los puntos complicados: contenedores, puertas de parrillas, plazas después del domingo.",
          "Cubrí su necesidad de buscar: tirale bocaditos en pasto limpio para que rastree.",
          "Si agarra algo, respirá, ofrecé el cambio y seguí. Correrlo lo convierte en un juego.",
        ],
        listo: "Los hallazgos se resuelven con un cambio y sin forcejeo.",
      },
    ],
    dudas: [
      {
        q: "¿Lo hace porque pasa hambre?",
        a: "Casi nunca, aunque vale la pena revisar cantidad y calidad con el veterinario, sobre todo si come tierra, piedras o materia fecal.",
      },
      {
        q: "¿El bozal no es cruel?",
        a: "Un bozal canasta bien elegido le permite jadear, tomar agua y recibir premios. Presentado con tiempo, es una herramienta que le da más libertad. Tenemos un plan entero para eso.",
      },
    ],
    pediAyuda:
      "Si sospechás que comió veneno, chocolate, uvas, medicamentos o un objeto grande, andá al veterinario ya mismo, sin esperar síntomas y sin provocarle el vómito por tu cuenta.",
  },
  {
    slug: "perro-persigue-motos-y-bicis",
    title: "Tu perro se lanza sobre motos, bicis y autos",
    resumen:
      "Un tirón y casi termina en la calle. Cómo bajar el riesgo hoy y ayudarlo a mirar sin salir disparado.",
    categoria: "paseo",
    duracion: "8 semanas",
    teEntendemos: [
      "Ese segundo en que pasa la moto y él se tira. El corazón en la garganta, el repartidor insultando, vos temblando con la correa enroscada en la mano. Después de eso cuesta volver a salir tranquilo.",
      "Lo primero es que los dos estén seguros. Lo segundo, que él descubra otra cosa para hacer cuando algo pasa rápido.",
    ],
    quePasa: [
      "Perseguir lo que se mueve es parte de su naturaleza, más todavía en perros de pastoreo o de caza. En otros es miedo: ladran para que eso que ruge se vaya. Y siempre se va, así que parece que funcionó.",
      "Cuando está en ese estado no puede escucharte. Por eso el trabajo se hace lejos y antes, no durante.",
    ],
    necesitas: [
      "Arnés seguro y correa fija; podés sumar un segundo enganche al collar",
      "Premios de alto valor",
      "Una plaza o esquina abierta desde donde ver el tránsito de lejos",
      "Un juguete de soga o pelota, si le gusta perseguir",
    ],
    etapas: [
      {
        titulo: "Seguridad primero",
        cuando: "Semana 1",
        pasos: [
          "Cambiá el recorrido: calles con poco tránsito y caminando del lado de la pared.",
          "Acortá la correa con calma cuando escuches un motor, y ofrecé bocaditos en el piso.",
          "Practicá en casa que se ubique detrás o al costado tuyo a cambio de premios.",
        ],
        listo: "Pasan una semana sin sustos.",
      },
      {
        titulo: "Rueda a lo lejos, premio",
        cuando: "Semanas 2 a 5",
        pasos: [
          "Sentate a 30 o 40 metros de una calle con movimiento. Pasa una moto, aparece el premio.",
          "Cuando empiece a mirarte al escuchar un motor, estás en el camino correcto.",
          "Acercate unos metros por semana, solo si puede comer y está suelto.",
          "Si podés, pedile a alguien que pase en bici despacio, lejos y muchas veces.",
        ],
        listo: "Escucha una moto y te mira a vos.",
      },
      {
        titulo: "Darle un lugar sano a las ganas de perseguir",
        cuando: "Semanas 6 a 8",
        pasos: [
          "Jugá a perseguir una soga o una pelota en un lugar cerrado, con pausas.",
          "Terminá con olfato para que baje.",
          "Volvé de a poco a las calles habituales, en horarios tranquilos primero.",
        ],
        listo: "Pasa una bici y sigue caminando, o te busca para su premio.",
      },
    ],
    dudas: [
      {
        q: "¿Si lo hago pasar muchas veces cerca se acostumbra?",
        a: "Suele pasar lo contrario: se carga cada vez más. De lejos y de a poco se llega más rápido.",
      },
      {
        q: "Solo le pasa con las motos ruidosas, ¿por qué?",
        a: "Puede que le asuste el sonido. En ese caso sumá grabaciones a volumen muy bajo mientras come, y subilo apenas con los días.",
      },
    ],
    pediAyuda:
      "Si ya se te soltó, alcanzó a alguien o no podés sostenerlo, escribinos antes de seguir practicando solo.",
  },
  {
    slug: "perro-no-quiere-caminar",
    title: "Tu perro se planta y no quiere caminar",
    resumen:
      "Se frena en la puerta o a mitad de cuadra. Cómo entender qué te está diciendo y ayudarlo a avanzar.",
    categoria: "paseo",
    duracion: "3 a 6 semanas",
    teEntendemos: [
      "Lo sacás con todo el amor y se clava como un ancla. Llegás tarde, la gente opina, y terminás llevándolo a upa o tirando un poquito, con culpa.",
      "Cuando un perro se planta, está hablando. Este plan te ayuda a escuchar qué dice, porque la respuesta cambia según el motivo.",
    ],
    quePasa: [
      "Hay tres motivos frecuentes: algo le duele, algo lo asusta o el paseo no le resulta interesante. A veces se combinan.",
      "Mirá dónde pasa. Si se frena siempre en la misma esquina, algo hay ahí. Si le cuesta arrancar o subir el cordón, pensá en el cuerpo. Si se frena solo a la vuelta, quizá no quiere que termine.",
    ],
    necesitas: [
      "Una visita al veterinario para descartar dolor",
      "Arnés que no roce las axilas",
      "Bocaditos blandos",
      "Tiempo sin destino fijo",
    ],
    etapas: [
      {
        titulo: "Investigar sin apurar",
        cuando: "Semana 1",
        pasos: [
          "Anotá dónde se frena, a qué hora, qué ruido había y qué piso pisaba.",
          "Revisá almohadillas, uñas, arnés y temperatura del asfalto: apoyá el dorso de la mano cinco segundos.",
          "Cuando se frene, esperá con la correa floja. Dejalo mirar y oler.",
        ],
        listo: "Tenés una idea clara de cuándo y dónde le pasa.",
      },
      {
        titulo: "Salir para él",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Que elija la dirección, aunque sea ir y volver diez metros.",
          "Tirá un bocadito adelante, a un paso. Después otro. Sin arrastrarlo ni mostrarle comida para engañarlo.",
          "Si se frena por miedo, alejate de eso y volvé a casa cuando lo pida. Saber que puede volver le da coraje para ir.",
        ],
        listo: "Sale por la puerta por voluntad propia.",
      },
      {
        titulo: "Ampliar el mapa",
        cuando: "Semanas 4 a 6",
        pasos: [
          "Sumá unos metros por salida, en los horarios más tranquilos.",
          "Llevalo en auto o a upa hasta una plaza que le guste y caminen ahí.",
          "Si se lleva bien con algún perro del barrio, paseen juntos: la compañía contagia ánimo.",
        ],
        listo: "Hace un recorrido corto con el cuerpo suelto y olfateando.",
      },
    ],
    dudas: [
      {
        q: "¿Se hace el vivo para que lo alce?",
        a: "Puede haber aprendido que a upa está mejor, y eso ya te dice algo: abajo no la está pasando bien. Resolvé el motivo y el upa se va solo.",
      },
      {
        q: "¿Y si no quiere salir ni a hacer pis?",
        a: "Buscá el punto más cercano y silencioso, en horarios tranquilos, y volvé enseguida. Mientras tanto, sumá juegos y olfato en casa.",
      },
    ],
    pediAyuda:
      "Si rengueó, se queja, jadea en reposo o el cambio fue repentino, primero el veterinario. Si es miedo, escribinos y lo acompañamos juntos.",
  },
  {
    slug: "perro-sale-muy-excitado-al-paseo",
    title: "Tu perro se vuelve loco apenas agarrás la correa",
    resumen:
      "Saltos, llantos y giros en la puerta. Cómo empezar el paseo con menos revoluciones y disfrutarlo más.",
    categoria: "paseo",
    duracion: "2 a 4 semanas",
    teEntendemos: [
      "Tocás el cajón de la correa y arranca el show: ladra, salta, te muerde la manga, gira. Ponerle el arnés es una lucha y todavía no salieron. A esa altura ya estás transpirando.",
      "En el fondo está feliz, y eso es lindo. Solo necesita ayuda para que tanta alegría no le pase por encima, ni a él ni a vos.",
    ],
    quePasa: [
      "Aprendió a leer cada pista: las zapatillas, las llaves, tu tono. Cada una suma excitación y cuando llegás a la puerta la olla ya está hirviendo.",
      "Si sale así, todo lo que sigue (tirar, ladrar, no escuchar) es más probable. Bajar un cambio antes de salir ordena el paseo completo.",
    ],
    necesitas: [
      "Bocaditos secos para desparramar",
      "Una alfombra o manta cerca de la salida",
      "Cinco minutos más de margen",
    ],
    etapas: [
      {
        titulo: "Que las pistas pierdan fuerza",
        cuando: "Días 1 a 5",
        pasos: [
          "Agarrá la correa varias veces por día, dejala en la mesa y seguí con tu vida.",
          "Ponete las zapatillas y mirá la tele. Tocá las llaves y hacete un mate.",
          "Hacelo tranquilo, sin hablarle.",
        ],
        listo: "Levanta la cabeza, mira y vuelve a acostarse.",
      },
      {
        titulo: "Un ritual de calma",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Desparramá bocaditos en la manta y, mientras los busca, preparate.",
          "Mostrale el arnés abierto y esperá a que meta la cabeza. Si salta, quedate quieto un momento y volvé a ofrecerlo.",
          "Movete lento y hablá bajito. Se contagia.",
        ],
        listo: "Podés ponerle el arnés con las cuatro patas en el piso.",
      },
      {
        titulo: "Cruzar la puerta sin explotar",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Abrí la puerta un poco. Si se queda, premio y se abre más. Si se adelanta, se entorna con suavidad y se vuelve a probar.",
          "Una vez afuera, frená un minuto en la vereda y tirá bocaditos en el piso.",
          "Empezá el paseo por un lugar con pasto y olores, no por la avenida.",
        ],
        listo: "Salen caminando, no volando.",
      },
    ],
    dudas: [
      {
        q: "¿Tengo que esperar a que esté sentado?",
        a: "No hace falta. Un perro sentado puede estar temblando de ansiedad. Mirá si respira más lento y puede oler: esa es la señal que importa.",
      },
      {
        q: "¿Y si no llego porque tengo que salir ya?",
        a: "Ese día salí como se pueda. Un plan sirve si entra en tu vida, no al revés.",
      },
    ],
    pediAyuda:
      "Si está así de acelerado todo el día, no descansa o se lastima, consultanos. Puede haber estrés acumulado que conviene mirar completo.",
  },
];
