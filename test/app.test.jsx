// @vitest-environment jsdom
import { describe, it, expect, afterEach, beforeEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { resolveTmdbPath } from '../api/tmdb.js'
import { AuthProvider } from '../src/context/AuthContext'
import { ListProvider, useList } from '../src/context/ListContext'
import StarRating from '../src/components/StarRating/StarRating'
import { addRecent, loadRecent } from '../src/data/recent'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('TMDB proxy', () => {
  it('allows the routes the app uses', () => {
    for (const p of ['/movie/550?language=en-US', '/movie/popular', '/trending/movie/week', '/search/movie?query=a']) {
      expect(resolveTmdbPath(p), p).not.toBeNull()
    }
  })
  it('refuses everything else', () => {
    for (const p of ['/account', '/movie/550/rating', '/movie/../account', '//evil.example/movie/1', 'https://evil.example', undefined]) {
      expect(resolveTmdbPath(p), String(p)).toBeNull()
    }
  })
})

const Probe = () => {
  const { items, toggle, lastRemoved, undoRemove } = useList()
  return (
    <>
      <p data-testid='titles'>{items.map((m) => m.title).join(',')}</p>
      {['A', 'B'].map((t) => <button key={t} onClick={() => toggle({ id: t, title: t })}>{t}</button>)}
      {lastRemoved && <button onClick={undoRemove}>Undo</button>}
    </>
  )
}

describe('My List', () => {
  it('restores a removed movie to the same place', async () => {
    const user = userEvent.setup()
    render(<AuthProvider><ListProvider><Probe /></ListProvider></AuthProvider>)
    await user.click(screen.getByText('A'))
    await user.click(screen.getByText('B'))
    await user.click(screen.getByText('B'))
    expect(screen.getByTestId('titles').textContent).toBe('A')
    await user.click(screen.getByText('Undo'))
    expect(screen.getByTestId('titles').textContent).toBe('B,A')
  })
})

describe('ratings', () => {
  it('saves a rating and clears it when pressed again', async () => {
    const user = userEvent.setup()
    render(<AuthProvider><StarRating movieId={7} /></AuthProvider>)
    const four = screen.getByRole('button', { name: '4 stars' })
    await user.click(four)
    expect(JSON.parse(localStorage.getItem('auxa_ratings_none'))).toEqual({ 7: 4 })
    await user.click(four)
    expect(JSON.parse(localStorage.getItem('auxa_ratings_none'))).toEqual({})
  })
})

describe('Continue watching', () => {
  it('keeps the newest first without repeats, per account', () => {
    addRecent('a@x.com', { to: '/free/1', title: 'One' })
    addRecent('a@x.com', { to: '/free/2', title: 'Two' })
    addRecent('a@x.com', { to: '/free/1', title: 'One' })
    expect(loadRecent('a@x.com').map((e) => e.title)).toEqual(['One', 'Two'])
    expect(loadRecent('b@x.com')).toEqual([])
  })
})
