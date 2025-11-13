/* ===========================
   CARGAR MENÚ
=========================== */

async function cargarMenu() {
    const contenedor = document.getElementById("menu-container");
    if (!contenedor) return;

    const estaEnPage = window.location.pathname.includes("/page/");
    const rutaMenu = estaEnPage ? "../menu.html" : "menu.html";

    try {
        const respuesta = await fetch(rutaMenu);
        if (respuesta.ok) {
            contenedor.innerHTML = await respuesta.text();
        }
    } catch (error) {
        console.error("Error cargando menú:", error);
    }
}

/* ===========================
   CARGAR FOOTER
=========================== */

async function cargarFooter() {
    const contenedor = document.getElementById("footer-container");
    if (!contenedor) return;

    const estaEnPage = window.location.pathname.includes("/page/");
    const rutaFooter = estaEnPage ? "../footer.html" : "footer.html";

    try {
        const respuesta = await fetch(rutaFooter);
        if (respuesta.ok) {
            contenedor.innerHTML = await respuesta.text();
        }
    } catch (error) {
        console.error("Error cargando footer:", error);
    }
}

/* ===========================
   INICIALIZACIÓN
=========================== */

document.addEventListener('DOMContentLoaded', function() {
    cargarMenu();
    cargarFooter();
});

/* ===========================
   FORMULARIOS
=========================== */

function guardarProducto(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const cantidad = document.getElementById("cantidad").value;
    
    alert(`Producto guardado:\n\nNombre: ${nombre}\nPrecio: ${precio}\nCantidad: ${cantidad}`);
    
    event.target.reset();
}

function enviarMensaje(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombreC").value;
    const correo = document.getElementById("correoC").value;
    const mensaje = document.getElementById("mensajeC").value;
    
    alert(`Mensaje enviado:\n\nNombre: ${nombre}\nCorreo: ${correo}\nMensaje: ${mensaje}`);
    
    event.target.reset();
}