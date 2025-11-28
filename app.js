// Actualizar automáticamente el año en el copyright
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('current-year');
    
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
});

// Funcionalidad adicional para el portafolio
document.addEventListener('DOMContentLoaded', function() {
    // Scroll suave para la navegación
    const menuLinks = document.querySelectorAll('.menu a');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetText = this.textContent.toLowerCase();
            let targetSection;
            
            if (targetText === 'acerca de') {
                targetSection = document.querySelector('.acerca-de');
            } else if (targetText === 'trabajos') {
                targetSection = document.querySelector('.trabajos');
            } else if (targetText === 'contacto') {
                targetSection = document.querySelector('.contacto');
            }
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efecto hover en los trabajos
    const trabajos = document.querySelectorAll('.trabajo');
    
    trabajos.forEach(trabajo => {
        trabajo.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        trabajo.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
