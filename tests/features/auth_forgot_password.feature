Feature: Forgot password
  As a registered user
  I want to request a password reset
  So that I can recover my account

  Scenario: Requesting password reset
    Given I have an email "resetme@example.com"
    When I send a forgot password request
    Then I receive a 200 response with a reset token


