import ProjectPreview from "components/project-preview"
import type { PageProps } from "lib/shared-page"
export { getServerSideProps } from "lib/shared-page"

export default function CleanProjectPage({ project }: PageProps) {
  return <ProjectPreview document={project.document} />
}
