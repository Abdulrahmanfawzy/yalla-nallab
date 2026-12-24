"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  deleteImage,
  fetchCities,
  setPrimaryImage,
  updateVenueName,
  updateCourt,
  updateSchedule,
  uploadImage,
} from "../actions";
import type {
  Amenity,
  City,
  Governorate,
  OwnerCourtDetails,
  Sport,
} from "../types";
import { DAYS, SLOT_OPTIONS } from "./add-pitch/draft";
import { Field, controlClass } from "./add-pitch/fields";
import { NumberField } from "./add-pitch/form-controls";
import { amenityName } from "./add-pitch/step-basic";

type Result = { ok: true; status?: string } | { ok: false; message: string };

function useSave() {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const run = (
    fn: () => Promise<Result>,
    onOk?: () => void,
    okText = "تم الحفظ بنجاح"
  ) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) return setMsg({ ok: false, text: r.message });

      setMsg({
        ok: true,
        text:
          r.status === "pending_review"
            ? `${okText} — الملعب دلوقتي قيد المراجعة`
            : okText,
      });
      onOk?.();
    });
  return { pending, msg, run };
}

const Msg = ({ msg }: { msg: { ok: boolean; text: string } | null }) =>
  msg && (
    <p className={`text-label-sm ${msg.ok ? "text-brand" : "text-red-500"}`}>
      {msg.text}
    </p>
  );

function Section({
  title,
  onSave,
  onCancel,
  children,
}: {
  title: string;
  onSave: (fd: FormData) => Promise<Result>;
  onCancel?: () => void;
  children: React.ReactNode;
}) {
  const [editing, setEditing] = useState(false);
  const [version, setVersion] = useState(0);
  const { pending, msg, run } = useSave();

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        run(
          () => onSave(fd),
          () => setEditing(false)
        );
      }}
      className="flex flex-col gap-6 rounded-[14px] border border-surface-4 bg-surface p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-label-lg font-semibold">{title}</h2>
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-[14px] px-6"
          onClick={() => {
            if (editing) {
              setVersion((v) => v + 1);
              onCancel?.();
            }
            setEditing(!editing);
          }}
        >
          {editing ? "إلغاء" : "تعديل"}
        </Button>
      </div>

      <fieldset
        key={version}
        disabled={!editing || pending}
        className="flex min-w-0 flex-col gap-6"
      >
        {children}
      </fieldset>

      <Msg msg={msg} />
      {editing && (
        <Button
          type="submit"
          disabled={pending}
          className="h-11 w-full rounded-[14px] bg-brand px-10 sm:w-auto sm:self-start text-ink-strong"
        >
          {pending ? "جاري الحفظ..." : "حفظ التغييرات"}
        </Button>
      )}
    </form>
  );
}

const ErrorText = ({ text }: { text?: string }) =>
  text ? (
    <span role="alert" className="text-label-sm text-red-500">
      {text}
    </span>
  ) : null;

function TextField(
  p: React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
  }
) {
  const { label, error, ...rest } = p;
  return (
    <Field label={label}>
      <input className={controlClass} aria-invalid={!!error} {...rest} />
      <ErrorText text={error} />
    </Field>
  );
}

function PriceField({
  label,
  error,
  ...rest
}: React.ComponentProps<typeof NumberField> & {
  label: string;
  error?: string;
}) {
  return (
    <Field label={label}>
      <NumberField className={controlClass} aria-invalid={!!error} {...rest} />
      <ErrorText text={error} />
    </Field>
  );
}

function Check({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-2 text-label-sm">
      <input type="checkbox" className="size-5 accent-lime" {...rest} />
      {label}
    </label>
  );
}

function Pill({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" className="peer sr-only" {...rest} />
      <span className="flex h-11 items-center rounded-full border border-surface-4 bg-surface-3 px-5 text-label-sm transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-brand peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-default">
        {label}
      </span>
    </label>
  );
}

const time = (v: string) => v.slice(0, 5);

type Errors = Record<string, string>;

type Props = {
  court: OwnerCourtDetails;
  amenities: Amenity[];
  sports: Sport[];
  governorates: Governorate[];
};

export function PitchDetails({
  court,
  amenities,
  sports,
  governorates,
}: Props) {
  const { venue, schedule } = court;
  const selected = new Set(court.amenities.map((a) => a.id));

 
//selected court sport
  const currentSportId =
    sports.find((s) => s.formats.some((f) => f.id === court.sport_format.id))
      ?.id ?? 0;

//selected sport drop down
  const [sportId, setSportId] = useState(currentSportId);

 //court size for selected sport
  const formats = sports.find((s) => s.id === sportId)?.formats ?? [];
  const [errors, setErrors] = useState<Errors>({}); 
  const [govId, setGovId] = useState(venue.governorate_id);
  const [cityId, setCityId] = useState(venue.city_id);
  const [cities, setCities] = useState<Pick<City, "id" | "name_ar">[]>([
    { id: venue.city_id, name_ar: venue.city },
  ]);
  useEffect(() => {
    fetchCities(govId).then((list) => list.length && setCities(list));
  }, [govId]);

  const openDays = schedule.operating_hours.filter((h) => !h.is_closed);
  const first = openDays[0];
  const sameHours = openDays.every(
    (h) => h.opens_at === first.opens_at && h.closes_at === first.closes_at
  );

  const saveBasic = async (fd: FormData): Promise<Result> => {
    const venueName = String(fd.get("venue_name")).trim();

    const found: Errors = {};
    if (!String(fd.get("court_name")).trim())
      found.court_name = "اكتب اسم الملعب.";
    if (!venueName) found.venue_name = "اكتب اسم المكان.";
    if (!String(fd.get("address_line")).trim())
      found.address_line = "اكتب العنوان بالتفصيل.";
    if (!fd.get("city_id")) found.city_id = "اختر المدينة.";

    setErrors(found);
    if (Object.keys(found).length > 0)
      return { ok: false, message: "راجع الحقول اللي فيها أخطاء." };

    if (venueName !== venue.name) {
      const venueResult = await updateVenueName(court.id, venue.id, venueName);
      if (!venueResult.ok)
        return {
          ok: false,
          message: `اسم المكان ما اتغيرش: ${venueResult.message}`,
        };
    }

    const text = (key: string) => String(fd.get(key) ?? "").trim();
    const body: Record<string, unknown> = {};

    if (text("court_name") !== court.name.trim())
      body.court_name = text("court_name");
    if (Number(text("sport_format_id")) !== court.sport_format.id)
      body.sport_format_id = Number(text("sport_format_id"));
    if (Number(text("city_id")) !== venue.city_id)
      body.city_id = Number(text("city_id"));
    if (text("address_line") !== venue.address.trim())
      body.address_line = text("address_line");
    if (text("description") !== (court.description ?? "").trim())
      body.description = text("description");

    const amenityIds = fd.getAll("amenity_ids").map(Number);
    if (
      amenityIds.length !== selected.size ||
      amenityIds.some((id) => !selected.has(id))
    ) {
      body.amenity_ids = amenityIds;
    }

    if (Object.keys(body).length === 0) return { ok: true };
    return updateCourt(court.id, body);
  };

  const saveSchedule = async (fd: FormData): Promise<Result> => {
    const starts = fd.getAll("peak_starts_at");
    const ends = fd.getAll("peak_ends_at");
    const days = fd.getAll("peak_day");
    const rates = fd.getAll("peak_rate");
    const priorities = fd.getAll("peak_priority");

    const peakRules = days.map((day, i) => ({
      day_of_week: Number(day),
      starts_at: `${starts[i]}:00`,
      ends_at: `${ends[i]}:00`,
      hourly_rate: Number(rates[i]),
      priority: Number(priorities[i]),
    }));

    // ---------- validation ----------
    const found: Errors = {};
    const opensAt = String(fd.get("opens_at"));
    const closesAt = String(fd.get("closes_at"));
    const basePrice = Number(fd.get("base_hourly_rate"));

    const workingDays = fd.getAll("working_days").map(Number);
    const validHours = opensAt !== "" && closesAt > opensAt;

    if (workingDays.length === 0)
      found.working_days = "اختر يوم عمل واحد على الأقل.";
    if (!opensAt) found.opens_at = "حدد ساعة البداية.";
    if (!closesAt) found.closes_at = "حدد ساعة النهاية.";
    else if (opensAt && closesAt <= opensAt)
      found.closes_at = "ساعة النهاية لازم تكون بعد ساعة البداية.";
    if (!(basePrice > 0)) found.base_hourly_rate = "اكتب سعر ساعة أكبر من صفر.";

    days.forEach((day, i) => {
      const start = String(starts[i]);
      const end = String(ends[i]);
      const rate = Number(rates[i]);

      if (!workingDays.includes(Number(day)))
        found[`peak_day_${i}`] = "يوم الذروة لازم يكون من أيام العمل.";

      if (!start) found[`peak_starts_at_${i}`] = "حدد بداية الذروة.";
      else if (validHours && (start < opensAt || start >= closesAt))
        found[`peak_starts_at_${i}`] =
          "بداية الذروة لازم تكون خلال مواعيد الملعب.";
      if (!end) found[`peak_ends_at_${i}`] = "حدد نهاية الذروة.";
      else if (start && end <= start)
        found[`peak_ends_at_${i}`] = "نهاية الذروة لازم تكون بعد بدايتها.";
      else if (validHours && (end <= opensAt || end > closesAt))
        found[`peak_ends_at_${i}`] =
          "نهاية الذروة لازم تكون خلال مواعيد الملعب.";

      if (!(rate > 0)) found[`peak_rate_${i}`] = "اكتب سعر الذروة.";
      else if (rate <= basePrice)
        found[`peak_rate_${i}`] =
          "سعر الذروة لازم يكون أكبر من سعر الساعة العادية.";
    });

    setErrors(found);
    if (Object.keys(found).length > 0)
      return { ok: false, message: "راجع الحقول اللي فيها أخطاء." };

    return updateSchedule(court.id, {
      working_days: fd.getAll("working_days").map(Number),
      opens_at: fd.get("opens_at"),
      closes_at: fd.get("closes_at"),
      slot_duration_minutes: Number(fd.get("slot_duration_minutes")),
      base_hourly_rate: Number(fd.get("base_hourly_rate")),
      currency: schedule.currency,
      peak_pricing_rules: peakRules,
      auto_accept_bookings: fd.get("auto_accept_bookings") === "on",
    });
  };

  return (
    <div className="mx-4 mt-4 mb-8 flex flex-col gap-6 lg:mt-6 lg:mb-12 lg:ms-6 lg:me-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="min-w-0 break-words text-label-lg font-semibold">
          {court.name}
        </h1>
        <Link
          href="/owner/pitches"
          className="shrink-0 text-label-sm text-brand"
        >
          رجوع للملاعب
        </Link>
      </div>

      <Section
        title="البيانات الأساسية"
        onSave={saveBasic}
        onCancel={() => {
          setErrors({});
          setSportId(currentSportId);
        }}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <TextField
            label="اسم الملعب"
            name="court_name"
            defaultValue={court.name}
            required
            error={errors.court_name}
          />
          <Field label="نوع الرياضة">
            <select
              className={controlClass}
              value={sportId}
              onChange={(e) => setSportId(Number(e.target.value))}
            >
              {sports.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name_ar}
                </option>
              ))}
            </select>
          </Field>
          <Field label="حجم الملعب">
            <select
              key={sportId}
              name="sport_format_id"
              className={controlClass}
              defaultValue={court.sport_format.id}
            >
              {(formats.length
                ? formats
                : [
                    {
                      id: court.sport_format.id,
                      name_ar: court.sport_format.name,
                    },
                  ]
              ).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name_ar}
                </option>
              ))}
            </select>
          </Field>
          <TextField
            label="اسم المكان"
            name="venue_name"
            defaultValue={venue.name}
            required
            error={errors.venue_name}
          />
          <Field label="المحافظة">
            <select
              className={controlClass}
              value={govId}
              onChange={(e) => {
                setGovId(Number(e.target.value));
                setCities([]);
              }}
            >
              {governorates.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name_ar}
                </option>
              ))}
            </select>
          </Field>
          <Field label="المدينة">
            <select
              name="city_id"
              className={controlClass}
              value={cityId}
              onChange={(e) => setCityId(Number(e.target.value))}
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name_ar}
                </option>
              ))}
            </select>
            <ErrorText text={errors.city_id} />
          </Field>
        </div>
        <TextField
          label="العنوان بالتفصيل"
          name="address_line"
          defaultValue={venue.address}
          required
          error={errors.address_line}
        />
        <Field label="وصف الملعب">
          <textarea
            name="description"
            rows={3}
            className={`${controlClass} h-auto py-3`}
            defaultValue={court.description ?? ""}
          />
        </Field>
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">
            الخدمات المتاحة
          </span>
          <div className="flex flex-wrap gap-3">
            {amenities.map((a) => (
              <Pill
                key={a.id}
                label={amenityName(a)}
                name="amenity_ids"
                value={a.id}
                defaultChecked={selected.has(a.id)}
              />
            ))}
          </div>
        </div>
      </Section>

      <ImagesSection court={court} />

      <Section
        title="المواعيد والأسعار"
        onSave={saveSchedule}
        onCancel={() => setErrors({})}
      >
        <div className="flex flex-col gap-3">
          <span className="text-label-sm text-muted-foreground">
            أيام العمل
          </span>
          <div className="flex flex-wrap gap-3">
            {DAYS.map((d) => (
              <Pill
                key={d.value}
                label={d.label}
                name="working_days"
                value={d.value}
                defaultChecked={schedule.working_days.includes(d.value)}
              />
            ))}
          </div>
          <ErrorText text={errors.working_days} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <TextField
            type="time"
            label="من الساعة"
            name="opens_at"
            defaultValue={time(first.opens_at)}
            required
            error={errors.opens_at}
          />
          <TextField
            type="time"
            label="إلى الساعة"
            name="closes_at"
            defaultValue={time(first.closes_at)}
            required
            error={errors.closes_at}
          />
        </div>
        {!sameHours && (
          <p className="text-label-sm text-muted-foreground">
            مواعيد الأيام مختلفة حالياً. الحفظ هيطبّق نفس الموعد على كل أيام
            العمل.
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="مدة الحجز">
            <select
              name="slot_duration_minutes"
              className={controlClass}
              defaultValue={String(schedule.slot_duration_minutes)}
            >
              {SLOT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
          <PriceField
            label={`سعر الساعة (${schedule.currency})`}
            name="base_hourly_rate"
            defaultValue={schedule.base_hourly_rate}
            required
            error={errors.base_hourly_rate}
          />
        </div>

        <PeakRules
          rules={schedule.peak_pricing_rules}
          currency={schedule.currency}
          errors={errors}
          onRemove={() => setErrors({})}
        />

        <Check
          label="قبول الحجز تلقائياً بدون موافقة يدوية"
          name="auto_accept_bookings"
          defaultChecked={schedule.auto_accept_bookings}
        />
      </Section>
    </div>
  );
}

type PeakRule = OwnerCourtDetails["schedule"]["peak_pricing_rules"][number];

function PeakRules({
  rules,
  currency,
  errors,
  onRemove,
}: {
  rules: PeakRule[];
  currency: string;
  errors: Errors;
  onRemove: () => void;
}) {
  const [rows, setRows] = useState(() =>
    rules.map((rule, key) => ({ key, rule }))
  );

  const addRow = () =>
    setRows((prev) => [
      ...prev,
      {
        key: Date.now(),
        rule: {
          day_of_week: 0,
          starts_at: "",
          ends_at: "",
          hourly_rate: 0,
          priority: 10,
        },
      },
    ]);

  return (
    <div className="flex flex-col gap-4">
      <span className="text-label-sm text-muted-foreground">أسعار الذروة</span>
      {rows.length === 0 && (
        <p className="text-label-sm text-muted-foreground">لا يوجد سعر ذروة.</p>
      )}

      {rows.map(({ key, rule }, i) => (
        <div key={key} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Field label="يوم الذروة">
            <select
              name="peak_day"
              className={controlClass}
              defaultValue={rule.day_of_week}
            >
              {DAYS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
            <ErrorText text={errors[`peak_day_${i}`]} />
          </Field>
          <TextField
            type="time"
            label="من"
            name="peak_starts_at"
            defaultValue={time(rule.starts_at)}
            required
            error={errors[`peak_starts_at_${i}`]}
          />
          <TextField
            type="time"
            label="إلى"
            name="peak_ends_at"
            defaultValue={time(rule.ends_at)}
            required
            error={errors[`peak_ends_at_${i}`]}
          />
          <PriceField
            label={`سعر الساعة (${currency})`}
            name="peak_rate"
            defaultValue={rule.hourly_rate || ""}
            required
            error={errors[`peak_rate_${i}`]}
          />
          <input
            type="hidden"
            name="peak_priority"
            value={rule.priority ?? 10}
          />
          <Button
            type="button"
            variant="outline"
            className="h-9 rounded-[14px] text-red-500 justify-self-start"
            onClick={() => {
              setRows((prev) => prev.filter((r) => r.key !== key));
              onRemove();
            }}
          >
            حذف
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        className="h-10 self-start rounded-[14px] px-6"
        onClick={addRow}
      >
        + إضافة فترة ذروة
      </Button>
    </div>
  );
}

function ImagesSection({ court }: { court: OwnerCourtDetails }) {
  const [editing, setEditing] = useState(false);
  const { pending, msg, run } = useSave();
  const images = court.images;

  return (
    <section className="flex flex-col gap-6 rounded-[14px] border border-surface-4 bg-surface p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-label-lg font-semibold">صور الملعب</h2>
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-[14px] px-6"
          onClick={() => setEditing(!editing)}
        >
          {editing ? "تم" : "تعديل"}
        </Button>
      </div>

      {images.length === 0 && (
        <p className="text-label-sm text-muted-foreground">لا توجد صور.</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <div key={img.id} className="flex flex-col gap-2">
            <img
              src={img.url}
              alt={court.name}
              className="h-44 w-full rounded-[14px] object-cover"
            />
            {img.is_primary && (
              <span className="text-label-sm text-brand">الصورة الرئيسية</span>
            )}
            {editing && (
              <div className="mt-auto flex gap-2">
                {!img.is_primary && (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={pending}
                    className="h-9 flex-1 rounded-[14px]"
                    onClick={() =>
                      run(
                        () => setPrimaryImage(court.id, img.id),
                        undefined,
                        "تم تعيين الصورة الرئيسية"
                      )
                    }
                  >
                    تعيين كرئيسية
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending}
                  className="h-9 flex-1 rounded-[14px] text-red-500"
                  onClick={() =>
                    run(
                      () => deleteImage(court.id, img.id),
                      undefined,
                      "تم حذف الصورة"
                    )
                  }
                >
                  حذف
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {editing && (
        <label className="cursor-pointer text-label-sm text-brand">
          {pending ? "جاري التنفيذ..." : "+ إضافة صور"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            disabled={pending}
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = "";
              if (files.length === 0) return;

              const fd = new FormData();
              files.forEach((file, i) => fd.append(`images[${i}]`, file));
              fd.append("alt_text", court.name);
              fd.append("set_primary", images.length === 0 ? "1" : "0");

              run(() => uploadImage(court.id, fd), undefined, "تم رفع الصور");
            }}
          />
        </label>
      )}
      <Msg msg={msg} />
    </section>
  );
}
