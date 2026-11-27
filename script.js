// CAMBIAR DE PANTALLA

function mostrarCategorias() {

    // Ocultar bienvenida
    document.getElementById("bienvenida").style.display = "none";

    // Ocultar información
    document.getElementById("informacion").style.display = "none";

    // Mostrar categorías
    document.getElementById("categorias").style.display = "block";

    // Mostrar logros
    document.querySelector(".seccion-logros").style.display = "block";
}
// MOSTRAR INFORMACIÓN DE LA NOVELA

function mostrarInformacion() {

    // Ocultar bienvenida
    document.getElementById("bienvenida").style.display = "none";

    // Ocultar categorías
    document.getElementById("categorias").style.display = "none";

    // Ocultar logros
    document.querySelector(".seccion-logros").style.display = "none";

    // Mostrar información
    document.getElementById("informacion").style.display = "block";
}
// VOLVER A LA BIENVENIDA

function volverBienvenida() {

    // Mostrar bienvenida
    document.getElementById("bienvenida").style.display = "block";

    // Ocultar información
    document.getElementById("informacion").style.display = "none";

    // Ocultar categorías
    document.getElementById("categorias").style.display = "none";

    // Ocultar logros
    document.querySelector(".seccion-logros").style.display = "none";
}
// REGISTRAR JUGADOR

function registrarJugador() {

    let nombre = document.getElementById("entradaNombre").value.trim();

    if (nombre === "") {
        document.getElementById("errorNombre").textContent =
            "Por favor, escribe tu nombre.";

        return;
    }

    localStorage.setItem("nombreJugador", nombre);

    document.getElementById("nombreJugador").textContent = nombre;

    document.getElementById("registro").style.display = "none";

}
// CARGAR PROGRESO GUARDADO

function cargarProgreso() {

    let nombre = localStorage.getItem("nombreJugador");
    let puntos = localStorage.getItem("puntos") || 0;
    let nivel = localStorage.getItem("nivel") || 1;
    let racha = localStorage.getItem("racha") || 0;

    if (nombre) {
        document.getElementById("nombreJugador").textContent = nombre;
        document.getElementById("registro").style.display = "none";
    }

    document.getElementById("puntos").textContent = puntos + " XP";
    document.getElementById("nivel").textContent = nivel;
    document.getElementById("racha").textContent = racha;
    actualizarExperiencia(); actualizarRachaDiaria();
}

// Ejecutar al abrir la página
cargarProgreso();
cargarLogros();
// SUMAR Y GUARDAR PUNTOS XP

function sumarPuntos(cantidad) {

    let puntos = Number(localStorage.getItem("puntos")) || 0;

    puntos += cantidad;

    localStorage.setItem("puntos", puntos);

    document.getElementById("puntos").textContent = puntos + " XP";

    let nuevoNivel = Math.floor(puntos / 100) + 1;

    localStorage.setItem("nivel", nuevoNivel);

    document.getElementById("nivel").textContent = nuevoNivel;
    actualizarExperiencia();
    if (nuevoNivel >= 5) {
    desbloquearLogro("logroExperto");
}
}
// MOSTRAR CAMPO PARA CAMBIAR NOMBRE

function cambiarNombre() {
    document.getElementById("editarNombre").style.display = "block";

    document.getElementById("nuevoNombre").value =
        document.getElementById("nombreJugador").textContent;
}

// GUARDAR NUEVO NOMBRE

function guardarNuevoNombre() {

    let nombre = document.getElementById("nuevoNombre").value.trim();

    if (nombre === "") {
        alert("Escribe un nombre válido.");
        return;
    }

    localStorage.setItem("nombreJugador", nombre);

    document.getElementById("nombreJugador").textContent = nombre;

    document.getElementById("editarNombre").style.display = "none";
}
// PREGUNTAS DE GRAMÁTICA Y ORTOGRAFÍA


const preguntas = [
    {
        pregunta: "¿Quiénes son los fundadores de Macondo?",
        opciones: [
            "Aureliano y Amaranta",
            "José Arcadio Buendía y Úrsula Iguarán",
            "Melquíades y Pilar Ternera",
            "Arcadio y Rebeca"
        ],
        respuesta: 1,
        explicacion: "José Arcadio Buendía y Úrsula Iguarán son los fundadores de Macondo."
    },
    {
        pregunta: "¿Quién es conocido por fabricar pescaditos de oro?",
        opciones: [
            "José Arcadio Segundo",
            "Aureliano José",
            "El coronel Aureliano Buendía",
            "José Arcadio"
        ],
        respuesta: 2,
        explicacion: "El coronel Aureliano Buendía fabrica pequeños pescaditos de oro."
    },
    {
        pregunta: "¿Quién es el gitano que lleva inventos y conocimientos a Macondo?",
        opciones: [
            "Melquíades",
            "Pietro Crespi",
            "Mauricio Babilonia",
            "Gerineldo Márquez"
        ],
        respuesta: 0,
        explicacion: "Melquíades es el gitano que visita Macondo y lleva distintos inventos."
    },
    {
        pregunta: "¿Qué parentesco tiene Amaranta con Aureliano Buendía?",
        opciones: [
            "Es su madre",
            "Es su hermana",
            "Es su esposa",
            "Es su hija"
        ],
        respuesta: 1,
        explicacion: "Amaranta y Aureliano Buendía son hermanos, hijos de José Arcadio Buendía y Úrsula."
    },
    {
        pregunta: "¿Qué personaje representa la perseverancia y la fortaleza dentro de la familia Buendía?",
        opciones: [
            "Pietro Crespi",
            "Melquíades",
            "Úrsula Iguarán",
            "Mauricio Babilonia"
        ],
        respuesta: 2,
        explicacion: "Úrsula es una figura fundamental de la familia y destaca por su fortaleza y perseverancia."
    }
];
const preguntasComprension = [
    {
        pregunta: "¿En qué lugar se desarrolla principalmente la historia?",
        opciones: [
            "Bogotá",
            "Macondo",
            "Lima",
            "Buenos Aires"
        ],
        respuesta: 1,
        explicacion: "Macondo es el pueblo ficticio donde se desarrolla gran parte de la historia."
    },
    {
        pregunta: "¿Por qué José Arcadio Buendía y Úrsula deciden abandonar su antiguo hogar?",
        opciones: [
            "Por buscar riquezas",
            "Por una disputa familiar y el temor a una profecía",
            "Por una guerra",
            "Por una invitación de Melquíades"
        ],
        respuesta: 1,
        explicacion: "La decisión está relacionada con el conflicto que surge después de la muerte de Prudencio Aguilar y el temor de Úrsula a tener descendencia con cola de cerdo."
    },
    {
        pregunta: "¿Qué fenómeno afecta a Macondo y provoca el olvido de sus habitantes?",
        opciones: [
            "Una epidemia de insomnio",
            "Una inundación",
            "Una guerra civil",
            "Una sequía"
        ],
        respuesta: 0,
        explicacion: "La peste del insomnio provoca que los habitantes pierdan la capacidad de dormir y posteriormente comiencen a olvidar."
    },
    {
        pregunta: "¿Qué representan los pergaminos de Melquíades dentro de la historia?",
        opciones: [
            "Un mapa de Colombia",
            "Una lista de comerciantes",
            "Los acontecimientos y el destino de la familia Buendía",
            "Un libro de recetas"
        ],
        respuesta: 2,
        explicacion: "Los pergaminos contienen la historia de la familia Buendía y revelan su destino."
    },
    {
        pregunta: "¿Qué sucede finalmente con Macondo?",
        opciones: [
            "Se convierte en una gran ciudad",
            "Es abandonado por sus habitantes",
            "Desaparece por completo",
            "Es reconstruido por los Buendía"
        ],
        respuesta: 2,
        explicacion: "Al cumplirse la profecía de los pergaminos, Macondo desaparece y termina la historia de la familia Buendía."
    }
];
const preguntasLiteratura = [
    {
        pregunta: "¿Quién es el autor de Cien años de soledad?",
        opciones: [
            "Mario Vargas Llosa",
            "Gabriel García Márquez",
            "Julio Ramón Ribeyro",
            "José María Arguedas"
        ],
        respuesta: 1,
        explicacion: "Gabriel García Márquez, escritor colombiano, publicó Cien años de soledad en 1967."
    },
    {
        pregunta: "¿A qué movimiento literario se relaciona principalmente esta novela?",
        opciones: [
            "Realismo mágico",
            "Romanticismo",
            "Naturalismo",
            "Neoclasicismo"
        ],
        respuesta: 0,
        explicacion: "La novela es una de las obras más representativas del realismo mágico."
    },
    {
        pregunta: "¿Cuál es uno de los temas centrales de la novela?",
        opciones: [
            "La tecnología moderna",
            "La vida en las grandes ciudades",
            "La soledad y el paso del tiempo",
            "La exploración espacial"
        ],
        respuesta: 2,
        explicacion: "La soledad, la memoria, el tiempo y el destino son temas fundamentales de la obra."
    },
    {
        pregunta: "¿En qué año se publicó la primera edición de la novela?",
        opciones: [
            "1950",
            "1967",
            "1975",
            "1982"
        ],
        respuesta: 1,
        explicacion: "Cien años de soledad fue publicada en Buenos Aires en 1967."
    },
    {
        pregunta: "¿Qué caracteriza al realismo mágico presente en la obra?",
        opciones: [
            "La ausencia de elementos fantásticos",
            "La narración exclusivamente histórica",
            "La combinación de elementos fantásticos y cotidianos",
            "El uso exclusivo de personajes mitológicos"
        ],
        respuesta: 2,
        explicacion: "El realismo mágico integra sucesos extraordinarios en un mundo narrado como parte de la vida cotidiana."
    }
];
const preguntasOral = [
    {
        pregunta: "Si tuvieras que presentar la novela, ¿qué información deberías mencionar primero?",
        opciones: [
            "El precio del libro",
            "El autor y el título de la obra",
            "La cantidad de páginas únicamente",
            "Tu personaje favorito sin contexto"
        ],
        respuesta: 1,
        explicacion: "Una presentación literaria debe comenzar identificando al autor y la obra."
    },
    {
        pregunta: "¿Qué argumento podrías utilizar para explicar la importancia de Úrsula Iguarán?",
        opciones: [
            "Es la fundadora de una escuela",
            "Es una figura que mantiene unida a la familia durante generaciones",
            "Es la autora de los pergaminos",
            "Es la primera habitante de Colombia"
        ],
        respuesta: 1,
        explicacion: "Úrsula representa la fortaleza y continuidad de la familia Buendía."
    },
    {
        pregunta: "¿Qué debemos hacer al expresar nuestra opinión sobre la novela?",
        opciones: [
            "Dar argumentos que expliquen nuestra opinión",
            "Repetir lo que dicen los demás",
            "Evitar mencionar ejemplos",
            "Cambiar de tema"
        ],
        respuesta: 0,
        explicacion: "Una opinión bien fundamentada necesita argumentos y ejemplos de la obra."
    },
    {
        pregunta: "Durante una exposición sobre Macondo, ¿qué recurso ayudaría a explicar mejor el lugar?",
        opciones: [
            "Hablar sin organización",
            "Evitar describirlo",
            "Utilizar una descripción clara y ejemplos de la novela",
            "Leer información sin comprenderla"
        ],
        respuesta: 2,
        explicacion: "Las descripciones y los ejemplos permiten que el público comprenda mejor el escenario."
    },
    {
        pregunta: "¿Cuál sería una buena conclusión para una exposición sobre la novela?",
        opciones: [
            "Terminar sin resumir las ideas",
            "Repetir únicamente el título",
            "Cambiar a otro tema",
            "Destacar sus temas y la importancia de su mensaje"
        ],
        respuesta: 3,
        explicacion: "Una conclusión debe recuperar las ideas principales y destacar el significado de la obra."
    }
];
// VARIABLES DEL QUIZ

let preguntaActual = 0;
let respuestasCorrectas = 0;
let preguntasActivas = preguntas;
let categoriaActiva = "gramatica";
const contenidoQuizOriginal =
    document.getElementById("pantallaQuiz").innerHTML;
let respuestaSeleccionada = false;
// INICIAR CUESTIONARIO

function iniciarQuiz() {
    document.getElementById("pantallaQuiz").innerHTML =
    contenidoQuizOriginal;
    catergoriaActiva = "gramatica";

    preguntaActual = 0;
    respuestasCorrectas = 0;

    document.getElementById("categorias").style.display = "none";
    document.querySelector(".seccion-logros").style.display = "none";
    document.getElementById("pantallaQuiz").style.display = "block";

    mostrarPregunta();
}
function iniciarComprension() {
    document.getElementById("pantallaQuiz").innerHTML =
    contenidoQuizOriginal;
    categoriaActiva = "comprension";

    preguntaActual = 0;
    respuestasCorrectas = 0;

    preguntasActivas = preguntasComprension;

    document.getElementById("categorias").style.display = "none";
    document.querySelector(".seccion-logros").style.display = "none";
    document.getElementById("pantallaQuiz").style.display = "block";

    mostrarPregunta();

}
function iniciarLiteratura() {
    document.getElementById("pantallaQuiz").innerHTML =
    contenidoQuizOriginal;

    categoriaActiva = "literatura";

    preguntaActual = 0;
    respuestasCorrectas = 0;

    preguntasActivas = preguntasLiteratura;

    document.getElementById("categorias").style.display = "none";
    document.querySelector(".seccion-logros").style.display = "none";
    document.getElementById("pantallaQuiz").style.display = "block";

    mostrarPregunta();

}
function iniciarOral() {

    document.getElementById("pantallaQuiz").innerHTML =
        contenidoQuizOriginal;

    categoriaActiva = "oral";
    preguntaActual = 0;
    respuestasCorrectas = 0;
    preguntasActivas = preguntasOral;

    document.getElementById("categorias").style.display = "none";
    document.querySelector(".seccion-logros").style.display = "none";
    document.getElementById("pantallaQuiz").style.display = "block";

    mostrarPregunta();
}
// MOSTRAR PREGUNTA

function mostrarPregunta() {
    document.getElementById("puntosQuiz").textContent =
    (localStorage.getItem("puntos") || 0) + " XP";

document.getElementById("rachaQuiz").textContent =
    localStorage.getItem("racha") || 0;

    respuestaSeleccionada = false;

    let pregunta = preguntasActivas[preguntaActual];

    document.getElementById("contadorPregunta").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntasActivas.length}`;

    document.getElementById("textoPregunta").textContent =
        pregunta.pregunta;

    document.getElementById("progresoQuiz").style.width =
        ((preguntaActual + 1) / preguntasActivas.length * 100) + "%";

    document.getElementById("resultadoRespuesta").textContent = "";

    document.getElementById("btnSiguiente").style.display = "none";

    let contenedor = document.getElementById("opcionesPregunta");

    contenedor.innerHTML = "";

    pregunta.opciones.forEach((opcion, indice) => {

        let boton = document.createElement("button");

        boton.textContent = opcion;

        boton.onclick = function() {
            comprobarRespuesta(indice);
        };

        contenedor.appendChild(boton);

    });
}

// COMPROBAR RESPUESTA

function comprobarRespuesta(indice) {

    if (respuestaSeleccionada) return;

    respuestaSeleccionada = true;

    let pregunta = preguntasActivas[preguntaActual];

    let botones = document.getElementById("opcionesPregunta").children;

    if (indice === pregunta.respuesta) {

        respuestasCorrectas++;
        registrarRespuestaCorrecta();

        botones[indice].style.background = "#168B62";

        document.getElementById("resultadoRespuesta").textContent =
            "¡Correcto! 🎉 " + pregunta.explicacion;

    } else {

        botones[indice].style.background = "#C94352";
        localStorage.setItem("racha", 0);

document.getElementById("racha").textContent = 0;

document.getElementById("rachaQuiz").textContent = 0;

        botones[pregunta.respuesta].style.background = "#168B62";

        document.getElementById("resultadoRespuesta").textContent =
            "¡No te preocupes! " + pregunta.explicacion;

    }

    document.getElementById("btnSiguiente").style.display = "block";
}
// SIGUIENTE PREGUNTA
function siguientePregunta() {

    preguntaActual++;

    if (preguntaActual < preguntasActivas.length) {

        mostrarPregunta();

    } else {

        finalizarQuiz();

    }
}
// ACTUALIZAR CONTADORES DE RECOMPENSA

function actualizarContadores() {

    const categorias = {
        gramatica: "tiempoGramatica",
        comprension: "tiempoComprension",
        literatura: "tiempoLiteratura",
        oral: "tiempoOral"
    };

    const espera = 4 * 60 * 60 * 1000;
    const ahora = Date.now();

    for (let categoria in categorias) {

        const ultima = Number(
            localStorage.getItem("ultimaRecompensa_" + categoria)
        ) || 0;

        const elemento = document.getElementById(categorias[categoria]);

        if (!elemento) continue;

        const restante = espera - (ahora - ultima);

        if (ultima === 0 || restante <= 0) {

            elemento.textContent = "Disponible";

        } else {

            const horas = Math.floor(restante / (1000 * 60 * 60));

            const minutos = Math.floor(
                (restante % (1000 * 60 * 60)) / (1000 * 60)
            );
            const segundos = Math.floor((restante % 60000) / 1000);

            elemento.textContent = `${horas} h ${minutos} min ${segundos} s`;

        }
    }
}
// FINALIZAR CUESTIONARIO

function finalizarQuiz() {

    const completadas = JSON.parse(
        localStorage.getItem("categoriasCompletadas") || "[]"
    );

    let puntosGanados = 0;
    let mensaje = "";
    let calificacion = "";
    let descripcion = "";
    
    if (respuestasCorrectas === 5) {
    calificacion = "🏆 Excelente";
    descripcion = "¡Dominio perfecto del tema!";
} else if (respuestasCorrectas === 4) {
    calificacion = "⭐ Muy bien";
    descripcion = "¡Tienes un gran dominio del tema!";
} else if (respuestasCorrectas === 3) {
    calificacion = "👍 Bien";
    descripcion = "Vas por buen camino. ¡Sigue practicando!";
} else if (respuestasCorrectas === 2) {
    calificacion = "📘 En proceso";
    descripcion = "Puedes mejorar repasando el tema.";
} else {
    calificacion = "💪 Sigue practicando";
    descripcion = "No te rindas, cada intento es aprendizaje.";
}

const claveRecompensa = "ultimaRecompensa_" + categoriaActiva;

const ahora = Date.now();

const ultimaRecompensa =
    Number(localStorage.getItem(claveRecompensa)) || 0;

const espera = 4 * 60 * 60 * 1000;

if (ahora - ultimaRecompensa >= espera) {

    puntosGanados = respuestasCorrectas * 10;

    if (puntosGanados > 0) {

        sumarPuntos(puntosGanados);

        localStorage.setItem(claveRecompensa, ahora);

        mensaje = `¡Has ganado ${puntosGanados} XP! 🎉`;

    } else {

        mensaje = "¡Sigue practicando! Esta vez no ganaste XP.";
    }

} else {

    const restante = espera - (ahora - ultimaRecompensa);

    const horas = Math.floor(restante / (1000 * 60 * 60));

    const minutos = Math.ceil((restante % (1000 * 60 * 60)) / (1000 * 60));

    mensaje = `Podrás ganar XP nuevamente en ${horas} h y ${minutos} min. ⏳`;
}

if (!completadas.includes(categoriaActiva)) {

    completadas.push(categoriaActiva);

    localStorage.setItem(
        "categoriasCompletadas",
        JSON.stringify(completadas)
    );
}

    document.getElementById("pantallaQuiz").innerHTML = `

        <div class="pregunta-caja resultado-final">

            <h1>¡Desafío completado! 🏆</h1>

          <h2>${respuestasCorrectas} / ${preguntasActivas.length}</h2>
<p>Respuestas correctas</p>

<h2>${calificacion}</h2>
<p>${descripcion}</p>

<p>${mensaje}</p>

            <button onclick="volverCategorias()">
                Volver a categorías
            </button>

        </div>

    `;
}

// VOLVER A CATEGORÍAS

function volverCategorias() {

    document.getElementById("pantallaQuiz").style.display = "none";

    document.getElementById("categorias").style.display = "block";

    document.querySelector(".seccion-logros").style.display = "block";

    cargarLogros();

}

// ACTUALIZAR BARRA DE EXPERIENCIA

function actualizarExperiencia() {

    let puntos = Number(localStorage.getItem("puntos")) || 0;

    let progreso = puntos % 100;

    document.getElementById("textoXP").textContent =
        progreso + " / 100 XP";

    document.getElementById("rellenoXP").style.width =
        progreso + "%";
}
// SISTEMA DE RACHA DIARIA

function actualizarRachaDiaria() {

    let hoy = new Date().toLocaleDateString("en-CA");

    let fechaGuardada = localStorage.getItem("fechaRacha");

    let racha = Number(localStorage.getItem("racha")) || 0;

    if (fechaGuardada !== hoy) {

        racha = 0;

        localStorage.setItem("racha", racha);
        localStorage.setItem("fechaRacha", hoy);
    }

    document.getElementById("racha").textContent = racha;
}

// REGISTRAR RESPUESTA CORRECTA
function registrarRespuestaCorrecta() {

    actualizarRachaDiaria();

    let racha = Number(localStorage.getItem("racha")) || 0;

    racha++;

    localStorage.setItem("racha", racha);

    document.getElementById("racha").textContent = racha;
    document.getElementById("rachaQuiz").textContent = racha;

    // DESBLOQUEAR LOGRO IMPARABLE
    if (racha >= 5) {
        desbloquearLogro("logroRacha");
    }
}
function desbloquearLogro(id) {
    const logro = document.getElementById(id);

    if (logro) {
        logro.classList.add("desbloqueado");
        logro.querySelector(".estado-logro").textContent = "¡Desbloqueado!";

        let logros = JSON.parse(localStorage.getItem("logros")) || [];

        if (!logros.includes(id)) {
            logros.push(id);
            localStorage.setItem("logros", JSON.stringify(logros));
        }
    }
}
function cargarLogros() {
    let logros = JSON.parse(localStorage.getItem("logros")) || [];

    logros.forEach(id => {
        const logro = document.getElementById(id);

        if (logro) {
            logro.classList.add("desbloqueado");
            logro.querySelector(".estado-logro").textContent = "¡Desbloqueado!";
        }
    });
}
cargarProgreso();
cargarLogros();
actualizarContadores();

setInterval(actualizarContadores, 1000);