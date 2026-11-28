// Lista de 10 videos con los sistemas operativos que proporcionaste
const videos = [
    { 
        id: 1, 
        titulo: "🐧 Ubuntu - Fácil de usar y muy popular", 
        descripcion: "El sistema operativo Linux más popular para principiantes",
        url: "video 1/video1.html",
        portada: {
            emoji: "🍩🐧",
            texto: "UBUNTU",
            bg: "linear-gradient(135deg, #e95420, #6e2c00)"
        }
    },
    { 
        id: 2, 
        titulo: "🔷 Debian - Estable y segura", 
        descripcion: "Base de muchos sistemas, conocida por su estabilidad",
        url: "video 2/video2.html",
        portada: {
            emoji: "🔷🐧",
            texto: "DEBIAN",
            bg: "linear-gradient(135deg, #c41e3a, #6e0f1f)"
        }
    },
    { 
        id: 3, 
        titulo: "💙 Fedora - Utiliza tecnologías recientes", 
        descripcion: "Siempre a la vanguardia con software actualizado",
        url: "video 3/video3.html",
        portada: {
            emoji: "🎩🐧",
            texto: "FEDORA",
            bg: "linear-gradient(135deg, #294172, #0f1f3a)"
        }
    },
    { 
        id: 4, 
        titulo: "💚 Linux Mint - Amigable para principiantes", 
        descripcion: "Ideal para quienes vienen de Windows",
        url: "video 4/video4.html",
        portada: {
            emoji: "🪴🐧",
            texto: "LINUX MINT",
            bg: "linear-gradient(135deg, #87cf3e, #3a5c1a)"
        }
    },
    { 
        id: 5, 
        titulo: "🎯 Arch Linux - Muy personalizable", 
        descripcion: "Control total sobre tu sistema",
        url: "video 5/video5.html",
        portada: {
            emoji: "🎯🐧",
            texto: "ARCH LINUX",
            bg: "linear-gradient(135deg, #1793d1, #0a4a6e)"
        }
    },
    { 
        id: 6, 
        titulo: "💜 Manjaro - Basado en Arch, más sencillo", 
        descripcion: "La potencia de Arch con facilidad de uso",
        url: "video 6/video6.html",
        portada: {
            emoji: "🌿🐧",
            texto: "MANJARO",
            bg: "linear-gradient(135deg, #35bf5c, #1a5c2e)"
        }
    },
    { 
        id: 7, 
        titulo: "🟢 openSUSE - Orientado a usuarios y empresas", 
        descripcion: "Versátil, con herramientas como YaST",
        url: "video 7/video7.html",
        portada: {
            emoji: "🦎🐧",
            texto: "OPENSUSE",
            bg: "linear-gradient(135deg, #73ba25, #2e5c0a)"
        }
    },
    { 
        id: 8, 
        titulo: "🔒 Kali Linux - Especializado en seguridad", 
        descripcion: "Herramientas de pentesting y ciberseguridad",
        url: "video 8/video8.html",
        portada: {
            emoji: "🔒🐧",
            texto: "KALI LINUX",
            bg: "linear-gradient(135deg, #2c2c2c, #111111)"
        }
    },
    { 
        id: 9, 
        titulo: "🪟 Zorin OS - Diseñado para quienes vienen de Windows", 
        descripcion: "Interfaz familiar para ex-usuarios de Windows",
        url: "video 9/video9.html",
        portada: {
            emoji: "🪟🐧",
            texto: "ZORIN OS",
            bg: "linear-gradient(135deg, #0f4c81, #061f33)"
        }
    },
    { 
        id: 10, 
        titulo: "✨ Elementary OS - Destaca por su diseño elegante", 
        descripcion: "Estética limpia y moderna estilo macOS",
        url: "video 10/video10.html",
        portada: {
            emoji: "✨🐧",
            texto: "ELEMENTARY",
            bg: "linear-gradient(135deg, #6a4e9b, #2a1a4a)"
        }
    }
];

function renderizarVideos(filtro = "") {
    const grid = document.getElementById("videoGrid");
    if (!grid) return;

    let videosFiltrados = videos;
    if (filtro.trim() !== "") {
        const term = filtro.trim().toLowerCase();
        videosFiltrados = videos.filter(v => 
            v.titulo.toLowerCase().includes(term) || 
            v.descripcion.toLowerCase().includes(term)
        );
    }

    if (videosFiltrados.length === 0) {
        grid.innerHTML = `<div class="sin-resultados">🎬 No se encontraron videos para "${filtro}"<br><span style="font-size:0.9rem;">Prueba con: ubuntu, debian, arch, kali...</span></div>`;
        return;
    }

    grid.innerHTML = videosFiltrados.map(video => `
        <a href="${video.url}" class="video-card">
            <div class="thumbnail" style="background: ${video.portada.bg};">
                <div class="thumbnail-emoji">${video.portada.emoji}</div>
                <div class="thumbnail-text">${video.portada.texto}</div>
                <div class="thumbnail-overlay">▶</div>
            </div>
            <div class="info-video">
                <div class="titulo-video">${video.titulo}</div>
                <div class="descripcion-video">${video.descripcion}</div>
            </div>
        </a>
    `).join("");
}

function configurarBuscador() {
    const input = document.getElementById("buscador");
    const boton = document.getElementById("btn-buscar");

    function buscar() {
        const termino = input ? input.value : "";
        renderizarVideos(termino);
    }

    if (boton) boton.addEventListener("click", buscar);
    if (input) {
        input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") buscar();
        });
    }
}

function init() {
    renderizarVideos();
    configurarBuscador();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}