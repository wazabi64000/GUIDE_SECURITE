// Fonctionnalité du menu hamburger pour mobile
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Animation de l'icône hamburger
            const spans = hamburger.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Fermer le menu lorsqu'on clique sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                // Réinitialiser l'icône hamburger
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
    
    // Highlight la page active dans la navigation
    const currentLocation = location.href;
    const menuItems = document.querySelectorAll('.nav-link');
    const menuLength = menuItems.length;
    
    for (let i = 0; i < menuLength; i++) {
        if (menuItems[i].href === currentLocation) {
            menuItems[i].classList.add('active');
        }
    }
    
    // Ajouter un indicateur visuel pour les liens focus au clavier
    const allLinks = document.querySelectorAll('a');
    allLinks.forEach(link => {
        link.addEventListener('focus', () => {
            link.style.outline = '2px solid #3498db';
            link.style.outlineOffset = '2px';
        });
        
        link.addEventListener('blur', () => {
            link.style.outline = '';
        });
    });
    
    // Navigation au clavier avec les flèches
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            // Trouver le lien précédent
            const activeLink = document.querySelector('.nav-link.active');
            if (activeLink) {
                const prevItem = activeLink.parentElement.previousElementSibling;
                if (prevItem) {
                    const prevLink = prevItem.querySelector('.nav-link');
                    if (prevLink) prevLink.focus();
                }
            }
        } else if (e.key === 'ArrowRight') {
            // Trouver le lien suivant
            const activeLink = document.querySelector('.nav-link.active');
            if (activeLink) {
                const nextItem = activeLink.parentElement.nextElementSibling;
                if (nextItem) {
                    const nextLink = nextItem.querySelector('.nav-link');
                    if (nextLink) nextLink.focus();
                }
            }
        }
    });
});