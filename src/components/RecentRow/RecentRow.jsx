import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../TitleCards/TitleCards.css'
import '../MovieCard/MovieCard.css'
import { useAuth } from '../../context/AuthContext'
import { loadRecent, saveRecent } from '../../data/recent'

const RecentRow = ({ id }) => {
  const { user } = useAuth()
  const [items, setItems] = useState(() => loadRecent(user?.email))
  if (!items.length) return null

  const clear = () => {
    saveRecent(user?.email, [])
    setItems([])
  }

  return (
    <section className='title-cards' id={id}>
      <h2>
        Continue Watching <button type='button' className='row-link' onClick={clear}>Clear</button>
      </h2>
      <div className='card-list'>
        {items.map((m) => (
          <div key={m.to} className='movie-card row'>
            <Link to={m.to} className='movie-card-link' aria-label={`Watch ${m.title} again`}>
              <img src={m.image} alt={m.title} loading='lazy' />
              <div className='movie-card-overlay'><p className='movie-card-title'>{m.title}</p></div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default RecentRow
