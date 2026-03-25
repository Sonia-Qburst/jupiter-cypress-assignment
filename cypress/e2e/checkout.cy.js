describe('Checkout Flow', () => {

    beforeEach(() => {
        cy.visit('https://jupiter.cloud.planittesting.com/#/shop');
    });

    it('Validate checkout and purchase', () => {

        // Add item
        cy.contains('Stuffed Frog').parent().contains('Buy').click();

        cy.get('#nav-cart').click();
        cy.contains('Checkout').click();

        // Validate error messages
        cy.contains('Submit').click();

        cy.contains('Forename is required').should('be.visible');
        cy.contains('Email is required').should('be.visible');
        cy.contains('Address is required').should('be.visible');

        // Fill data from fixture
        cy.fixture('user').then((user) => {

            cy.get('#forename').type(user.forename);
            cy.get('#surname').type(user.surname);
            cy.get('#email').type(user.email);
            cy.get('#address').type(user.address);

        });

        cy.get('#cardType').select('Visa');
        cy.contains('Card Number')
            .parent()
            .find('input')
            .type('1234 5678 9012 3456');



        cy.contains('Submit').click();

        // Verify success
        cy.contains('Thanks').should('be.visible');
    });

});