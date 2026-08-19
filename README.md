# FizzBuzz & Tables de multiplication

Projet réalisé dans le cadre de la **Semaine 7 — JS Fondamentaux** (niveau Intermédiaire) du parcours Fullstack **Akieni Academy** (Cohorte 2 — 2026).

## Description

Une page à deux sections : une grille FizzBuzz de 1 à 100, et les tables de multiplication de 1 à 9, chacune générée dynamiquement en JavaScript.

## Fonctionnement

**FizzBuzz** (`fizzbuzz.js`)
- `classeFizzBuzz(nombre)` retourne la classe CSS selon le cas (fizz / buzz / fizzbuzz)
- `texteFizzBuzz(nombre)` retourne le texte à afficher
- Une boucle `for` génère les nombres de 1 à 100

**Tables de multiplication** (`tables.js`)
- `genererTable(nombre)` construit la table d'un nombre avec une boucle `while`
- Une boucle `for` génère les tables de 1 à 9, chacune dans sa propre carte

## Compétences JavaScript travaillées

- Boucles `for` et `while`
- Opérateur modulo (`%`)
- Conditions imbriquées
- Fonctions réutilisables
- Gabarits littéraux (template literals) pour construire l'affichage

## Aperçu

![Grille FizzBuzz](assets/capture1.pngcapture1.png)
![Tables de multiplication](assets/capture2.pngcapture2.png)
![Tables de multiplication](assets/capture3.pngcapture3.png)

## Structure du projet

```
fizzbuzz-tables/
├──assets/
├   ├──capture1.png
├   ├──capture2.png
├   ├──capture3.png
├── index.html
├── style.css
├── fizzbuzz.js
├── tables.js
└── README.md
```

## Auteur

Ferol EBATA-MOMBOULI — [github.com/femom](https://github.com/femom)
