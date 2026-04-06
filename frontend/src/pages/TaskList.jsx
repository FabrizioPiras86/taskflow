import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getTasks } from '../services/taskService'
import TaskTable from '../components/TaskTable'
import { TaskStatus, TaskPriority } from '../types'
import { useLanguage } from '../context/LanguageContext'

export default function TaskList() {
  const { t } = useLanguage()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
    sortBy: 'createdAt',
    direction: 'desc',
  })

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    getTasks({
      status: filters.status || undefined,
      priority: filters.priority || undefined,
      search: filters.search || undefined,
      sortBy: filters.sortBy,
      direction: filters.direction,
    })
      .then(setTasks)
      .catch(() => setError(t('list.loadError')))
      .finally(() => setLoading(false))
  }, [filters])

  useEffect(() => { load() }, [load])

  function handleFilter(e) {
    const { name, value } = e.target
    setFilters(f => ({ ...f, [name]: value }))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-gray-900">{t('list.title')}</h1>
        <Link to="/tasks/new" className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
          {t('nav.newTask')}
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleFilter}
          placeholder={t('list.searchPlaceholder')}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 w-48"
        />

        <select
          name="status"
          value={filters.status}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">{t('list.allStatuses')}</option>
          {Object.values(TaskStatus).map(val => (
            <option key={val} value={val}>{t(`status.${val}`)}</option>
          ))}
        </select>

        <select
          name="priority"
          value={filters.priority}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">{t('list.allPriorities')}</option>
          {Object.values(TaskPriority).map(val => (
            <option key={val} value={val}>{t(`priority.${val}`)}</option>
          ))}
        </select>

        <select
          name="sortBy"
          value={filters.sortBy}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="createdAt">{t('list.sortByCreated')}</option>
          <option value="dueDate">{t('list.sortByDueDate')}</option>
          <option value="priority">{t('list.sortByPriority')}</option>
          <option value="title">{t('list.sortByTitle')}</option>
        </select>

        <select
          name="direction"
          value={filters.direction}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="desc">{t('list.descending')}</option>
          <option value="asc">{t('list.ascending')}</option>
        </select>
      </div>

      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
      {loading ? (
        <p className="text-gray-400 text-sm">{t('common.loading')}</p>
      ) : (
        <TaskTable tasks={tasks} onRefresh={load} />
      )}
    </div>
  )
}
