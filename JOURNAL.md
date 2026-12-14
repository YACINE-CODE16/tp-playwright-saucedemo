# Journal de bord

## Séance 1
- Ce que j'ai appris : écrire un test Playwright avec une action puis un `expect`. Sans vérification, le test ne prouve rien.
- Ce qui m'a bloqué, et comment je m'en suis sorti : cibler la case d'une seule tâche. J'ai filtré la ligne par son texte avant de cocher.
- Ce que je suis maintenant capable de faire seul : lancer les tests sur les trois navigateurs et regrouper des tests avec `describe` et `beforeEach`.

## Séance 2
- Ce que j'ai appris : le Page Object Model range les locators dans une classe. Si l'écran change, je corrige à un seul endroit.
- Ce qui m'a bloqué, et comment je m'en suis sorti : « Lire » correspondait aussi à « Relire la PR ». J'ai créé une méthode qui cherche le titre exact.
- Ce que je suis maintenant capable de faire seul : ajouter une méthode à un Page Object et écrire un test sans locator.

## Séance 3
- Ce que j'ai appris : écrire des scénarios en Gherkin et relier chaque phrase à une fonction qui appelle TodoPage.
- Ce qui m'a bloqué, et comment je m'en suis sorti : la phrase au singulier « 1 tâche » devait aussi être reconnue. J'ai écrit `tâche(s)`.
- Ce que je suis maintenant capable de faire seul : écrire un scénario, ajouter l'étape manquante et lire un échec.

### Questions de la séance 3
1. `14 scenarios (14 passed)`, `80 steps (80 passed)`, `0m07.277s`. Mes fichiers contiennent 55 lignes Given / When / Then / And, mais le `Background` est rejoué avant chaque scénario et le `Scenario Outline` une fois par ligne d'exemple.
2. `Expected: "5 items left"`, `Received: "2 items left"`, dans `tests/features/todo.feature`, ligne 12. J'avais remplacé « 2 items left » par « 5 items left ».
3. Avant : `la liste doit contenir {int} tâches`. Après : `la liste doit contenir {int} tâche(s)`. Avec la première version, les phrases au singulier sont `undefined` (2 scénarios).
4. L'échec arrive à l'étape « le compteur doit afficher "5 items left" ». À l'écran il y a trois tâches, « Ecrire les tests unitaires » est cochée et barrée, et le compteur affiche « 2 items left ».
5. `npm run test:bdd` : environ 9 s. `npx playwright test --project=chromium` : environ 3 s. Cucumber est plus lent : il joue les scénarios l'un après l'autre, alors que Playwright les répartit en parallèle.
6. Deux fichiers, une ligne dans chacun : `tests/pages/TodoPage.ts` et `tests/todo.spec.ts`. Les fichiers `.feature` et les steps ne changent pas.

## Séance 4
- Ce que j'ai appris : GitHub Actions rejoue les tests Playwright et Cucumber à chaque Pull Request, sur une machine neuve.
- Ce qui m'a bloqué, et comment je m'en suis sorti : l'envoi du workflow demande la permission `workflow`. Il faut l'ajouter à la connexion GitHub.
- Ce que je suis maintenant capable de faire seul : mettre en place un workflow, suivre son exécution et télécharger les rapports.
