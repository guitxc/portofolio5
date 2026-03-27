document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Funcionalidade do Menu Mobile ---
    const menuToggle = document.getElementById('menu-toggle');
    const slideMenu = document.getElementById('slide-menu');

    if (menuToggle && slideMenu) {
        menuToggle.addEventListener('click', () => {
            slideMenu.classList.toggle('active');
        });

        // Fechar o menu ao clicar em um link dentro dele (opcional, mas melhora a UX)
        slideMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                slideMenu.classList.remove('active');
            });
        });
    }

    // --- 2. Transições de Página (Fade-out ao clicar em links) ---
    const fadeLinks = document.querySelectorAll('.fade-link');
    const body = document.body;

    fadeLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Impede a navegação imediata
            const targetUrl = link.href;

            body.classList.add('page-fade-out');

            // Espera a transição de fade-out terminar (0.6s como definido no CSS)
            setTimeout(() => {
                window.location.href = targetUrl; // Navega para a nova página
            }, 600); 
        });
    });

    // --- 3. Animações de Scroll (Fade-in para elementos) ---
    const fadeInElements = document.querySelectorAll('.fade-in-element');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% do elemento visível para disparar
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Para de observar depois de aparecer
            }
        });
    }, observerOptions);

    fadeInElements.forEach(element => {
        observer.observe(element);
    });

    // --- 4. Funcionalidade de Clique nos Cards de Projeto ---
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Verifica se o clique não foi em um dos botões de tecnologia dentro do card
            if (!e.target.closest('.tech-buttons a')) {
                const githubUrl = card.dataset.githubUrl;
                if (githubUrl) {
                    window.open(githubUrl, '_blank'); // Abre o link em uma nova aba
                }
            }
        });
    });
});