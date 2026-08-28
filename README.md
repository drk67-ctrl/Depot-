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
- **Animations légères** : apparition des blocs et compteurs animés via `IntersectionObserver`,
  neutralisés si l'utilisateur réduit les animations.
- **Formulaire de devis** : validation à la volée, erreurs annoncées aux lecteurs d'écran.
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

Tout est centralisé dans les variables `:root` en haut de `assets/css/style.css` :

| Variable | Valeur | Rôle |
| --- | --- | --- |
| `--c-primary` | `#1e5aa8` | Bleu de marque : liens, boutons, chiffres, icônes |
| `--c-accent` | `#f4a11c` | Ambre : étiquette « le plus demandé », focus clavier |
| `--c-cta-from` / `--c-cta-to` | `#16406f` → `#2b7ac0` | Dégradé des bandeaux d'appel à l'action (identique dans les deux thèmes, pour garder un texte blanc lisible) |

Le bloc « thème sombre » juste en dessous reprend exactement les mêmes noms de variables.
Le nuancier du hero est un simple tableau de `<span class="swatch" style="--s:#...">` dans
`index.html` : changez les six teintes pour refléter vos coloris les plus demandés.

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
