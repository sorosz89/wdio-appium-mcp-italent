Feature: Login with invalid credentials
  As a user
  I want to see an error message when I enter invalid credentials
  So that I know my login attempt failed

  Scenario: User enters invalid username and password
    Given I am on the login screen
    When I login with username "invalidUser" and password "wrongPass"
    Then I should see an error message

  Scenario: User enters empty password
    Given I am on the login screen
    When I login with username "invalidUser" and password ""
    Then I should see an error message

  Scenario: User sees specific error message for invalid credentials
    Given I am on the login screen
    When I login with username "invalidUser" and password "wrongPass"
    Then I should see the error message "Incorrect email or password"
