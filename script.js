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
    titulo: "Repertorio General",
    canciones: [
      {
        titulo: "Alabanzas al Rey",
        autor: "Marcela Gándara",   // ← opcional
        letra: `Hoy vengo a ofrecerme postrada ante ti
Mi corazón puede estar ahí
El cielo se viste de gala
Jamás se ha visto así

Hoy vengo a ofrecerme postrada ante ti
Mi corazón puede estar ahí
El cielo se viste de gala
Jamás se ha visto así

Y en humilde pesebre ahí en Belén
Ha nacido el rey

Alabanzas al rey
Alabanzas al rey
Alabanzas al rey
Al rey de Israel

Pastores y magos vinieron a ti
A rendir adoración
Ángeles ahora cantan a Dios nueva canción

Pues al mundo ha llegado el regalo de Dios
Paz y salvación

Alabanzas al rey
Alabanzas al rey
Alabanzas al rey

Al rey de Israel

Alabanzas al rey
Alabanzas al rey
Alabanzas al rey
Al rey de Israel
Emmanuel

Alabanzas al rey
Alabanzas al rey
Al rey de Israel

Alabanzas al rey
Alabanzas al rey
Alabanzas al rey
Al rey de Israel
Emanuel`
      },
      {
        titulo: "Como Pastores",
        autor: "Siervas",   // ← opcional
        letra:`Los pastores vigilaban
que el rebaño estuviera bien
En la noche estrellada
más hermosa de Belén

Inquietos ellos estaban
no sabían bien porqué
Y esa noche encontraron
la felicidad y el bien

Una luz baja del cielo
Ángeles cantan a una voz

Gloria a Dios
en las alturas
y en la tierra paz
nació el salvador

Gloria a Dios
en las alturas
La felicidad
que buscas ya llegó

está en un portal

Los pastores fueron juntos
Fueron juntos a adorar
al ese niño pequeñito
lo querían abrazar

Corrieron con sus ovejas
Primeros fueron en llegar
y encontraron a Dios niño
en el pesebre envuelto está

Hoy se cumple su promesa:
Nuestro Dios nos vino a salvar

Gloria a Dios
en las alturas
y en la tierra paz
nació el salvador

Gloria a Dios
en las alturas
la felicidad
que buscas ya llegó

Dios ama a los sencillos
como ellos quiero ser
Dejarme amar por este niño
de su amor quiero cantar

Gloria a Dios
en las alturas
y en la tierra paz
nació el salvador

Gloria a Dios (Gloria a Dios)
en las alturas (en las alturas)
Y en la tierra paz
nació el salvador (nació el salvador)
Gloria a Dios (Gloria a Dios)
en las alturas (en las alturas)
La felicidad (la felicidad)
que buscas ya llegó (ya llegó)
está en un portal`
      },
      {
        titulo: "Para Ser Santo",
        autor: "Jésed",   // ← opcional
        letra:`Para ser santo hay que ser feliz
No hay santidad sin felicidad
Para ser santo hay que ser feliz primero...

Para ser santo hay que ser sencillo
No hay santidad sin sencillez
Para ser santo hay que ser sencillo primero...

Para ser santo hay que estar un poco loco, un poco loco
Un poco loco para ser feliz
Un poco loco para ser sencillo
Un poco loco para estar enamorado y loco por Dios...

Para ser santo hay que dar amor
No hay santidad si no hay amor
Para ser santo hay que dar mucho amor primero...

Para ser santo hay que obedecer
No hay santidad sin obediencia
Para ser santo hay que obedecer primero...

Para ser santo hay que hacerse como un niño, para ser santo

Un poco loco para dar amor, un poco loco para obedecer
Un poco loco para estar enamorado y loco por Dios...

Para ser santo hay que orar y cantar
No hay santidad sin oración
Para ser santo hay que orar y cantar primero...

Para ser santo hay que trabajar
No hay santidad si no hay esfuerzo
Para ser santo hay que trabajar primero...

Para ser santo hay que trabajar y jugar todo a su tiempo
Y darse tiempo para orar y cantar
Y darse tiempo para amar...
Y darse tiempo para estar enamorado y loco por Dios...

Un poco loco para dar amor
Un poco loco para ser feliz...
Un poco loco para estar enamorado y loco por Dios...

Y loco por Dios...`
      },
      {
        titulo: "Magnificat",
        autor: "Hermana Glenda",   // ← opcional
        letra:`Proclama mi alma
La grandeza del Señor
Se alegra mi espíritu
En Dios mi salvador

Porque ha mirado
La humillación de su sierva
Porque ha mirado
Mi pequeñez

Las generaciones me felicitarán
Porque el poderoso ha hecho obras grandes por mí
Su nombre santo y su misericordia
Llega a sus fieles de generación en generación

Proclama mi alma
Proclama mi alma
Proclama mi alma
Proclama mi alma

El hace proezas con su brazo
Dispersa a los soberbios de corazón

Derriba del trono a los poderosos
Y enaltece a los humildes

A los hambrientos
Los colma de bienes
Y a los ricos los despide vacíos
Los despide vacíos

Proclama mi alma
Proclama mi alma
Proclama mi alma
Proclama mi alma

Auxilia a Israel, su siervo
Acordándose de su misericordia
Como lo había prometido a nuestros padres
En favor de Abraham y su descendencia, por siempre

Proclama mi alma
Proclama mi alma
Proclama mi alma
Proclama mi alma`
      },
      {
        titulo: "Estoy Aqui",
        autor: "Villancico",   // ← opcional
        letra:`Desde el día en que Gabriel se me anunció, 
te he esperado con el corazón en llamas. 
Al principio todo fue contradicción, 
pero vi la luz, encontré tu luz, mi Jesús.

Ya no siento frío, 
Ahora ya estás en camino,  
muy pronto estarás conmigo, 
te prometo que jamás yo dejaré 
que algo te falte, 
aunque no entienda el destino, 
siempre encontrarás mi abrigo, 
soy tu Madre, siempre voy a estar ahí, 
estoy aquí. 

Aunque el Mundo no te quiera 
comprender, 
Tú has venido a mostrar qué es ser amado, 
Desde hoy por siempre yo te cuidaré, 
Te acompañaré, allá donde estés, yo 
estaré.

Y jamás olvides, 
Que serás siempre mi Niño,  
Que lo tuyo es lo mío, 
Que el camino que Tú vas a recorrer 
Lo harás conmigo,  
Cuando esté todo perdido 
Y el calor se vuelva frío,  
Piensa que tu Madre siempre estará ahí, 
estoy aquí.  

Por fin te puedo abrazar, 
Hoy mi vida ha comenzado desde cero, 
Tus ojos puedo mirar 
Y ahora entiendo bien que es la felicidad. 
Desde lejos llegarán, 
Eres mi Niño especial, 
Te adorarán,  
Es Navidad.

Oh es Navidad… 
Oh es Navidad… 
Es Navidad… 
Es Navidad…

Siempre voy a estar junto a Ti 
Aquí estoy, siempre estaré 
Encontrarás siempre un lugar seguro en mí 
Seré tu hogar siempre aquí 
Si te caes te levantaré 
Si te pierdes te guiaré 
Aquí siempre podrás volver 
Es Navidad`
      },
      {
        titulo: "Solo Tu",
        autor: "Lilly Goodman (Villancico)",   // ← opcional
        letra: `En un pesebre humilde nació
Despojado de gloria y honor
Nadie creia que el rey salvador
Vendria tan humilde sin valor

Solo tú nadie mas pudo hacerlo
Tú, sin condiciones, es navidad
Y hemos venido adorar

Hemos traido adoración
Como una ofrenda el corazón
Al redentor que nos trajo la luz
Dios con nosotros Emmanuel

Solo tú nadie mas pudo hacerlo
Tú, sin condiciones, es navidad
Y hemos venido adorar

A ti Jesús

Solo tú nadie mas pudo hacerlo
Tú, sin condiciones, es navidad
Es navidad
Y hemos venido adorar`
      },
      {
        titulo: "Ven a mi casa esta Navidad",
        autor: "Luis Aguile (Villancico)",   // ← opcional
        letra:`Tu que estas lejos de tus amigos
De tu tierra y de tu hogar
Y tienes pena, pena en el alma
Por que no dejas de pensar

Tu que esta noche... no puedes
Dejar de recordar
Quiero que sepas que aqui en mi mesa
Para ti tengo un lugar.

Por eso y muchas cosas mas
Ven a mi casa esta navidad
Por eso y muchas cosas mas
Ven a mi casa esta navidad

Tu que recuerdas quiza a tu madre
O a un hijo que no esta
Quiero que sepas que en esta noche
El te acompañara

No vallas solo por esas calles
Queriéndote aturdir
Ven con nosotros y a nuestro lado
Intenta sonreir

Por eso y muchas cosas mas
Ven a mi casa esta navidad
Por eso y muchas cosas mas
Ven a mi casa esta navidad

Tu que has vivido siempre de espalda
Sin perdonar ningun error
Ahora es momento de reencontrarnos
Ven a mi casa por favor

Ahora ya es tiempo de que charlemos
Pues nada se perdio
En estos dias todo se olvida
Y nada sucedió.

Por eso y muchas cosas mas
Ven a mi casa esta navidad
Por eso y muchas cosas mas
Ven a mi casa esta navidad
Por eso y muchas cosas mas
Ven a mi casa esta navidad
Por eso y muchas cosas mas
Ven a mi casa esta navidad`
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
        <button class="btn-copiar" id="btnCopiar">📋 Copiar número</button>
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