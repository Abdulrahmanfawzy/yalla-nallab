import { cn } from "@/lib/utils"

type FormStepperProps = {
  steps: string[]
  current: number
  className?: string
}


export function FormStepper({ steps, current, className }: FormStepperProps) {
  return (
    <ol className={cn("flex w-full", className)}>
      {steps.map((step, index) => {
        const active = index + 1 === current

        return (
          <li
            key={step}
            aria-current={active ? "step" : undefined}
            className="relative flex flex-1 flex-col items-center gap-[5px] text-center"
          >
            {index > 0 && (
              <span
                aria-hidden
                className="absolute start-[calc(-50%+18px)] end-[calc(50%+18px)] top-[17.5px] h-px bg-line-strong"
              />
            )}
            <span
              className={cn(
                "grid size-9 place-items-center rounded-full border border-line-strong bg-surface-3 text-sm font-semibold text-ink-soft",
                active && "border-lime-strong bg-lime-strong bg-lime text-gray-900"
              )}
            >
              {index + 1}
            </span>
            <span className="text-[13px] leading-4 text-ink-soft">{step}</span>
          </li>
        )
      })}
    </ol>
  )
}
