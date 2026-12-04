import { useEffect, useState } from 'react'

/** The latest value, once it has stopped changing for `delay` ms. */
export default function useDebounced(value, delay = 400) {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return settled
}
