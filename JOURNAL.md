# Journal de l'équipe

## Répartition

| Membre | Travail |
|---|---|
| Yacine ALLAM | Socle commun (configuration, hooks, connexion, CI, documents) et parcours 1 : constituer son panier |
| Maïsam | Parcours 2 : passer commande |

Chaque Pull Request est relue par l'autre membre du binôme.

## Yacine ALLAM

### Socle commun
- Ce que j'ai fait : repris la configuration du jour 1 (package.json, tsconfig.json, cucumber.json, hooks, workflow) et supprimé les tests TodoMVC. Ajouté le Page Object `LoginPage` et la connexion comme prérequis commun, le mot de passe lu dans l'environnement, et une CI réduite à Cucumber.
- Difficultés : SauceDemo marque ses éléments avec `data-test` alors que `getByTestId` lit `data-testid` par défaut ; réglé avec `selectors.setTestIdAttribute('data-test')` dans les hooks. Le mot de passe ne doit pas être dans le dépôt : fichier `.env` ignoré par Git en local et secret GitHub en CI.

### Parcours 1 : constituer son panier
- À compléter avec le parcours.

## Maïsam

### Parcours 2 : passer commande
- Ce que j'ai fait : à compléter.
- Difficultés : à compléter.
- Usage de l'IA : à compléter.
