
import { useEffect, useRef, useState } from 'react'

const MIN_ENVELOPE_WIDTH = 220
const ENVELOPE_GAP = 32

export default function useResponsivePageSize() {
  const [perPage, setPerPage] = useState(3)
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width

      const count = Math.max(
        1,
        Math.floor(
          (width + ENVELOPE_GAP) /
          (MIN_ENVELOPE_WIDTH + ENVELOPE_GAP)
        )
      )

      setPerPage(count)
    })

    observer.observe(stage)

    return () => observer.disconnect()
  }, [])

  return { perPage, stageRef }
}
