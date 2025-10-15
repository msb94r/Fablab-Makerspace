// Script simple pour les interactions

document.addEventListener('DOMContentLoaded', () => {
    // Bouton Contact sur la page ateliers
    const btn = document.getElementById('contactBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            alert('Merci de nous contacter à fablab@example.com !');
        });
    }

    // Formulaire contact sur la page contact
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Empêche l'envoi réel
            alert(`Merci ${form.name.value}, votre message a bien été envoyé !`);
            form.reset();
        });
    }
});
