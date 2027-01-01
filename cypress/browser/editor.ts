describe("Code panel", () => {
  it("keeps the latest draft when closed and reloaded", () => {
    cy.viewport(1440, 900)
    cy.visit("/")
    cy.get('[aria-label="Open code panel"]').click()
    cy.get(".monaco-editor", { timeout: 15000 })
    cy.window().then((win) => {
      const monaco = Reflect.get(win, "monaco")
      monaco.editor.getEditors()[0].setValue("// saved draft")
    })
    cy.get('[aria-label="Close code panel"]').click()
    cy.reload()
    cy.get('[aria-label="Open code panel"]').click()
    cy.get(".monaco-editor").should("contain.text", "saved draft")
  })
})
