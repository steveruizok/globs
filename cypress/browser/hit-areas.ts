describe("Button hit areas", () => {
  for (const width of [320, 390, 1440]) {
    it(`keeps toolbar icons and padding clickable at ${width}px`, () => {
      cy.viewport(width, 900)
      cy.visit("/")
      cy.get("#canvas path.fill-soft").should("have.length", 3)
      cy.get('button[title="Toggle Fill"]')
        .parent()
        .parent()
        .find("button")
        .should(($buttons) => {
          for (const button of $buttons.toArray()) {
            const r = button.getBoundingClientRect()
            expect(r.width, button.title).to.be.at.least(24)
            expect(r.height, button.title).to.be.at.least(24)
            expect(r.left, button.title).to.be.at.least(0)
            expect(r.right, button.title).to.be.at.most(width + 0.1)
            // Ask the browser what would actually receive the pointer.
            for (let x = 2; x < r.width; x += 3) {
              for (let y = 2; y < r.height; y += 3) {
                const hit = button.ownerDocument.elementFromPoint(
                  r.left + x,
                  r.top + y
                )
                if (hit !== button)
                  throw new Error(
                    `${button.title} at ${x},${y} hit ${hit?.tagName}`
                  )
              }
            }
          }
        })

      const fill = 'button[title="Toggle Fill"]'
      cy.get(fill).then(($button) => {
        const button = $button[0]
        const r = button.getBoundingClientRect()
        const icon = button.querySelector("circle").getBoundingClientRect()
        const clicks = cy.spy()
        const canvasPresses = cy.spy()
        button.addEventListener("click", clicks)
        button.ownerDocument
          .querySelector("#canvas")
          .closest("svg")
          .addEventListener("pointerdown", canvasPresses)
        // Filled center, circle stroke, then empty padding on each side.
        const xs = [r.width / 2, icon.right - r.left, 3, r.width - 3]
        xs.forEach((x, i) => {
          cy.get(fill).click(Math.round(x), Math.round(r.height / 2))
          cy.get("#canvas path.fill-flat").should("have.length", i % 2 ? 0 : 3)
          cy.then(() => {
            expect(clicks.callCount).to.equal(i + 1)
            expect(canvasPresses.callCount).to.equal(0)
          })
        })
      })
    })
  }

  it("locks the clicked row without changing the selected node", () => {
    cy.viewport(1440, 900)
    cy.visit("/")
    cy.contains("button", "Node 2").click(18, 14)
    const lock = '[aria-label="Lock Node 1"]'
    cy.get(lock).click("center").should("have.attr", "aria-pressed", "true")
    cy.get('[aria-label="Lock Node 2"]').should(
      "have.attr",
      "aria-pressed",
      "false"
    )
    cy.contains("button", "Node 2").should("have.attr", "data-selected", "true")
    cy.get(lock).click(25, 14).should("have.attr", "aria-pressed", "false")
    cy.get('[title="Undo"]').click()
    cy.get(lock).should("have.attr", "aria-pressed", "true")
    cy.get(lock).focus()
    cy.press(Cypress.Keyboard.Keys.SPACE)
    cy.get(lock).should("have.attr", "aria-pressed", "false")
  })
})
