/* =========================================================
   1) CONFIGURACIÓN DE DONACIONES
========================================================= */
const DATOS_DONACION = {
  numeroTarjeta: "9205 0699 9107 1373",
  titular: "Jueces5"
};

/* =========================================================
   2) BASE DE DATOS DE CANCIONES POR CONCIERTO
   ---------------------------------------------------------
   Cada canción puede tener:
     titulo: "..."   (obligatorio)
     autor:  "..."   (opcional, se muestra pequeño debajo del título)
     letra:  `...`   (obligatorio)
========================================================= */
const CANCIONES_POR_CONCIERTO = {
  "general": {
    titulo: "Repertorio",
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
        letra:`Por tu iglesia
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
      }
    ]
  }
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
const claveConcierto = params.get("concierto") || "general";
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
   6) HTML DE LA SECCIÓN DE DONACIONES
========================================================= */
function htmlDonacion() {
  const { numeroTarjeta, titular } = DATOS_DONACION;
  const nombreHTML = titular
    ? `<div class="donacion-nombre">Titular: ${escaparHTML(titular)}</div>`
    : "";
  return `
    <div class="donacion-wrap" id="donacionWrap">
      <div class="donacion-titulo">💝 ¿Quieres apoyarnos?</div>
      <div class="donacion-card">
        <p>Si deseas donar lo que puedas, puedes transferir a esta tarjeta. ¡Dios te bendiga!</p>
        <div class="tarjeta-numero" id="tarjetaNumero">${escaparHTML(numeroTarjeta)}</div>
        <button class="btn-copiar" id="btnCopiar" aria-label="Copiar número de tarjeta">📋 Copiar número</button>
        ${nombreHTML}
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
      btn.textContent = "✓ ¡Copiado!";
      btn.classList.add("copiado");
      setTimeout(() => {
        btn.textContent = "📋 Copiar número";
        btn.classList.remove("copiado");
      }, 1800);
    } catch (err) {
      btn.textContent = "No se pudo copiar";
      setTimeout(() => {
        btn.textContent = "📋 Copiar número";
      }, 1800);
    }
  });
}

/* =========================================================
   7) RENDER: LISTA + BUSCADOR + DONACIÓN
========================================================= */
function mostrarLista() {
  if (!claveConcierto || !CANCIONES_POR_CONCIERTO[claveConcierto]) {
    const disponibles = Object.keys(CANCIONES_POR_CONCIERTO)
      .map(k => `<li><code>?concierto=${k}</code> → ${CANCIONES_POR_CONCIERTO[k].titulo}</li>`)
      .join("");
    contenido.innerHTML = `
      <div class="error">
        <p>⚠️ No se encontró el concierto solicitado.</p>
        <p>Conciertos disponibles:</p>
        <ul style="text-align:left; display:inline-block;">${disponibles}</ul>
      </div>`;
    return;
  }

  const datos = CANCIONES_POR_CONCIERTO[claveConcierto];

  contenido.innerHTML = `
    <div class="concierto-titulo" id="tituloConcierto">${datos.titulo}</div>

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
        <span class="etiqueta">Tamaño:</span>
        <button id="btnMenos" aria-label="Disminuir letra">A−</button>
        <button id="btnMas" aria-label="Aumentar letra">A+</button>
        <button id="btnReset" aria-label="Restablecer letra">↺</button>
      </div>
      <div class="tarjeta-letra">
        <p class="letra" id="textoLetra"></p>
      </div>
    </div>
  `;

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
      items += `
        <li>
          <button class="btn-cancion" data-indice="${idxReal}">
            <span>${resaltar(c.titulo, consulta)}</span>
            <span class="flecha">▶</span>
          </button>
        </li>`;
    });
    listaEl.innerHTML = items;

    listaEl.querySelectorAll(".btn-cancion").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.indice, 10);
        abrirCancion(datos.canciones[idx]);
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

  activarBotonCopiar();
}

/* =========================================================
   8) RENDER: VISTA DE LETRA
========================================================= */
function abrirCancion(cancion) {
  const lista = document.getElementById("listaCanciones");
  const buscadorWrap = document.getElementById("buscadorWrap");
  const tituloConcierto = document.getElementById("tituloConcierto");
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
  if (sinResultados) sinResultados.style.display = "none";
  if (donacionWrap) donacionWrap.classList.add("oculta");
  vista.classList.add("activa");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarListaDeNuevo() {
  const lista = document.getElementById("listaCanciones");
  const buscadorWrap = document.getElementById("buscadorWrap");
  const tituloConcierto = document.getElementById("tituloConcierto");
  const donacionWrap = document.getElementById("donacionWrap");
  const vista = document.getElementById("vistaLetra");

  lista.classList.remove("oculta");
  buscadorWrap.classList.remove("oculta");
  if (tituloConcierto) tituloConcierto.classList.remove("oculta");
  if (donacionWrap) donacionWrap.classList.remove("oculta");
  vista.classList.remove("activa");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   9) INICIALIZAR
========================================================= */
aplicarTamano();
mostrarLista();