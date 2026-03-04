let imagenes = [
    { 
        "url": "img1.jpeg", 
        "nombre": "Mi Lugar Seguro",
        "descripcion": "Cuando el mundo es una tormenta, tú eres mi calma más profunda." 
    },
    { 
        "url": "img3.jpeg", 
        "nombre": "Mi Dulzura",
        "descripcion": "Tú eres mi dulzura en los momentos más amargos (Por cierto, mi café favorito es el de tus ojitos hermosos" 
    },
    { 
        "url": "img8.jpeg", 
        "nombre": "Mi Alegría",
        "descripcion": "Tu hermosa personalidad y tu carisma siempre me sacan una sonrisa" 
    },
    { 
        "url": "img10.jpeg", 
        "nombre": "La Palabra de Dios",
        "descripcion": "Leer la Biblia a tu lado es una sensación extraordinaria. Tú eres mi Proverbios 31:10 ❤️" 
    },
    { 
        "url": "img2.jpeg", 
        "nombre": "La Locura",
        "descripcion": "Como dice la canción: 'De locura casi estamos igual', siempre puedo conectar contigo" 
    },
    { 
        "url": "img7.jpeg", 
        "nombre": "Outfits",
        "descripcion": "Deseo combinar outfits contigo toda la vida, que mi camisa o mi corbata siempre sean del color de tu hermoso vestido" 
    }
];

const carruselInner = document.getElementById('carrusel-inner');
const puntos = document.getElementById('puntos');
const atras = document.getElementById('atras');
const adelante = document.getElementById('adelante');
let actual = 0;

// MODIFICADO: Atributos añadidos para compatibilidad móvil total
function generarMediaHTML(item) {
    const esVideo = item.url.toLowerCase().endsWith('.mp4');
    return esVideo 
        ? `<video class="img-doble" src="${item.url}" autoplay muted loop playsinline webkit-playsinline></video>`
        : `<img class="img-doble" src="${item.url}" alt="${item.nombre}">`;
}

function cargarSlides() {
    let html = "";
    for (let i = 0; i < imagenes.length; i += 2) {
        const item1 = imagenes[i];
        const item2 = imagenes[i + 1];

        html += `
            <div class="slide">
                <div class="media-item">
                    ${generarMediaHTML(item1)}
                    <div class="texto">
                        <h3>${item1.nombre}</h3>
                        <p>${item1.descripcion}</p>
                    </div>
                </div>
                ${item2 ? `
                <div class="media-item">
                    ${generarMediaHTML(item2)}
                    <div class="texto">
                        <h3>${item2.nombre}</h3>
                        <p>${item2.descripcion}</p>
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    }
    carruselInner.innerHTML = html;
}

function mover() {
    const contenedor = document.querySelector('.imagenes-container');
    const anchoActual = contenedor.offsetWidth;
    carruselInner.style.transform = `translateX(${-actual * anchoActual}px)`;
    actualizarPuntos();
}

function actualizarPuntos() {
    puntos.innerHTML = "";
    const totalSlides = Math.ceil(imagenes.length / 2);
    for (let i = 0; i < totalSlides; i++) {
        const punto = document.createElement('p');
        punto.innerHTML = "•";
        if (i === actual) punto.className = "bold";
        puntos.appendChild(punto);
    }
}

window.addEventListener('resize', mover);

atras.addEventListener('click', () => {
    const totalSlides = Math.ceil(imagenes.length / 2);
    actual = (actual > 0) ? actual - 1 : totalSlides - 1;
    mover();
});

adelante.addEventListener('click', () => {
    const totalSlides = Math.ceil(imagenes.length / 2);
    actual = (actual < totalSlides - 1) ? actual + 1 : 0;
    mover();
});

cargarSlides();
actualizarPuntos();

// MODIFICADO: Añadido touchstart para que funcione al tocar la pantalla en móviles
const playAudio = () => {
    const elementoAudio = document.getElementById('musica-fondo');
    
    if (elementoAudio) {
        elementoAudio.play().then(() => {
            console.log("¡Sonando!");
            window.removeEventListener('click', playAudio);
            window.removeEventListener('touchstart', playAudio);
        }).catch(err => console.log("Error: ", err));
    } else {
        console.log("No encontré el ID 'musica-fondo'. Revisa tu HTML.");
    }
};

window.addEventListener('click', playAudio);
window.addEventListener('touchstart', playAudio); // Detecta el primer toque en el celular