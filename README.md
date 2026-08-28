# Atelier Nova — site vitrine

Site vitrine d'entreprise statique, écrit en **HTML, CSS et JavaScript standards**.
Aucune dépendance, aucun build : les fichiers sont directement publiables.

## Aperçu

| Page | Contenu |
| --- | --- |
| `index.html` | Accueil : hero, services, chiffres clés animés, méthode, témoignages, appel à l'action |
| `services.html` | Détail des quatre prestations et des choix techniques |
| `tarifs.html` | Trois forfaits, tableau comparatif et FAQ dépliable |
| `contact.html` | Formulaire validé côté client et coordonnées |
| `mentions-legales.html` | Page légale à compléter avant mise en ligne |

## Lancer le site en local

Ouvrez simplement `index.html` dans un navigateur, ou servez le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Fonctionnalités

- **Responsive** : une seule feuille de style, points de rupture à 900 px, 760 px et 560 px.
- **Thème clair / sombre** : suit le réglage du système, bascule manuelle mémorisée dans `localStorage`.
- **Accessibilité** : lien d'évitement, repères ARIA, `aria-current` sur la page active, focus visible, contrastes vérifiés, respect de `prefers-reduced-motion`.
- **Animations légères** : apparition des blocs et compteurs animés via `IntersectionObserver`, désactivés si l'utilisateur réduit les animations.
- **Formulaire** : validation des champs à la volée, messages d'erreur annoncés aux lecteurs d'écran.
- **SEO de base** : titres et descriptions par page, balises Open Graph, URL canonique, HTML sémantique.

## Structure

```
.
├── index.html
├── services.html
├── tarifs.html
├── contact.html
├── mentions-legales.html
└── assets/
    ├── css/style.css   # design system : jetons de couleur, composants, responsive
    └── js/main.js      # thème, menu mobile, révélations, FAQ, compteurs, formulaire
```

## Personnaliser

- **Couleurs et typographie** : tout est centralisé dans les variables `:root` en haut de `assets/css/style.css` (`--c-primary`, `--c-accent`, rayons, espacements). Le bloc thème sombre juste en dessous reprend les mêmes noms.
- **Nom et identité** : « Atelier Nova » et les coordonnées (`bonjour@atelier-nova.fr`, adresse, téléphone) sont des valeurs de démonstration — remplacez-les dans les cinq pages, ainsi que la lettre `N` du logo (`.brand__mark`) et le favicon en ligne dans le `<head>`.
- **URL canoniques** : remplacez `https://exemple.fr/` par votre domaine réel dans chaque `<head>`.
- **Contenus** : textes, tarifs, témoignages et logos clients sont fictifs et destinés à être remplacés.

## Brancher le formulaire de contact

Le formulaire est purement statique : il valide les champs puis affiche un message de
confirmation, **sans rien envoyer**. Pour un envoi réel, deux options :

1. Renseigner un service tiers dans le `<form>` de `contact.html` :
   `<form action="https://formspree.io/f/xxxxxxx" method="POST">` (ou Netlify Forms, Basin…).
2. Remplacer le bloc de démonstration à la fin de `assets/js/main.js`
   (repéré par le commentaire « Démo statique ») par un `fetch()` vers votre propre API.

## Mettre en ligne

Le site est constitué de fichiers statiques : il fonctionne sur n'importe quel hébergement.

**GitHub Pages** — dans *Settings → Pages*, choisissez la branche à publier et le dossier
racine `/`. Le site est ensuite servi à l'adresse `https://<utilisateur>.github.io/<dépôt>/`.

**Netlify / Vercel / OVH / o2switch** — déposez le contenu du dossier tel quel, il n'y a
aucune étape de compilation.

## Compatibilité

Chrome, Edge, Firefox et Safari récents. Le CSS utilise `color-mix()` et `aspect-ratio`
(disponibles depuis 2023) ; le JavaScript se dégrade proprement si `IntersectionObserver`
ou `localStorage` sont indisponibles.
