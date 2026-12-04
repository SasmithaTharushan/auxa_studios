import { useState } from 'react'
import './StarRating.css'
import { useAuth } from '../../context/AuthContext'
import { StarIcon } from '../Icons/Icons'

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    return {}
  }
}

// Personal ratings, saved per account in this browser. Render with key={movieId}.
const StarRating = ({ movieId }) => {
  const { user } = useAuth()
  const key = `auxa_ratings_${user?.email || 'none'}`
  const [rating, setRating] = useState(() => read(key)[movieId] || 0)

  const rate = (stars) => {
    const next = stars === rating ? 0 : stars
    setRating(next)
    const all = read(key)
    if (next) all[movieId] = next
    else delete all[movieId]
    try {
      localStorage.setItem(key, JSON.stringify(all))
    } catch {
      /* storage unavailable: the rating lasts for this visit */
    }
  }

  return (
    <div className='star-rating' role='group' aria-label='Your rating'>
      <span>Your rating</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type='button' aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={rating === n} className={n <= rating ? 'on' : ''} onClick={() => rate(n)}>
          <StarIcon width={20} height={20} />
        </button>
      ))}
    </div>
  )
}

export default StarRating
