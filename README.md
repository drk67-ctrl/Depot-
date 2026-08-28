# Maison Vallois — site vitrine d'une entreprise de peinture en bâtiment (Oise)

Site vitrine statique pour une entreprise de peinture en bâtiment intervenant dans
le département de l'Oise (60). Écrit en **HTML, CSS et JavaScript standards** :
aucune dépendance, aucune étape de build, les fichiers sont directement publiables.

## Pages

| Page | Contenu |
| --- | --- |
| `index.html` | Hero avec nuancier, zone d'intervention, 6 prestations, chiffres clés, déroulement d'un chantier, avis clients |
| `services.html` | Détail des 4 pôles d'activité, engagements, communes couvertes |
| `tarifs.html` | 3 formules au m², comparatif des prestations incluses, FAQ (devis, TVA 10 %, délais, assurance) |
| `contact.html` | Demande de devis (nom, téléphone, commune, type de travaux), coordonnées, zone d'intervention |
| `mentions-legales.html` | Mentions légales, assurances, RGPD — à compléter |

## ⚠️ Contenus de démonstration à remplacer

Le site est complet et fonctionnel, mais **toutes les informations sont fictives**.
Avant toute mise en ligne, remplacez impérativement :

- **L'identité** : « Maison Vallois », la lettre `V` du logo (`.brand__mark`) et le favicon
  en ligne dans le `<head>` de chaque page ;
- **Les coordonnées** : `contact@maison-vallois.fr`, `03 44 00 00 00`, « 18 rue des Peintres,
  60000 Beauvais » — présentes dans les 5 pages, le pied de page et le bloc JSON-LD ;
- **Les chiffres** : 16 ans d'activité, 850 chantiers, note 4,9/5, « équipe de six compagnons » ;
- **Les tarifs** : 28 €/m², 45 €/m², ravalement à partir de 45 €/m², délais annoncés ;
- **Les avis clients** : les trois témoignages sont inventés ;
- **Les mentions d'assurance et de TVA** : « garantie décennale », « peintures A+ »,
  « TVA réduite à 10 % » — ce sont des affirmations à valeur légale, à n'afficher
  que si elles correspondent à votre situation réelle ;
- **Les URL canoniques** : remplacez `https://exemple.fr/` par votre domaine.

## Lancer le site en local

Ouvrez `index.html` dans un navigateur, ou servez le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Fonctionnalités

- **Responsive** : une seule feuille de style, points de rupture à 900 px, 760 px et 560 px.
- **Thème clair / sombre** : suit le réglage du système, bascule manuelle mémorisée dans `localStorage`.
- **Accessibilité** : lien d'évitement, repères ARIA, `aria-current` sur la page active,
  focus visible, contrastes vérifiés dans les deux thèmes, respect de `prefers-reduced-motion`.
  Les réponses repliées de la FAQ sortent aussi de l'arbre d'accessibilité et de l'ordre de
  tabulation, et le menu mobile rend le focus à son bouton à la fermeture.
- **Animations légères** : apparition des blocs et compteurs animés via `IntersectionObserver`,
  neutralisés si l'utilisateur réduit les animations.
- **Formulaire de devis** : validation à la volée, message d'erreur rattaché à son champ par
  `aria-describedby` — posé seulement quand l'erreur existe, pour ne pas faire annoncer un texte vide.
- **Feuille d'impression** : en-tête, visuels et bandeaux retirés, FAQ dépliée, URL des liens
  ajoutées entre parenthèses — un devis se relit souvent sur papier.
- **SEO local** : titres et descriptions par page, Open Graph, URL canoniques, et surtout
  un bloc **JSON-LD `HousePainter`** (adresse, téléphone, horaires, communes desservies)
  qui aide Google à rattacher le site à une activité locale.

## Structure

```
.
├── index.html
├── services.html
├── tarifs.html
├── contact.html
├── mentions-legales.html
└── assets/
    ├── css/style.css   # jetons de couleur, composants, responsive
    └── js/main.js      # thème, menu mobile, révélations, FAQ, compteurs, formulaire
```

## Personnaliser l'apparence

Le parti pris est sobre : bleu ardoise et terre cuite, angles resserrés (3 à 8 px),
aucun dégradé, pas d'effet de survol qui déplace les éléments. Tout est centralisé
dans les variables `:root` en haut de `assets/css/style.css` :

| Variable | Clair | Sombre | Rôle |
| --- | --- | --- | --- |
| `--c-primary` | `#1b3a52` | `#7fa8c9` | Bleu ardoise : liens, chiffres clés, icônes |
| `--c-accent` | `#a05a30` | `#d0895e` | Terre cuite : surtitres, page courante, étiquette « le plus demandé », focus clavier |
| `--c-ink` | `#14293a` | `#263b4f` | Aplat sombre des pastilles (logo, numéros d'étape, avatars) et du bandeau d'appel à l'action |
| `--c-btn-bg` / `--c-btn-fg` | `#14293a` / blanc | `#e8edf2` / `#14293a` | Bouton principal. Jetons distincts de `--c-ink` : en thème sombre, un aplat marine se confondrait avec le fond |
| `--radius-sm` / `--radius` / `--radius-lg` | `3px` / `6px` / `8px` | — | Rayons ; les augmenter suffit à adoucir tout le site |

Les contrastes ont été vérifiés dans les deux thèmes : le plus faible couple
(terre cuite sur blanc) est à 5,25:1, au-dessus du seuil AA de 4,5:1.

Le nuancier du hero est un simple tableau de `<span class="swatch" style="--s:#...">`
dans `index.html` : changez les six teintes pour refléter vos coloris les plus demandés.

Quelques classes utilitaires évitent les styles en ligne : `.title-sm` (titre de carte),
`.note` (mention centrée sous une section), `.prose` (colonne de texte étroite),
`.muted`, `.form-hint` et `.card--stacked`.

## Brancher le formulaire de devis

Le formulaire valide les champs puis affiche une confirmation, **sans rien envoyer**.
Pour un envoi réel, deux options :

1. Renseigner un service tiers dans le `<form>` de `contact.html` :
   `<form action="https://formspree.io/f/xxxxxxx" method="POST">` (ou Netlify Forms, Basin…) ;
2. Remplacer le bloc repéré par le commentaire « Démo statique » à la fin de
   `assets/js/main.js` par un `fetch()` vers votre propre API.

## Mettre en ligne

Fichiers statiques : le site fonctionne sur n'importe quel hébergement, sans compilation.

**GitHub Pages** — *Settings → Pages*, choisissez la branche et le dossier racine `/`.
**Netlify / Vercel / OVH / o2switch** — déposez le contenu du dossier tel quel.

## Compatibilité

Chrome, Edge, Firefox et Safari récents. Le CSS utilise `color-mix()` et `aspect-ratio`
(disponibles depuis 2023) ; le JavaScript se dégrade proprement si `IntersectionObserver`
ou `localStorage` sont indisponibles.
