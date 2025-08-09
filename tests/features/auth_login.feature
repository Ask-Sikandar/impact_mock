Feature: User login
  As a registered user
  I want to log in
  So that I can access protected resources

  Scenario: Successful login after signup
    Given I signed up with email "loginuser@example.com" and password "Secret123!"
    When I send a login request with the same credentials
    Then I receive a 200 response with a JWT token

  Scenario: Login with unknown user fails
    Given I have credentials email "unknown@example.com" and password "Secret123!"
    When I send a login request
    Then I receive a 401 response with error "invalid credentials"


