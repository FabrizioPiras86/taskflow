import { useLanguage } from '../context/LanguageContext'

const statusStyles = {
  TODO: 'bg-slate-100 text-slate-600',
  IN_PROGRESS: 'bg-blue-100 text-blue-700',
  DONE: 'bg-green-100 text-green-700',
}

export default function StatusBadge({ status }) {
  const { t } = useLanguage()
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${statusStyles[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {t(`status.${status}`)}
    </span>
  )
}
