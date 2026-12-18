# Tests automatisés de SauceDemo

Projet de qualité logicielle (ESIEA) : tests de bout en bout de [saucedemo.com](https://www.saucedemo.com/) avec Playwright, des Page Objects et Cucumber, intégrés par Pull Request et GitHub Actions.

- Plan de tests et résultats attendus : [PLAN_TESTS.md](PLAN_TESTS.md)
- Qui a fait quoi : [JOURNAL.md](JOURNAL.md)

## Équipe

| Membre | Compte GitHub | Travail | Branche | Pull Request |
|---|---|---|---|---|
| Yacine ALLAM | YACINE-CODE16 | Socle commun (configuration, hooks, connexion, CI, documents) et parcours 1 : constituer son panier | `feature/parcours-1` | #1, relue par Mayssam |
| Mayssam TOUINSI | Miyssou | Parcours 2 : passer commande | `feature/parcours-2` | #2, relue par Yacine |

## Ce qui est testé

Site : [saucedemo.com](https://www.saucedemo.com/), boutique de démonstration (aucun achat réel). Comptes : `standard_user` et `locked_out_user`.

| Ensemble | Tag | Scénarios | Cas négatifs |
|---|---|---|---|
| Connexion (socle commun, prérequis de tous les parcours) | `@connexion` | 3 | Mot de passe incorrect, compte bloqué |
| Parcours 1 : constituer son panier | `@parcours-1` | 9 | Panier ouvert sans rien ajouter |
| Parcours 2 : passer commande | `@parcours-2` | 6 | Prénom, nom ou code postal manquant |

Total : 18 scénarios. Les données et les résultats attendus sont détaillés dans [PLAN_TESTS.md](PLAN_TESTS.md).

## Installation

Prérequis : Node.js (version LTS) et Git.

```bash
git clone https://github.com/YACINE-CODE16/tp-playwright-saucedemo.git
cd tp-playwright-saucedemo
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

Résultat attendu de `npm run test:bdd` :

```
18 scenarios (18 passed)
104 steps (104 passed)
```

Le rapport HTML est écrit dans `reports/cucumber-report.html`. En cas d'échec, une capture est jointe au rapport et une trace est enregistrée dans `test-results/cucumber/` (à ouvrir avec `npx playwright show-trace`).

## Organisation du code

```
codegen/            brouillons bruts du codegen (non exécutés)
tests/
  features/         scénarios Gherkin (.feature), un fichier par parcours
  steps/            step definitions ; phrases partagées dans common.steps.ts
  pages/            Page Objects (sélecteurs + actions + vérifications)
    LoginPage.ts              connexion
    InventoryPage.ts          catalogue et en-tête (badge, lien du panier)
    CartPage.ts               panier
    CheckoutInfoPage.ts       commande, étape 1 : informations de livraison
    CheckoutOverviewPage.ts   commande, étape 2 : récapitulatif et montants
    CheckoutCompletePage.ts   commande, confirmation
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

## Présentation du projet

### Contexte

On s'est mis à la place d'une équipe de Quality Assurance (assurance qualité), dont le rôle est de vérifier qu'un site fonctionne avant qu'il soit livré aux utilisateurs. Le site testé est SauceDemo, une fausse boutique en ligne conçue pour s'entraîner aux tests : on s'y connecte, on remplit son panier, puis on passe commande.

On a choisi deux parcours utilisateur importants pour le métier : remplir son panier (Yacine) et passer commande (Mayssam). Les tests de connexion font partie du socle commun, car les deux parcours en ont besoin.

Avant d'écrire le code, on a rédigé un plan de tests ([PLAN_TESTS.md](PLAN_TESTS.md)) avec les résultats attendus, y compris les cas d'erreur. Chaque parcours a ensuite été automatisé en trois étapes :

1. **Codegen** : on enregistre ses clics avec `npx playwright codegen`, ce qui donne un brouillon brut.
2. **Page Objects** : on range le code dans une classe par page (sélecteurs, actions, vérifications).
3. **Cucumber** : on écrit les tests en phrases simples (Given / When / Then), reliées aux Page Objects.

Résultat : 18 scénarios, tous verts, relancés automatiquement par GitHub Actions à chaque modification.

### Parcours 1 : constituer son panier (Yacine)

- **Codegen** : enregistrement de la connexion, de l'ajout de deux produits, de l'ouverture du panier et du retrait d'un produit. Le brouillon vise les boutons par leur identifiant technique (`add-to-cart-sauce-labs-backpack`) et les lignes du panier par leur position (`.first()`), avec des vérifications faibles (`toContainText`).
- **Page Objects** : `InventoryPage` (catalogue : ajouter ou retirer un produit, badge du panier) et `CartPage` (panier : contenu, retrait). Un produit est retrouvé par son nom affiché, ce qui est plus lisible et plus solide que l'identifiant technique.
- **Cucumber** : 7 scénarios dans `panier.feature` : ajout d'un produit, contenu exact du panier (noms, prix, ordre), retrait, conservation après rechargement, prix identiques au catalogue (Scenario Outline) et un cas négatif : le panier ouvert sans rien ajouter est vide et n'a pas de badge.
- **Si le site change** : seul le Page Object concerné est modifié, les scénarios restent identiques.

### Parcours 2 : passer commande (Mayssam)

- **Codegen** : enregistrement d'une commande complète (connexion, ajout d'un produit, panier, informations de livraison, récapitulatif, confirmation). Le brouillon contient du bruit (double-clics, CapsLock, ouverture du menu) et des sélecteurs fragiles (`nth(4)`).
- **Page Objects** : un par page de la commande : `CheckoutInfoPage` (prénom, nom, code postal, message d'erreur), `CheckoutOverviewPage` (sous-total, taxe, total) et `CheckoutCompletePage` (confirmation). Une méthode `commander()` a été ajoutée à `CartPage`.
- **Cucumber** : 6 scénarios dans `commande.feature` : commande complète (total exact « Total: $32.39 », message « Thank you for your order! »), total de deux articles (« Total: $43.18 »), annulation qui ramène au panier sans le vider, et trois cas négatifs : prénom, nom ou code postal manquant, avec le message d'erreur exact.
- **Si le site change** : seul le Page Object de la page concernée est modifié.

### Organisation du travail

- Le socle commun (configuration, connexion, CI, plan de tests) a été poussé directement sur `main`.
- Chacun a travaillé sur sa propre branche (`feature/parcours-1`, `feature/parcours-2`) avec trois commits : codegen, Page Objects, Cucumber.
- Chaque branche a fait l'objet d'une Pull Request relue par l'autre membre, avec un commentaire technique, puis fusionnée une fois la CI verte.
- Les phrases Gherkin communes (connexion, ajout au panier, contenu du panier) sont dans `common.steps.ts` : le parcours 2 réutilise celles du parcours 1 sans les redéfinir.
