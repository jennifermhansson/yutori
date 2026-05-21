describe("Daily Check-In", () => {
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

        cy.log("=== Lyckades logga in på Auth0 med Kalle===");

        cy.url().should("include", "/dashboard");
        cy.get("[data-cy='dashboard-section']").should("be.visible");

        cy.log(
          "=== Navigerade till dashboard du är bakom en protected route ===",
        );

        cy.clearLocalStorage("daily-check-in-prompt-dismissed");
        cy.get("[data-cy='prompt-entry-button']").should("be.visible");
        cy.log("=== Rensa localStorage och visa Check in prompt ===");

        cy.url().should("include", "/dashboard");
        cy.get("[data-cy='prompt-entry-button']").click();

        cy.url().should("include", "/daily-check-in-wizard");

        cy.get("[data-cy='wizard-cancel-button']").should("be.visible");
        cy.get("[data-cy='wizard-next-button']").should("be.visible");
        cy.get("[data-cy='wizard-advanced-form-button']").should("be.visible");

        cy.get("[data-cy='sleep-hour-slider']").should("be.visible");
        cy.get("[data-cy='sleep-rating']").should("be.visible");

        cy.get("[data-cy='wizard-next-button']").click();

        cy.get("[data-cy='symptoms-title']").should("be.visible");

        cy.get("[data-cy='wizard-next-button']").click();

        cy.get("[data-cy='mood-title']").should("be.visible");
        cy.get("[data-cy='wizard-finish-button']").should("be.visible");

        cy.get("[data-cy='wizard-back-button']").click();
        cy.get("[data-cy='wizard-back-button']").click();
        cy.get("[data-cy='wizard-cancel-button']").click();

        cy.log("=== Här backar vi hela vägen och trycker på Cancel ===");

        cy.get("[data-cy='prompt-entry-button']").click();
        cy.url().should("include", "/daily-check-in-wizard");

        cy.log("=== Startat wizard ===");

        // FYI mantine slider is a bit tricky to test, we have to click on the slider and then send right arrow key presses to increase the value
        cy.get("[data-cy='sleep-hour-slider']")
          .find('[role="slider"]')
          .click()
          .type(
            "{rightarrow}{rightarrow}{rightarrow}{rightarrow}{rightarrow}{rightarrow}{rightarrow}",
          );
          
        cy.get("[data-cy='sleep-rating']")
          .find('input[value="3"]')
          .click({ force: true });

        cy.get("[data-cy='wizard-next-button']").click();

        cy.log("=== Wizard steg2 ===");

        cy.get("[data-cy='symptoms-title']").should("be.visible");
        cy.get("[data-cy='symptom-switch']").then((switches) => {
          const random = Math.floor(Math.random() * switches.length);
          cy.wrap(switches[random]).click({ force: true });
        });

        cy.get("[data-cy='wizard-next-button']").click();

        cy.log("=== Wizard steg3 ===");

        cy.get("[data-cy='mood-title']").should("be.visible");
        cy.get("[data-cy='mood-switch']").then((switches) => {
          const random = Math.floor(Math.random() * switches.length);
          cy.wrap(switches[random]).click({ force: true });
        });

        cy.get("[data-cy='wizard-finish-button']").click();
        cy.contains("Success!").should("be.visible");

        cy.log("=== Wizard Success! ===");

        cy.get("[data-cy='profile-button']").click();

        cy.get("[data-cy='logout-button']").click();

        cy.log("=== Användare loggar ut ===");

        cy.get("[data-cy='login-button']").should("be.visible");
      },
    );
  });
});
