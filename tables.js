// Récupération du conteneur où le JavaScript va écrire
const conteneurTables = document.querySelector("#conteneur-tables");

// Génère le HTML de la table de multiplication d'un nombre donné (1 à 10)
function genererTable(nombre) {
  let ligne = 1;
  let table = `<div class="carte-table"><h3>Table de ${nombre}</h3><ul>`;

  // Boucle while : on ajoute une ligne tant qu'on n'a pas dépassé 10
  while (ligne <= 10) {
    table += `<li>${nombre} × ${ligne} = ${nombre * ligne}</li>`;
    ligne++;
  }

  table += "</ul></div>";
  return table;
}

// Génère les tables de 1 à 9 avec une boucle for, chacune dans sa propre carte
for (let nombre = 1; nombre <= 9; nombre++) {
  conteneurTables.innerHTML += genererTable(nombre);
}
