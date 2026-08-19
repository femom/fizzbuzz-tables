// Récupération de la grille où le JavaScript va écrire
const grilleFizzBuzz = document.querySelector("#grille-fizzbuzz");

// Retourne la classe CSS correspondant à un nombre (fizz, buzz, fizzbuzz ou rien)
function classeFizzBuzz(nombre) {
  if (nombre % 15 === 0) {
    return "fizzbuzz";
  } else if (nombre % 3 === 0) {
    return "fizz";
  } else if (nombre % 5 === 0) {
    return "buzz";
  } else {
    return "";
  }
}

// Retourne le texte à afficher pour un nombre ("Fizz", "Buzz", "FizzBuzz" ou le nombre lui-même)
function texteFizzBuzz(nombre) {
  if (nombre % 15 === 0) {
    return "FizzBuzz";
  } else if (nombre % 3 === 0) {
    return "Fizz";
  } else if (nombre % 5 === 0) {
    return "Buzz";
  } else {
    return nombre;
  }
}

// Ajoute une case à la grille pour un nombre donné
function afficherCase(nombre) {
  const classe = classeFizzBuzz(nombre);
  grilleFizzBuzz.innerHTML += `<div class="case ${classe}">${texteFizzBuzz(nombre)}</div>`;
}

// Génère les nombres de 1 à 100 avec une boucle for
for (let nombre = 1; nombre <= 100; nombre++) {
  afficherCase(nombre);
}
