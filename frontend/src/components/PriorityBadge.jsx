import { useLanguage } from '../context/LanguageContext'

const priorityStyles = {
  LOW: 'bg-gray-100 text-gray-500',
  MEDIUM: 'bg-yellow-100 text-yellow-700',
  HIGH: 'bg-red-100 text-red-600',
}

export default function PriorityBadge({ priority }) {
  const { t } = useLanguage()
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${priorityStyles[priority] ?? 'bg-gray-100 text-gray-600'}`}>
      {t(`priority.${priority}`)}
    </span>
  )
}
