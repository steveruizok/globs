import { NextApiRequest, NextApiResponse } from "next"
import { renderToStaticMarkup } from "react-dom/server"
import sharp from "sharp"
import ProjectPreview from "components/project-preview"
import { fetchSharedProjectByUuid } from "lib/supabase"

export default async function socialImage(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { data, error } = await fetchSharedProjectByUuid(String(req.query.uuid))
  if (error) return res.status(502).end()
  if (!data?.[0]) return res.status(404).end()

  const svg = renderToStaticMarkup(
    <ProjectPreview document={data[0].document} image />
  )
  const jpeg = await sharp(Buffer.from(svg))
    .flatten({ background: "#fff" })
    .jpeg({ quality: 92 })
    .toBuffer()
  res.setHeader("Content-Type", "image/jpeg")
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=1800, stale-while-revalidate=60"
  )
  res.status(200).send(jpeg)
}
