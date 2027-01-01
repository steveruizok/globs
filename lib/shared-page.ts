import { GetServerSidePropsContext, GetServerSidePropsResult } from "next"
import { IProject } from "lib/types"
import { fetchSharedProjectByUuid } from "lib/supabase"
export interface PageProps {
  uuid: string
  project: { name: string; document: IProject }
}

export async function getServerSideProps(
  context: GetServerSidePropsContext
): Promise<GetServerSidePropsResult<PageProps>> {
  const { uuid } = context.query

  const { data, error } = await fetchSharedProjectByUuid(uuid.toString())

  if (error || !data?.[0])
    return { redirect: { destination: "/", permanent: false } }
  return { props: { uuid: String(uuid), project: data[0] } }
}
