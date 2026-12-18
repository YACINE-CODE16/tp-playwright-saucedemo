@parcours-1
Feature: Constituer son panier

  Parcours 1 (Yacine ALLAM). Le panier précède tout achat : chaque produit ajouté
  doit y apparaître une seule fois, avec le prix affiché dans le catalogue.

  Background:
    Given je suis connecté en tant que "standard_user"

  Scenario: Ajouter un produit met à jour le panier
    When j'ajoute le produit "Sauce Labs Backpack" au panier
    Then le badge du panier doit afficher "1"
    And le bouton du produit "Sauce Labs Backpack" doit afficher "Remove"

  Scenario: Le panier contient exactement les produits ajoutés, dans l'ordre
    When j'ajoute le produit "Sauce Labs Bike Light" au panier
    And j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    Then le panier doit contenir :
      | produit               | prix   |
      | Sauce Labs Bike Light | $9.99  |
      | Sauce Labs Backpack   | $29.99 |
    And le badge du panier doit afficher "2"

  Scenario: Retirer un produit depuis le panier
    Given j'ajoute le produit "Sauce Labs Bike Light" au panier
    And j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je retire le produit "Sauce Labs Bike Light" du panier
    Then le panier doit contenir :
      | produit             | prix   |
      | Sauce Labs Backpack | $29.99 |
    And le badge du panier doit afficher "1"

  Scenario: Retirer le dernier produit depuis le catalogue vide le panier
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    When je retire le produit "Sauce Labs Backpack" depuis le catalogue
    Then le badge du panier ne doit pas être affiché
    And le bouton du produit "Sauce Labs Backpack" doit afficher "Add to cart"
    When j'ouvre le panier
    Then le panier doit être vide

  Scenario: Ouvrir le panier sans rien ajouter
    When j'ouvre le panier
    Then le panier doit être vide
    And le badge du panier ne doit pas être affiché

  Scenario: Le panier est conservé quand on continue ses achats
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je continue mes achats
    And je recharge la page
    Then le badge du panier doit afficher "1"
    And le bouton du produit "Sauce Labs Backpack" doit afficher "Remove"

  Scenario Outline: Le panier reprend le prix du catalogue pour <produit>
    When j'ajoute le produit "<produit>" au panier
    And j'ouvre le panier
    Then le panier doit contenir :
      | produit   | prix   |
      | <produit> | <prix> |

    Examples:
      | produit                  | prix   |
      | Sauce Labs Bolt T-Shirt  | $15.99 |
      | Sauce Labs Fleece Jacket | $49.99 |
      | Sauce Labs Onesie        | $7.99  |
