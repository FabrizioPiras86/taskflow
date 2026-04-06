import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getTasks } from '../services/taskService'
import TaskTable from '../components/TaskTable'
import { TaskStatus, TaskPriority, STATUS_LABELS, PRIORITY_LABELS } from '../types'

export default function TaskList() {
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
      .catch(() => setError('Failed to load tasks.'))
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
        <h1 className="text-lg font-semibold text-gray-900">Tasks</h1>
        <Link
          to="/tasks/new"
          className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
        >
          New task
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleFilter}
          placeholder="Search tasks…"
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 w-48"
        />

        <select
          name="status"
          value={filters.status}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">All statuses</option>
          {Object.entries(STATUS_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>

        <select
          name="priority"
          value={filters.priority}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="">All priorities</option>
          {Object.entries(PRIORITY_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>

        <select
          name="sortBy"
          value={filters.sortBy}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="createdAt">Sort by date created</option>
          <option value="dueDate">Sort by due date</option>
          <option value="priority">Sort by priority</option>
          <option value="title">Sort by title</option>
        </select>

        <select
          name="direction"
          value={filters.direction}
          onChange={handleFilter}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
      {loading ? (
        <p className="text-gray-400 text-sm">Loading…</p>
      ) : (
        <TaskTable tasks={tasks} onRefresh={load} />
      )}
    </div>
  )
}
