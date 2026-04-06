import { useLanguage } from '../context/LanguageContext'

export default function ConfirmDialog({ onConfirm, onCancel }) {
  const { t } = useLanguage()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full mx-4">
        <p className="text-gray-700 text-sm">{t('confirm.deleteMessage')}</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-1.5 text-sm rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
          >
            {t('confirm.cancel')}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-1.5 text-sm rounded bg-red-600 text-white hover:bg-red-700"
          >
            {t('confirm.delete')}
          </button>
        </div>
      </div>
    </div>
  )
}
