/**
 * ESTRUCTURA DE DATOS: Array de objetos
 * Representa la base de datos de los servicios que ofrece la página.
 */
const serviciosData = [
    { id: 1, nombre: "Desarrollo Web", desc: "Sitios modernos y responsivos.", destacado: true },
    { id: 2, nombre: "Soporte Técnico", desc: "Mantenimiento de hardware y redes.", destacado: false },
    { id: 3, nombre: "Consultoría IT", desc: "Optimización de infraestructura digital.", destacado: true }
];

// Referencia al contenedor central donde se renderiza el contenido
const mainContent = document.getElementById("main-content");

/**
 * FUNCIÓN PRINCIPAL: Renderiza el contenido según la sección seleccionada
 * Implementa la estructura SWITCH.
 */
function cargarSeccion(seccion) {
    // Limpiamos el contenedor antes de inyectar el nuevo contenido
    mainContent.innerHTML = ""; 

    switch (seccion) {
        case "inicio":
            renderInicio();
            break;
        case "servicios":
            renderServicios();
            break;
        case "admin":
            renderAdmin();
            break;
        default:
            mainContent.innerHTML = "<h2>404 - Sección no encontrada</h2>";
    }
}

/**
 * RENDER: Sección Inicio
 * Muestra un mensaje de bienvenida simple.
 */
function renderInicio() {
    mainContent.innerHTML = `
        <h2>Bienvenido a nuestra plataforma</h2>
        <p>Usa la barra de navegación para explorar las secciones sin recargar la página.</p>
    `;
}

/**
 * RENDER: Sección Servicios
 * Implementa la estructura FOR y la estructura condicional IF.
 */
function renderServicios() {
    let htmlGeneral = "<h2>Nuestros Servicios</h2><div class='servicios-container'>";

    // Bucle FOR: Recorre el array de servicios para generar las tarjetas de contenido
    for (let i = 0; i < serviciosData.length; i++) {
        const item = serviciosData[i];
        let claseDestacado = "";

        // Estructura IF: Verifica si el servicio es destacado para aplicarle un estilo visual
        if (item.destacado === true) {
            claseDestacado = "destacado";
        }

        htmlGeneral += `
            <div class="card ${claseDestacado}">
                <h3>${item.nombre}</h3>
                <p>${item.desc}</p>
            </div>
        `;
    }

    htmlGeneral += "</div>";
    mainContent.innerHTML = htmlGeneral;
}

/**
 * RENDER: Sección Admin (Simulación de procesos de fondo)
 * Implementa la estructura WHILE para demostrar procesamiento de datos.
 */
function renderAdmin() {
    let htmlAdmin = "<h2>Panel de Administración</h2><p>Simulando carga de logs del sistema:</p><ul class='logs'>";
    
    let contador = 1;
    // Estructura WHILE: Genera líneas de log simuladas mientras el contador sea menor o igual a 3
    while (contador <= 3) {
        htmlAdmin += `<li>[LOG OK] Componente del sistema #${contador} verificado con éxito.</li>`;
        contador++; // Incremento fundamental para evitar bucles infinitos
    }

    htmlAdmin += "</ul>";
    mainContent.innerHTML = htmlAdmin;
}

/**
 * MANEJO DE EVENTOS (Navegación)
 * Escucha los clics en los enlaces del menú para alternar las secciones de forma instantánea.
 */
document.querySelectorAll(".nav-link").forEach(enlace => {
    enlace.addEventListener("click", (evento) => {
        evento.preventDefault(); // Evita que la página intente recargarse o saltar
        const seccionDestino = evento.target.getAttribute("data-target");
        cargarSeccion(seccionDestino);
    });
});

// Inicialización de la app: Al cargar el archivo por primera vez, muestra la sección "inicio"
cargarSeccion("inicio");