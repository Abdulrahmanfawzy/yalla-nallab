type ReviewSectionCardProps = {
  title: string
  summary: string
  onEdit?: () => void
}


export function ReviewSectionCard({ title, summary, onEdit }: ReviewSectionCardProps) {
  return (
    <div className="h-[95px] rounded-[16px] border-[1.5px] border-line-strong bg-surface-3 px-6 pt-[14px] text-ink">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs leading-[22px] text-ink-soft">{title}</h3>
          <p className="text-sm leading-5 text-ink">{summary}</p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`تعديل ${title}`}
          className="rounded-md text-sm font-medium text-ink outline-none transition-colors hover:text-brand-bright focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          تعديل
        </button>
      </div>
    </div>
  )
}
