// 1. CONFIGURACIÓN DE FECHAS (Año, Mes-1, Día)
const fechaInicio = new Date(2025, 4, 3, 0, 0, 0); // 3 de mayo de 2025
const MES_CUMPLE = 6;  // Junio
const DIA_CUMPLE = 28; // 28 de Junio

// =========================================================================
// 🎄 SORPRESAS DEL CALENDARIO DE ADVIENTO (1 AL 24 DE DICIEMBRE)
// Rellena cada día con su mensaje (y opcionalmente ruta de imagen en 'img')
// =========================================================================
const sorpresasAdviento = {
    1: {
        titulo: "¡Inicia la época más bonita del año mi amor! 🎄",
        texto: "¡Feliz 1 de diciembre mi amor! Me gustaría decir que fue mi idea y que soy genial, pero he de admitir que tú eres un poco más genial. Te hago entrega de tu calendario de adviento, espero te guste, lo disfrutes y que sea lo que esperabas y un poco más, te amo corazón. Eres mi regalo favorito de todos los días. ❤️",
        img: "img/casitaNavidad.jpg"
    },
    2: { titulo: "¡Segundo día de diciembre! ✨",
        texto: "Pues... no estoy seguro de que se regala o se da en los calendarios de adviento, así qué, para empezar debo informarte que acabas de ganar unnnn... unnnnn... vale para ir a tomar un cafecito a donde tú quieras (solo debemos cuadrar la fecha jiji). TE AMOOOOOOOOOO ❤️", 
        img: "img/cafecito.jpg" },
    3: { titulo: "Día 3 de Diciembre ❤️", 
        texto: "¡HOLA! AMORRRR, ¡FELIZ AÑO Y SIETE MESES!, ya son 19 meses mi amor. Me emociona pensar que el tiempo juntos sigue y seguirá creciendo para siempre, te comenté que he pensado en nuestra boda, en el nombre de nuestros gemelos, de cómo nos veo en nuestra casa, estos días se han prestado para eso y me emociona mucho pensar en esto, ya quiero crecer y tener un mejor trabajo para que dejen de ser solo pensamientos, anhelo que sea mi vida, NUESTRA vida, me emociona pensar que formaremos un hogar, que nuestra familia va a crecer y va a unificarse, entre muchas otras cosas. Sé que este es tu calendario de adviento, pero me gustaría aprovechar que yo lo hice jiji para que hagámos algo que también me gustaría y esto es... que... nos juntemos a platicar y a discutir cómo imaginas nuestro futuro juntos, cada detalle, lo más que se pueda, me encantaría y espero que a ti también (a poder ser con unas gomitas para pasar el rato). Feliz mesiversario y feliz tercer día de diciembre. ¡YA CASI ES NAVIDAD! Te amo mucho corazón.",
        img: "img/OR.jpg" },
    4: { titulo: "Día 4 de Diciembre ❄️", 
        texto: "Ya cuarto día de diciembre, apenas 4 y ya me quedé sin ideas amorcito. En esta ocasión me gustaría obsequiarte un chocolate, del que máste guste (no te pases popi), se me ocurre que vayamos por él a Paiz un día que vaya a almorzar contigo o a la tienda que estápor tu casa. Espero sea pronto mi amor, feliz 4 de diciembre TE AMO ❤️‍🩹", 
        img: "" },
    5: { titulo: "Día 5 de Diciembre 🎁", 
        texto: "Hola mi amor, espero te encuentres muy bien, que hayas logrado descansar y que tengas un excelente día, para el quinto día del calendario de adviento te tengo un reto. El reto es que tienes que fotografiar al menos 3 perritos o gatitos a lo largo del día y mandarme las fotos OBVIOOO, además decirme que me amas :(. Feliz 5 de diciembre mi amor TE AMOOOOUUUUUUUUU.", 
        img: "" },
    6: { titulo: "Día 6 de Diciembre 🌟", 
        texto: "Ya estamos a nada de que se cumpla la primer semana de diciembre, 18 días para Navidad. Hoy mi amor te pondré otro reto, ya que ayer solo me enviaste 2 perritos, voy ganando 1 a 0, para hoy tienes que enviarme foto de 3 carros, pueden ser: minis, cucarachitas, jeepeta, color amarillo, color naranja, color verde o algún carro que esté guag 🐶, sabes qué, que sean 5, el reto son 5 carros. ¡Qué tengas un excelente día en el jale! Te amo, recuerda que te voy ganando jiji ♥️🥳.", 
        img: "" },
    7: { titulo: "Día 7 de Diciembre 🕯️", 
        texto: "Primeros 7 díasde diciembre, faltan 17 días para navidad. Hoy nos vemos, lo más seguro es que leas esto mientras estamos juntos, así que no estoy seguro de qué poner para hoy. BUENO, ya se me olvidaba, para hoy mi amor te prepararé unos ricos panqueques y un huevito duro YYYYY ADIVINA, PARA EL ALMUERZO ANGIE HARÁ LOS FIDEOS QUE PEDISTE ASÍ QUE BUEN PROVECHITO MI AMOR. Te amo, hay que comprar salsa y pollito. TE AMO SIXSEVENMILLONESMÁS. ", 
        img: "" },
    8: { titulo: "Día 8 de Diciembre 🥰", 
        texto: "Hola mi amor, es de mi agrado que faltan 16 días para el gran regalo, bueno, técnicamente 15 jiji, quiero decirte que hoy fue un día espectacular,  por el simple hecho de verte, de compartir contigo, muchas gracias por acompañarme y por aceptarme una comidita, muchas gracias por animarte y quiero que sepas que me alegra saber que continuarás en el trabajo,  me parece una decisión muy valiente y que te traerá cosas buenas, espero que este diciembre, sea muy especial, pues será diferente,  tal vez un poco difícil, pero especial, verás que se aprende mucho, se disfruta también. Recuerda siempre contagiar esa energía tan especial tuya, que anima y reconforta, te amo mi amor, estoy orgulloso de ti y de todo lo que estás logrando. YA ME QUIERO IR A LOS ÁNGELES 🐶🥳.", 
        img: "" },
    9: { titulo: "Día 9 de Diciembre 🎶", 
        texto: "Buenos días amor, hoy nuevede diciembre, a falta de 15 días para navidad, te reto aaaaa queee me digas tu talla de zapatos, ropa, colores que te gustaría, estilos y eso jiji, pero aparte quiero desearte una muy buena mañana, que tengas una excelente rutina de yoga intestinal, que hagas mucho popi y que disfrutes mucho de tu día, aprende mucho, sonríe mucho y amame mucho porque tu amor es todo mío. Yyyy decirte que te extraño mucho mi amor y estoy muy orgulloso de ti. POR CIERTO ya no me contaste cómo te fue con los panqueques ¿estaban ricos? YA SÉ, hoy me gustaría que pensases en cómo te imaginas el viaje a LA y que es lo que te emociona y gustaría encontrar allá.  Te amo infinito mi amor.", 
        img: "" },
    10: { titulo: "Día 10 de Diciembre 🍫", 
         texto: "Hoy quiero tomar este espacio para recordar, para contarte que espontáneamente vienen a mi cabeza recuerdos hermosos de momentos juntos. En ocasiones aparecen recuerdos de nuestro aniversario, me encanta recordar aquel día,  pues fue perfecto, de inicio a fin estaba muy emocionado, recuerdo que estaba desvelado porque pensé que hacer las flores de listón iba a ser más fácil JAJAJAJJA y estuvimos con mi mami hasta como las 2 de la mañana. El desayuno ese día,  fue diferente, fue el desayuno que más he disfrutado en mi vida, todo supo más delicioso, el tiempo se sintió más lento, todo se sintió de manera más intensa, no puedo olvidar levantar el rostro de mi plato y verte en ese vestido negro que te queda perfecto, ver tus labios, tus ojos, tu sonrisa,  es lo más hermoso que he visto en toda mi vida. De ahí en adelante todo fue igual de hermoso, pasar el día entero contigo jugando, riendo, disfrutando, de verdad me haces volver a sentirme un niño, el más feliz del mundo amor, gracias por todo TE AMO.", 
         img: "img/20260503_081658.jpg" },
    11: { titulo: "Día 11 de Diciembre 💕", 
         texto: "Viernes 11 de diciembre, faltan 13 días para noche buena, al igual que ayer quiero recordar otra de nuestras citas, me gustó hacerlo, en esta ocasión casi hace un año, el 28 de Diciembre de 2025 fue un día excelente,  este día te preparé el almuerzo,  que me quedó muy rica la verdad, muy toppp, este día fue de inicio a fin lo mejor de lo mejor, desde que fui por ti y te vi en ese vestido hermoso, amor TODOS los vestidos se te ven preciosos, me encanta. Recuerdo que venimos a almorzar y vimos películas,  para luego ir a tu casita, decorar y armar las casitas y galletas de jengibre, de las cuales las mías fueron las más geniales, honestamente amor, fue uno de esos planes que pueden parecer sencillos, pero que recuerdo con mucho cariño y entusiasmo. Además estuve varios días en miraflores, aun trabajaba ahí,  vuelteando y consiguiendo qué íbamos a comer, recuerdo hacer una colonaaa en el super, que huevota horrible, pero tú obvio que lo vales mi amor, hice mi tiktok de 8 minutos jahaja, no pude editarlo porque era muy largo y mucho popi. EN RESUMEN me encanta vivir estos momentos contigo, noté que me gusta mucho vivir experiencias 'cotidianas', cosas cómo cocinar, comer, dormir, cosas que me encantaría que hicieramos cuando vivvamos juntos, me emocionan y relajan mucho. Espero tengas un excelente día mi amor, que no llegues muy tarde y que tengas un muy buen provecho, muy atenta y con mucha energía nena, TE AMO ♥️.", 
         img: "img/IMG_20251228_134956.jpg" },
    12: { titulo: "Día 12 de Diciembre ⛄", 
         texto: "Faltannnnn 12 días para noche buena, cada día más cercaaaa. En esta ocasión quiero agradecerte, agradecerte por absolutamente todo lo que haces, no solo por mí, por todos. Me encanta tu sonrisa, la manera en que me ves, me hablas, la manera en la que eres es muy especial, me encanta todo de ti mi amor, incluso más que el primer día, me gustas amor, me gustas más que todo. Te amo amor, te amo con todo mi ser y quiero un vida a tu lado, para toda la vida ❤️.", 
         img: "" },
    13: { titulo: "Día 13 de Diciembre ✨", 
         texto: "Hola, amor, buenas noches. Ya es 13 de diciembre, faltan 11 días para Noche buena. Hoy, amor, ya tengo noticias de parte de tu regalito. Ya lo verás, amorcito, ya lo verás y ya comprenderás, mi amor, ya lo verás. Pues hoy quería saludarte, preguntarte, amor, ¿cómo te fue en el trabajo? Me tenés que contar ya de una vez, amor, sin trampa ni cartón, amorcito. Hoy domingo, bueno, me imagino que vas cansada, ¿verdad? Obviamente. Pero me gustaría, si te parece, ver una película tal vez, si no es demasiado tarde, o ver un par de videos en YouTube o jugar un ratito, ya sea Minecraft, ya sea Clash, porque te extraño, amor, y pues me gustaría pasar un buen rato contigo. Gracias por todo el esfuerzo que estás haciendo, porque sé que estar trabajando pues tampoco es la muerte, pero sé que es cansado, es cansado, quiere ganas y más cuando uno sabe que lo está haciendo porque quiere, porque en realidad uno no quiere, pero dice quiero, pero no quiero, ¿me entendés? Entonces, muchos éxitos, amor. Espero hoy todo te haya salido muy bien. Espero podamos jugar y platicar un ratito ahorita en la noche. Te amo mucho, cielo. Te amo.", 
         img: "" },
    14: { 
        titulo: "Día 14 de Diciembre 🎄", 
        texto: "Hola amorcitoooo, hoyyy hoyyy estamos a 10 días de noche buena, ya mero cae la mera mera amor noche. Amor hoy no nos veremos todo el día, pero podremos vernos en la noche y amarnos mucho. Para hoyyy no sé que proponerte, puedo decirte qué Angie tiene un regalo para ti y que yo tengo otro para ti y que te amo y que tu a mi y que te extraño y que me gustas mucho y que eres el mejor regalo que la vida me dio, te amo mi amor, te amo mucho ❤️.", 
        img: "" 
    },
    15: { titulo: "Día 15 de Diciembre ❤️", 
         texto: "HOLA HOY ES 15 COMO LA INDEPENDENCIA, PERO EN DICIEMBRE, HOY TENGO QUE IR AL CARDIOLOGO yyyy luego a dolarcity y luegoooo tal vezzzzzz vayaaaa aaaaa verteeee oooo a traerte, pero solo tal vez, aun no sé. Espero que tengas un excelente día mi amor, que hayas logrado descansar y que estés ready ñara darle con todo YA CASI NOS PAGAN, te amo amorcito. ¡ERES LA MEJOR Y PUEDES CON TODO! Algo me dice que no encontrarás a Pales 😛. TE AMO ❤️.", 
         img: "" },
    16: { titulo: "Día 16 de Diciembre 🌟", 
         texto: "Oda, ya es 16, y hoy tambien hay dato curioso, el 16 de agosto es el cumpleaños de Don Bosco 🥳 jaja. Y bueno 8 días amor, ya solo 8 y, primero quiero pedirte que me confirmes si podrías acompañarme el jueves al convivio, me encantaría que fuese así. Hoy quiero darte una pista, creo poder concretar 4 regalos, creo, puede ser jiji. Amor hoy retomamos el reto, pero en conjunto, el reto hoy es fotografiar 3 perritos y 6 o 7 carros verdes, naranjas, top carros o jeepetas y aparte uno cuadradito. Te amo mucho mi amor y quedan pendientes las pupus 😓. Te amo muchísimo ❤️‍🩹❤️‍🩹.", 
         img: "" },
    17: { titulo: "Día 17 de Diciembre 🧸", 
         texto: "Querida Nati, te amo. jiji. Amor ya es 17, como que nada ya faltan 7 días, menos, porque ya estoy haciendo esto tarde, pero eso no quita que sea el mejor novio del mundo. Hoy amor me gustaría preguntarte 3 cosas, bueno plantearte 3 preguntas y que las respondas cuando tengas una respuesta. La primera ¿Qué te gustó que hiciera este año? ¿Qué quieres que cambie? ¿Qué te dolió este año y no me dijiste? Esas son mi amor, piensalas bien y dímelo en algún momento donde estemos en personas si es posible, te amo mi amor ❤️‍🩹.", 
         img: "" },
    18: { titulo: "Día 18 de Diciembre ❄️", 
          texto: "Oí meu amor, hoje é 18 de dezembro um dia especial ya que me dijeron que estoy confirmado en la chamba, que pasé los dos meses de prueba, eso no significa que ya estoy completamente en la empresa, pues aun quedan varios meses y mucho camino por recorrer, quiero usar este espacio para comparrtirte que he notado como en vacaciones me siento sin propósito, noto como el tiempo se va volando y no soy capaz de aprovecharlo y la verdad lo odio, pero no sé por qué me cuesta tanto levantarme de la cama y hacer algo con mi vida, simplemente no quiero, no se me da la gana y eso en el fondo me deprime. Dirás y si lo sabes por qué no haces algo, pues... no lo sé, te diría que no es tan fácil, pero sí lo es y aun así no lo consigo, recuerdas que dije que tenía tres proyectos para estas vacaciones, solo logré hacer 1, los demás ni los he tocado y me molesta porque me estoy inclumpiendo a mi, pero no sé cómo hacerle amor, pero bueno... te amo y espero que hayas tenido un excelente día, por cierto... ya tengo foto de tu regalo :O", 
          img: "" },
    19: { 
        titulo: "Día 19 de Diciembre 💌", 
        texto: "Hola mi amor 19 DE DICIEMBREEEEE, ¡SOLO 5 DÍAS PARA NOCHE BUENA! Hola amor, espero estés muy muy bien, sé que te encontrarás cansada, un poco estresada, tal vez sin ganas, pero eso es señal de que estás luchando por lo que quieres, es seña de que te estás ganando a tu yo anterior, cada día te levantas y vas a trabajar, con sueño o sin sueño, con ganas o sin ganas, extrañando a tu novio o no, eso solo demuestra lo fuerte y capaz que eres mi amor, estoy muy orgulloso de ti y me encanta verte crecer. Cada día que pasa te extraño, a mi me encataría poder estar todo el día contigo, viendo pelis, haciendo ejercicio, jugando, cocinando, riendo, haciendo de todo contigo, por el momento no es posible y sé que aun falta para que podamos hacerlo realidad, pero eso no me desmotiva, me da ganas de seguir, me da motivación para cada día ser mejor y lograr cada uno de nuestros sueños, ayer te comenté que no me sentía muy motivado y al parecer hizo efecto porque hoy llevo toda la tarde sentado frente a la computadora haciendo lo de mi trabajo y creéme que hace mucho que no me la pasaba tan bien programando, haciendo esto que tanto me gusta, me encanta no usar la IA y hacerlo por mi cuenta, me hace sentir como no te imaginas, no me canso de hacer esto, aunque ya quiero terminar jajaj, pero es una increíble señal, me encanta, quiero que mi vida se base en esto y que esta emoción, esta alegría pueda compartirla contigo y disfrutar, JUNTOS, todo el camino que queda por delante, te amo amor. No sé si lo que escribí tiene algún sentido o si me enredé por alguna parte, me salió así y espero esté bonito. Te amo y te extraño infinito corazón <3.", 
        img: "" 
    },
    20: { 
        titulo: "Día 20 de Diciembre 🎅", 
        texto: "¡Hola amor! Sé que ya es un poco tarde, hoy fue el convivio de la familia de mi papi, no fueron todos, pero estuvo genial, toda la tarde me pasé pensando en lo bien que la hubieras pasado, el año pasado no pudimos ir porque yo estaba trabajando y en esta ocasión te tocó a ti, nos teníamos que poner a mano supongo, espero el otro año podamos asistir juntos y que disfrutes de mi familia, NUESTRA familia porque eres parte de ella mi amor. Sé que hoy fue un día díficil, no tengo tanto detalle, pero sé que no la pasaste del todo bien, fue duro, cansado y estás enferma, espero de todo corazón amor que estés mejorando y que pronto ya estás nuevamente al 100, afortunadamente justo mañana te toca descanso y prodrás recuperarte mejor, estoy ansioso de ver tu corte de pelo, yo pensaba cortérmelo también, podría ser mañana de hecho, te extraño amor, es díficil saber tan poco de ti cada día, pero obvio que lo entiendo. Hoy se me pasó por la cabeza que me gustaría comprar ropa, renovar mi clóset, deshacerme de cosas que ya no uso y poder migrar de ellas, pero te necesito para que me ayudes, cuando ya sea enero y estés libre podemos verlo si te parece bien, y bueno amor, eso es todo en resumidas cuentas, feliz noche mi cielo te amo mucho, te extraño y deseo demasiado. Hudi me está ladrando mientras escribo esto porque no le hago caso. TE AMO <3.", 
        img: "" },
    21: { titulo: "Día 21 de Diciembre ✨", 
          texto: "Hola, mi amorcito lindo. Ya 21 de diciembre, a escasos días de Nochebuena. Hoy, mi amor, fui por mi carta de confirmación. Me dijeron que estoy top, mara, y el ingeniero nos puso ahí como observación demasiada utilización de la IA o algo así, o como recomendación dejar de usar tanta IA, algo así. Yo casi no uso IA, pero está bien, va, cada quien. Pero de ahí en la llamada, amor —bueno, te estoy contando porque esto para mí es una alegría—, nos dijo que, bueno, nos explicó un poco lo que pasó con André. Y después nos dijo que a él no le, o sea, que la empresa nos necesita literalmente, así que los que van en el semillero son los que necesita la empresa, que lleguemos, pues, o sea, que a él no le conviene para nada despedir a nadie ni nada, sino que lo ideal, lo idóneo, es que todos lleguemos, completemos los seis meses y firmemos otro contrato. Así que primero Dios, amor, eh todo se da bien. Primero Dios, dentro de ya qué, cuatro meses, eh voy a tener que ir a firmar otra vez un contrato. Primero Dios eh no se me mezcle con mis estudios. Primero Dios puedo salir ahí, obviamente echándole más ganas, pero contento y, pues, cada día mejor. Oye, amor, yo sé que estás allá en el convivio, eh yo voy aquí en el tráfico eh y sigo teniendo esperanzas de que podamos vernos. Espero que pues llegues a tiempo para que podamos vernos. Estoy transcribiendo esto, amor, con Gemini porque voy manejando, ¿verdad? Y está un poco complicado. Pero bueno, ojalá podamos compartir un ratillo. No sé a qué hora irás a terminar. No sé si, bueno, no sé si podré llegar ahí, ahora que lo pienso, no sé. Cuando leas esto, me dices para ver si tal vez vale la pena o si ya no. Eh, bueno, ya no me contaste al final. Ah, bueno, bien, te hiciste tu pelito, ¿no? Te pintaste el pelito ayer. Y no me mostraste bien bien cómo quedó tu pelo. Me mandaste unas fotos, pero no se veía tu pelo completamente al 100 %. O sea, sí te faltó, amorcito, te faltó ahí meneo de cabecita de que «mira mi pelito». Eh, y bueno, amor, espero que hayas tenido un día excelente. Quiero comentarte que adelanté un poco más de un regalito. Lo que no tengo, amor, es papel para envolver regalos. Entonces, voy a ver si consigo y si no, ya verás, ya verás, ya verás, ya verás, amorcito. Entonces, pues a ver qué tal. A ver qué tal todo. Aguanta que mi mami va en camino a un convivio y yo ni enterado, amorcito. Eh, y eso, mi amor. Te amo mucho. Muchísimo. De verdad que te amo mucho, te extraño. Eh, no sabes la falta que me haces los lunes. Yo me imaginé que voy a descansar lunes, dije, bueno, todos los lunes se va a venir aquí a mi casa, vamos a poder dormir, vamos a estar 20 horas juntos. Y al final no, va, pero bueno, ¿qué se le hace, amorcito? Te amo, te amo mucho y hablamos luegoito.", 
          img: "" },
    22: { titulo: "Día 22 de Diciembre 💖", 
          texto: " No quise borrar esto 😛. Que tengas un excelente día mi amor, más al rato te escribo algo más, te amo, jamás olvides que eres muy fuerte y que puedes con todo, pero si necesitas apoyo acá estoy, ahora y siempre. Te amo niña del pelo lindo ❤️‍🩹.      Hola, mi amor. Hoy tengo noticias, noticias que creo que te van a gustar. Para empezar, te amo mucho y muchas gracias por invitarme a comer unos nuggets. Para continuar, tengo que decirte que pasé comprando papel para envolver tus regalos y creo que te va a gustar mucho el papel, el envoltorio, la envoltura, el wrapper. Y como consiguiente, hablé con mi mamá y mi mamá me dijo que le da pena llegar muy tarde allá a tu casa. Entonces, ella ofrece estar —perdón, le voy a preguntar a su mamá, es decir, mi abuelita— si prefiere que lleguemos el 24 en la tarde para venirnos de allá como a las 7 para no estar tan tarde en tu casa o que vayamos el 25 a almorzar allá con mi abuelita. Entonces, está eso ahí pendiente. Pero ya me dijo que sí, que vamos a ir. Y que después de ahí, mi hermano quiere ir allá donde mi papá, va, ahí donde Angie. Y yo no sé qué hacer. O sea, obviamente pues tal vez y solo tal vez, podría quedarme ahí en tu casita hasta medianoche, tal vez. Pero solo tal vez, ¿oíste? Y en sí, esa es la noticia de hoy. Y agradecerte mucho y decirte que te amo mucho. Te amo corazón 🫶🏾.", 
          img: "" },
    23: { titulo: "Día 23 de Diciembre 🎄", texto: "TE AMO", img: "" },
    24: { titulo: "Día 24: ¡EL GRAN DÍA! 🎁✨", texto: "¡Feliz Navidad mi amor! Gracias por hacer de este año el mejor de mi vida. Espero con ansias poder verte, poder abrazarnos y disfrutar una cena con mi familia y la tuya, aunque me da un poco de nervios jajaja, no sé que esperar, pero sé que será muy bonito.", img: "" }
};

// Orden estilo Bento equilibrado (24 días = 30 celdas exactas en 5 columnas x 6 filas)
const layoutAdviento = [
    { dia: 7,  estilo: "casilla-crema" },
    { dia: 15, estilo: "casilla-vino" },
    { dia: 1,  estilo: "casilla-roja span-col-2" },
    { dia: 22, estilo: "casilla-crema" },
    { dia: 24, estilo: "casilla-24" }, // Ocupa 2x2 (4 celdas)
    { dia: 4,  estilo: "casilla-crema" },
    { dia: 13, estilo: "casilla-crema span-row-2" }, // Ocupa 1x2 (2 celdas)
    { dia: 9,  estilo: "casilla-roja span-col-2" },  // Ocupa 2x1 (2 celdas)
    { dia: 10, estilo: "casilla-roja" },
    { dia: 20, estilo: "casilla-vino" },
    { dia: 18, estilo: "casilla-crema" },
    { dia: 2,  estilo: "casilla-roja" },
    { dia: 11, estilo: "casilla-crema" },
    { dia: 6,  estilo: "casilla-vino" },
    { dia: 19, estilo: "casilla-roja" },
    { dia: 3,  estilo: "casilla-crema" },
    { dia: 14, estilo: "casilla-roja" },
    { dia: 8,  estilo: "casilla-vino" },
    { dia: 21, estilo: "casilla-crema" },
    { dia: 5,  estilo: "casilla-roja" },
    { dia: 16, estilo: "casilla-crema" },
    { dia: 12, estilo: "casilla-vino" },
    { dia: 23, estilo: "casilla-roja" },
    { dia: 17, estilo: "casilla-crema" }
];

function renderizarCalendarioAdviento() {
    const grid = document.getElementById("grid-adviento");
    if (!grid) return;
    grid.innerHTML = "";

    const hoy = new Date();
    const mesActual = hoy.getMonth() + 1; // Diciembre = 12
    const diaActual = hoy.getDate();

    layoutAdviento.forEach(item => {
        const casilla = document.createElement("div");
        casilla.className = `casilla-adviento ${item.estilo}`;

        // Verificar si el día ya está desbloqueado (solo en diciembre y día <= hoy)
        const desbloqueado = (mesActual === 12 && diaActual >= item.dia);

        if (desbloqueado) {
            casilla.classList.add("casilla-abierta");
        }

        if (item.dia === 24) {
            casilla.innerHTML = `
                <span class="etiqueta-gran-dia">¡¿Qué será?!</span>
                <span class="estado-candado">${desbloqueado ? "🔓" : "🔒"}</span>
                <span class="numero-dia">24</span>
            `;
        } else {
            casilla.innerHTML = `
                <span class="estado-candado">${desbloqueado ? "✨" : "🔒"}</span>
                <span>${item.dia}</span>
            `;
        }

        casilla.addEventListener("click", () => abrirDiaAdviento(item.dia, desbloqueado));
        grid.appendChild(casilla);
    });
}

function abrirDiaAdviento(dia, desbloqueado) {
    const modal = document.getElementById("modal-adviento");
    const titulo = document.getElementById("adviento-modal-titulo");
    const texto = document.getElementById("adviento-modal-texto");
    const img = document.getElementById("adviento-modal-img");

    if (!desbloqueado) {
        titulo.innerText = `🔒 Día ${dia} de Diciembre`;
        texto.innerText = `¡Todavía no es ${dia} de diciembre mi amor! No seas desesperadita ❤️.`;
        img.style.display = "none";
    } else {
        const sorpresa = sorpresasAdviento[dia];
        titulo.innerText = sorpresa.titulo;
        texto.innerText = sorpresa.texto;
        if (sorpresa.img) {
            img.src = sorpresa.img;
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
        lanzarConfettiExplosivo();
    }

    modal.style.display = "flex";
}

function cerrarModalAdviento() {
    document.getElementById("modal-adviento").style.display = "none";
}

function abrirAdviento() {
    renderizarCalendarioAdviento();
    document.getElementById("vista-adviento").classList.remove("ocultar-pantalla");
}

function cerrarAdviento() {
    document.getElementById("vista-adviento").classList.add("ocultar-pantalla");
}

// 2. CONTROL DEL CAMBIO DE PANTALLA TOTAL (CUMPLEAÑOS)
function evaluarPantallaCumpleanios() {
    const hoy = new Date();
    const mesActual = hoy.getMonth() + 1;
    const diaActual = hoy.getDate();

    const pantallaCumple = document.getElementById("pantalla-cumpleanios");
    const pantallaAniversario = document.getElementById("main-wrapper");

    if (mesActual === MES_CUMPLE && diaActual === DIA_CUMPLE) {
        pantallaCumple.classList.remove("ocultar-pantalla");
        pantallaAniversario.classList.add("ocultar-pantalla");
        document.body.style.overflowX = "hidden";

        setTimeout(() => {
            lanzarConfettiExplosivo();
            setTimeout(lanzarConfettiExplosivo, 800);
        }, 500);

        crearLluviaDeFotos();
        iniciarLluviaDeGlobos();
    } else {
        pantallaCumple.classList.add("ocultar-pantalla");
        pantallaAniversario.classList.remove("ocultar-pantalla");
    }
}

function iniciarLluviaDeGlobos() {
    const coloresGlobos = [
        'rgba(255, 105, 180, 0.75)',
        'rgba(255, 182, 193, 0.75)',
        'rgba(255, 218, 185, 0.75)',
        'rgba(224, 187, 228, 0.75)',
        'rgba(255, 253, 171, 0.75)'
    ];

    setInterval(() => {
        if (document.getElementById("pantalla-cumpleanios").classList.contains("ocultar-pantalla")) return;

        const globo = document.createElement("div");
        globo.classList.add("globo-flotante");

        const colorAleatorio = coloresGlobos[Math.floor(Math.random() * coloresGlobos.length)];
        const posicionX = Math.random() * 90 + 5;
        const escala = Math.random() * 0.5 + 0.7;
        const duracion = Math.random() * 5 + 8;

        globo.style.backgroundColor = colorAleatorio;
        globo.style.left = `${posicionX}%`;
        globo.style.transform = `scale(${escala})`;
        globo.style.animationDuration = `${duracion}s`;

        const hilo = document.createElement("div");
        hilo.classList.add("hilo-globo");
        globo.appendChild(hilo);

        document.body.appendChild(globo);
        setTimeout(() => globo.remove(), duracion * 1000);
    }, 1200);
}

function crearLluviaDeFotos() {
    const pantallaCumple = document.getElementById("pantalla-cumpleanios");
    const fotosCumpleanios = [
        { src: 'img/abrazoJaviJuli.jpg', cap: '¡Te amamos mi amor!' },
        { src: 'img/abrazoJMBR.jpg', cap: 'Nada se compara con tus abrazos baby.' },
        { src: 'img/cumple17.jpg', cap: 'Que emocionante es celebrar tu vida mi amor ❤️.' },
        { src: 'img/estampasVR.jpg', cap: '¡Muchas gracias por formar parte de estos momentos tan importantes para mi!' },
        { src: 'img/muertoMascarilla.jpg', cap: 'Eres mi lugar seguro, gracias por dejarme entrar en tu corazón.' },
        { src: 'img/piscina.jpg', cap: 'Haces los días especiales mucho más especiales ❤️.' }
    ];

    setInterval(() => {
        if (pantallaCumple.classList.contains("ocultar-pantalla")) return;

        const fotoAleatoria = fotosCumpleanios[Math.floor(Math.random() * fotosCumpleanios.length)];
        const elementoFoto = document.createElement("div");
        elementoFoto.classList.add("foto-cayendo");
        
        const posicionX = Math.random() * 80 + 5;
        elementoFoto.style.left = `${posicionX}%`;
        const duracion = Math.random() * 4 + 6;
        elementoFoto.style.animationDuration = `${duracion}s`;
        const rotacion = Math.random() * 30 - 15;
        elementoFoto.style.transform = `rotate(${rotacion}deg)`;

        elementoFoto.innerHTML = `<img src="${fotoAleatoria.src}" alt="Foto flotante">`;
        elementoFoto.addEventListener("click", function() {
            const lightbox = document.getElementById("lightbox");
            document.getElementById("img-ampliada").src = fotoAleatoria.src;
            document.getElementById("caption-ampliado").innerText = fotoAleatoria.cap;
            lightbox.style.display = "flex";
        });

        pantallaCumple.appendChild(elementoFoto);
        setTimeout(() => elementoFoto.remove(), duracion * 1000);
    }, 2500); 
}

// 3. CONTADOR EN TIEMPO REAL
function actualizarContador() {
    const ahora = new Date();
    const diferenciaMilisegundos = ahora - fechaInicio;

    const segundosTotales = Math.floor(diferenciaMilisegundos / 1000);
    const minutosTotales = Math.floor(segundosTotales / 60);
    const horasTotales = Math.floor(minutosTotales / 60);

    let años = ahora.getFullYear() - fechaInicio.getFullYear();
    let meses = ahora.getMonth() - fechaInicio.getMonth();
    let dias = ahora.getDate() - fechaInicio.getDate();

    if (dias < 0) {
        meses--;
        const mesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0);
        dias += mesAnterior.getDate();
    }
    if (meses < 0) {
        años--;
        meses += 12;
    }

    const horas = horasTotales % 24;
    const minutos = minutosTotales % 60;
    const segundos = segundosTotales % 60;

    const contadorDiv = document.getElementById("contador");
    if (contadorDiv) {
        contadorDiv.innerHTML = `
            <div class="tiempo-bloque"><span>${años}</span> Años</div>
            <div class="tiempo-bloque"><span>${meses}</span> Meses</div>
            <div class="tiempo-bloque"><span>${dias}</span> Días</div>
            <div class="tiempo-bloque"><span>${horas}</span> Horas</div>
            <div class="tiempo-bloque"><span>${minutos}</span> Min</div>
            <div class="tiempo-bloque"><span>${segundos}</span> Seg</div>
        `;
    }
    return (años * 12) + meses;
}

// 4. LÓGICA MENSUAL
function cargarContenidoMensual(mesesTotales) {
    const contenedor = document.getElementById("contenido-mensual");
    if (!contenedor) return;
    
    switch(mesesTotales) {
        case 12:
            contenedor.innerHTML = `
                <h3>¡Feliz 1 Año Juntos!</h3>
                <p>Es increíble pensar en todo el tiempo que un año significa mi amor, es algo que jamás imaginé vivir con alguien y que ahora no puedo imaginar si no es contigo.</p>
            `;
            break;
        case 13:
            contenedor.innerHTML = `
                <h3>¡Felices 13 meses mi amor! 🥰</h3>
                <p>¡Hola mi amor! Esta vez mi carta es un poco diferente, ya que no es física, pero es la primera que te daré por acá. Mi amor este es nuestro décimo tercer mes como pareja y estoy muy feliz de poder decirlo mi amor. Te amo mucho mi amor, felices 13 meses.</p>
            `;
            break;
        default:
            contenedor.innerHTML = `
                <h3>Un día más a tu lado 💕</h3>
                <p>Cada segundo contigo cuenta de una manera única.</p>
            `;
    }
}

// 5. CARTAS
const misCartas = {
    1: "Hola mi amor, espero te guste mucho esta pequeña página donde podremos poner algunas de las fotos y llevar un contador de cuanto tiempo llevamos siendo pareja. TE AMOS SIXSEVEN MILLONES MÁS.",
    2: "Hola mi amor, hoy la pasé muy bien, fue como dar un gran suspiro luego de unos días llenos de emociones un poco agridulces, extrañaba tanto sentarme contigo a platicar (comer jiji), olvidarnos un poco del mundo y disfrutar de nuestro mundo, el cual poco a poco vamos construyendo y mejorando para volverlo en ese que tanto soñamos. Te amo.",
    3: "Si lees esto mandame un audio rapeando sobre kiki, hachi, alejandrinho y yo. Te amo pequitas."
};

function abrirCarta(numeroCarta) {
    const modal = document.getElementById("modal-carta");
    document.getElementById("texto-carta").innerText = misCartas[numeroCarta];
    modal.style.display = "flex";
}

function cerrarCarta() {
    document.getElementById("modal-carta").style.display = "none";
}

// 6. EVENTOS CUMPLEAÑOS Y LIGHTBOX
function soplarVelas() {
    const fuego = document.getElementById("fuego-vela");
    if (fuego && fuego.style.display !== "none") {
        fuego.style.display = "none";
        for(let i=0; i<3; i++) setTimeout(lanzarConfettiExplosivo, i * 300);
    }
}

function lanzarConfettiExplosivo() {
    if (typeof confetti === 'function') {
        confetti({ particleCount: 180, spread: 100, origin: { y: 0.55 } });
    }
}

function controlarMusica() {
    const audio = document.getElementById("musica-cumple");
    const btn = document.getElementById("btn-musica");
    if (audio && btn) {
        if (audio.paused) {
            audio.play().catch(e => console.log("Interacción requerida primero"));
            btn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Pausar Música</span>';
        } else {
            audio.pause();
            btn.innerHTML = '<i class="fa-solid fa-music"></i> <span>Reproducir Música</span>';
        }
    }
}

function ampliarFoto(elementoPolaroid) {
    const lightbox = document.getElementById("lightbox");
    document.getElementById("img-ampliada").src = elementoPolaroid.querySelector("img").src;
    document.getElementById("caption-ampliado").innerText = elementoPolaroid.querySelector(".caption").innerText;
    lightbox.style.display = "flex";
}

function cerrarLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

window.onclick = function(event) {
    const modalCarta = document.getElementById("modal-carta");
    const modalAdviento = document.getElementById("modal-adviento");
    if (event.target == modalCarta) modalCarta.style.display = "none";
    if (event.target == modalAdviento) modalAdviento.style.display = "none";
}

function actualizarCuentaRegresivaCumple() {
    const ahora = new Date();
    const añoActual = ahora.getFullYear();
    let fechaCumple = new Date(añoActual, 5, 28, 0, 0, 0);

    if (ahora > fechaCumple) fechaCumple.setFullYear(añoActual + 1);

    const diferencia = fechaCumple - ahora;
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    const dEl = document.getElementById('cumple-dias');
    if (dEl) {
        dEl.innerText = dias.toString().padStart(2, '0');
        document.getElementById('cumple-horas').innerText = horas.toString().padStart(2, '0');
        document.getElementById('cumple-min').innerText = minutos.toString().padStart(2, '0');
        document.getElementById('cumple-seg').innerText = segundos.toString().padStart(2, '0');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    evaluarPantallaCumpleanios();
    const mesesCumplidos = actualizarContador();
    cargarContenidoMensual(mesesCumplidos);
    setInterval(actualizarContador, 1000);
    setInterval(actualizarCuentaRegresivaCumple, 1000);
    actualizarCuentaRegresivaCumple();
});
