import { IProject } from "lib/types"
import { getAllSelectedBoundingBox, getGlobOutline } from "lib/utils"

export default function ProjectPreview({
  document,
  image = false,
}: {
  document: IProject
  image?: boolean
}) {
  const { nodes, globs } = document
  const curves = Object.values(globs).filter((glob) => glob.points)
  const connected = new Set(curves.flatMap((glob) => glob.nodes))
  const bounds = getAllSelectedBoundingBox(document)
  const width = Math.max(1, bounds ? bounds.maxX - bounds.minX : 1)
  const height = Math.max(1, bounds ? bounds.maxY - bounds.minY : 1)
  const viewBox = [
    (bounds?.minX ?? 0) - width * 0.08,
    (bounds?.minY ?? 0) - height * 0.08,
    width * 1.16,
    height * 1.16,
  ].join(" ")

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      id="canvas"
      role="img"
      aria-label="Shared drawing"
      width={image ? 1200 : "100vw"}
      height={image ? 627 : "100vh"}
      viewBox={viewBox}
      fill="#18181b"
      style={{ background: "#fff" }}
    >
      {curves.map(({ id, points, nodes: [a, b] }) => (
        <path key={id} d={getGlobOutline(points, nodes[a].cap, nodes[b].cap)} />
      ))}
      {Object.values(nodes)
        .filter((node) => !connected.has(node.id))
        .map(({ id, point, radius }) => (
          <circle key={id} cx={point[0]} cy={point[1]} r={radius} />
        ))}
    </svg>
  )
}
