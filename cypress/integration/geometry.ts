import { IData } from "types"
import { updateGlobPoints } from "lib/utils"

describe("Selection geometry", () => {
  it("updates adjacent curves while preserving unrelated points", () => {
    cy.fixture<IData>("project").then((data) => {
      data.nodes.c = { ...data.nodes.a, id: "c" }
      data.nodes.d = { ...data.nodes.b, id: "d" }
      data.globs.h = { ...data.globs.g, id: "h", nodes: ["c", "b"] }
      data.globs.i = { ...data.globs.g, id: "i", nodes: ["c", "d"] }
      data.globIds = ["g", "h", "i"]
      data.selectedNodes = []
      data.selectedGlobs = ["g"]
      updateGlobPoints(data)
      const { h, i } = data.globs
      const adjacent = h.points
      const unrelated = i.points
      data.nodes.b.point = [240, 10]
      updateGlobPoints(data, "selection")
      expect(h.points).not.to.equal(adjacent)
      expect(i.points).to.equal(unrelated)
    })
  })
})
