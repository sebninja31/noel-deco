# noel-deco

Des guirlandes autour du tableau de bord Home Assistant, et le père Noël sur son traîneau, tiré par ses rennes qui ondulent, qui passe de temps en temps. Les clics passent au travers.

*Christmas garlands and Santa's sleigh over a Home Assistant dashboard. Card type: `custom:noel-deco`.*

![Aperçu](apercu.gif)

- Guirlandes : du 1er décembre au 6 janvier, chaque année.
- Père Noël : jusqu'au 25 décembre, 10 secondes après l'ouverture puis toutes les 5 minutes.

## Installation à la main

1. Copier `noel-deco.js` et les trois images `.webp` dans `/config/www/noel/`
2. Paramètres → Tableaux de bord → Ressources → ajouter `/local/noel/noel-deco.js` (module JavaScript)

## Utilisation

Ajouter la carte dans chaque vue à décorer (elle est invisible, seul le décor s'affiche) :

```yaml
type: custom:noel-deco
```

| Option | Rôle |
| --- | --- |
| `minutes` | Facultatif. Minutes entre deux passages du père Noël (5 par défaut). |
| `toujours` | Facultatif. `true` pour tout afficher hors saison, le temps d'un essai. |

## Bon à savoir

La version d'origine tourne sur une tablette murale. Cette version « carte » a été essayée hors de Home Assistant, pas encore dans un tableau de bord.

## Licence

MIT
