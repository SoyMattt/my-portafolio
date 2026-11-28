// Lista completa de videos del proyecto (mismos datos que en index)
const listaVideos = [
    { 
        id: 1, 
        titulo: "🐧 Ubuntu - Fácil de usar", 
        descripcion: "El sistema más popular para principiantes",
        url: "../video 1/video1.html",
        emoji: "🍩",
        actual: true
    },
    { 
        id: 2, 
        titulo: "🔷 Debian - Estable y segura", 
        descripcion: "Base de muchos sistemas Linux",
        url: "../video 2/video2.html",
        emoji: "🔷",
        actual: false
    },
    { 
        id: 3, 
        titulo: "💙 Fedora - Tecnologías recientes", 
        descripcion: "Siempre a la vanguardia",
        url: "../video 3/video3.html",
        emoji: "🎩",
        actual: false
    },
    { 
        id: 4, 
        titulo: "💚 Linux Mint - Amigable", 
        descripcion: "Ideal para ex-usuarios de Windows",
        url: "../video 4/video4.html",
        emoji: "🪴",
        actual: false
    },
    { 
        id: 5, 
        titulo: "🎯 Arch Linux - Personalizable", 
        descripcion: "Control total sobre tu sistema",
        url: "../video 5/video5.html",
        emoji: "🎯",
        actual: false
    },
    { 
        id: 6, 
        titulo: "💜 Manjaro - Sencillo y potente", 
        descripcion: "Basado en Arch Linux",
        url: "../video 6/video6.html",
        emoji: "🌿",
        actual: false
    },
    { 
        id: 7, 
        titulo: "🟢 openSUSE - Versátil", 
        descripcion: "Para usuarios y empresas",
        url: "../video 7/video7.html",
        emoji: "🦎",
        actual: false
    },
    { 
        id: 8, 
        titulo: "🔒 Kali Linux - Seguridad", 
        descripcion: "Pentesting y ciberseguridad",
        url: "../video 8/video8.html",
        emoji: "🔒",
        actual: false
    },
    { 
        id: 9, 
        titulo: "🪟 Zorin OS - Windows friendly", 
        descripcion: "Diseñado para migrantes",
        url: "../video 9/video9.html",
        emoji: "🪟",
        actual: false
    },
    { 
        id: 10, 
        titulo: "✨ Elementary OS - Elegancia", 
        descripcion: "Diseño limpio y moderno",
        url: "../video 10/video10.html",
        emoji: "✨",
        actual: false
    }
];

function renderizarListaReproduccion() {
    const contenedor = document.getElementById("listaVideos");
    if (!contenedor) return;

    contenedor.innerHTML = listaVideos.map(video => `
        <a href="${video.url}" class="item-lista ${video.actual ? 'actual' : ''}">
            <div class="thumbnail-lista">
                ${video.emoji} 🐧
            </div>
            <div class="info-lista">
                <div class="titulo-lista-item">${video.titulo}</div>
                <div class="descripcion-lista-item">${video.descripcion}</div>
            </div>
            <div class="duracion-lista">
                ${video.actual ? '▶ Reproduciendo' : '10:23'}
            </div>
        </a>
    `).join("");
}

// Inicializar cuando el DOM esté listo
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderizarListaReproduccion);
} else {
    renderizarListaReproduccion();
}