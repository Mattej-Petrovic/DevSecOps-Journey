const borderColors = {
  default: 'border-l-[var(--accent)]',
  info: 'border-l-cyan-400',
  warning: 'border-l-amber-400',
}

const titleColors = {
  default: 'text-[var(--accent)]',
  info: 'text-cyan-400',
  warning: 'text-amber-400',
}

export default function CalloutBox({ children, type = 'default', title }) {
  return (
    <div
      className={`bg-[var(--bg-card)] rounded-lg p-4 border-l-[3px] ${borderColors[type] ?? borderColors.default}`}
    >
      {title && (
        <p className={`font-mono text-xs mb-2 ${titleColors[type] ?? titleColors.default}`}>
          {title}
        </p>
      )}
      <div className="text-[var(--text-primary)] text-sm leading-relaxed">
        {children}
      </div>
    </div>
  )
}
