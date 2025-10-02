describe("Home component", () => {
    beforeEach(() => {
        cy.visit("/");
    });

    it("renders the home component", () => {
        cy.get('[data-testid="home"]').should("exist");
    });

    it("renders the Performance component", () => {
        cy.get('[data-testid="performance"]').should("exist");
    });

    it("renders the Availability component", () => {
        cy.get('[data-testid="availability"]').should("exist");
    });

    it("renders the Maintenance component", () => {
        cy.get('[data-testid="maintenance"]').should("exist");
    });

    it("renders the Efficiency component", () => {
        cy.get('[data-testid="efficiency"]').should("exist");
    });

    it("renders the Alerts component", () => {
        cy.get('[data-testid="alerts"]').should("exist");
    });

    it("renders the Consumption component", () => {
        cy.get('[data-testid="consumption"]').should("exist");
    });
});
