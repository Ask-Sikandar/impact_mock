Feature: Target Function Classification
  As a developer
  I want to test the target function
  So that I can ensure it correctly classifies input numbers

  Scenario: Classify negative numbers
    When I pass 5 to the target function
    Then it should return "negative"

  Scenario: Classify zero
    When I pass 0 to the target function
    Then it should return "zero"

  Scenario: Classify one
    When I pass 1 to the target function
    Then it should return "one"

  Scenario: Classify two
    When I pass 2 to the target function
    Then it should return "two"

  Scenario: Classify small numbers
    When I pass 5 to the target function
    Then it should return "small number"

  Scenario: Classify medium numbers
    When I pass 50 to the target function
    Then it should return "medium number"

  Scenario: Classify large numbers
    When I pass 500 to the target function
    Then it should return "large number" 