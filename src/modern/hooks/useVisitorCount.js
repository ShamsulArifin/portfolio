import { useEffect, useState } from 'react'

// Real count comes from /api/visits on Vercel. A per-browser count is kept as
// a fallback for local development or if the counter service is unavailable.
export default function useVisitorCount() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const counted = window.sessionStorage.getItem('portfolio-counted')
    let local = Number(window.localStorage.getItem('portfolio-visits') || 0)

    if (!counted) {
      local += 1
      window.localStorage.setItem('portfolio-visits', String(local))
      window.sessionStorage.setItem('portfolio-counted', '1')
    }
    setCount(local)

    const endpoint = counted ? '/api/visits' : '/api/visits?visit=1'
    fetch(endpoint)
      .then((response) => response.json())
      .then((data) => {
        if (data?.configured && typeof data.count === 'number') {
          setCount(data.count)
          window.localStorage.setItem('portfolio-visits', String(data.count))
        }
      })
      .catch(() => { /* development or offline: keep the local count */ })
  }, [])

  return count
}
