describe("Issue Credentials Page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/issue"); 
  });

  it("renders the form fields", () => {
    cy.get("input[name='name']").should("exist");
    cy.get("input[name='email']").should("exist");
    cy.get("input[name='credentialid']").should("exist");
    cy.get("button[type='submit']").should("contain.text", "Issue Credential");
  });

  it("submits form and shows result", () => {
    cy.get("input[name='name']").type("Alice");
    cy.get("input[name='email']").type("alice@example.com");
    cy.get("input[name='credentialid']").type("cred123");

    cy.get("button[type='submit']").click();

    cy.get(".message").should("exist").and("contain.text", "Credential issued!");
    

    cy.get(".message").click();
    cy.window().then((win) => {
    cy.stub(win.navigator.clipboard, 'writeText').as('clipboardWrite');
    });

    cy.get(".message").click();

    cy.get("@clipboardWrite").should("have.been.calledWith", "cred123");
    cy.window().then((win) => {
      win.navigator.clipboard.readText().then((text) => {
        expect(text).to.eq("cred123");
      });
    });
    });

});
