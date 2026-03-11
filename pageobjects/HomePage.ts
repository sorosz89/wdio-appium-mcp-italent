import { ChainablePromiseElement } from 'webdriverio';

export default class HomePage {
    get firstProductCell(): ChainablePromiseElement {
        return $('-ios class chain:**/XCUIElementTypeCollectionView/XCUIElementTypeCell[1]');
    }

    get addToCartButton(): ChainablePromiseElement {
        // Assuming the add to cart button is inside the first product cell
        return this.firstProductCell.$('XCUIElementTypeButton');
    }

    async addFirstPhoneToCart() {
        await this.firstProductCell.waitForDisplayed();
        await this.addToCartButton.click();
    }
}
