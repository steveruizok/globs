import state, { useSelector } from "lib/state"
import { KeyboardEvent, useCallback } from "react"
import { Lock, Unlock } from "react-feather"

// Leave native button activation to the browser instead of the canvas shortcuts.
function handleLockKey(event: KeyboardEvent<HTMLButtonElement>) {
  if (event.key === " " || event.key === "Enter") event.stopPropagation()
}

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
        onKeyDown={handleLockKey}
        onKeyUp={handleLockKey}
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
