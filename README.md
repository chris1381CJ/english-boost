# English Boost

Site d'entraînement pour reprendre **toutes les bases de l'anglais** avant l'entrée
en 2nde : les règles de grammaire du collège expliquées en français, sans jargon,
avec des exercices corrigés qui expliquent *pourquoi* la réponse est fausse.

👉 **[Ouvrir le site](https://chris1381cj.github.io/english-boost/)**

## Contenu

| | |
|---|---|
| 25 leçons de grammaire | du verbe *be* au discours indirect |
| 250 exercices corrigés | 10 par leçon, 5 formats différents |
| 97 verbes irréguliers | tableau filtrable + entraînement minuté |
| 252 mots de vocabulaire | 12 thèmes, dont les faux-amis |
| 1 test de positionnement | 25 questions → programme de révision personnalisé |
| 1 dictionnaire bilingue | vocabulaire local + traduction + définitions anglaises |
| Fiches imprimables | cours, révision, exercices, corrigés, verbes, vocabulaire |

Les leçons sont classées dans l'ordre d'apprentissage, en six familles : les
fondations (BE et HAVE, présent simple et continu, questions, négation), le passé
(prétérit, present perfect et la différence entre les deux), le futur et les modaux,
le groupe nominal (articles, quantité, possession, comparatifs, prépositions), la
construction de phrases (relatives, *if*, passif, discours indirect, connecteurs) et
enfin les pièges typiques des francophones.

## Utilisation

Aucune installation : ouvrir `index.html` dans un navigateur, ou passer par le lien
ci-dessus. Le site fonctionne hors connexion et la progression est enregistrée dans
le navigateur uniquement (`localStorage`) — rien n'est envoyé sur Internet.

## Modifier le contenu

Tout le contenu pédagogique se trouve dans `assets/js/data-*.js`, en JavaScript
simple, sans compilation ni dépendance :

- `data-grammaire.js` — les leçons (règles, tableaux, exemples, pièges)
- `data-exercices.js` — les exercices et leurs corrigés
- `data-verbes.js` — les verbes irréguliers
- `data-vocabulaire.js` — le vocabulaire et la prononciation
- `app.js` — routeur, moteur d'exercices, suivi de progression

## Mise en ligne

Le site est publié par **GitHub Pages** en mode « Deploy from a branch » :
*Settings → Pages → Source : Deploy from a branch → Branch : `main` / `/ (root)` → Save*.

Chaque `git push` sur `main` met alors le site à jour automatiquement, en une minute
environ. Le fichier `.nojekyll` demande à GitHub de publier les fichiers tels quels.

Pour un hébergement sur Azure plutôt que GitHub, voir `DEPLOIEMENT_AZURE.md`.
