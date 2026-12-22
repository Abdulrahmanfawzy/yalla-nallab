"use client"

import { useState } from "react"
import { Dialog } from "./dialog"



type ContactClientDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  clientName?: string
  onSend: (message: string) => void
}

function ContactForm({
  clientName,
  onSend,
}: {
  clientName?: string
  onSend: (message: string) => void
}) {
  const [message, setMessage] = useState("")
  const canSend = message.trim().length > 0

  return (
    <div className="flex flex-col gap-4">
      <label htmlFor="client-message" className="text-sm font-bold text-ink">
        {clientName ? `اكتب رسالة للعميل ${clientName}` : "اكتب رسالة للعميل"}
      </label>

      <textarea
        id="client-message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="اكتب رسالتك هنا..."
        className="min-h-36 w-full resize-none rounded-xl bg-surface-2 p-4 text-sm text-ink outline-hidden transition-colors placeholder:text-ink-soft focus-visible:ring-1 focus-visible:ring-line-brand"
      />

      <div className="flex justify-end">
        <button
          type="button"
          disabled={!canSend}
          onClick={() => onSend(message.trim())}
          className="h-10 min-w-32 rounded-lg bg-primary px-6 text-sm font-semibold text-ink transition-colors hover:bg-brand-hover disabled:pointer-events-none disabled:bg-ink-soft disabled:text-background"
        >
          ارسال
        </button>
      </div>
    </div>
  )
}

export function ContactClientDialog({
  open,
  onOpenChange,
  clientName,
  onSend,
}: ContactClientDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="التواصل مع العميل">
      <ContactForm clientName={clientName} onSend={onSend} />
    </Dialog>
  )
}