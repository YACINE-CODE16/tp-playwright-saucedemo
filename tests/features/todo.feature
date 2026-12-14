Feature: Gérer des tâches dans TodoMVC

  Background:
    Given que je suis sur la page TodoMVC

  Scenario: Ajouter et gérer des tâches
    When j'ajoute la tâche "coder le module d'authentification"
    And j'ajoute la tâche "Ecrire les tests unitaires"
    And j'ajoute la tâche "Déployer sur github"
    And je complète la tâche "Ecrire les tests unitaires"
    Then la tâche "Ecrire les tests unitaires" doit être visible
    And le compteur doit afficher "2 items left"
    When je supprime les tâches terminées
    Then la tâche "Ecrire les tests unitaires" ne doit plus être visible

  Scenario: Le filtre Active masque les tâches terminées
    When j'ajoute la tâche "Lire le sujet"
    And j'ajoute la tâche "Écrire le test"
    And je complète la tâche "Lire le sujet"
    And je filtre sur "Active"
    Then la tâche "Lire le sujet" ne doit plus être visible
    And la liste doit contenir 1 tâche
