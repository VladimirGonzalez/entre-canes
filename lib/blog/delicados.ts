import type { Plan } from "./tipos";

export const DELICADOS: Plan[] = [
  {
    slug: "perro-grune-cuando-come",
    title: "Tu perro gruñe cuando te acercás a su plato",
    resumen:
      "Por qué cuida la comida y cómo lograr que tu presencia le dé tranquilidad en vez de preocupación.",
    categoria: "delicados",
    duracion: "6 a 8 semanas",
    teEntendemos: [
      "La primera vez que tu propio perro te gruñe, algo se rompe un poco adentro. “Con todo lo que le doy.” Da tristeza, da miedo, y si hay chicos en casa, da mucho miedo.",
      "No significa que no te quiera ni que quiera mandar. Significa que en ese momento se siente inseguro. Y eso podemos cambiarlo.",
    ],
    quePasa: [
      "Cuidar lo valioso es instinto. Quizá pasó hambre, compitió con hermanos o alguna vez le sacaron el plato “para que se acostumbre”. Desde ahí, que alguien se acerque es una mala señal.",
      "El gruñido es un aviso, y es una suerte que lo dé. Si se lo retamos, puede dejar de avisar y seguir sintiendo lo mismo. Agradecelo y tomá distancia.",
    ],
    necesitas: [
      "Un lugar tranquilo para que coma, con puerta o rejita",
      "Comida mucho más rica que la de todos los días",
      "Que chicos y otros animales estén en otro ambiente",
      "Calma, y nada de apuro",
    ],
    etapas: [
      {
        titulo: "Comer en paz",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Servile en su lugar, cerrá y dejalo solo hasta que termine.",
          "Levantá el plato cuando ya se fue a otro ambiente.",
          "Guardá por ahora huesos y mordedores de mucho valor, o dáselos a puerta cerrada.",
          "Explicá la regla en casa: cuando come, nadie pasa.",
        ],
        listo: "Pasan dos semanas sin gruñidos y come más despacio.",
      },
      {
        titulo: "Pasás y llueve pollo",
        cuando: "Semanas 3 a 5",
        pasos: [
          "Con comida común en el plato, pasá caminando lejos, a la distancia en que él sigue relajado, y tirale un pedacito de pollo. Seguí de largo.",
          "Unas pocas pasadas por comida, sin frenar ni mirarlo fijo.",
          "Acortá medio metro cada varios días, solo si su cuerpo está suelto y mueve la cola con soltura.",
        ],
        listo: "Al verte venir, levanta la cabeza contento y espera su pollo.",
      },
      {
        titulo: "Tu cercanía suma",
        cuando: "Semanas 6 a 8",
        pasos: [
          "Frená un segundo cerca, dejá caer el premio y andate.",
          "Si todo sigue tranquilo, servile en dos tandas: termina la primera, te acercás y agregás la segunda.",
          "No hace falta llegar a tocarle el plato. Que esté en paz ya es la meta.",
        ],
        listo: "Podés pasar al lado mientras come y nadie se tensa.",
      },
    ],
    dudas: [
      {
        q: "¿Le meto la mano en el plato para que sepa que es mío?",
        a: "Eso confirma justo lo que teme: que se lo van a sacar. Que te acerques para sumar algo rico le enseña lo contrario.",
      },
      {
        q: "Tengo hijos chicos, ¿qué hago hoy?",
        a: "Separación física en cada comida, con puerta o reja, sin excepciones. Los chicos no participan de los ejercicios. Y pedí ayuda profesional ya.",
      },
    ],
    pediAyuda:
      "Si ya mordió, si se queda congelado sobre el plato o hay chicos en casa, no hagas los ejercicios sin guía. Separá espacios y escribinos: es un caso para ver con vos.",
  },
  {
    slug: "perro-no-suelta-lo-que-agarra",
    title: "Tu perro agarra algo y no te lo da",
    resumen:
      "Medias, juguetes, el control remoto: cómo pasar de la persecución y el gruñido a un intercambio tranquilo.",
    categoria: "delicados",
    duracion: "4 a 6 semanas",
    teEntendemos: [
      "Agarra una media y empieza la maratón alrededor de la mesa. Al principio era gracioso. Ahora se mete debajo de la cama con su tesoro, te mira de reojo y, si te acercás, gruñe.",
      "Es una situación incómoda, porque no sabés si ponerte firme o dejarlo. Hay una tercera opción, y es mucho más segura: hacer un trato.",
    ],
    quePasa: [
      "Si cada vez que tiene algo se lo sacamos, aprende dos cosas: que lo que agarra es valioso y que las personas somos ladronas. Entonces corre, se esconde o avisa que no te acerques.",
      "También puede haber descubierto que con una media en la boca, por fin, todos le prestan atención.",
    ],
    necesitas: [
      "Premios muy ricos repartidos en frascos por la casa",
      "Juguetes de poco valor para empezar",
      "Un canasto con tapa para la ropa",
      "Una correa liviana para moverlo sin agarrarlo",
    ],
    etapas: [
      {
        titulo: "Dejar de correr",
        cuando: "Semana 1",
        pasos: [
          "Si lo que agarró no es peligroso ni importa, dejáselo. Sin público, pierde gracia.",
          "Si lo necesitás, tirá varios premios lejos del objeto y, cuando vaya a comerlos, levantalo con calma cuando ya no mire.",
          "Ordená lo que suele robar.",
        ],
        listo: "Agarra algo y ya no sale disparado.",
      },
      {
        titulo: "El juego del trueque",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Dale un juguete que le interese poco. Mostrale el premio, suelta, come, y se lo devolvés.",
          "Devolvérselo es la clave: descubre que soltar no es perder.",
          "Agregá “¿me lo prestás?” justo antes de ofrecer.",
          "Subí el valor del objeto muy de a poco.",
        ],
        listo: "Suelta al escuchar la frase, con el cuerpo suelto.",
      },
      {
        titulo: "Traer también paga",
        cuando: "Semanas 4 a 6",
        pasos: [
          "Festejá cada vez que se acerca con algo en la boca, sin intentar sacárselo.",
          "Practicá el trueque en distintos lugares y con distintas personas adultas.",
          "Dale atención y juego en otros momentos, para que no necesite robar para tenerla.",
        ],
        listo: "Te trae cosas para cambiarlas. Prepará los premios.",
      },
    ],
    dudas: [
      {
        q: "¿No va a robar más para que le dé premios?",
        a: "Puede hacerlo algunos días, y es buena señal: viene a vos en lugar de esconderse. Más orden y más juego compartido lo equilibran.",
      },
      {
        q: "¿Y si es algo peligroso y no lo suelta?",
        a: "Ofrecé lo mejor que tengas en la heladera, tirándolo a uno o dos metros. Si ya lo tragó o puede ser tóxico, andá directo al veterinario.",
      },
    ],
    pediAyuda:
      "Si gruñe con el cuerpo duro, mostró los dientes o tiró a morder, no intentes sacarle nada con la mano. Escribinos y mientras tanto usá el cambio a distancia.",
  },
  {
    slug: "perro-grune-cuando-lo-tocan",
    title: "Tu perro gruñe cuando lo tocan o lo mueven",
    resumen:
      "En el sillón, al ponerle el arnés, al acariciarlo dormido. Qué te está pidiendo y cómo recuperar la confianza.",
    categoria: "delicados",
    duracion: "4 a 8 semanas",
    teEntendemos: [
      "Lo fuiste a correr para sentarte y te gruñó. O un nieto lo abrazó y él se puso duro. Uno queda helado, sin saber si enojarse o preocuparse.",
      "Que te haga ruido es lógico. Y a la vez, tu perro acaba de usar palabras en vez de dientes. Es una muy buena oportunidad para escucharlo.",
    ],
    quePasa: [
      "Las causas más comunes son dolor, sobresalto, cansancio de que lo toquen cuando no quiere o malas experiencias con manos que lo agarraron. El dolor es muchísimo más frecuente de lo que se cree, y los perros lo disimulan muy bien.",
      "Muchos perros quieren mucho a su familia y no disfrutan los abrazos. A nosotros nos pasa igual con ciertas personas.",
    ],
    necesitas: [
      "Una consulta veterinaria que busque dolor (articulaciones, oídos, dientes, piel)",
      "Una cama propia donde nadie lo moleste",
      "Premios chiquitos",
      "Un acuerdo familiar sobre cómo tocarlo",
    ],
    etapas: [
      {
        titulo: "Dejar de invadir",
        cuando: "Semanas 1 y 2",
        pasos: [
          "Llevalo al veterinario y contale exactamente cuándo gruñe.",
          "Si está dormido o en su cama, llamalo desde lejos en vez de tocarlo.",
          "Para que baje del sillón, tirá un premio al piso e invitalo.",
          "Si gruñe, sacá la mano, alejate y anotá qué pasó.",
        ],
        listo: "Pasan diez días sin gruñidos.",
      },
      {
        titulo: "Preguntarle antes",
        cuando: "Semanas 3 y 4",
        pasos: [
          "Ofrecele la mano a la altura del pecho y esperá. Si se acerca, acariciá tres segundos y frená.",
          "¿Empuja tu mano o se acerca? Seguí. ¿Mira a otro lado, se lame, se queda duro? Hasta acá.",
          "Enseñale esto a toda la familia. A los chicos les encanta aprender a “preguntarle al perro”.",
        ],
        listo: "Pide caricias más seguido que antes.",
      },
      {
        titulo: "Manos que avisan y premian",
        cuando: "Semanas 5 a 8",
        pasos: [
          "Decí “pata”, tocá la pata un segundo, premio. “Oreja”, tocá, premio.",
          "Hacé lo mismo con el arnés: palabra, un movimiento chiquito, premio.",
          "Quedate siempre en lo que tolera cómodo y subí muy de a poco.",
        ],
        listo: "Escucha la palabra y se queda tranquilo esperando.",
      },
    ],
    dudas: [
      {
        q: "¿Le tengo que prohibir el sillón?",
        a: "No es un tema de jerarquías. Si gruñe ahí, por ahora ofrecele una cama mejor al lado y evitá la situación mientras trabajan.",
      },
      {
        q: "¿Si saco la mano, gana él?",
        a: "Ganan los dos. Él aprende que avisar suave alcanza, y así nunca necesita avisar más fuerte.",
      },
    ],
    pediAyuda:
      "Si mordió, si el cambio fue repentino o hay chicos en casa, consultá al veterinario y a un profesional antes de practicar contacto. Los chicos, siempre con un adulto presente y atento.",
  },
  {
    slug: "acostumbrar-perro-al-bozal",
    title: "Cómo acostumbrar a tu perro al bozal",
    resumen:
      "Sin vergüenza y sin lucha: un plan para que meta el hocico contento y todos estén más tranquilos.",
    categoria: "delicados",
    duracion: "3 a 5 semanas",
    teEntendemos: [
      "Quizás te lo pidió el veterinario, la ley de tu ciudad o tu propia preocupación. Y duele un poco: sentís que lo estás marcando como “peligroso” o que la gente va a cruzarse de vereda.",
      "Usar bozal habla de alguien que cuida a su perro y a los demás. Bien presentado, no es un castigo: es un accesorio más, como el arnés, y muchas veces le abre puertas.",
    ],
    quePasa: [
      "Si se lo ponemos de golpe, justo cuando está asustado, el bozal queda pegado a ese mal momento y va a querer sacárselo con las patas.",
      "Si en cambio aparece en casa, con tiempo y lleno de comida rica, su cerebro lo guarda en la carpeta de las cosas buenas.",
    ],
    necesitas: [
      "Un bozal tipo canasta, que le permita abrir la boca, jadear y tomar agua",
      "Medidas correctas de largo y contorno del hocico",
      "Queso untable, paté o alimento húmedo",
      "Sesiones de uno o dos minutos",
    ],
    etapas: [
      {
        titulo: "Un tazón con forma rara",
        cuando: "Semana 1",
        pasos: [
          "Dejá el bozal en el piso con premios alrededor.",
          "Después poné los premios adentro y que meta el hocico cuando quiera.",
          "Sostenelo como un vasito. Él entra, él sale. Nunca lo empujes hacia su cara.",
        ],
        listo: "Mete el hocico apenas se lo mostrás.",
      },
      {
        titulo: "Quedarse un ratito",
        cuando: "Semanas 2 y 3",
        pasos: [
          "Untá algo en la punta para que se quede lamiendo tres, cinco, diez segundos.",
          "Pasá la tira por detrás de la cabeza sin abrochar. Premio.",
          "Abrochá un segundo, premio, y afuera. Alargá de a poquito.",
        ],
        listo: "Lo lleva abrochado un minuto sin tocarlo con las patas.",
      },
      {
        titulo: "Ponérselo para cosas lindas",
        cuando: "Semanas 4 y 5",
        pasos: [
          "Caminen por casa, busquen bocaditos en el pasto, salgan a la vereda.",
          "Usalo muchas más veces en momentos agradables que en momentos difíciles.",
          "Controlá que no roce, y premiá a través de la canasta.",
        ],
        listo: "Pasea con el bozal igual que sin él.",
      },
    ],
    dudas: [
      {
        q: "¿Sirven los de tela que cierran la boca?",
        a: "Solo para algo de segundos, con un profesional. No le permiten jadear ni tomar agua, y en un paseo pueden ser peligrosos.",
      },
      {
        q: "¿Con bozal ya puedo acercarlo a otros perros?",
        a: "El bozal evita una mordida, pero no cambia cómo se siente. Seguí respetando su distancia igual que antes.",
      },
    ],
    pediAyuda:
      "Si no sabés qué modelo le va o ya tuvo una mala experiencia con uno, escribinos con una foto y las medidas. Nunca lo dejes con bozal sin supervisión.",
  },
  {
    slug: "peleas-entre-perros-de-la-misma-casa",
    title: "Tus perros se pelean entre ellos",
    resumen:
      "Vivir con puertas cerradas y miedo a la próxima. Primeros pasos para recuperar la calma con seguridad.",
    categoria: "delicados",
    duracion: "2 a 4 meses",
    teEntendemos: [
      "Los querés a los dos y se lastiman entre ellos. Caminás por tu casa contando puertas, cenás con un oído en el pasillo. Es una de las cosas más angustiantes que nos cuentan las familias.",
      "Aflojá la culpa. Las peleas entre convivientes pasan en casas donde los perros son muy queridos. Hoy lo importante es que todos estén a salvo; con eso resuelto, se piensa mejor.",
    ],
    quePasa: [
      "Suelen pelear por comida, juguetes, lugares de paso, tu atención o porque uno está dolorido, viejo, adolescente o con estrés acumulado. No es una disputa por ser “el jefe”.",
      "Después de una pelea, los dos quedan tensos varios días y cualquier roce alcanza para repetir. Por eso el primer remedio es el descanso.",
    ],
    necesitas: [
      "Rejas o puertas para armar dos zonas",
      "Todo por duplicado: camas, platos, agua, juguetes",
      "Control veterinario para los dos",
      "Ayuda de un profesional en conducta",
    ],
    etapas: [
      {
        titulo: "Separar para que descansen",
        cuando: "Semanas 1 a 3",
        pasos: [
          "Dividí la casa con doble barrera y rotá los espacios. Cada uno tiene su rato con vos.",
          "Que coman, mastiquen y duerman siempre separados.",
          "Llevá a los dos al veterinario para descartar dolor.",
          "Anotá cada pelea: dónde, qué había cerca, qué pasó un minuto antes.",
        ],
        listo: "Los dos duermen profundo y se los ve sueltos.",
      },
      {
        titulo: "Volver a verse de lejos",
        cuando: "Semanas 4 a 7, con guía profesional",
        pasos: [
          "Con rejita de por medio y a distancia, se ven y aparece comida rica para ambos. Dejan de verse, se termina.",
          "Caminatas en paralelo, un adulto por perro, bien separados.",
          "Premiá miradas suaves y cuando cada uno sigue en lo suyo.",
        ],
        listo: "Se ven y ninguno se endurece.",
      },
      {
        titulo: "Compartir en dosis chicas",
        cuando: "Semana 8 en adelante, con guía profesional",
        pasos: [
          "Ratitos juntos en un espacio amplio, sin comida ni juguetes, después de un paseo.",
          "Terminá mientras todo va bien, aunque sean dos minutos.",
          "Mantené para siempre las comidas separadas. Es fácil y evita mucho.",
        ],
        listo: "Comparten momentos tranquilos y sabés qué situaciones evitar.",
      },
    ],
    dudas: [
      {
        q: "¿Qué hago si se están peleando?",
        a: "No metas las manos ni la cara. Probá un ruido fuerte, una manta encima, una silla o una tabla entre los dos, y separalos en ambientes distintos. Después revisá heridas: las mordidas chiquitas también las tiene que ver el veterinario.",
      },
      {
        q: "¿Los dejo que se arreglen solos?",
        a: "Cada pelea hace más probable la siguiente. Separarlos a tiempo es ayudarlos.",
      },
    ],
    pediAyuda:
      "Este plan es para empezar con seguridad, no para resolverlo sin compañía. Si hubo heridas o hay chicos en casa, escribinos hoy.",
  },
];
