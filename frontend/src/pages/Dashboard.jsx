import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDashboard, getTasks } from '../services/taskService'
import DashboardCards from '../components/DashboardCards'
import StatusBadge from '../components/StatusBadge'
import PriorityBadge from '../components/PriorityBadge'
import { useLanguage } from '../context/LanguageContext'

export default function Dashboard() {
  const { t } = useLanguage()
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([
      getDashboard(),
      getTasks({ sortBy: 'createdAt', direction: 'desc' }),
    ])
      .then(([s, tasks]) => {
        setStats(s)
        setRecent(tasks.slice(0, 5))
      })
      .catch(() => setError(t('dashboard.loadError')))
  }, [])

  if (error) return <p className="text-red-500 text-sm">{error}</p>
  if (!stats) return <p className="text-gray-400 text-sm">{t('common.loading')}</p>

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.overview')}</h1>
        <DashboardCards stats={stats} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{t('dashboard.recentTasks')}</h2>
          <Link to="/tasks" className="text-xs text-blue-600 hover:underline">{t('dashboard.viewAll')}</Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-gray-400 text-sm">{t('dashboard.noTasks')}</p>
        ) : (
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {recent.map(task => (
                  <tr key={task.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-2.5">
                      <Link to={`/tasks/${task.id}`} className="text-gray-800 hover:text-blue-600">
                        {task.title}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 w-28"><StatusBadge status={task.status} /></td>
                    <td className="px-4 py-2.5 w-24"><PriorityBadge priority={task.priority} /></td>
                    <td className="px-4 py-2.5 w-28 text-gray-400 text-xs">{task.dueDate ?? t('common.dashes')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
