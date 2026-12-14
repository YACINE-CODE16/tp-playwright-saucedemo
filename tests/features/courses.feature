Feature: Liste de courses

  Background:
    Given que je suis sur la page TodoMVC
    And les tâches suivantes :
      | Pain   |
      | Lait   |
      | Pommes |

  Scenario: Les articles ajoutés apparaissent tous
    Then la liste doit contenir 3 tâches
    And le compteur doit afficher "3 items left"

  Scenario: Un article acheté reste dans la liste mais n'est plus compté
    When je complète la tâche "Lait"
    Then la tâche "Lait" doit être terminée
    And la liste doit contenir 3 tâches
    And le compteur doit afficher "2 items left"

  Scenario: Afficher seulement les articles restant à acheter
    When je complète la tâche "Lait"
    And je filtre sur "Active"
    Then la tâche "Lait" ne doit plus être visible
    And la liste doit contenir 2 tâches

  Scenario: Retirer un article devenu inutile
    When je supprime la tâche "Pommes"
    Then la tâche "Pommes" ne doit plus être visible
    And la liste doit contenir 2 tâches

  Scenario: Retirer d'un coup les articles achetés
    When je complète la tâche "Pain"
    And je complète la tâche "Lait"
    And je supprime les tâches terminées
    Then la liste doit contenir 1 tâche
    And la tâche "Pommes" doit être visible

  Scenario: Retrouver sa liste après rechargement
    When je complète la tâche "Pain"
    And je recharge la page
    Then la liste doit contenir 3 tâches
    And la tâche "Pain" doit être terminée
    And le compteur doit afficher "2 items left"
