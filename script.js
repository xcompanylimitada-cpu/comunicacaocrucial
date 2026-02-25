// =============================================
// SISTEMA ANTI-CACHE - FORÇAR ATUALIZAÇÃO SEMPRE
// =============================================

// Verificar se há uma nova versão disponível
function checkForUpdates() {
    const currentVersion = '2.2';
    const storedVersion = localStorage.getItem('siteVersion');
    
    if (storedVersion !== currentVersion) {
        console.log('🔄 Nova versão detectada! Forçando atualização...');
        
        // Limpar cache local
        localStorage.clear();
        sessionStorage.clear();
        
        // Armazenar nova versão
        localStorage.setItem('siteVersion', currentVersion);
        
        // Forçar reload se necessário
        if (performance.navigation.type === 1) { // Tipo 1 = reload
            window.location.reload(true);
        }
    } else {
        console.log('✅ Versão atual já está carregada');
    }
}

// Executar verificação de atualização
checkForUpdates();

// =============================================
// META PIXEL - EVENTOS DE CONVERSÃO
// =============================================

// Função global para trackear eventos (já definida no head)
function trackCTA(actionName, buttonType = 'lead') {
    if (buttonType === 'lead') {
        fbq('track', 'Lead', {content_name: actionName});
    } else if (buttonType === 'registration') {
        fbq('track', 'CompleteRegistration', {content_name: actionName});
    }
    console.log('📊 Pixel: Evento trackeado -', actionName);
}

// Trackear cliques nos botões CTA
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-large');
    
    ctaButtons.forEach(button => {
        // Verificar se já tem onclick atribuído
        if (!button.hasAttribute('onclick')) {
            button.addEventListener('click', function() {
                const buttonText = this.textContent.trim();
                
                // Evento padrão de Lead
                fbq('track', 'Lead', {
                    content_name: buttonText,
                    button_location: this.closest('section')?.id || 'unknown'
                });
                
                // Evento de CompleteRegistration para inscrições
                if (buttonText.includes('PARTICIPAR') || buttonText.includes('INSCREVER')) {
                    fbq('track', 'CompleteRegistration', {
                        content_name: 'Inscrição Imersão Crucial',
                        status: 'clicked'
                    });
                }
                
                console.log('📊 Pixel: Evento trackeado -', buttonText);
            });
        }
    });
});

// Trackear scroll até seções importantes
const trackedSections = ['investimento', 'inscricao', 'beneficios', 'pontos-importantes'];
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && trackedSections.includes(entry.target.id)) {
            fbq('track', 'ViewContent', {
                content_name: 'Seção ' + entry.target.id,
                content_category: 'section_view'
            });
            sectionObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observar seções importantes
trackedSections.forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
        sectionObserver.observe(section);
    }
});

// Trackear tempo na página
let pageViewTracked = false;
window.addEventListener('load', function() {
    setTimeout(() => {
        if (!pageViewTracked) {
            fbq('track', 'PageView', {time_spent: '30s+'});
            pageViewTracked = true;
        }
    }, 30000);
});

// =============================================
// PARTÍCULAS E ANIMAÇÕES
// =============================================

// Função para criar partículas originais - AGORA FUNCIONA EM TODOS OS DISPOSITIVOS
function createParticles() {
    // Remover partículas antigas se existirem
    const oldParticles = document.querySelector('.particles-container');
    if (oldParticles) {
        oldParticles.remove();
    }
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    `;
    
    document.body.insertBefore(particlesContainer, document.body.firstChild);
    
    // Criar partículas - quantidade reduzida em mobile para performance
    const particleCount = window.innerWidth <= 768 ? 15 : 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Valores aleatórios
        const randomX = Math.random() * 100 - 50;
        const animationDuration = 10 + Math.random() * 20;
        const animationDelay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(90, 247, 244, 0.5);
            border-radius: 50%;
            box-shadow: 0 0 10px rgba(90, 247, 244, 0.8);
            animation: float-particle ${animationDuration}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${animationDelay}s;
            --random-x: ${randomX};
        `;
        particlesContainer.appendChild(particle);
    }
}

// Criar partículas imediatamente
createParticles();

// =============================================
// SISTEMA DE ATUALIZAÇÃO AUTOMÁTICA
// =============================================

// Verificar atualizações periodicamente
setInterval(() => {
    const links = document.querySelectorAll('link[rel="stylesheet"]');
    links.forEach(link => {
        const href = link.href;
        if (href && !href.includes('googleapis.com') && !href.includes('cdnjs.cloudflare.com')) {
            // Forçar reload do CSS
            const newHref = href.split('?')[0] + '?v=' + Date.now();
            link.href = newHref;
        }
    });
}, 300000); // A cada 5 minutos

// =============================================
// ANIMAÇÕES E INTERAÇÕES
// =============================================

// Animação de Scroll Reveal
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar todos os elementos com a classe fade-in-scroll
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in-scroll');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Forçar display de elementos com atraso (fallback)
    setTimeout(() => {
        fadeElements.forEach(element => {
            if (!element.classList.contains('visible')) {
                element.classList.add('visible');
            }
        });
    }, 1000);
});

// Smooth Scroll para links âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 20;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Efeito de parallax suave no background
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('body');
            
            if (parallax) {
                parallax.style.backgroundPositionY = `${scrolled * 0.5}px`;
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// Adicionar efeito de hover nos cards
const cards = document.querySelectorAll('.audience-item, .stage-card, .benefit-card, .audience-card, .video-card, .highlight-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Efeito de ripple nos botões CTA
const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-large');

ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Adicionar CSS para o efeito ripple dinamicamente
const style = document.createElement('style');
style.textContent = `
    .cta-button, .cta-button-large {
        position: relative;
        overflow: hidden;
    }
    
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    /* Forçar atualização de animações */
    .fade-in-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in-scroll.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Detectar scroll para adicionar efeito no body
let scrollPosition = 0;

window.addEventListener('scroll', () => {
    scrollPosition = window.scrollY;
    
    // Adicionar classe ao body quando rolar
    if (scrollPosition > 100) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
});

// Preloader simples
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Adicionar animação de entrada suave
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.opacity = '0';
        setTimeout(() => {
            heroSection.style.transition = 'opacity 1s ease';
            heroSection.style.opacity = '1';
        }, 100);
    }
});

// Lazy loading para imagens com cache busting
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Adicionar timestamp para evitar cache
                const newSrc = (img.dataset.src || img.src) + '?v=' + Date.now();
                img.src = newSrc;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// Adicionar efeito de glow ao passar o mouse sobre ícones
const icons = document.querySelectorAll('.benefit-icon, .audience-card i, .audience-item i, .highlight-icon');
icons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.transition = 'all 0.3s ease';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// =============================================
// SISTEMA DE LOGS E DEBUG
// =============================================

console.log('🚀 Landing Page Imersão Crucial - VERSÃO 2.2');
console.log('✅ Sistema anti-cache ativado');
console.log('📊 Meta Pixel implementado e ativo');
console.log('📅 Última atualização: ' + new Date().toLocaleString());

// Prevenir comportamento padrão em links vazios
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Link de inscrição clicado');
    });
});

// Animação especial para o hero ao carregar
window.addEventListener('load', () => {
    const heroLeft = document.querySelector('.hero-left');
    const heroRight = document.querySelector('.hero-right');
    
    if (heroLeft && heroRight) {
        setTimeout(() => {
            heroLeft.style.opacity = '1';
            heroRight.style.opacity = '1';
        }, 200);
    }
});

// Adicionar contador de scroll suave
let lastScrollY = window.scrollY;
let scrollDirection = 'down';

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > lastScrollY) {
        scrollDirection = 'down';
    } else {
        scrollDirection = 'up';
    }
    
    lastScrollY = currentScrollY;
});

// =============================================
// SISTEMA DE VERIFICAÇÃO DE RECURSOS CARREGADOS
// =============================================

// Verificar se todos os recursos foram carregados corretamente
function verifyResources() {
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
    let allLoaded = true;
    
    stylesheets.forEach(sheet => {
        if (!sheet.sheet) {
            console.warn('⚠️ Stylesheet não carregado:', sheet.href);
            allLoaded = false;
        }
    });
    
    if (allLoaded) {
        console.log('✅ Todos os recursos CSS carregados com sucesso');
    }
}

// Executar verificação após carregamento
setTimeout(verifyResources, 1000);

// =============================================
// FALLBACK PARA DISPOSITIVOS MÓVEIS
// =============================================

if (window.innerWidth <= 768) {
    // Reduzir a quantidade de partículas se necessário
    const particles = document.querySelectorAll('.particle');
    if (particles.length > 15) {
        for (let i = 15; i < particles.length; i++) {
            particles[i].remove();
        }
    }
    
    // Desabilitar efeitos pesados em mobile se necessário
    console.log('📱 Modo mobile ativado - otimizações aplicadas');
}

// =============================================
// VERIFICAÇÃO DO META PIXEL
// =============================================

// Verificar se o Pixel está carregado corretamente
setTimeout(() => {
    if (typeof fbq !== 'undefined') {
        console.log('✅ Meta Pixel carregado com sucesso');
        console.log('📊 Pixel ID: 1486912685711162');
    } else {
        console.warn('⚠️ Meta Pixel não foi carregado corretamente');
    }
}, 2000);