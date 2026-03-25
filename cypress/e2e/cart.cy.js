describe('Cart Functionality', () => {

    beforeEach(() => {
        cy.visit('https://jupiter.cloud.planittesting.com/#/shop');
    });

    it('Add multiple items and verify cart', () => {

        // Add items
        cy.contains('Stuffed Frog').parent().contains('Buy').click();
        cy.contains('Stuffed Frog').parent().contains('Buy').click();
        cy.contains('Fluffy Bunny').parent().contains('Buy').click();

        // Go to cart
        cy.get('#nav-cart').click();

        // Verify items exist
        cy.contains('Stuffed Frog').should('exist');
        cy.contains('Fluffy Bunny').should('exist');

        // Verify cart count
        cy.get('.cart-count').should('contain', '3');
    });



    it('Remove item from cart', () => {

        cy.visit('https://jupiter.cloud.planittesting.com/#/shop');

        cy.contains('Stuffed Frog').parent().contains('Buy').click();

        cy.get('#nav-cart').click();


        cy.contains('Empty Cart').click();
        cy.contains('Yes').should('be.visible').click();


        cy.contains('Stuffed Frog').should('not.exist');
    });


    it('Empty cart functionality', () => {

        cy.visit('https://jupiter.cloud.planittesting.com/#/shop');

        cy.contains('Stuffed Frog').parent().contains('Buy').click();
        cy.contains('Fluffy Bunny').parent().contains('Buy').click();

        cy.get('#nav-cart').click();

        cy.contains('Empty Cart').click();

        cy.contains('Yes').should('be.visible').click();
    });

});