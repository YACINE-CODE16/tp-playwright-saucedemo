# Tests automatisés de SauceDemo

Projet de qualité logicielle (ESIEA) : tests de bout en bout de [saucedemo.com](https://www.saucedemo.com/) avec Playwright, des Page Objects et Cucumber, intégrés par Pull Request et GitHub Actions.

- Plan de tests et résultats attendus : [PLAN_TESTS.md](PLAN_TESTS.md)
- Qui a fait quoi : [JOURNAL.md](JOURNAL.md)

## Installation

Prérequis : Node.js (version LTS) et Git.

```bash
npm ci
npx playwright install chromium
cp .env.example .env
```

Compléter ensuite `SAUCE_PASSWORD` dans `.env` avec le mot de passe affiché sur la page d'accueil de SauceDemo. Le fichier `.env` est ignoré par Git : aucun mot de passe n'est commité.

## Commandes

| Commande | Effet |
|---|---|
| `npm run test:bdd` | Lance tous les scénarios Cucumber |
| `npm run test:bdd:headed` | Même chose, navigateur visible et ralenti |
| `npx cucumber-js --tags @connexion` | Seulement la connexion (socle commun) |
| `npx cucumber-js --tags @parcours-1` | Seulement le parcours 1 |
| `npx cucumber-js --tags @parcours-2` | Seulement le parcours 2 |
| `npx playwright codegen https://www.saucedemo.com/` | Enregistre un parcours (brouillon rangé dans `codegen/`) |

Le rapport HTML est écrit dans `reports/cucumber-report.html`. En cas d'échec, une capture est jointe au rapport et une trace est enregistrée dans `test-results/cucumber/` (à ouvrir avec `npx playwright show-trace`).

## Organisation du code

```
codegen/            brouillons bruts du codegen (non exécutés)
tests/
  features/         scénarios Gherkin (.feature), un fichier par parcours
  steps/            step definitions ; phrases partagées dans common.steps.ts
  pages/            Page Objects (sélecteurs + actions + vérifications)
  support/          hooks.ts (navigateur, Page Objects) et config.ts (URL, mot de passe)
```

Les Page Objects sont créés dans le hook `Before` pour chaque scénario et exportés par `tests/support/hooks.ts` ; les steps les importent. Les scénarios s'exécutent l'un après l'autre (pas d'option `--parallel`).

## Intégration continue

Le workflow `.github/workflows/playwright.yml` lance Cucumber à chaque push et à chaque Pull Request vers `main`, puis publie `reports/` et `test-results/` (artefact `rapports-cucumber`, onglet Actions).

Le mot de passe vient du secret de dépôt `SAUCE_PASSWORD` (Settings → Secrets and variables → Actions).

## Travail en équipe

1. Le socle commun est poussé directement sur `main` ; ensuite tout passe par Pull Request.
2. Une branche par parcours : `feature/parcours-1`, `feature/parcours-2`.
3. Au moins 3 commits par personne : codegen brut, Page Objects, scénario Gherkin avec steps et assertions.
4. Chaque PR est relue par le binôme avec au moins un commentaire technique, et fusionnée seulement si la CI est verte.
5. Rendu : `git tag rendu` puis `git push origin rendu`.
