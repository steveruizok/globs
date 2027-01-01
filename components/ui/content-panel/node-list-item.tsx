import state, { useSelector } from "lib/state"
import { useCallback } from "react"
import { Lock, Unlock } from "react-feather"

export default function NodeListItem({
  id,
  selected,
}: {
  id: string
  selected: boolean
}) {
  const node = useSelector((s) => s.data.nodes[id])

  const handlePointerLeave = useCallback(
    () => state.send("UNHIGHLIT_NODE", { id }),
    [id]
  )

  const handlePointerEnter = useCallback(
    () => state.send("HIGHLIT_NODE", { id }),
    [id]
  )

  const handleSelect = useCallback(
    (e) => {
      if (e.buttons !== 1) return
      state.send("POINTED_NODE", { id })
    },
    [id]
  )

  const readOnly = useSelector((s) => s.data.readOnly)

  if (!node) return null

  return (
    <>
      <button
        data-selected={selected}
        onPointerDown={handleSelect}
        onPointerLeave={handlePointerLeave}
        onPointerEnter={handlePointerEnter}
      >
        {node.name}
      </button>
      <button
        aria-label={`Lock ${node.name}`}
        aria-pressed={node.locked}
        disabled={readOnly}
        data-hidey={!node.locked}
        onClick={() => state.send("TOGGLED_NODE_LOCKED", { id })}
      >
        {node.locked ? (
          <Lock size={12} strokeWidth={3} opacity={1} />
        ) : (
          <Unlock size={12} strokeWidth={3} opacity={0.4} />
        )}
      </button>
    </>
  )
}
