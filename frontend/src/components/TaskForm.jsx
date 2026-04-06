import { useState } from 'react'
import { TaskStatus, TaskPriority } from '../types'
import { useLanguage } from '../context/LanguageContext'

const emptyForm = {
  title: '',
  description: '',
  status: TaskStatus.TODO,
  priority: TaskPriority.MEDIUM,
  dueDate: '',
}

export default function TaskForm({ initialValues, onSubmit, onCancel, submitLabel }) {
  const { t } = useLanguage()
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...initialValues,
    dueDate: initialValues?.dueDate ?? '',
  }))
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    setErrors(e => ({ ...e, [name]: undefined }))
  }

  function validate() {
    const errs = {}
    if (!form.title.trim()) errs.title = t('form.titleRequired')
    else if (form.title.trim().length > 150) errs.title = t('form.titleTooLong')
    if (form.description && form.description.length > 1000) errs.description = t('form.descriptionTooLong')
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description || null,
        status: form.status,
        priority: form.priority,
        dueDate: form.dueDate || null,
      })
    } finally {
      setSubmitting(false)
    }
  }

  const statusOptions = [TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE]
  const priorityOptions = [TaskPriority.LOW, TaskPriority.MEDIUM, TaskPriority.HIGH]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('form.title')} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${errors.title ? 'border-red-400' : 'border-gray-300'}`}
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.description')}</label>
        <textarea
          name="description"
          value={form.description ?? ''}
          onChange={handleChange}
          rows={3}
          className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y ${errors.description ? 'border-red-400' : 'border-gray-300'}`}
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('form.status')} <span className="text-red-500">*</span>
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {statusOptions.map(val => (
              <option key={val} value={val}>{t(`status.${val}`)}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('form.priority')} <span className="text-red-500">*</span>
          </label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {priorityOptions.map(val => (
              <option key={val} value={val}>{t(`priority.${val}`)}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('form.dueDate')}</label>
        <input
          type="date"
          name="dueDate"
          value={form.dueDate ?? ''}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? t('form.saving') : (submitLabel ?? t('form.save'))}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-sm rounded text-gray-600 hover:bg-gray-50"
          >
            {t('form.cancel')}
          </button>
        )}
      </div>
    </form>
  )
}
