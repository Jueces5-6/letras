/* =========================================================
   1) CONFIGURACIÓN DE DONACIONES
========================================================= */
const DATOS_DONACION = {
  numeroTarjeta: "9205 0699 9107 1373",
  titular: "Jueces5",
  numeroConfirmacion: "58731619"   // ← CAMBIA ESTO (tu WhatsApp, sin +, sin espacios)
};

/* =========================================================
   2) BASE DE DATOS DE CARPETAS / CONCIERTOS
========================================================= */
const CANCIONES_POR_CONCIERTO = {
  "dia25": {
    titulo: "Concierto 25 de diciembre",
    descripcion: "Concierto de Navidad · 25 dic",
    canciones: [
      {
        titulo: "Alabanzas al Rey",
        autor: "Marcela Gándara",
        letra: `Hoy vengo a ofrecerme postrada ante ti,
mi corazón puede estar ahí.
El cielo se viste de gala,
jamás se ha visto así.

Hoy vengo a ofrecerme postrada ante ti,
mi corazón puede estar ahí.
El cielo se viste de gala,
jamás se ha visto así.

Y en humilde pesebre, ahí en Belén,
ha nacido el Rey.

Alabanzas al Rey,
alabanzas al Rey,
alabanzas al Rey,
al Rey de Israel.

Pastores y magos vinieron a ti,
a rendir adoración.
Ángeles ahora cantan a Dios nueva canción.

Pues al mundo ha llegado el regalo de Dios:
paz y salvación.

Alabanzas al Rey,
alabanzas al Rey,
alabanzas al Rey,
al Rey de Israel.

Alabanzas al Rey,
alabanzas al Rey,
alabanzas al Rey,
al Rey de Israel.
Emmanuel.

Alabanzas al Rey,
alabanzas al Rey,
al Rey de Israel.

Alabanzas al Rey,
alabanzas al Rey,
alabanzas al Rey,
al Rey de Israel.
Emanuel.`
      },
      {
        titulo: "Como Pastores",
        autor: "Siervas",
        letra: `Los pastores vigilaban
que el rebaño estuviera bien,
en la noche estrellada,
la más hermosa de Belén.

Inquietos ellos estaban,
no sabían bien por qué,
y esa noche encontraron
la felicidad y el bien.

Una luz baja del cielo,
ángeles cantan a una voz:

Gloria a Dios en las alturas
y en la tierra paz;
nació el Salvador.

Gloria a Dios en las alturas,
la felicidad que buscas ya llegó,
está en un portal.

Los pastores fueron juntos,
fueron juntos a adorar
a ese Niño pequeñito,
lo querían abrazar.

Corrieron con sus ovejas,
primeros fueron en llegar,
y encontraron a Dios Niño:
en el pesebre envuelto está.

Hoy se cumple su promesa:
nuestro Dios nos vino a salvar.

Gloria a Dios en las alturas
y en la tierra paz;
nació el Salvador.

Gloria a Dios en las alturas,
la felicidad que buscas ya llegó.

Dios ama a los sencillos,
como ellos quiero ser.
Dejarme amar por este Niño,
de su amor quiero cantar.

Gloria a Dios en las alturas
y en la tierra paz;
nació el Salvador.

Gloria a Dios (Gloria a Dios)
en las alturas (en las alturas)
y en la tierra paz,
nació el Salvador (nació el Salvador).

Gloria a Dios (Gloria a Dios)
en las alturas (en las alturas),
la felicidad (la felicidad)
que buscas ya llegó (ya llegó),
está en un portal.`
      },
      {
        titulo: "Para Ser Santo",
        autor: "Jésed",
        letra: `Para ser santo hay que ser feliz,
no hay santidad sin felicidad.
Para ser santo hay que ser feliz primero...

Para ser santo hay que ser sencillo,
no hay santidad sin sencillez.
Para ser santo hay que ser sencillo primero...

Para ser santo hay que estar un poco loco, un poco loco,
un poco loco para ser feliz,
un poco loco para ser sencillo,
un poco loco para estar enamorado y loco por Dios...

Para ser santo hay que dar amor,
no hay santidad si no hay amor.
Para ser santo hay que dar mucho amor primero...

Para ser santo hay que obedecer,
no hay santidad sin obediencia.
Para ser santo hay que obedecer primero...

Para ser santo hay que hacerse como un niño, para ser santo.

Un poco loco para dar amor, un poco loco para obedecer,
un poco loco para estar enamorado y loco por Dios...

Para ser santo hay que orar y cantar,
no hay santidad sin oración.
Para ser santo hay que orar y cantar primero...

Para ser santo hay que trabajar,
no hay santidad si no hay esfuerzo.
Para ser santo hay que trabajar primero...

Para ser santo hay que trabajar y jugar todo a su tiempo,
y darse tiempo para orar y cantar,
y darse tiempo para amar...
y darse tiempo para estar enamorado y loco por Dios...

Un poco loco para dar amor,
un poco loco para ser feliz...
un poco loco para estar enamorado y loco por Dios...

Y loco por Dios...`
      },
      {
        titulo: "Magnificat",
        autor: "Hermana Glenda",
        letra: `Proclama mi alma
la grandeza del Señor,
se alegra mi espíritu
en Dios, mi Salvador.

Porque ha mirado
la humillación de su sierva,
porque ha mirado
mi pequeñez.

Las generaciones me felicitarán,
porque el Poderoso ha hecho obras grandes por mí.
Su nombre es santo y su misericordia
llega a sus fieles de generación en generación.

Proclama mi alma,
proclama mi alma,
proclama mi alma,
proclama mi alma.

Él hace proezas con su brazo,
dispersa a los soberbios de corazón.

Derriba del trono a los poderosos
y enaltece a los humildes.

A los hambrientos
los colma de bienes
y a los ricos los despide vacíos,
los despide vacíos.

Proclama mi alma,
proclama mi alma,
proclama mi alma,
proclama mi alma.

Auxilia a Israel, su siervo,
acordándose de su misericordia,
como lo había prometido a nuestros padres,
en favor de Abraham y su descendencia, por siempre.

Proclama mi alma,
proclama mi alma,
proclama mi alma,
proclama mi alma.`
      },
      {
        titulo: "Estoy Aquí",
        autor: "Villancico",
        letra: `Desde el día en que Gabriel se me anunció,
te he esperado con el corazón en llamas.
Al principio todo fue contradicción,
pero vi la luz, encontré tu luz, mi Jesús.

Ya no siento frío,
ahora ya estás en camino,
muy pronto estarás conmigo.
Te prometo que jamás yo dejaré
que algo te falte,
aunque no entienda el destino.
Siempre encontrarás mi abrigo:
soy tu Madre, siempre voy a estar ahí,
estoy aquí.

Aunque el mundo no te quiera
comprender,
tú has venido a mostrar qué es ser amado.
Desde hoy, por siempre yo te cuidaré,
te acompañaré, allá donde estés, yo estaré.

Y jamás olvides
que serás siempre mi Niño,
que lo tuyo es lo mío,
que el camino que tú vas a recorrer
lo harás conmigo.
Cuando esté todo perdido
y el calor se vuelva frío,
piensa que tu Madre siempre estará ahí,
estoy aquí.

Por fin te puedo abrazar,
hoy mi vida ha comenzado desde cero.
Tus ojos puedo mirar
y ahora entiendo bien qué es la felicidad.
Desde lejos llegarán,
eres mi Niño especial,
te adorarán,
es Navidad.

Oh, es Navidad...
oh, es Navidad...
es Navidad...
es Navidad...

Siempre voy a estar junto a ti,
aquí estoy, siempre estaré.
Encontrarás siempre un lugar seguro en mí,
seré tu hogar, siempre aquí.
Si te caes, te levantaré,
si te pierdes, te guiaré,
aquí siempre podrás volver.
Es Navidad.`
      },
      {
        titulo: "Solo Tú",
        autor: "Lilly Goodman (Villancico)",
        letra: `En un pesebre humilde nació,
despojado de gloria y honor.
Nadie creía que el Rey Salvador
vendría tan humilde, sin valor.

Solo tú, nadie más pudo hacerlo,
tú, sin condiciones, es Navidad,
y hemos venido a adorar.

Hemos traído adoración,
como una ofrenda el corazón,
al Redentor que nos trajo la luz,
Dios con nosotros, Emmanuel.

Solo tú, nadie más pudo hacerlo,
tú, sin condiciones, es Navidad,
y hemos venido a adorar.

A ti, Jesús.

Solo tú, nadie más pudo hacerlo,
tú, sin condiciones, es Navidad,
es Navidad,
y hemos venido a adorar.`
      },
      {
        titulo: "Ven a Mi Casa Esta Navidad",
        autor: "Luis Aguilé (Villancico)",
        letra: `Tú, que estás lejos de tus amigos,
de tu tierra y de tu hogar,
y tienes pena, pena en el alma
porque no dejas de pensar.

Tú, que esta noche no puedes
dejar de recordar,
quiero que sepas que aquí en mi mesa
para ti tengo un lugar.

Por eso y muchas cosas más,
ven a mi casa esta Navidad.
Por eso y muchas cosas más,
ven a mi casa esta Navidad.

Tú, que recuerdas quizá a tu madre
o a un hijo que no está,
quiero que sepas que en esta noche
él te acompañará.

No vayas solo por esas calles,
queriéndote aturdir.
Ven con nosotros y a nuestro lado
intenta sonreír.

Por eso y muchas cosas más,
ven a mi casa esta Navidad.
Por eso y muchas cosas más,
ven a mi casa esta Navidad.

Tú, que has vivido siempre de espaldas,
sin perdonar ningún error,
ahora es momento de reencontrarnos:
ven a mi casa, por favor.

Ahora ya es tiempo de que charlemos,
pues nada se perdió.
En estos días todo se olvida
y nada sucedió.

Por eso y muchas cosas más,
ven a mi casa esta Navidad.
Por eso y muchas cosas más,
ven a mi casa esta Navidad.
Por eso y muchas cosas más,
ven a mi casa esta Navidad.
Por eso y muchas cosas más,
ven a mi casa esta Navidad.`
      },
      {
        titulo: "Cascabeles de Cristal",
        autor: "Villancico",
        letra: `El portal de Belén luce como el sol,
y en la nieve fría ha nacido el Redentor.
Cruza el mar una luz, nace nuestro Dios,
llegan los pastores a entregarle el corazón.

Yo también le doy mi cariño de verdad,
ha nacido el Niño que al mundo salvará.
Ya los reyes van por los bosques a buscar
un camino blanco que conduce a la verdad.

Todo es fe y es amor en la Navidad,
ya van floreciendo los caminos de la paz.
El rosal floreció, todo es un altar,
suenan en el cielo cascabeles de cristal.

Yo también le doy mi cariño de verdad,
ha nacido el Niño que al mundo salvará.
Ya los reyes van por los bosques a buscar
un camino blanco que conduce a la verdad.

Todo es fe y es amor en la Navidad,
ya van floreciendo los caminos de la paz.
Yo también cantaré llena de emoción,
rezan las campanas y repiten mi oración.

Yo también le doy mi cariño de verdad,
ha nacido el Niño que al mundo salvará.
Ya los reyes van por los bosques a buscar
un camino blanco que conduce a la verdad.`
      },
      {
        titulo: "Niño Dios",
        autor: "Athenas Venica",
        letra: `Niño Dios
Que naciste en belén
Hoy te quiero ofrecer
Mi corazón

Niño Dios
Tu pesebre quiero ser
Y aunque digno yo no soy
Te quiero recibir

Y si no encuentras un lugar
Aquí puedes nacer
Te quiero adorar

Ven a nacer en mi Jesús
Como aquella noche
En que el cielo se abrió

Ven a nacer en mi Jesús
Como aquella noche
En que todo cambió

Niño Dios
Hoy te quiero agradecer
Por traer tu salvación
A este pecador

Niño Dios
Tan humilde y eres rey
Tan pequeño y eres Dios
Te quiero recibir

Y si no encuentras un lugar
Aquí puedes nacer
Te quiero adorar

Ven a nacer en mi Jesús
Como aquella noche
En que el cielo se abrió

Ven a nacer en mi Jesús
Como aquella noche
En que todo cambió

Ven a nacer en mi Jesús
Como aquella noche
Que mi vida cambió

Ven niño Dios
Ven salvador
Con tu alegría, tu paz y tu luz
Ven niño Dios
Ven salvador
Con tu consuelo, esperanza y tu amor (x4)

Ven a nacer en mi Jesús
Como aquella noche
En que el cielo se abrió

Ven a nacer en mi Jesús
Como aquella noche
En que todo cambió`
      },
      {
        titulo: "Noche",
        autor: "Hakuna Group Music",
        letra: `Por tu iglesia
Que te espera a oscuras
Por tu pueblo
Que te reza aguardando la aurora
Te rogamos
Te rogamos

Por las naciones paganas
Que tienen sed de ti
Sin saberlo
Ten piedad
Ten piedad

Por los pueblos oprimidos
Por el totalitarismo
Y la opresión de la mentira

Por aquellos perseguidos
Por tu nombre
Que se ocultan para orar
Y aquellos extraídos
De su hogar

Por sus perseguidores
Cegados por el odio
Perdónales, Padre
No saben lo que hacen

Por los que no nos aman
Por los que no sabemos amar
Por los que sufren y agonizan
Y hoy duermen en el hospital

Por los que hoy es su última noche
Cuyos ojos no verán el nuevo día
Ten piedad
Ten piedad

Por todos los que sufren la tentación
Del suicidio
Por los dispuestos
A dejar ganar al mal

Por aquellos cuyas noches
Son interminables
Y a los que en la angustia
Les ha quitado la paz

Kyrie eleison
Kyrie eleison

Kyrie eleison
Kyrie eleison
Kyrie eleison

Por aquellos que trabajan en la prostitución
Y se ven obligados
A vender su amor
Por los que caen en la trampa
Del vicio y las drogas

Por los que hoy duermen en prisión
Por los que hoy esperan su ejecución
Por aquellos
A los que torturan

Por criminales
Por los ladrones
Por los que erran en soledad
Por los que sufren
La indiferencia de los demás

Kyrie eleison
Kyrie eleison

Por la ciudad
Por todos sus habitantes
Que en sus sueños
Solo existas Tú (solo existas Tú)
Por nuestros difuntos
Que aún no han visto tu rostro
Por los alejados entre la multitud

Por los niños que descansan
En el seno de su madre
Por las mujeres
Que van a dar a luz

Para que reine
Tu paz en cada hogar
Por los que quieren
Saciar tu sed de amar

Kyrie eleison
Kyrie eleison

Kyrie eleison
Kyrie eleison
Kyrie eleison

Ten piedad
Ten piedad
Ten piedad

Ten piedad
Ten piedad
Ten piedad

Ten piedad
Ten piedad
Ten piedad

Ten piedad
Señor
Ten piedad`
      },
      {
        titulo: "Hoy es el Día",
        autor: "Athenas Venica",
        letra: `Hoy es el día
Hoy tu me quieres dar
Una nueva vida
Otra oportunidad
Ven a mi casa
Hoy yo te dejo entrar
Te abro de par en par las puertas
En ti puedo confiar

Hoy es el día
Hoy dejo todo atrás
Lo que me aleja
De tu santa voluntad
Ven a mi vida
Dame tu libertad
Te abro de par en par las puertas
En ti puedo confiar

Abre los cielos hoy señor
Queremos ver tu gloria
Y sentir tu amor
Abre los cielos hoy señor
Queremos hoy abrirte nuestro corazón

Hoy es el dia
Hoy dejo todo atrás
Lo que me aleja
(Jamás seré igual)
De tu santa voluntad
Ven a mi vida
(Tu eres fiel)
Dame tu libertad
Te abro de par en par las puertas
En ti puedo confiar

Abre los cielos hoy señor
(Ven a iluminarnos con tu luz)
Queremos ver tu gloria
Y sentir tu amor
(Tu eres rey)
Abre los cielos hoy señor...

(Venga tu reino
Hagase tu voluntad
Como en el cielo te queremos adorar)
X3`
      },
      {
        titulo: "Ha Traído la Esperanza",
        autor: "Verónica Sanfilippo",
        letra: `Desde el cielo ha bajado
La promesa celestial
Es el hijo de María
Que la bendición traerá

A un rey han esperado
Coronado de esplendor
Pero Dios se ha presentado
Pobre, humilde y redentor

Hoy la humanidad celebra
Y los ángeles aclaman
Que el Señor se hizo presente
Ha traído la esperanza

Este niño indefenso
Acostado en el pesebre
Es el salvador del mundo
Que nos da vida perenne

Él nos da la Eucaristía
Alimento celestial
Se ha quedado con nosotros
En un pedazo de pan

No olvidemos que ese niño
Siendo Dios e inmortal
Nos enseña a ser humildes
Y proclamar la verdad

Hoy la humanidad celebra
Y los ángeles aclaman
Que el Señor se hizo presente
Ha traído la esperanza

Este niño indefenso
Acostado en el pesebre
Es el salvador del mundo
Y nos da vida perenne

Hoy la humanidad celebra
Y los ángeles aclaman
Que el Señor se hizo presente
Ha traído la esperanza

Este niño indefenso
Acostado en el pesebre
Es el salvador del mundo
Y nos da vida perenne`
      },
      {
        titulo: "Sencillamente",
        autor: "Hakuna Group Music",
        letra: `Creo, sencillamente
Quiero disfrutar de la serenidad del creer
Desligar el creer del sentir
Creo, mi Dios, y basta

Te creo en tus misterios
Sin entenderlos
Te creo en mí (te creo en mí) y en el pan blanco
En el prójimo y en la creación
Sin verte en ningún lado

Creo, Señor, sencillamente
Porque creer es confiar
Y cómo me gusta creerte sintiendo dudas
Sintiendo dudas
Sintiendo dudas

Digo que eres amor
Escucho que soy tu amado
No siento y qué más da
Te quiero y eso basta

Amo, Señor, sencillamente
Porque amar es entregarse
Y cómo me gusta amarte estando frío
Estando frío
Estando frío

Espero en tu palabra
Vivo en tu promesa
Gozo en ti
Lo que aún me falta

Espero Señor, sencillamente
Porque esperar es descansar
Y cómo me gusta esperarte sintiendo miedo
Sintiendo miedo
Sintiendo miedo

Creo (Señor sencillamente)
Amo (sencillamente)
Espero
Cómo me gusta seguirte sintiendo dudas
Estando frío
Sintiendo miedo

Cómo me gusta
Cómo me gusta
Creerte, amarte y esperarte

Te sigo sencillamente`
      },
      {
        titulo: "Yo no Abandono",
        autor: "Rescate",
        letra:`Cuéntame otra vez la historia
Para que vuelva a mi memoria
Este tiempo bueno donde nunca íbamos a menos
Tanto amor sin freno
Vuelve a ser ese punto fijo
El lugar donde me dirijo
Ese norte cierto donde siempre encuentro
El cielo abierto, y tu amor despierto

Y hoy abrazo tu libertad
Y en tus brazos yo quiero despertar

Al fin yo voy a tu encuentro
Si hoy no salió, de nuevo intento
Ohhh ohhh yo te prefiero
Ohhh ohhh yo no abandono!

Vuelve a ser ese punto fijo
El lugar donde me dirijo
Ese norte cierto donde siempre encuentro
El cielo abierto, y tu amor despierto

Y hoy abrazo tu libertad
Y en tus brazos yo quiero despertar

Al fin yo voy a tu encuentro
Si hoy no salió, de nuevo intento
Ohhh ohhh yo te prefiero
Ohhh ohhh yo no abandono!
No no no no. Yo no abandono!

Cuando el agua hasta el cuello da
Yo no abandono!
Si el camino cuesta arriba está
Yo no abandono!
Si las balas pican cerca igual
Yo no abandono!
Cada vez que algo me sale mal
De nuevo intento

Ohhh ohhh yo te prefiero
Ohhh ohhh de nuevo intento
Ohhh ohhh yo te prefiero
Ohhh ohhh yo no abandono
No, no, no, no. Yo no abandono!
No, no, no, no. Yo no abandono!`
      },
      {
        titulo: "Unos a Otros",
        autor: "Roberto Orellana",
        letra:`No importa de donde vengas
ni la raza ni el color
No importa de donde vengas
ni la raza ni el color

por eso es que hacemos fiesta
de alabanza y adoracion
si amas a Jesucristo
somos su pueblo
somos su voz

En esto sabemos
que somos hermanos
en que nos amamos y
los unos a otros
En esto sabemos
que somos hermanos
en que nos amamos y
los unos a otros

Somos un solo cuerpo
que reflejamos su gran amor

somos un solo cuerpo
que reflejamos su gran amor

cantemos todos unidos
en un solo corazon
que se entere todo el mundo
que Jesucristo es el señor

en esto sabemos
que somos hermanos
en que nos amamos y
los unos a otros
en esto sabemos
que somos hermanos
en que nos amamos y
los unos a otros

si amas a Jesucristo
somos su pueblo
somos su voz`
      },
      {
        titulo: "Popurri",
      },
      {
        titulo: "Feliz Navidad",
        autor: "Villancico",
        letra: `Feliz navidad
Feliz navidad
Feliz navidad
Prospero año y felicidad

A todos quiero desearles siempre,
Felicidades y un gran presente,
Es el momento de que gozemos,
Mucha paz vengan a cantar.

vivan contentos vivan felices,
y en el amor dulces sentimientos,
cantando voy para que me escuchen
vienen tiempos de amor y paz.

Feliz navidad
Feliz navidad
Prospero año y felicidad

A todos quiero desearles siempre,
Felicidades y un gran presente,
Es el momento de que gozemos,
Mucha paz vengan a cantar.

vivan contentos vivan felices,
y en el amor dulces sentimientos,
cantando voy para que me escuchen
vienen tiempos de amor y paz.

Feliz navidad
Feliz navidad
Prospero año y felicidadFeliz navidad
Feliz navidad
Prospero año y felicidad`
      }
    ]
  },
};

/* =========================================================
   3) UTILIDADES
========================================================= */
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
function escaparHTML(texto) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function resaltar(texto, consulta) {
  if (!consulta) return escaparHTML(texto);
  const textoNorm = normalizar(texto);
  const consNorm = normalizar(consulta);
  let resultado = "";
  let i = 0;
  let pos;
  while ((pos = textoNorm.indexOf(consNorm, i)) !== -1) {
    resultado += escaparHTML(texto.slice(i, pos));
    resultado += "<mark>" + escaparHTML(texto.slice(pos, pos + consulta.length)) + "</mark>";
    i = pos + consulta.length;
  }
  resultado += escaparHTML(texto.slice(i));
  return resultado;
}

/* =========================================================
   4) ESTADO Y LECTURA DE LA URL
========================================================= */
const params = new URLSearchParams(window.location.search);
const claveConcierto = params.get("concierto");
const contenido = document.getElementById("contenido");

/* =========================================================
   5) CONTROLES DE TAMAÑO DE LETRA
========================================================= */
const TAMANO_MIN = 0.85;
const TAMANO_MAX = 2.4;
const TAMANO_PASO = 0.12;
const TAMANO_DEFECTO = 1.15;
const CLAVE_STORAGE = "tamanoLetraJueces5";

let tamanoActual = parseFloat(localStorage.getItem(CLAVE_STORAGE)) || TAMANO_DEFECTO;

function aplicarTamano() {
  tamanoActual = Math.min(TAMANO_MAX, Math.max(TAMANO_MIN, tamanoActual));
  document.documentElement.style.setProperty("--tamano-letra", tamanoActual + "rem");
  localStorage.setItem(CLAVE_STORAGE, tamanoActual);
}

/* =========================================================
   5.b) ÚLTIMA CANCIÓN VISTA (para marcarla en la lista)
========================================================= */
const CLAVE_ULTIMA = "ultimaCancionJueces5";

function guardarUltimaCancion(claveConcierto, indice) {
  try {
    localStorage.setItem(CLAVE_ULTIMA, JSON.stringify({ claveConcierto, indice }));
  } catch (e) { /* ignorar */ }
}
function obtenerUltimaCancion() {
  try {
    const raw = localStorage.getItem(CLAVE_ULTIMA);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

/* =========================================================
   6) HTML DE LA SECCIÓN DE DONACIONES
========================================================= */
function htmlDonacion() {
  const { numeroTarjeta, titular, numeroConfirmacion } = DATOS_DONACION;
  const nombreHTML = titular
    ? `<div class="donacion-nombre">Titular: ${escaparHTML(titular)}</div>`
    : "";

  const confirmacionHTML = numeroConfirmacion
    ? `
      <div class="donacion-confirmacion">
        <span>¿Donaste? Avísanos:</span>
        <a class="btn-confirmar" href="https://wa.me/${encodeURIComponent(numeroConfirmacion)}" target="_blank" rel="noopener noreferrer" aria-label="Confirmar donación por WhatsApp">
          💬 Confirmar
        </a>
      </div>`
    : "";

  return `
    <div class="donacion-wrap" id="donacionWrap">
      <div class="donacion-titulo">Apóyanos</div>
      <div class="donacion-card">
        <p>Si deseas donar lo que puedas, puedes transferir a esta tarjeta. ¡Dios te bendiga!</p>
        <div class="tarjeta-numero" id="tarjetaNumero">${escaparHTML(numeroTarjeta)}</div>
        <button class="btn-copiar" id="btnCopiar" aria-label="Copiar número de tarjeta">Copiar número</button>
        ${nombreHTML}
        ${confirmacionHTML}
      </div>
    </div>
  `;
}

function activarBotonCopiar() {
  const btn = document.getElementById("btnCopiar");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const numero = DATOS_DONACION.numeroTarjeta.replace(/\s+/g, "");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(numero);
      } else {
        const ta = document.createElement("textarea");
        ta.value = numero;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      btn.textContent = "✓ Copiado";
      btn.classList.add("copiado");
      setTimeout(() => {
        btn.textContent = "Copiar número";
        btn.classList.remove("copiado");
      }, 1800);
    } catch (err) {
      btn.textContent = "No se pudo copiar";
      setTimeout(() => {
        btn.textContent = "Copiar número";
      }, 1800);
    }
  });
}

/* =========================================================
   7) VISTA PORTADA
========================================================= */
function mostrarPortada() {
  const claves = Object.keys(CANCIONES_POR_CONCIERTO);

  // Ocultar barra de progreso al salir de una letra
  actualizarProgreso(0);
  document.body.classList.remove("leyendo-letra");

  if (claves.length === 0) {
    contenido.innerHTML = `
      <div class="error">
        <p>⚠️ Todavía no hay conciertos cargados.</p>
      </div>
      ${htmlDonacion()}`;
    activarBotonCopiar();
    return;
  }

  let items = "";
  claves.forEach((clave) => {
    const c = CANCIONES_POR_CONCIERTO[clave];
    const numCanciones = c.canciones ? c.canciones.length : 0;
    const meta = c.descripcion
      ? `${c.descripcion} · ${numCanciones} ${numCanciones === 1 ? "canción" : "canciones"}`
      : `${numCanciones} ${numCanciones === 1 ? "canción" : "canciones"}`;
    items += `
      <li>
        <button class="btn-carpeta" data-clave="${escaparHTML(clave)}">
          <span class="carpeta-icono" aria-hidden="true">📁</span>
          <span class="carpeta-info">
            <span class="carpeta-nombre">${escaparHTML(c.titulo)}</span>
            <span class="carpeta-meta">${escaparHTML(meta)}</span>
          </span>
          <span class="flecha">→</span>
        </button>
      </li>`;
  });

  contenido.innerHTML = `
    <div class="portada-titulo" id="tituloPortada">Conciertos</div>
    <ul class="lista-carpetas" id="listaCarpetas">${items}</ul>
    ${htmlDonacion()}
  `;

  document.querySelectorAll(".btn-carpeta").forEach(btn => {
    btn.addEventListener("click", () => {
      const clave = btn.dataset.clave;
      abrirConcierto(clave);
    });
  });

  activarBotonCopiar();
}

/* =========================================================
   8) VISTA CONCIERTO
========================================================= */
function abrirConcierto(clave) {
  if (!clave || !CANCIONES_POR_CONCIERTO[clave]) {
    mostrarPortada();
    return;
  }
  const datos = CANCIONES_POR_CONCIERTO[clave];

  // Detectar la última canción vista de esta carpeta
  const ultima = obtenerUltimaCancion();
  const ultimaEnEstaCarpeta = ultima && ultima.claveConcierto === clave ? ultima.indice : -1;

  contenido.innerHTML = `
    <div class="barra-superior">
      <button class="btn-volver" id="btnVolverPortada">← Conciertos</button>
    </div>

    <div class="concierto-titulo" id="tituloConcierto">${escaparHTML(datos.titulo)}</div>

    <div class="separador-musical" aria-hidden="true">
      <span>♪</span>
    </div>

    <div class="buscador-wrap" id="buscadorWrap">
      <input
        type="search"
        id="buscador"
        placeholder="Buscar canción..."
        autocomplete="off"
        aria-label="Buscar canción"
      />
      <button class="btn-limpiar" id="btnLimpiar" aria-label="Limpiar búsqueda">✕</button>
      <span class="icono-lupa">🔍</span>
    </div>

    <ul class="lista-canciones" id="listaCanciones"></ul>
    <div class="sin-resultados" id="sinResultados" style="display:none;">
      No se encontraron canciones con ese nombre.
    </div>

    ${htmlDonacion()}

    <div class="vista-letra" id="vistaLetra">
      <div class="barra-superior">
        <button class="btn-volver" id="btnVolver">← Volver</button>
        <div class="titulo-y-autor">
          <h2 class="titulo-letra" id="tituloLetra"></h2>
          <p class="autor-letra" id="autorLetra"></p>
        </div>
      </div>
      <div class="controles-letra">
        <span class="etiqueta">Tamaño</span>
        <button id="btnMenos" aria-label="Disminuir letra">A−</button>
        <button id="btnMas" aria-label="Aumentar letra">A+</button>
        <button id="btnReset" aria-label="Restablecer letra">↺</button>
      </div>
      <div class="tarjeta-letra">
        <p class="letra" id="textoLetra"></p>
      </div>
    </div>
  `;

  // Guardar referencia para la vista de letra
  window.__conciertoActual = { clave, datos };

  const listaEl = document.getElementById("listaCanciones");
  const sinResultadosEl = document.getElementById("sinResultados");
  const buscador = document.getElementById("buscador");
  const btnLimpiar = document.getElementById("btnLimpiar");

  function renderizarLista(filtro) {
    const consulta = (filtro || "").trim();
    const consNorm = normalizar(consulta);

    const filtradas = datos.canciones.filter(c => {
      if (!consNorm) return true;
      return normalizar(c.titulo).includes(consNorm);
    });

    if (filtradas.length === 0) {
      listaEl.innerHTML = "";
      sinResultadosEl.style.display = "block";
      return;
    }
    sinResultadosEl.style.display = "none";

    let items = "";
    filtradas.forEach((c) => {
      const idxReal = datos.canciones.indexOf(c);
      const esLeyendo = idxReal === ultimaEnEstaCarpeta;
      items += `
        <li>
          <button class="btn-cancion${esLeyendo ? " leyendo" : ""}" data-indice="${idxReal}">
            <span class="titulo-cancion">
              <span>${resaltar(c.titulo, consulta)}</span>
              ${esLeyendo ? '<span class="etiqueta-leyendo">leyendo</span>' : ""}
            </span>
            <span class="flecha">→</span>
          </button>
        </li>`;
    });
    listaEl.innerHTML = items;

    listaEl.querySelectorAll(".btn-cancion").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.indice, 10);
        abrirCancion(datos.canciones[idx], idx, clave);
      });
    });
  }

  renderizarLista("");

  buscador.addEventListener("input", () => {
    const valor = buscador.value;
    btnLimpiar.classList.toggle("visible", valor.length > 0);
    renderizarLista(valor);
  });

  btnLimpiar.addEventListener("click", () => {
    buscador.value = "";
    btnLimpiar.classList.remove("visible");
    renderizarLista("");
    buscador.focus();
  });

  document.getElementById("btnMas").addEventListener("click", () => {
    tamanoActual += TAMANO_PASO;
    aplicarTamano();
  });
  document.getElementById("btnMenos").addEventListener("click", () => {
    tamanoActual -= TAMANO_PASO;
    aplicarTamano();
  });
  document.getElementById("btnReset").addEventListener("click", () => {
    tamanoActual = TAMANO_DEFECTO;
    aplicarTamano();
  });

  document.getElementById("btnVolver").addEventListener("click", mostrarListaDeNuevo);
  document.getElementById("btnVolverPortada").addEventListener("click", mostrarPortada);

  activarBotonCopiar();
}

/* =========================================================
   9) RENDER: VISTA DE LETRA
========================================================= */
function abrirCancion(cancion, indice, claveConciertoActual) {
  const lista = document.getElementById("listaCanciones");
  const buscadorWrap = document.getElementById("buscadorWrap");
  const tituloConcierto = document.getElementById("tituloConcierto");
  const separador = document.querySelector(".separador-musical");
  const sinResultados = document.getElementById("sinResultados");
  const donacionWrap = document.getElementById("donacionWrap");
  const vista = document.getElementById("vistaLetra");
  const titulo = document.getElementById("tituloLetra");
  const autor = document.getElementById("autorLetra");
  const texto = document.getElementById("textoLetra");

  titulo.textContent = cancion.titulo;
  if (cancion.autor) {
    autor.textContent = cancion.autor;
    autor.style.display = "block";
  } else {
    autor.textContent = "";
    autor.style.display = "none";
  }
  texto.textContent = cancion.letra;

  lista.classList.add("oculta");
  buscadorWrap.classList.add("oculta");
  if (tituloConcierto) tituloConcierto.classList.add("oculta");
  if (separador) separador.classList.add("oculta");
  if (sinResultados) sinResultados.style.display = "none";
  if (donacionWrap) donacionWrap.classList.add("oculta");
  vista.classList.add("activa");

  // Guardar última canción vista
  guardarUltimaCancion(claveConciertoActual, indice);

  // Activar barra de progreso de lectura
  document.body.classList.add("leyendo-letra");
  actualizarProgreso(0);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarListaDeNuevo() {
  const lista = document.getElementById("listaCanciones");
  const buscadorWrap = document.getElementById("buscadorWrap");
  const tituloConcierto = document.getElementById("tituloConcierto");
  const separador = document.querySelector(".separador-musical");
  const donacionWrap = document.getElementById("donacionWrap");
  const vista = document.getElementById("vistaLetra");

  lista.classList.remove("oculta");
  buscadorWrap.classList.remove("oculta");
  if (tituloConcierto) tituloConcierto.classList.remove("oculta");
  if (separador) separador.classList.remove("oculta");
  if (donacionWrap) donacionWrap.classList.remove("oculta");
  vista.classList.remove("activa");

  document.body.classList.remove("leyendo-letra");
  actualizarProgreso(0);

  // Re-renderizar la lista para mostrar la etiqueta "leyendo"
  if (window.__conciertoActual) {
    abrirConcierto(window.__conciertoActual.clave);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* =========================================================
   10) BARRA DE PROGRESO DE LECTURA
========================================================= */
const progresoEl = document.getElementById("progresoLectura");
function actualizarProgreso(pct) {
  if (!progresoEl) return;
  progresoEl.style.width = Math.max(0, Math.min(100, pct)) + "%";
}

function calcularProgreso() {
  if (!document.body.classList.contains("leyendo-letra")) {
    actualizarProgreso(0);
    return;
  }
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const alturaDoc = document.documentElement.scrollHeight - window.innerHeight;
  if (alturaDoc <= 0) {
    actualizarProgreso(0);
    return;
  }
  const pct = (scrollTop / alturaDoc) * 100;
  actualizarProgreso(pct);
}

window.addEventListener("scroll", calcularProgreso, { passive: true });
window.addEventListener("resize", calcularProgreso);

/* =========================================================
   11) BOTÓN VOLVER ARRIBA
========================================================= */
const btnSubir = document.getElementById("btnSubir");
function actualizarBotonSubir() {
  if (!btnSubir) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  if (scrollTop > 300) {
    btnSubir.classList.add("visible");
  } else {
    btnSubir.classList.remove("visible");
  }
}
window.addEventListener("scroll", actualizarBotonSubir, { passive: true });

if (btnSubir) {
  btnSubir.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =========================================================
   12) INICIALIZAR
========================================================= */
aplicarTamano();

if (claveConcierto && CANCIONES_POR_CONCIERTO[claveConcierto]) {
  abrirConcierto(claveConcierto);
} else if (claveConcierto) {
  mostrarPortada();
  const aviso = document.createElement("div");
  aviso.className = "error";
  aviso.style.marginTop = "1rem";
  aviso.innerHTML = `<p>⚠️ No se encontró el concierto "<code>${escaparHTML(claveConcierto)}</code>".</p>`;
  contenido.appendChild(aviso);
} else {
  mostrarPortada();
}

/* =========================================================
   13) COPOS DE NIEVE (siempre visibles)
========================================================= */
function crearCoposDeNieve() {
  const nieve = document.getElementById('nieve');
  if (!nieve) return;

  const copos = 18;
  for (let i = 0; i < copos; i++) {
    const s = document.createElement('span');
    s.textContent = i % 3 === 0 ? '❄' : (i % 3 === 1 ? '✦' : '❅');
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = (10 + Math.random() * 14) + 'px';
    s.style.animationDuration = (8 + Math.random() * 12) + 's';
    s.style.animationDelay = (Math.random() * 8) + 's';
    s.style.opacity = (0.4 + Math.random() * 0.5);
    nieve.appendChild(s);
  }
}

function añadirBannerNavidad() {
  const headerContainer = document.querySelector('header .container');
  if (!headerContainer) return;
  if (headerContainer.querySelector('.banner-navidad')) return;

  const banner = document.createElement('span');
  banner.className = 'banner-navidad';
  banner.textContent = '🎄 Feliz Navidad';
  headerContainer.appendChild(banner);
}

function activarDetallesNavidad() {
  document.body.classList.add('navidad');
  crearCoposDeNieve();
  añadirBannerNavidad();
}

// Activar después de que el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', activarDetallesNavidad);
} else {
  activarDetallesNavidad();
}