describe("template spec", () => {
  it("passes", () => {
    cy.visit("http://localhost:5173");

    cy.get("#LogoContainer svg").should("exist");
  });
});
