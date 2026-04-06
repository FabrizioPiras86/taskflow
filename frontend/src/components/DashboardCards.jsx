import { useLanguage } from '../context/LanguageContext'

export default function DashboardCards({ stats }) {
  const { t } = useLanguage()

  const cards = [
    { key: 'cards.total', value: stats.total, color: 'text-slate-700' },
    { key: 'cards.todo', value: stats.todo, color: 'text-slate-600' },
    { key: 'cards.inProgress', value: stats.inProgress, color: 'text-blue-600' },
    { key: 'cards.done', value: stats.done, color: 'text-green-600' },
    { key: 'cards.highPriority', value: stats.highPriority, color: 'text-red-600' },
    { key: 'cards.dueSoon', value: stats.dueSoon, color: 'text-yellow-600' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map(({ key, value, color }) => (
        <div key={key} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className={`text-2xl font-semibold ${color}`}>{value ?? '–'}</div>
          <div className="text-sm text-gray-500 mt-1">{t(key)}</div>
        </div>
      ))}
    </div>
  )
}
