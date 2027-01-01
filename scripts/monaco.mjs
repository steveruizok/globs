import { cpSync } from "node:fs"
import monaco from "monaco-editor/package.json" with { type: "json" }

cpSync("node_modules/monaco-editor/min/vs", `public/monaco/${monaco.version}/vs`, {
  recursive: true,
})
