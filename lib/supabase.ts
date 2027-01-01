import type { SupabaseClient } from "@supabase/supabase-js"
import { IData, IProject } from "./types"

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_KEY
let client: SupabaseClient

async function projectsClient() {
  if (!url || !key) throw new Error("Sharing is unavailable on this site.")
  const { createClient } = await import("@supabase/supabase-js")
  return (client ??= createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  }))
}

function getDocumentFromData(data: IData): IProject {
  const { id, name, nodes, globs, groups, pages, code, version } = data

  return {
    id,
    name,
    nodes,
    globs,
    groups,
    pages,
    version,
    code,
  }
}

/**
 * Create a new shared project. Visits to the project URL will display the project.
 * @param name
 * @param document
 * @returns
 */
export async function createSharedProject(data: IData) {
  const document = getDocumentFromData(data)
  return (await projectsClient())
    .from("projects")
    .insert([{ name: data.name, document }])
    .select("uuid")
}

/**
 * Get a shared project from the database using the document id.
 * @param url
 * @returns
 */
export async function fetchSharedProject(data: IData) {
  return (await projectsClient())
    .from("projects")
    .select("uuid")
    .eq("document->>id", data.id)
}

/**
 * Update a shared project.
 * @param id
 * @param name
 * @param json
 * @returns
 */
export async function updateSharedProject(data: IData, uuid: string) {
  const { name } = data
  const document = getDocumentFromData(data)
  return (await projectsClient())
    .from("projects")
    .update({ name, document })
    .eq("uuid", uuid)
}

/**
 * Delete (unshare) a shared project. Visits to the project URL will no longer return the project.
 * @param url
 * @returns
 */
export async function deleteSharedProject(data: IData, uuid: string) {
  return (await projectsClient()).from("projects").delete().eq("uuid", uuid)
}

/**
 * Get a shared project from the database.
 * @param url
 * @returns
 */
export async function fetchSharedProjectByUuid(uuid: string) {
  if (!url || !key) return { data: [], error: null }
  return (await projectsClient())
    .from("projects")
    .select("name, document")
    .eq("uuid", uuid)
}
