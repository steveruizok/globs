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
    cy.window().should((win) => {
      expect(JSON.parse(win.localStorage.glob_aldata_v6).code[0].code).to.equal(
        "// saved draft"
      )
    })
    cy.reload()
    cy.get('[aria-label="Open code panel"]').click()
    cy.get(".monaco-editor")
    cy.window().should((win) => {
      expect(
        Reflect.get(win, "monaco").editor.getEditors()[0].getValue()
      ).to.equal("// saved draft")
    })
  })
})

describe("Local recovery", () => {
  it("keeps unreadable saved data intact", () => {
    cy.viewport(1440, 900)
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("glob_aldata_v6", "{")
        cy.stub(win, "alert").as("warning")
      },
    })
    cy.get("@warning").should("have.been.calledOnce")
    cy.get('[aria-label="Open code panel"]').click()
    cy.window().its("localStorage.glob_aldata_v6").should("equal", "{")
  })
})
