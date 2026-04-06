import { Link } from 'react-router-dom'
import { useState } from 'react'
import PriorityBadge from './PriorityBadge'
import ConfirmDialog from './ConfirmDialog'
import { TaskStatus } from '../types'
import { updateTaskStatus, deleteTask } from '../services/taskService'
import { useLanguage } from '../context/LanguageContext'

export default function TaskTable({ tasks, onRefresh }) {
  const { t } = useLanguage()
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
    return <p className="text-gray-500 text-sm py-6 text-center">{t('table.empty')}</p>
  }

  const statusOptions = [TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE]

  return (
    <>
      {confirmId && (
        <ConfirmDialog
          onConfirm={() => handleDelete(confirmId)}
          onCancel={() => setConfirmId(null)}
        />
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-500 text-xs uppercase tracking-wide">
              <th className="py-2 pr-4 font-medium">{t('table.title')}</th>
              <th className="py-2 pr-4 font-medium">{t('table.status')}</th>
              <th className="py-2 pr-4 font-medium">{t('table.priority')}</th>
              <th className="py-2 pr-4 font-medium">{t('table.dueDate')}</th>
              <th className="py-2 font-medium">{t('table.actions')}</th>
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
                    {statusOptions.map(val => (
                      <option key={val} value={val}>{t(`status.${val}`)}</option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 pr-4">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="py-2.5 pr-4 text-gray-500">
                  {task.dueDate ?? t('common.dashes')}
                </td>
                <td className="py-2.5">
                  <div className="flex gap-2">
                    <Link to={`/tasks/${task.id}/edit`} className="text-blue-500 hover:text-blue-700 text-xs">
                      {t('table.edit')}
                    </Link>
                    <button
                      onClick={() => setConfirmId(task.id)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      {t('table.delete')}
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
