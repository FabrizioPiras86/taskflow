import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import PriorityBadge from './PriorityBadge'
import { TaskStatus, STATUS_LABELS } from '../types'
import { updateTaskStatus, deleteTask } from '../services/taskService'
import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'

export default function TaskTable({ tasks, onRefresh }) {
  const [confirmId, setConfirmId] = useState(null)

  async function handleStatusChange(task, newStatus) {
    await updateTaskStatus(task.id, newStatus)
    onRefresh()
  }

  async function handleDelete(id) {
    await deleteTask(id)
    setConfirmId(null)
    onRefresh()
  }

  if (tasks.length === 0) {
    return <p className="text-gray-500 text-sm py-6 text-center">No tasks found.</p>
  }

  return (
    <>
      {confirmId && (
        <ConfirmDialog
          message="Delete this task? This cannot be undone."
          onConfirm={() => handleDelete(confirmId)}
          onCancel={() => setConfirmId(null)}
        />
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-500 text-xs uppercase tracking-wide">
              <th className="py-2 pr-4 font-medium">Title</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-4 font-medium">Priority</th>
              <th className="py-2 pr-4 font-medium">Due Date</th>
              <th className="py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2.5 pr-4">
                  <Link to={`/tasks/${task.id}`} className="text-gray-800 hover:text-blue-600 font-medium">
                    {task.title}
                  </Link>
                </td>
                <td className="py-2.5 pr-4">
                  <select
                    value={task.status}
                    onChange={e => handleStatusChange(task, e.target.value)}
                    className="border border-gray-200 rounded px-2 py-0.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                  >
                    {Object.entries(STATUS_LABELS).map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 pr-4">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="py-2.5 pr-4 text-gray-500">
                  {task.dueDate ?? '—'}
                </td>
                <td className="py-2.5">
                  <div className="flex gap-2">
                    <Link to={`/tasks/${task.id}/edit`} className="text-blue-500 hover:text-blue-700 text-xs">
                      Edit
                    </Link>
                    <button
                      onClick={() => setConfirmId(task.id)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
