const formulaire = document.getElementById("devisForm");
const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();

    confirmation.textContent =
        "Merci " + nom + " ! Votre demande a été validée avec succès.";

    formulaire.reset();
});

formulaire.addEventListener("reset", function() {
    confirmation.textContent = "";
});