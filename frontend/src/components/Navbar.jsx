import { NavLink } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const { t, language, toggle } = useLanguage()

  const link = ({ isActive }) =>
    `text-sm px-3 py-1.5 rounded transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-12">
        <NavLink to="/" className="text-gray-900 font-semibold text-base tracking-tight">
          TaskFlow
        </NavLink>
        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={link}>{t('nav.dashboard')}</NavLink>
          <NavLink to="/tasks" className={link}>{t('nav.tasks')}</NavLink>
          <NavLink to="/tasks/new" className="ml-2 text-sm px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700">
            {t('nav.newTask')}
          </NavLink>
          <button
            onClick={toggle}
            className="ml-3 text-xs px-2.5 py-1.5 border border-gray-300 rounded text-gray-500 hover:bg-gray-100 font-mono tracking-wide"
            title="Switch language"
          >
            {language === 'en' ? 'IT' : 'EN'}
          </button>
        </nav>
      </div>
    </header>
  )
}
