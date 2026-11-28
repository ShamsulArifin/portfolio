import { useEffect, useState } from 'react'

// One count per browser session, persisted across visits in localStorage.
export default function useVisitorCount() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const counted = window.sessionStorage.getItem('portfolio-counted')
    let total = Number(window.localStorage.getItem('portfolio-visits') || 0)
    if (!counted) {
      total += 1
      window.localStorage.setItem('portfolio-visits', String(total))
      window.sessionStorage.setItem('portfolio-counted', '1')
    }
    setCount(total)
  }, [])

  return count
}
