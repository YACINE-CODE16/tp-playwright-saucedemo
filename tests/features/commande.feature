@parcours-2
Feature: Passer commande

  Parcours 2 (Mayssam). La commande génère le chiffre d'affaires : elle ne doit partir
  qu'avec des informations de livraison complètes et un total juste.

  Background:
    Given je suis connecté en tant que "standard_user"

  Scenario: Une commande complète est confirmée avec le bon total
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je passe commande
    And je renseigne le prénom "Ada", le nom "Lovelace" et le code postal "75015"
    And je valide mes informations
    Then le récapitulatif doit afficher "Item total: $29.99", "Tax: $2.40" et "Total: $32.39"
    When je termine la commande
    Then la commande doit être confirmée avec le message "Thank you for your order!"
    And le badge du panier ne doit pas être affiché

  Scenario: Le total additionne plusieurs articles
    Given j'ajoute le produit "Sauce Labs Bike Light" au panier
    And j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je passe commande
    And je renseigne le prénom "Ada", le nom "Lovelace" et le code postal "75015"
    And je valide mes informations
    Then le récapitulatif doit afficher "Item total: $39.98", "Tax: $3.20" et "Total: $43.18"

  Scenario: Le prénom est obligatoire
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je passe commande
    And je renseigne le prénom "", le nom "Lovelace" et le code postal "75015"
    And je valide mes informations
    Then le message d'erreur de la commande doit être "Error: First Name is required"
    And je dois rester sur l'étape des informations de livraison

  Scenario: Le nom est obligatoire
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je passe commande
    And je renseigne le prénom "Ada", le nom "" et le code postal "75015"
    And je valide mes informations
    Then le message d'erreur de la commande doit être "Error: Last Name is required"
    And je dois rester sur l'étape des informations de livraison

  Scenario: Le code postal est obligatoire
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je passe commande
    And je renseigne le prénom "Ada", le nom "Lovelace" et le code postal ""
    And je valide mes informations
    Then le message d'erreur de la commande doit être "Error: Postal Code is required"
    And je dois rester sur l'étape des informations de livraison

  Scenario: Annuler la saisie ramène au panier sans le vider
    Given j'ajoute le produit "Sauce Labs Backpack" au panier
    And j'ouvre le panier
    When je passe commande
    And j'annule la saisie de mes informations
    Then le panier doit contenir :
      | produit             | prix   |
      | Sauce Labs Backpack | $29.99 |
    And le badge du panier doit afficher "1"
