# Boulangerie Traditions Poulingue — site vitrine

Site vitrine statique (HTML / CSS / JavaScript, sans dépendance ni build) pour la
**Boulangerie Traditions Poulingue**, boulanger pâtissier à Neuilly-en-Thelle (Oise).

## Informations de l'établissement

| | |
|---|---|
| Nom | Boulangerie Traditions Poulingue |
| Activité | Boulangerie · Pâtisserie |
| Adresse | 01 Rue de Paris, 60530 Neuilly-en-Thelle |
| Téléphone | 03 44 28 97 90 |
| Note | 4,6 / 5 (233 avis) |
| Budget | 1 – 10 € par personne |
| Fermeture | 19h30 |

## Contenu

Tout le site tient dans un **unique fichier HTML** — styles et scripts inclus,
aucun fichier annexe à déployer :

- `index.html`
  - la page : accueil, la maison, produits, commandes, avis, infos & horaires, carte
  - `<style>` : mise en page et thème (palette pain / caramel, responsive, mode réduit d'animations)
  - `<script>` : menu mobile, apparition au scroll, statut « ouvert / fermé » calculé en direct

## Lancer le site

Aucun outil requis : ouvrir `index.html` dans un navigateur.

Pour un serveur local :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## À vérifier avant mise en ligne

Ces éléments ne figuraient pas sur la fiche fournie et ont été renseignés de façon
**indicative** — à confirmer auprès de la boulangerie puis à corriger :

- **Horaires détaillés** (tableau `#hours` et objet `HORAIRES` du script, dans `index.html`) :
  seule l'heure de fermeture (19h30) était connue. Le jour de fermeture hebdomadaire
  n'est pas renseigné.
- **Liste des produits** : sélection typique d'une boulangerie-pâtisserie, à ajuster à la vitrine réelle.
- **Répartition des étoiles** dans la section « Avis » : illustrative (la note globale 4,6/5 et les 233 avis, eux, sont réels).
- **Coordonnées GPS de la carte** : approximatives (centre de Neuilly-en-Thelle).
- **Photos** : la devanture est pour l'instant une illustration CSS ; remplacer par de vraies photos du commerce.
