let divParent = document.getElementById("monConteneur");

let monP = document.createElement("p"); 
monP.textContent = "Ceci est un paragraphe"; 
divParent.appendChild(monP);

monP.textContent = "Le texte a été modifié"; 

monP.style.backgroundColor = "lightblue";
monP.style.textAlign = "center";

divParent.addEventListener("click", function() {
    monP.textContent = "Un clic a été détecté";
});