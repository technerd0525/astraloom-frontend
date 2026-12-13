import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'

const SHOW_AFTER = 80

export default function ScrollEdges() {
  const [visible, setVisible] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const [atBottom, setAtBottom] = useState(false)

  useEffect(() => {
    const update = () => {
      const top = window.scrollY
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      setVisible(top > SHOW_AFTER)
      setAtTop(top <= 8)
      setAtBottom(max <= 8 || top >= max - 8)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="admin-scroll-edges" role="group" aria-label="Page scroll">
      <button
        type="button"
        className="admin-scroll-edges__btn"
        disabled={atTop}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={18} />
      </button>
      <button
        type="button"
        className="admin-scroll-edges__btn"
        disabled={atBottom}
        aria-label="Scroll to bottom"
        onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })}
      >
        <ArrowDown size={18} />
      </button>
    </div>
  )
}
