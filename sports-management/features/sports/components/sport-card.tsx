import { CalendarCheck, ImageIcon, MapPin, Users } from "lucide-react"
import { sportKindLabels, type Sport } from "../types"
import { RowActions } from "./row-actions"
import { IconSoccerField } from "@tabler/icons-react";

type SportCardProps = {
  sport: Sport
  onView: () => void
  onEdit: () => void
  onDelete: () => void
}

function Mini({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: number
  icon: typeof MapPin
}) {
  return (
    <div className="flex flex-1 items-start  gap-4 w-38.75 rounded-[12px] border border-border bg-muted p-3">
      <span className="flex size-7 items-center justify-center rounded-md bg-brand-deep text-brand-bright">
        <Icon className="size-4 text-lime" />
      </span>
      <div className="space-y-0.5">
        <p className="text-label-xs text-muted-foreground">{label}</p>
        <p className="text-label-md font-semibold">
          {value.toLocaleString("en-US")}
        </p>
      </div>
      
    </div>
  )
}

export function SportCard({ sport, onView, onEdit, onDelete }: SportCardProps) {
  return (
    <article className="overflow-hidden rounded-[14px] bg-surface border-[0.8px] p-6 border-surface-4">
      <div className="relative h-36 w-full ">
        
        {sport.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={sport.image}
            alt={sport.name}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-muted text-muted-foreground rounded-t-[12px] bg-linear-to-t from-surface-3 via-surface-3/50 to-transparent">
            <ImageIcon className="size-8" />
          </div>  
        )}
         <div className="absolute inset-s-3 rounded-[12px] border-[0.8px] top-3 border-surface-4">
          <RowActions onView={onView} onEdit={onEdit} onDelete={onDelete} />
        </div>
       
      </div>

      <div className="space-y-3 p-4 gap-3.75 flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-label-lg font-semibold">{sport.name}</h3>
          <span className="inline-flex items-center gap-1 rounded-lg border border-surface-4 px-2 py-0.5 text-label-xs bg-surface-3 ">
            {sportKindLabels[sport.kind]}
            <Users className="size-3 text-brand" />
          </span>
        </div>
        <p className="line-clamp-2 text-label-sm text-muted-foreground justify-between">
          {sport.description}
        </p>
        <div className="flex gap-2 ">
          <Mini
            icon={CalendarCheck}
            label="عدد الحجوزات"
            value={sport.bookingsCount}
            
          />
        
          <Mini icon={IconSoccerField} label="عدد الملاعب" value={sport.venuesCount}  />       
        </div>
      </div>
    </article>
  )
}