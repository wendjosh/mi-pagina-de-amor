
// ========================================
// PÁGINA DE AMOR DE JIMMY PARA WENDY ❤️
// ========================================

// ELEMENTOS PRINCIPALES
const botonAmor = document.getElementById("botonAmor");
const mensajeSecreto = document.getElementById("mensajeSecreto");
const fondoCorazones = document.getElementById("fondoCorazones");

// ========================================
// BOTÓN PARA ABRIR LA CARTA
// ========================================

if (botonAmor && mensajeSecreto) {

    botonAmor.addEventListener("click", function () {

        const estaOculto = mensajeSecreto.hidden;

        mensajeSecreto.hidden = !estaOculto;

        if (estaOculto) {
            botonAmor.textContent = "Cerrar mi carta ❤️";

            mensajeSecreto.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            lanzarExplosion(
                window.innerWidth / 2,
                window.innerHeight / 2
            );

        } else {
            botonAmor.textContent =
                "Ábreme, te amo mucho amorcito <3 💗";
        }

    });

}

// ========================================
// CREAR BURBUJAS DE CORAZONES
// ========================================

function crearBurbuja() {

    if (!fondoCorazones) return;

    const burbuja = document.createElement("span");

    burbuja.className = "burbuja";
    burbuja.textContent = "❤️";

    burbuja.style.left = Math.random() * 95 + "vw";

    const tamanio = 25 + Math.random() * 25;
    burbuja.style.width = tamanio + "px";
    burbuja.style.height = tamanio + "px";

    burbuja.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    fondoCorazones.appendChild(burbuja);

    // EXPLOTAR AL HACER CLIC
    burbuja.addEventListener("click", function () {

        const posicion = burbuja.getBoundingClientRect();

        lanzarExplosion(
            posicion.left + posicion.width / 2,
            posicion.top + posicion.height / 2
        );

        burbuja.remove();

    });

    // ELIMINAR DESPUÉS DE LA ANIMACIÓN
    setTimeout(function () {
        burbuja.remove();
    }, 12000);

}

// ========================================
// EFECTO DE EXPLOSIÓN
// ========================================

function lanzarExplosion(x, y) {

    if (!fondoCorazones) return;

    const explosion = document.createElement("span");

    explosion.className = "explosion";
    explosion.textContent = "💖";

    explosion.style.left = x + "px";
    explosion.style.top = y + "px";

    fondoCorazones.appendChild(explosion);

    setTimeout(function () {
        explosion.remove();
    }, 800);

}

// ========================================
// GENERAR CORAZONES AUTOMÁTICAMENTE
// ========================================

setInterval(crearBurbuja, 650);

// CORAZÓN DE BIENVENIDA
crearBurbuja();

