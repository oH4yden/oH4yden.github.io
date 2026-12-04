import { useLayoutEffect, useRef, useState } from 'react'

export function useDesktopArea() {
  const ref = useRef<HTMLDivElement>(null)
  const [area, setArea] = useState({ width: 0, height: 0 })
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 720px)').matches)
  useLayoutEffect(() => {
    const element = ref.current!
    const query = window.matchMedia('(max-width: 720px)')
    const update = () => {
      setArea({ width: element.clientWidth, height: element.clientHeight })
      setMobile(query.matches)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    query.addEventListener('change', update)
    return () => { observer.disconnect(); query.removeEventListener('change', update) }
  }, [])
  return { ref, area, mobile }
}
