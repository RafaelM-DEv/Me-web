describe("RootLayout component", () => {
    it("renders the layout and its children", () => {
        cy.visit("/");

        cy.get("header").should("exist");

        cy.get("body").should("exist");

        cy.get("[data-testid='home']").should("exist");
    });
});
