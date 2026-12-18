# Plan de tests : SauceDemo

Les résultats attendus ci-dessous sont écrits **avant** l'automatisation. Les textes entre guillemets sont ceux affichés par le site, au caractère près.

## Contexte

- **Site** : [saucedemo.com](https://www.saucedemo.com/), boutique de démonstration. Aucun achat réel.
- **Comptes** : `standard_user` (client normal) et `locked_out_user` (compte bloqué).
- **Mot de passe** : affiché sur la page d'accueil du site. Il n'est jamais écrit dans le dépôt : il est lu dans `process.env.SAUCE_PASSWORD` (fichier `.env` en local, secret GitHub en CI).
- **Données produits** :

| Produit | Prix |
|---|---|
| Sauce Labs Backpack | $29.99 |
| Sauce Labs Bike Light | $9.99 |
| Sauce Labs Bolt T-Shirt | $15.99 |
| Sauce Labs Fleece Jacket | $49.99 |
| Sauce Labs Onesie | $7.99 |

## Socle commun : connexion (prérequis, pas un parcours)

Tous les parcours commencent connectés. La connexion fait donc partie du socle commun et doit toujours fonctionner.

| Cas | Données | Résultat attendu |
|---|---|---|
| Connexion réussie | `standard_user` + bon mot de passe | Page `/inventory.html`, titre « Products » |
| Mot de passe incorrect (négatif) | `standard_user` + `mauvais_mdp` | Message « Epic sadface: Username and password do not match any user in this service », on reste sur la page de connexion |
| Compte bloqué (négatif) | `locked_out_user` + bon mot de passe | Message « Epic sadface: Sorry, this user has been locked out. », on reste sur la page de connexion |

## Parcours 1 : constituer son panier (Yacine ALLAM)

**Justification métier** : le panier est l'étape qui précède tout achat. Si un produit ajouté n'y apparaît pas, ou avec un mauvais prix, la vente est perdue ou fausse.

Prérequis : connecté en tant que `standard_user`, panier vide.

| # | Scénario | Données | Résultat attendu |
|---|---|---|---|
| 1.1 | Ajouter un produit | Sauce Labs Backpack | Badge du panier « 1 », le bouton du produit devient « Remove » |
| 1.2 | Le panier contient exactement les produits ajoutés | Bike Light puis Backpack | Panier « Your Cart » : Sauce Labs Bike Light $9.99 puis Sauce Labs Backpack $29.99, dans l'ordre d'ajout. Badge « 2 » |
| 1.3 | Retirer un produit depuis le panier | Bike Light + Backpack, retirer Bike Light | Il ne reste que Sauce Labs Backpack $29.99, badge « 1 » |
| 1.4 | Retirer le dernier produit depuis le catalogue | Backpack ajouté puis retiré | Plus de badge, panier vide, bouton revenu à « Add to cart » |
| 1.5 | Ouvrir le panier sans rien ajouter (négatif) | aucun produit | Panier « Your Cart » sans aucun article, pas de badge |
| 1.6 | Le panier est conservé | Backpack, « Continue Shopping » puis rechargement | Badge toujours « 1 », bouton toujours « Remove » |
| 1.7 | Le prix dans le panier est celui du catalogue | Bolt T-Shirt, Fleece Jacket, Onesie | $15.99, $49.99, $7.99 |

## Parcours 2 : passer commande (Maïsam)

**Justification métier** : c'est l'étape qui génère le chiffre d'affaires. Une commande ne doit partir qu'avec des informations de livraison complètes et un total juste.

Prérequis : connecté en tant que `standard_user`, au moins un produit dans le panier.

| # | Scénario | Données | Résultat attendu |
|---|---|---|---|
| 2.1 | Commande complète | Backpack, Ada / Lovelace / 75015 | Récapitulatif « Checkout: Overview » : « Item total: $29.99 », « Tax: $2.40 », « Total: $32.39 ». Après « Finish » : « Checkout: Complete! », « Thank you for your order! », plus de badge panier |
| 2.2 | Total de plusieurs articles | Bike Light + Backpack | « Item total: $39.98 », « Tax: $3.20 », « Total: $43.18 » |
| 2.3 | Prénom manquant (négatif) | prénom vide | « Error: First Name is required », on reste sur « Checkout: Your Information » |
| 2.4 | Nom manquant (négatif) | nom vide | « Error: Last Name is required » |
| 2.5 | Code postal manquant (négatif) | code postal vide | « Error: Postal Code is required » |
| 2.6 | Annuler la saisie | « Cancel » sur l'étape 1 | Retour au panier « Your Cart », articles toujours présents |
