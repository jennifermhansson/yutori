describe("Home page", () => {
  it("Makes sure start elements are visible", () => {
    cy.visit("http://localhost:5173");

    cy.get("[data-cy='yutori-logo']").should("be.visible");
    cy.get("[data-cy='dark-mode-toggle']").should("be.visible");
    cy.get("[data-cy='home-start-image']").should("be.visible");
    cy.get("[data-cy='home-heading']").should("be.visible");
    cy.get("[data-cy='login-button']").should("be.visible");
  });

  it("Logs in the user via Auth0 and navigates to the dashboard", () => {
    cy.env(["auth0_domain", "auth0_username", "auth0_password"]).then(
      ({ auth0_domain, auth0_username, auth0_password }) => {
        cy.visit("http://localhost:5173");
        cy.get("[data-cy='login-button']").click();

        cy.origin(
          `https://${auth0_domain}`,
          { args: { auth0_username, auth0_password } },
          ({ auth0_username, auth0_password }) => {
            cy.get('input[name="username"]').type(auth0_username);
            cy.get('input[name="password"]').type(auth0_password, {
              log: false,
            });
            cy.get('button[value="default"]').click();
          },
        );

        cy.url().should("include", "/dashboard");
        cy.get("[data-cy='dashboard-section']").should("be.visible");
      },
    );
  });
});
