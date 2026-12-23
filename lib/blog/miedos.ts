import type { Plan } from "./tipos";

export const MIEDOS: Plan[] = [
  {
    slug: "ansiedad-por-separacion",
    title: "Tu perro la pasa mal cuando se queda solo",
    resumen:
      "Llora, rompe la puerta, no come hasta que volvés. Un plan lento y amable para que tu ausencia deje de asustarlo.",
    categoria: "miedos",
    duracion: "2 a 6 meses",
    teEntendemos: [
      "Dejaste de ir a cumpleaños. Hacés las compras corriendo. Los vecinos se quejan y vos mirás la cámara con un nudo en la panza. Querer tanto a alguien y sentirte atrapado al mismo tiempo es muy difícil de contar.",
      "No lo malcriaste y él no lo hace para retenerte. Está teniendo algo parecido a un ataque de pánico. Se puede mejorar, y no tenés que hacerlo sin ayuda.",
    ],
    quePasa: [
      "Para algunos perros, quedarse solos dispara un miedo intenso: ladran, babean, caminan sin parar, rompen salidas, se hacen encima. En ese estado no pueden aprender ni entretenerse.",
      "Por eso no sirve “que se acostumbre” aguantando. Cada susto suma. El camino es practicar ausencias tan cortas que no lleguen a asustarlo.",
    ],
    necesitas: [
      "Una cámara para verlo en vivo",
      "Red de apoyo: familia, amigos, guardería o cuidador",
      "Una consulta con el veterinario",
      "Un cuaderno para anotar tiempos",
    ],
    etapas: [
      {
        titulo: "Frenar los sustos",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Organizá que no quede solo más de lo que tolera. Es la parte más difícil y la que más cambia todo.",
          "Filmá una salida corta para saber en qué segundo empieza a inquietarse.",
          "Hablá con tu veterinario: en casos intensos la medicación ayuda a que pueda aprender.",
          "Armá rutinas predecibles y descansos cerca tuyo, sin exigirle distancia.",
        ],
        listo: "Pasa los días sin episodios y tenés identificado su tiempo.",
      },
      {
        titulo: "La puerta aburrida",
        cuando: "Semanas 3 a 6",
        pasos: [
          "Caminá hasta la puerta y volvé. Tocá el picaporte y volvé. Abrí, cerrá, sentate.",
          "Mirá su cuerpo: seguís al paso siguiente solo si se queda recostado o suelto.",
          "Salí uno, dos, tres segundos. Entrá sin gran saludo.",
          "Hacé una sesión corta por día y dejá uno o dos días libres por semana.",
        ],
        listo: "Salís 30 segundos y en la cámara está tranquilo.",
      },
      {
        titulo: "Sumar tiempo de verdad",
        cuando: "Desde la semana 7",
        pasos: [
          "Aumentá de a poco y mezclá: 1 minuto, 40 segundos, 2 minutos, 1 minuto.",
          "Cuando algo cambia (llueve, hay ruido, dormiste poco), acortá.",
          "Festejá los minutos. De cero a diez es el tramo más largo; después suele fluir más.",
        ],
        listo: "Se acuesta y descansa durante ausencias de media hora o más.",
      },
    ],
    dudas: [
      {
        q: "¿Y si adopto otro perro para que le haga compañía?",
        a: "En general no alcanza, porque extraña a las personas. Sumá un perro si lo desean por sí mismos, no como solución.",
      },
      {
        q: "¿Un juguete rellenado lo calma?",
        a: "Si está muy angustiado, ni lo toca. Y a veces come mientras dura y se asusta cuando se termina. Sirve mejor cuando ya se queda tranquilo un rato.",
      },
    ],
    pediAyuda:
      "Este es uno de los planes en los que más recomendamos compañía profesional desde el principio. Si se lastima intentando salir, consultá al veterinario ya.",
  },
  {
    slug: "miedo-a-la-pirotecnia",
    title: "Miedo a la pirotecnia: cómo cuidarlo en las fiestas",
    resumen:
      "Qué hacer antes, durante y después de los fuegos artificiales para que la noche sea lo más suave posible.",
    categoria: "miedos",
    duracion: "4 semanas antes, y la noche misma",
    teEntendemos: [
      "Mientras otros brindan, vos estás en el baño con la luz apagada, abrazando a un perro que tiembla. Se acerca diciembre y ya te angustiás vos también.",
      "Quedarte con él no es exagerar. Es exactamente lo que necesita. Y hay varias cosas que podés preparar para que las dos partes la pasen mejor.",
    ],
    quePasa: [
      "Escucha más que nosotros y no entiende de dónde vienen las explosiones ni cuándo terminan. Su cuerpo reacciona como ante un peligro real: tiembla, jadea, busca escapar.",
      "Consolarlo no le “refuerza” el miedo. El miedo es una emoción, no una conducta que repite para conseguir mimos. Si busca tu abrazo, dáselo.",
    ],
    necesitas: [
      "Un refugio: el ambiente más silencioso, sin ventanas o con persianas bajas",
      "Música o ventilador para tapar ruidos",
      "Chapita con tu teléfono actualizado y, si es posible, microchip",
      "Consulta veterinaria con dos o tres semanas de anticipación",
    ],
    etapas: [
      {
        titulo: "Preparar el terreno",
        cuando: "3 a 4 semanas antes",
        pasos: [
          "Armá el refugio y dale ahí cosas ricas todos los días, para que ya sea su lugar.",
          "Hablá con el veterinario sobre opciones para la noche y probalas antes, nunca por primera vez el mismo día.",
          "Si está tranquilo, poné grabaciones a volumen apenas audible mientras come. Si se inquieta, sacalas.",
          "Revisá rejas, puertas y tapiales.",
        ],
        listo: "Va solo a su refugio a dormir la siesta.",
      },
      {
        titulo: "La noche",
        cuando: "24 y 31 de diciembre",
        pasos: [
          "Paseo largo y tranquilo temprano, antes de los primeros estruendos, siempre con correa.",
          "Cena liviana, persianas bajas, música desde antes de que empiece.",
          "Quedate con él o dejá a alguien de confianza. Si quiere mimos, mimos; si quiere esconderse, dejalo.",
          "Ofrecele algo para lamer. Si no lo quiere, no insistas.",
        ],
        listo: "Cruzó la noche seguro y acompañado. Con eso alcanza.",
      },
      {
        titulo: "Los días siguientes",
        cuando: "2 a 4 días después",
        pasos: [
          "Dale descanso y paseos cortos. El estrés tarda en irse del cuerpo.",
          "Salí con correa doble o bien ajustada: puede asustarse con cualquier ruido.",
          "Anotá qué ayudó. El año que viene arrancás con ventaja.",
        ],
        listo: "Vuelve a comer, jugar y pasear como siempre.",
      },
    ],
    dudas: [
      {
        q: "Faltan pocos días y no preparé nada",
        a: "Todavía podés hacer mucho: refugio, música, paseo temprano, chapita y compañía. Llamá hoy al veterinario y preguntá qué opciones hay para tu perro. No le des medicación por tu cuenta.",
      },
      {
        q: "¿Sirven las vendas o chalecos ajustados?",
        a: "A algunos perros los alivia y a otros les molesta. Probalo un día tranquilo, unos minutos, y mirá si se afloja o se queda duro.",
      },
    ],
    pediAyuda:
      "Si intenta atravesar ventanas, se lastima o tarda muchos días en recuperarse, necesita un plan con veterinario y educador. Lo ideal es empezarlo a mitad de año.",
  },
  {
    slug: "miedo-a-las-tormentas",
    title: "Tu perro tiembla con las tormentas",
    resumen:
      "Se esconde antes del primer trueno. Cómo acompañarlo cuando llueve y qué practicar los días de sol.",
    categoria: "miedos",
    duracion: "2 a 3 meses",
    teEntendemos: [
      "Mirás el pronóstico más que un piloto. Si anuncian tormenta y estás en el trabajo, no podés pensar en otra cosa. Y de madrugada, los dos despiertos, no sabés si abrazarlo o hacerte el distraído.",
      "Abrazalo tranquilo. Después, con el cielo despejado, hay bastante para trabajar.",
    ],
    quePasa: [
      "Una tormenta es mucho más que el trueno: baja la presión, cambia el olor del aire, hay viento, destellos, electricidad estática. Muchos perros la detectan bastante antes que nosotros.",
      "Como viene con tantas pistas y nadie la controla, es de los miedos más difíciles. Buscar alivio ya es un gran objetivo, y mejorar es posible.",
    ],
    necesitas: [
      "Un refugio elegido por él: el baño, un placard abierto, debajo de la cama",
      "Cortinas gruesas y música",
      "Grabaciones de lluvia y truenos",
      "Contacto con tu veterinario",
    ],
    etapas: [
      {
        titulo: "Un lugar donde guarecerse",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Mirá a dónde va cuando se asusta y mejorá ese lugar: manta, tu ropa, oscuridad.",
          "Usalo también los días lindos, con cosas para lamer.",
          "Dejá siempre el acceso libre, incluso cuando no estás.",
        ],
        listo: "Elige ese rincón para descansar cualquier día.",
      },
      {
        titulo: "Truenos bajitos y comida rica",
        cuando: "Semanas 3 a 8, solo con buen tiempo",
        pasos: [
          "Poné la grabación tan baja que apenas mueva una oreja, y dale algo delicioso.",
          "Cortá el sonido y se termina la comida. Tres minutos alcanzan.",
          "Subí el volumen un puntito cada tantos días.",
        ],
        listo: "Escucha el trueno grabado y busca su premio.",
      },
      {
        titulo: "Cuando la tormenta es real",
        cuando: "Cada vez que pase",
        pasos: [
          "Cerrá cortinas y poné música antes de que empiece.",
          "Acompañalo como te lo pida: al lado, encima o simplemente cerca.",
          "Jugá suave o tirale bocaditos si los acepta. Si no, solo quedate.",
          "Después de una tormenta fuerte, descansá unos días de las grabaciones.",
        ],
        listo: "Se recupera más rápido que antes cuando termina.",
      },
    ],
    dudas: [
      {
        q: "¿Y si la tormenta lo agarra solo?",
        a: "Dejale refugio, música y cortinas cerradas los días de pronóstico dudoso. Si podés, pedile a alguien que pase.",
      },
      {
        q: "Con las grabaciones está perfecto y con las tormentas no",
        a: "Pasa seguido, porque falta el resto: viento, luz, presión. Igual suma. Si el miedo real sigue siendo intenso, hablá con tu veterinario sobre apoyo para esos días.",
      },
    ],
    pediAyuda:
      "Si se lastima, intenta escapar o empieza a temerle a cualquier nube, no esperes a que se le pase solo: consultá con tu veterinario y escribinos.",
  },
  {
    slug: "miedo-a-personas-desconocidas",
    title: "Tu perro les tiene miedo a los desconocidos",
    resumen:
      "Se esconde, ladra o se queda duro cuando alguien se acerca. Cómo ayudarlo a confiar sin obligarlo.",
    categoria: "miedos",
    duracion: "2 a 3 meses",
    teEntendemos: [
      "La gente se acerca con la mejor intención, “a mí los perros me aman”, y vos ya ves que él está por explotar o por hacerse chiquito. Te toca ser el antipático que dice “no lo toques”.",
      "Estás haciendo de su voz, y es de lo más valioso que podés darle. Un perro que descubre que vos lo cuidás necesita defenderse mucho menos.",
    ],
    quePasa: [
      "Puede haber conocido poca gente de chico, haber tenido una mala experiencia o ser sensible por naturaleza. Para él, una mano que baja desde arriba es una amenaza.",
      "Retroceder, girar la cabeza, lamerse la nariz, congelarse: son pedidos de espacio. Si nadie los escucha, aparece el ladrido o el gruñido.",
    ],
    necesitas: [
      "Premios muy buenos",
      "Una frase lista: “está aprendiendo, hoy saludamos de lejos”",
      "Un pañuelo o cartelito en la correa que diga “necesito espacio”",
      "Dos o tres personas tranquilas para practicar",
    ],
    etapas: [
      {
        titulo: "Nadie lo toca por ahora",
        cuando: "Semanas 1 a 3",
        pasos: [
          "Ponete entre él y quien se acerque, y usá tu frase con una sonrisa.",
          "Buscá la distancia desde la que mira gente y puede comer.",
          "Persona aparece, premio. Persona se va, se termina.",
          "Aprendé sus primeras señales de incomodidad y alejate ahí mismo.",
        ],
        listo: "Ve a alguien a lo lejos y te mira esperando lo rico.",
      },
      {
        titulo: "Personas que no piden nada",
        cuando: "Semanas 4 a 7",
        pasos: [
          "Juntate con un amigo en un lugar abierto. Caminen en paralelo, sin que lo mire ni le hable.",
          "Tu amigo puede tirarle bocaditos detrás suyo, para que coma alejándose. Así no tiene que elegir entre comida y seguridad.",
          "Si se acerca a oler, que la persona siga charlando y no lo toque.",
        ],
        listo: "Se acerca por su cuenta y vuelve a vos relajado.",
      },
      {
        titulo: "Elegir el contacto",
        cuando: "Semana 8 en adelante",
        pasos: [
          "Si busca a la persona, una caricia de tres segundos en el pecho y pausa. ¿Vuelve? Otra. ¿Se va? Listo.",
          "Repetí con una persona nueva por vez.",
          "En casa, que reciba visitas desde su rincón, con una rejita de por medio.",
        ],
        listo: "Tiene un grupito de amigos humanos y pasa tranquilo al lado del resto.",
      },
    ],
    dudas: [
      {
        q: "¿Le pido a la gente que le dé comida en la mano?",
        a: "Mejor que la tire al piso, lejos. Con la mano puede acercarse por hambre y asustarse al verse tan cerca.",
      },
      {
        q: "¿Va a ser sociable algún día?",
        a: "Puede que sí, o que siga siendo reservado y viva muy bien así. La meta es que no sufra, no que ame a todo el mundo.",
      },
    ],
    pediAyuda:
      "Si ya tiró un mordisco o vive con chicos, visitas frecuentes o en un edificio con ascensor, escribinos: se necesita un plan de seguridad a medida.",
  },
  {
    slug: "miedo-al-veterinario",
    title: "Tu perro entra en pánico en el veterinario",
    resumen:
      "Cómo practicar en casa y en la veterinaria para que cuidarle la salud no sea una pelea.",
    categoria: "miedos",
    duracion: "4 a 8 semanas",
    teEntendemos: [
      "Dobla la esquina y ya sabe. Tiembla en la sala de espera, hay que sostenerlo entre tres y salís con los ojos llenos de lágrimas. A veces hasta postergás el control para no pasar por eso.",
      "Lo entendemos, y también sabemos que necesita atención. Hay una forma de que participe en lugar de aguantar.",
    ],
    quePasa: [
      "Olores fuertes, piso resbaladizo, otros animales nerviosos y manos que lo sujetan. Si además solo va cuando algo le duele, no hay mucho para querer.",
      "Lo que más alivia es poder anticipar y poder decir “esperá”. Eso se entrena y tiene nombre: cuidados cooperativos.",
    ],
    necesitas: [
      "Una mantita que después lleves a la consulta",
      "Premios blandos",
      "Un veterinario dispuesto a ir despacio",
      "Cinco minutos por día",
    ],
    etapas: [
      {
        titulo: "Jugar al doctor en casa",
        cuando: "Semanas 1 a 3",
        pasos: [
          "Invitalo a apoyar la cabeza en tu mano o en un almohadón y premiá. Mientras la deja ahí, seguimos; si la levanta, paramos.",
          "Tocale una oreja un segundo, premio. Una pata, premio. El labio, premio.",
          "Siempre en su mantita y siempre con derecho a irse.",
        ],
        listo: "Va a la manta y apoya la cabeza por su cuenta.",
      },
      {
        titulo: "Visitas sin consulta",
        cuando: "Semanas 3 a 5",
        pasos: [
          "Pasá por la puerta, premio, y a casa. Otro día, sala de espera un minuto.",
          "Pedí horarios sin gente. Contales qué están practicando: muchos se suman contentos.",
          "Que suba a la balanza, coma algo rico y se vaya.",
        ],
        listo: "Entra caminando y acepta comida adentro.",
      },
      {
        titulo: "Una consulta más amable",
        cuando: "El día del turno",
        pasos: [
          "Esperá afuera o en el auto hasta que los llamen.",
          "Llevá la manta y pedí que lo revisen en el piso, si se puede.",
          "Dale algo para lamer durante la vacuna.",
          "Si no es urgente y está sobrepasado, está bien dividir en dos visitas.",
        ],
        listo: "Se recupera a los pocos minutos de salir.",
      },
    ],
    dudas: [
      {
        q: "Tiene turno esta semana, no llego a practicar",
        a: "Avisá en la veterinaria, pedí el horario más tranquilo y consultá si conviene algo para darle antes. Manta, comida rica y esperar afuera ya cambian mucho.",
      },
      {
        q: "¿Lo sostengo fuerte para que termine rápido?",
        a: "En una urgencia se hace lo que haga falta. Para lo demás, cuanto más se lo sujeta más cuesta la próxima. Vale la pena ir más despacio.",
      },
    ],
    pediAyuda:
      "Si muerde al ser revisado, trabajá el bozal en positivo y conversá con tu veterinario sobre medicación previa a la visita. Podemos coordinar con ellos.",
  },
  {
    slug: "miedo-al-bano-y-al-cepillado",
    title: "Tu perro odia el baño, el cepillo o el secador",
    resumen:
      "De correrlo por toda la casa a que se acerque solo: cuidados del pelo sin estrés, paso a paso.",
    categoria: "miedos",
    duracion: "4 semanas",
    teEntendemos: [
      "Escucha la canilla y desaparece abajo de la cama. Terminás empapado, con el baño inundado y los dos enojados. O tiene nudos y no sabés cómo tocárselos sin que se ponga mal.",
      "No hace falta que le encante. Alcanza con que se sienta seguro. Y se puede empezar hoy, sin una gota de agua.",
    ],
    quePasa: [
      "La bañera resbala, el agua hace ruido, el champú huele fortísimo y el secador ruge. Si además un nudo tiró alguna vez, su piel se acuerda.",
      "Trabajamos cada parte por separado, para que nunca se le junte todo.",
    ],
    necesitas: [
      "Alfombra antideslizante",
      "Un cepillo adecuado a su tipo de pelo",
      "Queso untable o alimento húmedo para pegar en la pared",
      "Agua tibia y champú para perros",
    ],
    etapas: [
      {
        titulo: "El cepillo es buena noticia",
        cuando: "Semana 1",
        pasos: [
          "Mostrale el cepillo, premio. Apoyalo en el lomo, premio. Una pasada, premio.",
          "Empezá por donde le gusta que lo acaricien, dejá patas y cola para el final.",
          "Terminá siempre antes de que quiera irse: dos minutos y a jugar.",
        ],
        listo: "Se queda cuando ve el cepillo.",
      },
      {
        titulo: "Una bañera seca y rica",
        cuando: "Semana 2",
        pasos: [
          "Poné la alfombra y dejá comida untada en la pared. Que entre, lama y salga cuando quiera.",
          "Abrí la canilla en otro momento, lejos de él, mientras come.",
          "Después, un hilito de agua tibia en las patas con el lamer en marcha.",
        ],
        listo: "Entra solo a ver si hay algo.",
      },
      {
        titulo: "Baño corto, final feliz",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Mojá con jarrita o ducha pegada al cuerpo, de atrás hacia adelante, sin tocar la cara.",
          "Usá una toallita húmeda para la cabeza.",
          "Secá con toalla. El secador, tibio, al mínimo y desde lejos, sumado de a poco otro día.",
          "Cerrá con un paseo o juego corto.",
        ],
        listo: "El baño termina y él sigue cerca tuyo.",
      },
    ],
    dudas: [
      {
        q: "¿Cada cuánto hay que bañarlo?",
        a: "Depende del pelo, la piel y la vida que lleva. Muchos perros están bien con un baño cada uno o dos meses y cepillado regular. Tu veterinario o peluquero puede ajustarlo.",
      },
      {
        q: "Tiene nudos grandes, ¿los corto con tijera?",
        a: "Es muy fácil lastimar la piel. Conviene que lo resuelva un profesional con máquina y paciencia, y después mantener en casa.",
      },
    ],
    pediAyuda:
      "En nuestra peluquería trabajamos con manejo sin estrés y a su ritmo. Si gruñe o se queja al tocarlo en un punto, que primero lo vea el veterinario: puede dolerle.",
  },
  {
    slug: "perro-se-marea-o-teme-al-auto",
    title: "Tu perro sufre los viajes en auto",
    resumen:
      "Babea, vomita, llora o no quiere subir. Un plan para que el auto deje de ser una mala noticia.",
    categoria: "miedos",
    duracion: "4 a 6 semanas",
    teEntendemos: [
      "Querés llevarlo a todos lados y cada viaje es un drama: olor a vómito, llantos, paradas cada diez minutos. Algunas familias resignan las vacaciones juntas por esto.",
      "Es más común de lo que parece y tiene mucho margen de mejora. Primero vamos a separar si es mareo, miedo o un poco de las dos cosas.",
    ],
    quePasa: [
      "El mareo da babeo, bostezos, lamidos y vómito, y es muy frecuente en cachorros. Después alcanza con ver el auto para sentirse mal, aunque el mareo ya no esté.",
      "También puede asustarle el ruido, el movimiento o el destino: si solo sube para ir al veterinario, saca sus conclusiones.",
    ],
    necesitas: [
      "Arnés de seguridad, transportadora o separador",
      "Una manta conocida, antideslizante",
      "Consulta con el veterinario sobre el mareo",
      "Un destino lindo a pocas cuadras",
    ],
    etapas: [
      {
        titulo: "El auto quieto",
        cuando: "Semana 1",
        pasos: [
          "Con el motor apagado y puertas abiertas, que se acerque, coma y se vaya.",
          "Dale algo para lamer en su manta, adentro, unos minutos por día.",
          "Si no quiere subir, trabajá al lado. Subirá cuando se sienta listo; una rampa ayuda.",
        ],
        listo: "Sube o se deja subir con el cuerpo suelto.",
      },
      {
        titulo: "Motor en marcha",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Cerrá las puertas un momento, premio, abrí.",
          "Encendé el motor mientras lame, apagalo, listo.",
          "Avanzá diez metros y volvé. Otro día, una vuelta manzana.",
        ],
        listo: "Hace una vuelta manzana sin babear ni llorar.",
      },
      {
        titulo: "Viajes que valen la pena",
        cuando: "Semanas 4 a 6",
        pasos: [
          "Viajen cinco minutos a un lugar que le guste.",
          "Que haya comido liviano unas horas antes, con aire fresco y manejo suave.",
          "En viajes largos, pará cada dos horas para agua, pis y olfato.",
          "Que viaje siempre sujeto: lo cuida a él y a todos.",
        ],
        listo: "Se acuesta durante el trayecto.",
      },
    ],
    dudas: [
      {
        q: "¿Se le va a pasar cuando crezca?",
        a: "El mareo suele mejorar con la edad. El miedo aprendido no siempre, por eso conviene trabajar las dos cosas.",
      },
      {
        q: "¿Puede ir con la cabeza por la ventana?",
        a: "Mejor una rendija para que huela. Con la cabeza afuera puede lastimarse los ojos o caerse.",
      },
    ],
    pediAyuda:
      "Hay medicación veterinaria para el mareo que funciona muy bien y acelera todo el plan. Preguntá antes de un viaje largo. Y recordá: nunca queda solo en el auto, ni unos minutos.",
  },
];
