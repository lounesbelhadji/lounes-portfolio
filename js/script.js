// Filtrage des réalisations

const boutons = document.querySelectorAll(".filtre");
const fiches = document.querySelectorAll(".fiche-projet");
const compteur = document.getElementById("compteur-projets");

boutons.forEach(function (bouton) {

    bouton.addEventListener("click", function () {

        const selection = bouton.dataset.filtre;
        let total = 0;

        boutons.forEach(function (element) {
            element.classList.remove("actif");
        });

        bouton.classList.add("actif");

        fiches.forEach(function (fiche) {

            if (selection === "tous" || fiche.dataset.type === selection) {

                fiche.style.display = "flex";
                total++;

            } else {

                fiche.style.display = "none";

            }
        });

        compteur.textContent = total + " réalisation(s) affichée(s)";

    });
});
// Validation du formulaire de contact

const contact = document.getElementById("formulaire-contact");
const statut = document.getElementById("statut-message");

contact.addEventListener("submit", function (e) {

    e.preventDefault();

    const nom = document.getElementById("nom");
    const email = document.getElementById("courriel");
    const message = document.getElementById("message");

    statut.style.color = "#FF7777";

    if (nom.value.trim() === "") {
        statut.textContent = "Indiquez votre nom.";
        nom.focus();
        return;
    }

    if (email.value.trim() === "" || !email.validity.valid) {
        statut.textContent = "Renseignez une adresse courriel valide.";
        email.focus();
        return;
    }

    if (message.value.trim() === "") {
        statut.textContent = "Veuillez rédiger votre message.";
        message.focus();
        return;
    }

    statut.style.color = "#4ADE80";
    statut.textContent = "Formulaire validé avec succès. Aucun courriel réel n'a été envoyé.";

    contact.reset();
});