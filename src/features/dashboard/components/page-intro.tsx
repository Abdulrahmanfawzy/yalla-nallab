type PageIntroProps = {
  title: string
  description: string
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-title font-semibold text-ink">{title}</h2>
      <p className="text-base font-medium text-ink-soft">{description}</p>
    </div>
  )
}
