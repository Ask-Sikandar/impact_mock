Feature: User signup
  As a visitor
  I want to create an account
  So that I can log in later

  Scenario: Successful signup
    Given I have a unique email "newuser@example.com" and password "Passw0rd!"
    When I send a signup request
    Then I receive a 201 response with message "user created"


