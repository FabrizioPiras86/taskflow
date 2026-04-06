import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getTask, deleteTask, updateTaskStatus } from '../services/taskService'
import StatusBadge from '../components/StatusBadge'
import PriorityBadge from '../components/PriorityBadge'
import ConfirmDialog from '../components/ConfirmDialog'
import { TaskStatus, STATUS_LABELS } from '../types'

export default function TaskDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)
  const [error, setError] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    getTask(id)
      .then(setTask)
      .catch(() => setError('Task not found.'))
  }, [id])

  async function handleStatusChange(e) {
    const updated = await updateTaskStatus(id, e.target.value)
    setTask(updated)
  }

  async function handleDelete() {
    await deleteTask(id)
    navigate('/tasks')
  }

  if (error) return <p className="text-red-500 text-sm">{error}</p>
  if (!task) return <p className="text-gray-400 text-sm">Loading…</p>

  return (
    <>
      {confirmDelete && (
        <ConfirmDialog
          message="Delete this task? This cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      )}

      <div className="max-w-xl">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
          <Link to="/tasks" className="hover:text-gray-600">Tasks</Link>
          <span>/</span>
          <span className="text-gray-600">{task.title}</span>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-xl font-semibold text-gray-900">{task.title}</h1>
            <div className="flex gap-2 shrink-0">
              <Link
                to={`/tasks/${id}/edit`}
                className="text-sm px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 text-gray-600"
              >
                Edit
              </Link>
              <button
                onClick={() => setConfirmDelete(true)}
                className="text-sm px-3 py-1.5 border border-red-200 text-red-500 rounded hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{task.description}</p>
          )}

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400 block text-xs mb-1">Status</span>
              <select
                value={task.status}
                onChange={handleStatusChange}
                className="border border-gray-200 rounded px-2 py-1 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                {Object.entries(STATUS_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <span className="text-gray-400 block text-xs mb-1">Priority</span>
              <PriorityBadge priority={task.priority} />
            </div>
            <div>
              <span className="text-gray-400 block text-xs mb-1">Due date</span>
              <span className="text-gray-700">{task.dueDate ?? '—'}</span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs mb-1">Created</span>
              <span className="text-gray-700">{task.createdAt?.slice(0, 10)}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
