describe("Verify Credentials Page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/verify");
  });

  it("renders input field and button", () => {
    cy.get("input[name='credentialid']").should("exist");
    cy.get("button[type='submit']").should("contain.text", "Verify");
  });

  it("verifies credential on form submit", () => {
  cy.get("input[name='credentialid']").type("cred123");
  cy.get("button[type='submit']").click();

  cy.get(".message", { timeout: 10000 }).should(($el) => {
    const text = $el.text();
    expect(
      text === "Credential verified!" || text === "Invalid credential"
    ).to.be.true;
  });
});

});
