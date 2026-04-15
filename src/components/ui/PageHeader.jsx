import MenuIcon from './MenuIcon'

/** Иконка плюс (+) */
function PlusIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/**
 * @param {{ title: string, iconKey: string, onCreateClick?: () => void, createLabel?: string }} props
 */
export default function PageHeader({ title, iconKey, onCreateClick, createLabel = 'Создать заявку' }) {
  return (
    <div className="flex items-center justify-between gap-4 mb-3">
      <div className="flex items-center gap-2 min-w-0">
        <MenuIcon iconKey={iconKey} active={false} size={28} />
        <h1 className="text-s font-semibold text-white truncate">{title}</h1>
      </div>
      {onCreateClick != null && (
        <button
          type="button"
          onClick={onCreateClick}
          className="cursor-pointer shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-600 bg-[#2A2A2A] text-gray-200 text-sm font-medium hover:bg-gray-700 hover:border-gray-500 transition-colors"
        >
          <PlusIcon className="w-4 h-4 text-primary" />
          <span>{createLabel}</span>
        </button>
      )}
    </div>
  )
}
