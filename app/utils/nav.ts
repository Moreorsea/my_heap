export type NavCountKey = 'watchlist' | 'watched' | 'books' | 'articles' | 'notes'

export type NavLink = {
  to: string
  label: string
  count?: NavCountKey
  icon: 'watchlist' | 'watched' | 'books' | 'articles' | 'notes' | 'dashboard'
}

export const navLinks: NavLink[] = [
  { to: '/watchlist', label: 'Хочу посмотреть', count: 'watchlist', icon: 'watchlist' },
  { to: '/watched', label: 'Просмотрено', count: 'watched', icon: 'watched' },
  { to: '/books', label: 'Книги', count: 'books', icon: 'books' },
  { to: '/articles', label: 'Статьи', count: 'articles', icon: 'articles' },
  { to: '/notes', label: 'Заметки', count: 'notes', icon: 'notes' },
  { to: '/dashboard', label: 'Статистика', icon: 'dashboard' },
]
