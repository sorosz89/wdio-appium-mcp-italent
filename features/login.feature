Feature: Login functionality
  As a user
  I want to log in with valid credentials
  So that I can access the app

  Scenario Outline: User logs in with valid credentials
    Given I am on the login screen
    When I login with username "<username>" and password "<password>"
    Then I should be logged in successfully

    Examples:
      | username             | password  |
      | testuser@mobitru.com | password1 |
