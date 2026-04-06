import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getTask, updateTask } from '../services/taskService'
import TaskForm from '../components/TaskForm'
import { useLanguage } from '../context/LanguageContext'

export default function EditTask() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [task, setTask] = useState(null)
  const [loadError, setLoadError] = useState(null)
  const [apiError, setApiError] = useState(null)

  useEffect(() => {
    getTask(id)
      .then(setTask)
      .catch(() => setLoadError(t('common.notFound')))
  }, [id])

  async function handleSubmit(data) {
    try {
      setApiError(null)
      await updateTask(id, data)
      navigate(`/tasks/${id}`)
    } catch (err) {
      const fields = err.response?.data?.fields
      const msg = fields
        ? Object.values(fields).join(', ')
        : err.response?.data?.error ?? t('edit.error')
      setApiError(msg)
    }
  }

  if (loadError) return <p className="text-red-500 text-sm">{loadError}</p>
  if (!task) return <p className="text-gray-400 text-sm">{t('common.loading')}</p>

  return (
    <div className="max-w-xl">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
        <Link to="/tasks" className="hover:text-gray-600">{t('nav.tasks')}</Link>
        <span>/</span>
        <Link to={`/tasks/${id}`} className="hover:text-gray-600">{task.title}</Link>
        <span>/</span>
        <span className="text-gray-600">{t('edit.breadcrumb')}</span>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-lg font-semibold text-gray-900 mb-4">{t('edit.heading')}</h1>
        {apiError && <p className="text-red-500 text-sm mb-4">{apiError}</p>}
        <TaskForm
          initialValues={task}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/tasks/${id}`)}
          submitLabel={t('edit.submit')}
        />
      </div>
    </div>
  )
}
