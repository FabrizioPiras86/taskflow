export default function DashboardCards({ stats }) {
  const cards = [
    { label: 'Total', value: stats.total, color: 'text-slate-700' },
    { label: 'To Do', value: stats.todo, color: 'text-slate-600' },
    { label: 'In Progress', value: stats.inProgress, color: 'text-blue-600' },
    { label: 'Done', value: stats.done, color: 'text-green-600' },
    { label: 'High Priority', value: stats.highPriority, color: 'text-red-600' },
    { label: 'Due This Week', value: stats.dueSoon, color: 'text-yellow-600' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map(({ label, value, color }) => (
        <div key={label} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className={`text-2xl font-semibold ${color}`}>{value ?? '–'}</div>
          <div className="text-sm text-gray-500 mt-1">{label}</div>
        </div>
      ))}
    </div>
  )
}
