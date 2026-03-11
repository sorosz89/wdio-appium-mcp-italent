Feature: Login and add phone to cart
  As a user
  I want to log in and add a phone to my cart
  So that I can purchase it

  Scenario Outline: User logs in and adds a phone to cart
    Given I am on the login screen
    When I login with username "<username>" and password "<password>"
    And I add the first phone to the cart
    Then I should see the cart updated

    Examples:
      | username             | password  |
      | testuser@mobitru.com | password1 |
