@connexion
Feature: Connexion (socle commun)

  La connexion n'est pas un parcours : c'est le prérequis de tous les parcours,
  livré avec le socle commun. Chaque parcours commence par
  « Given je suis connecté en tant que "standard_user" ».

  Scenario: Un client standard se connecte et arrive sur le catalogue
    When je me connecte en tant que "standard_user"
    Then je dois arriver sur le catalogue des produits

  Scenario: Un mot de passe incorrect est refusé
    When je me connecte en tant que "standard_user" avec le mot de passe "mauvais_mdp"
    Then le message d'erreur de connexion doit être "Epic sadface: Username and password do not match any user in this service"
    And je dois rester sur la page de connexion

  Scenario: Un compte bloqué ne peut pas se connecter
    When je me connecte en tant que "locked_out_user"
    Then le message d'erreur de connexion doit être "Epic sadface: Sorry, this user has been locked out."
    And je dois rester sur la page de connexion
