import migrate from "./migrations"
import type { IData } from "./types"

const key = "glob_aldata_v6"
let blocked = false
let warned = false

export function readLocalProject(): IData | null {
  try {
    const saved = window.localStorage.getItem(key)
    if (saved === null) return null
    const doc = migrate(JSON.parse(saved))
    if (!doc.nodes || !doc.globs || !doc.code?.[0]) throw new Error()
    doc.readOnly = false
    return doc
  } catch {
    // Keep the original bytes intact so the user can recover them.
    blocked = true
    window.alert(
      "Globs couldn't read your saved drawing. Local saving is paused. Copy your SVG and code before leaving this page."
    )
    return null
  }
}

export function writeLocalProject(data: IData): boolean {
  if (blocked || data.readOnly || typeof window === "undefined") return false
  try {
    window.localStorage.setItem(key, JSON.stringify(data))
    warned = false
    return true
  } catch {
    if (!warned) {
      window.alert(
        "Globs couldn't save this drawing. Check your browser's storage settings and copy your SVG and code before leaving."
      )
      warned = true
    }
    return false
  }
}
