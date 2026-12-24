"use client"

import { useEffect, useRef, useState } from "react"
import { ImageIcon, Plus, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { ACCEPTED_IMAGES, MAX_IMAGES, MAX_IMAGE_MB, type Draft } from "./draft"

export function StepImages({ draft, patch }: { draft: Draft; patch: (p: Partial<Draft>) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [urls, setUrls] = useState<string[]>([])
  const [problems, setProblems] = useState<string[]>([])

  useEffect(() => {
    const u = draft.images.map((f) => URL.createObjectURL(f))
    setUrls(u)
    return () => u.forEach((x) => URL.revokeObjectURL(x))
  }, [draft.images])

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    e.target.value = ""
    const errs: string[] = []
    const ok: File[] = []
    for (const f of files) {
      if (!ACCEPTED_IMAGES.includes(f.type)) errs.push(`${f.name}: الصيغة غير مدعومة (JPG أو PNG أو WEBP)`)
      else if (f.size > MAX_IMAGE_MB * 1024 * 1024) errs.push(`${f.name}: أكبر من ${MAX_IMAGE_MB}MB`)
      else ok.push(f)
    }
    const room = MAX_IMAGES - draft.images.length
    if (ok.length > room) errs.push(`الحد الأقصى ${MAX_IMAGES} صور`)
    setProblems(errs)
    if (ok.length) patch({ images: [...draft.images, ...ok.slice(0, room)] })
  }

  const makePrimary = (i: number) =>
    patch({ images: [draft.images[i], ...draft.images.filter((_, k) => k !== i)] })
  const remove = (i: number) => patch({ images: draft.images.filter((_, k) => k !== i) })

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-label-lg font-semibold">صور الملعب</h2>

      <div className="flex h-52 sm:h-72 items-center justify-center overflow-hidden rounded-[14px] bg-surface-3">
        {urls[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={urls[0]} alt="الصورة الرئيسية" className="size-full object-cover" />
        ) : (
          <ImageIcon className="size-10 text-muted-foreground" />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
        {urls.map((url, i) => (
          <div key={url} className={cn("group relative h-32 sm:h-44 overflow-hidden rounded-[14px]", i === 0 && "ring-2 ring-brand")}>
            <button type="button" onClick={() => makePrimary(i)} className="size-full" aria-label="اجعلها الصورة الرئيسية">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="size-full object-cover" />
            </button>
            {i === 0 && (
              <span className="absolute start-2 top-2 rounded-full bg-brand px-3 py-0.5 text-label-xs text-ink-strong">الرئيسية</span>
            )}
            <button
              type="button"
              onClick={() => remove(i)}
              aria-label="حذف الصورة"
              className="absolute end-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
        {draft.images.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-32 sm:h-44 items-center justify-center rounded-[14px] border border-dashed border-surface-4 text-muted-foreground hover:bg-surface-3"
            aria-label="إضافة صور"
          >
            <Plus className="size-8" />
          </button>
        )}
      </div>

      <input ref={inputRef} type="file" accept={ACCEPTED_IMAGES.join(",")} multiple hidden onChange={onPick} />
      <p className="text-label-xs text-muted-foreground">
        حتى {MAX_IMAGES} صور (JPG أو PNG أو WEBP، حتى {MAX_IMAGE_MB}MB للصورة). اضغط على أي صورة لتصبح الرئيسية.
      </p>
      {problems.map((p) => (
        <p key={p} className="text-label-xs text-red-400">{p}</p>
      ))}
    </div>
  )
}
