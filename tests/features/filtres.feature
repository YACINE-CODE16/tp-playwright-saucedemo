Feature: Filtrer les tâches

  Background:
    Given que je suis sur la page TodoMVC
    And les tâches suivantes :
      | A |
      | B |
      | C |
    And je complète la tâche "B"

  Scenario Outline: Le filtre <filtre> affiche les bonnes tâches
    When je filtre sur "<filtre>"
    Then la liste doit contenir <nombre> tâches

    Examples:
      | filtre    | nombre |
      | All       | 3      |
      | Active    | 2      |
      | Completed | 1      |
