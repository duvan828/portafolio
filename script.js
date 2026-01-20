
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Aquí iría la lógica real de envío (ej. Formspree o PHP)
    const btn = this.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Enviando...';
    btn.style.backgroundColor = '#10b981'; 
    
    setTimeout(() => {
        alert('Gracias Duvan (Demo), el mensaje ha sido simulado correctamente.');
        this.reset();
        btn.innerText = originalText;
        btn.style.backgroundColor = '';
    }, 1500);
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});