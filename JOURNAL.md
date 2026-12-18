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
- Ce que j'ai fait : brouillon codegen (`codegen/parcours-1-panier.spec.ts`), Page Objects `InventoryPage` et `CartPage`, puis `panier.feature` (7 scénarios dont un Scenario Outline) et ses steps. Les phrases utiles au parcours 2 (ajouter un produit, ouvrir le panier, badge, contenu du panier) sont dans `common.steps.ts`.
- Difficultés : le codegen visait les boutons par leur identifiant technique (`add-to-cart-sauce-labs-backpack`) et les lignes du panier par leur position (`.first()`) ; les Page Objects retrouvent un produit par son nom affiché. Sur la fiche produit, trois éléments ont le rôle « button » : il faut viser le bouton par son libellé. Après un clic, l'adresse change avant que la page soit redessinée : les vérifications utilisent les assertions `expect` qui attendent, jamais `waitForTimeout`.
- Vérification : j'ai faussé trois résultats attendus (badge, libellé du bouton, prix) et les trois scénarios concernés ont échoué avec un message clair.

### Usage de l'IA
- Un assistant IA a servi à proposer une première version du code, des scénarios et des documents, et à préparer les explications. J'ai relu, exécuté et vérifié chaque fichier, et je sais expliquer chaque choix.

## Maïsam

### Parcours 2 : passer commande
- Ce que j'ai fait : brouillon codegen (`codegen/parcours-2-commande.spec.ts`), Page Objects `CheckoutInfoPage`, `CheckoutOverviewPage` et `CheckoutCompletePage` (un par page de la commande), méthode `commander()` ajoutée à `CartPage`, puis `commande.feature` (6 scénarios dont 3 cas négatifs) et ses steps. Les phrases du parcours 1 (connexion, ajout au panier, badge, contenu du panier) sont réutilisées depuis `common.steps.ts`, sans être redéfinies.
- Difficultés : le codegen contenait beaucoup de bruit (double-clics, CapsLock, clics sur le logo, ouverture du menu) et des sélecteurs fragiles par position (`nth(4)`) ; il n'en reste rien dans les Page Objects. Le codegen vérifiait avec `toContainText` : les Page Objects utilisent `toHaveText` avec le texte exact (« Total: $32.39 »), pour qu'un centime d'écart fasse échouer le test. Après un clic, l'adresse change avant que la page soit redessinée : chaque page est vérifiée par son adresse puis par son titre avec `expect`, jamais avec `waitForTimeout`. Pour les cas négatifs, un champ vide est passé en `""` dans la phrase Gherkin.
- Vérification : sur une copie du `.feature`, j'ai remplacé « Total: $32.39 » par « Total: $32.40 » ; le scénario a échoué avec `Expected: "Total: $32.40"` et `Received: "Total: $32.39"`, puis j'ai supprimé la copie.
- Usage de l'IA : un assistant IA m'a aidée à structurer les Page Objects et les scénarios et à préparer les explications ; j'ai relu, exécuté et vérifié chaque fichier, et je sais expliquer chaque choix.
