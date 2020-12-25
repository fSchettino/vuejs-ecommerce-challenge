// https://docs.cypress.io/api/introduction/api.html

describe("Products page test suite", () => {
  beforeEach(() => {
    cy.visit("/products");
    cy.url().should("include", "products");
  });

  it("contains 'JS Challenge' brand name", () => {
    cy.contains("h1", "JS Challenge");
  });

  it("contains 'Events in Roma' venue information", () => {
    cy.contains("h2", "Events in Roma");
  });

  it("contains 'Showing items form 1 to 6' products range information ", () => {
    cy.contains("p", "Showing items form 1 to 6");
  });

  it("contains 'JS Challenge - Developed by Fabio Schettino' in footer side note", () => {
    cy.contains("p", "JS Challenge - Developed by Fabio Schettino");
  });

  it("shows six products on page load", () => {
    cy.get("[data-cy=productList]")
      .children()
      .should("have.length", 6);
  });

  it("shows bag dropdown when products are added to bag", () => {
    cy.get("[data-cy=addToBagButton]").click({ multiple: true });
    cy.get("[data-cy=bagDropdown]").should("be.visible");
  });

  it("bag contains six products", () => {
    cy.get("[data-cy=bagProductList]")
      .children()
      .should("have.length", 6);
  });

  it("bag products counter value is six", () => {
    cy.get("[data-cy=bagProductsCount]").contains("6");
  });

  it("shows wishlist dropdown when products are added to wishlist", () => {
    cy.get("[data-cy=addToWishListButton]").click({ multiple: true });
    cy.get("[data-cy=wishListDropdown]").should("be.visible");
  });

  it("wishlist contains six products", () => {
    cy.get("[data-cy=wishListProductList]")
      .children()
      .should("have.length", 6);
  });

  it("wishlist products counter value is six", () => {
    cy.get("[data-cy=wishListProductsCount]").contains("6");
  });
});
