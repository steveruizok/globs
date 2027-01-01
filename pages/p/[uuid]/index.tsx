import type { PageProps } from "lib/shared-page"
export { getServerSideProps } from "lib/shared-page"
import dynamic from "next/dynamic"
import useTheme from "hooks/useTheme"
import Loading from "components/loading"
const Editor = dynamic(() => import("components/editor"), {
  ssr: false,
  loading: function WhileLoading() {
    return <Loading />
  },
})

export default function ProjectPage({ uuid, project }: PageProps) {
  useTheme()

  return <Editor isShareLink={true} key={uuid} project={project} />
}
