// Variables globales
let isMusicPlaying = false;
const audio = document.getElementById('mariachi-audio');

// Navigation mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu mobile en cliquant sur un lien
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navigation smooth scroll
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Contrôle de la musique mariachi
function toggleMusic() {
    const musicToggle = document.querySelector('.music-toggle i');
    
    if (isMusicPlaying) {
        audio.pause();
        musicToggle.className = 'fas fa-music';
        isMusicPlaying = false;
    } else {
        audio.play().catch(e => {
            console.log('Audio autoplay was prevented:', e);
        });
        musicToggle.className = 'fas fa-pause';
        isMusicPlaying = true;
    }
}

// Menu interactif
document.addEventListener('DOMContentLoaded', function() {
    const menuCategories = document.querySelectorAll('.menu-category');
    const menuSections = document.querySelectorAll('.menu-section');

    menuCategories.forEach(category => {
        category.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            menuCategories.forEach(cat => cat.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            category.classList.add('active');

            // Masquer toutes les sections
            menuSections.forEach(section => section.classList.remove('active'));
            // Afficher la section correspondante
            const targetSection = document.getElementById(category.dataset.category);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
});

// Formulaire de réservation
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupération des données du formulaire
    const formData = new FormData(this);
    const bookingData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        message: formData.get('message')
    };

    // Simulation d'envoi de réservation
    showNotification('Réservation envoyée ! Nous vous confirmerons par email.', 'success');
    
    // Réinitialiser le formulaire
    this.reset();
});

// Système de notification
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    // Ajouter les styles CSS pour la notification
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(45deg, var(--orange-primary), var(--red-primary));
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: slideIn 0.3s ease;
                max-width: 400px;
            }
            
            .notification.success {
                background: linear-gradient(45deg, var(--green-primary), var(--green-secondary));
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .notification button {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                margin-left: auto;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }

    // Ajouter la notification au DOM
    document.body.appendChild(notification);

    // Supprimer automatiquement après 5 secondes
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Animation au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.menu-item, .event-card, .team-member, .testimonial');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Galerie avec lightbox
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            openLightbox(img.src, img.alt);
        });
    });
}

function openLightbox(src, alt) {
    // Créer le lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${src}" alt="${alt}">
            <button class="lightbox-close">&times;</button>
        </div>
    `;

    // Ajouter les styles CSS pour le lightbox
    if (!document.querySelector('#lightbox-styles')) {
        const styles = document.createElement('style');
        styles.id = 'lightbox-styles';
        styles.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            
            .lightbox-content img {
                width: 100%;
                height: auto;
                border-radius: 10px;
            }
            
            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }

    // Ajouter le lightbox au DOM
    document.body.appendChild(lightbox);

    // Fermer le lightbox
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
            lightbox.remove();
        }
    });

    // Fermer avec la touche Escape
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            lightbox.remove();
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
}

// Effet parallaxe pour la bannière
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Compteur animé pour les statistiques
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 secondes
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Validation du formulaire en temps réel
function initFormValidation() {
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearError);
    });
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Supprimer les anciens messages d'erreur
    clearError(e);
    
    // Validation selon le type de champ
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Ce champ est requis');
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Email invalide');
    } else if (field.type === 'tel' && value && !isValidPhone(value)) {
        showFieldError(field, 'Numéro de téléphone invalide');
    }
}

function showFieldError(field, message) {
    field.style.borderColor = '#E63946';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#E63946';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorDiv);
}

function clearError(e) {
    const field = e.target;
    field.style.borderColor = '';
    
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser toutes les fonctionnalités
    animateOnScroll();
    initGallery();
    initParallax();
    initFormValidation();
    
    // Ajouter un effet de chargement
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Effet de scroll sur la navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(230, 57, 70, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, var(--orange-primary), var(--red-primary))';
            navbar.style.backdropFilter = 'none';
        }
    });
});

// Effet de particules mexicaines
function createMexicanParticles() {
    const colors = ['#FF6B35', '#E63946', '#2ECC71', '#F1C40F'];
    const particles = ['🌶️', '🌮', '🎵', '💃', '🎭', '🌵'];
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.position = 'fixed';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        particle.style.fontSize = '2rem';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 3s linear';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.style.top = '-50px';
            particle.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 3000);
    }, 2000);
}

// Démarrer les particules après un délai
setTimeout(createMexicanParticles, 5000);

// Fonction pour précharger les images
function preloadImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600',
        'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400',
        'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
        'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Précharger les images au démarrage
preloadImages();
