"use client"

import { useState } from "react"

import { Select } from "@/features/users/components/users-select"


export function toEnglishDigits(v: string) {
  return v
    .replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) - (d >= "۰" ? 0x06f0 : 0x0660)))
    .replace(/٫/g, ".")
    .replace(/[^\d.]/g, "")
}

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange">

/** حقل رقم بيقبل كيبورد عربي (type="number" بيرفض الأرقام العربية). شغال controlled أو uncontrolled. */
export function NumberField({
  value, defaultValue, onValueChange, ...rest
}: InputProps & { value?: string | number; defaultValue?: string | number; onValueChange?: (v: string) => void }) {
  const [inner, setInner] = useState(String(defaultValue ?? ""))
  const current = value !== undefined ? String(value) : inner
  return (
    <input
      {...rest}
      type="text"
      inputMode="numeric"
      value={current}
      onChange={(e) => {
        const next = toEnglishDigits(e.target.value)
        setInner(next)
        onValueChange?.(next)
      }}
    />
  )
}

type Option = { value: string; label: string }

/** Select بنفس ستايل المشروع + hidden input عشان يتبعت مع الفورم باسمه. */
export function FormSelect({
  name, value, defaultValue, onValueChange, options, ariaLabel,
}: {
  name?: string; value?: string; defaultValue?: string; ariaLabel: string
  options: Option[]; onValueChange?: (v: string) => void
}) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value ?? "")
  const current = value ?? inner
  return (
    <>
      <Select
        ariaLabel={ariaLabel}
        value={current}
        options={options}
        onValueChange={(v) => {
          setInner(v)
          onValueChange?.(v)
        }}
      />
      {name && <input type="hidden" name={name} value={current} />}
    </>
  )
}
