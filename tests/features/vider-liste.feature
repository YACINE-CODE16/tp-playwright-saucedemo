Feature: Vider toute la liste d'un coup

  Background:
    Given que je suis sur la page TodoMVC
    And les tâches suivantes :
      | Répondre aux mails |
      | Préparer la démo   |

  Scenario: Le bouton de suppression est absent tant que rien n'est terminé
    Then le bouton de suppression ne doit pas être visible

  Scenario: Le bouton de suppression apparaît dès qu'une tâche est terminée
    When je complète la tâche "Préparer la démo"
    Then le bouton de suppression doit être visible

  Scenario: Cocher toutes les tâches puis les supprimer vide la liste
    When je coche toutes les tâches
    Then le compteur doit afficher "0 items left"
    When je supprime les tâches terminées
    Then la liste doit contenir 0 tâches
    And le bouton de suppression ne doit pas être visible
