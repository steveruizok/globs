import { defaultData } from "lib/data"
import history from "lib/history"
import migrate from "lib/migrations"

describe("Local projects", () => {
  it("preserves code and preferences in documents mislabeled version 1", () => {
    const project = structuredClone(defaultData)
    project.version = "1"
    project.code[0].code = "// my drawing"
    expect(migrate(project).code[0].code).to.equal("// my drawing")
    expect(project.preferences.theme).to.equal("dark")
  })

  it("never saves read-only projects over the local document", () => {
    const write = cy.stub(Storage.prototype, "setItem")
    history.save({ ...defaultData, readOnly: true })
    expect(write).not.to.have.been.called
  })
})
