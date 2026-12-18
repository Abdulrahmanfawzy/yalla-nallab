import Link from "next/link"

type ReviewSectionCardProps = {
  title: string
  summary: string
  /** When set, the edit action becomes a link to the step's page */
  href?: string
  onEdit?: () => void
}

const editClassName =
  "rounded-md text-base font-medium text-ink outline-none transition-colors hover:text-brand-bright focus-visible:ring-3 focus-visible:ring-ring/50"

// Figma specs: height 95, radius 16, border 1.5, padding 14 top and 24 on the sides
export function ReviewSectionCard({ title, summary, href, onEdit }: ReviewSectionCardProps) {
  const ariaLabel = `تعديل ${title}`

  return (
    <div className="h-[95px] rounded-[16px] border-[1.5px] border-line-strong bg-surface-3 px-6 pt-[14px] text-ink">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <h3 className="text-sm leading-[22px] text-ink-soft">{title}</h3>
          <p className="text-base leading-5 text-ink">{summary}</p>
        </div>

        {href ? (
          <Link href={href} aria-label={ariaLabel} className={editClassName}>
            تعديل
          </Link>
        ) : (
          <button type="button" onClick={onEdit} aria-label={ariaLabel} className={editClassName}>
            تعديل
          </button>
        )}
      </div>
    </div>
  )
}
