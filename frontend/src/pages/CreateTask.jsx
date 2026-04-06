import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createTask } from '../services/taskService'
import TaskForm from '../components/TaskForm'
import { useLanguage } from '../context/LanguageContext'

export default function CreateTask() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [apiError, setApiError] = useState(null)

  async function handleSubmit(data) {
    try {
      setApiError(null)
      const task = await createTask(data)
      navigate(`/tasks/${task.id}`)
    } catch (err) {
      const fields = err.response?.data?.fields
      const msg = fields
        ? Object.values(fields).join(', ')
        : err.response?.data?.error ?? t('create.error')
      setApiError(msg)
    }
  }

  return (
    <div className="max-w-xl">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
        <Link to="/tasks" className="hover:text-gray-600">{t('nav.tasks')}</Link>
        <span>/</span>
        <span className="text-gray-600">{t('create.breadcrumb')}</span>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-lg font-semibold text-gray-900 mb-4">{t('create.heading')}</h1>
        {apiError && <p className="text-red-500 text-sm mb-4">{apiError}</p>}
        <TaskForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/tasks')}
          submitLabel={t('create.submit')}
        />
      </div>
    </div>
  )
}
