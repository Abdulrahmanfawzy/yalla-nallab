"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";

import pitchCover from "@/assets/images/pitch-cover.jpg";
import pitchGrass from "@/assets/images/pitch-grass.jpg";
import pitchStands from "@/assets/images/pitch-stands.jpg";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// TODO: confirm the real limits with the backend
const MAX_IMAGES = 6;
const MAX_SIZE_MB = 5;

type PitchImage = {
  id: string;
  src: StaticImageData | string;
  /** true when the image was picked from the device (a temporary blob: URL) */
  local: boolean;
};

// TODO: replace with the images the owner already uploaded (from the API or the form store)
const INITIAL_IMAGES: PitchImage[] = [
  { id: "cover", src: pitchCover, local: false },
  { id: "stands", src: pitchStands, local: false },
  { id: "grass", src: pitchGrass, local: false },
];

type PitchPhotoProps = {
  image: PitchImage;
  alt: string;
  sizes: string;
  onRemove: () => void;
  className?: string;
};

// One photo with a remove button on top of it
function PitchPhoto({
  image,
  alt,
  sizes,
  onRemove,
  className,
}: PitchPhotoProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[16px] bg-surface-3",
        className
      )}
    >
      <Image
        src={image.src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={image.local} // blob: URLs can't go through the Next image optimizer
        className="object-cover"
      />
      <button
        type="button"
        onClick={onRemove}
        aria-label={`حذف ${alt}`}
        className="absolute end-3 top-3 grid size-8 place-items-center rounded-full bg-background/80 text-ink opacity-100 outline-hidden transition-opacity hover:bg-danger focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-lime-strong lg:opacity-0 lg:group-hover:opacity-100"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export function ImagesForm() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [images, setImages] = useState<PitchImage[]>(INITIAL_IMAGES);
  const [error, setError] = useState("");

  // Free the temporary blob: URLs when leaving the page
  const imagesRef = useRef(images);
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);
  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        if (image.local && typeof image.src === "string")
          URL.revokeObjectURL(image.src);
      });
    };
  }, []);

  const [cover, ...others] = images;
  const canAddMore = images.length < MAX_IMAGES;

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = ""; // lets the owner pick the same file again later

    const messages: string[] = [];
    const accepted: PitchImage[] = [];
    const freeSlots = MAX_IMAGES - images.length;

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        messages.push(`"${file.name}" مش صورة`);
      } else if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        messages.push(`"${file.name}" أكبر من ${MAX_SIZE_MB} ميجا`);
      } else if (accepted.length >= freeSlots) {
        messages.push(`الحد الأقصى ${MAX_IMAGES} صور`);
        break;
      } else {
        accepted.push({
          id: crypto.randomUUID(),
          src: URL.createObjectURL(file),
          local: true,
        });
      }
    }

    setError(messages.join(" - "));
    if (accepted.length > 0) setImages((prev) => [...prev, ...accepted]);
  }

  function removeImage(id: string) {
    const target = images.find((image) => image.id === id);
    if (target?.local && typeof target.src === "string")
      URL.revokeObjectURL(target.src);

    setImages((prev) => prev.filter((image) => image.id !== id));
    setError("");
  }

  return (
    <div className="flex flex-1 flex-col bg-surface px-6 pt-10 pb-[42px] lg:px-4">
      <div className="w-full max-w-[1048px]">
        <h2 className="text-lg leading-6 font-semibold text-ink">صور الملعب</h2>

        {/* Cover photo: the first image in the list */}
        {cover && (
          <PitchPhoto
            image={cover}
            alt="صورة الغلاف"
            sizes="(min-width: 1024px) 928px, 100vw"
            onRemove={() => removeImage(cover.id)}
            className="mx-auto mt-6 aspect-[928/268] w-full max-w-[928px]"
          />
        )}

        {/* The rest of the photos + the add tile */}
        <div className="mt-[60px] grid grid-cols-1 gap-6 sm:grid-cols-2 lg:-translate-x-10 lg:grid-cols-3 lg:gap-14">
          {others.map((image, index) => (
            <PitchPhoto
              key={image.id}
              image={image}
              alt={`صورة الملعب ${index + 2}`}
              sizes="(min-width: 1024px) 312px, 50vw"
              onRemove={() => removeImage(image.id)}
              className="aspect-[312/191] w-full"
            />
          ))}

          {canAddMore && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="إضافة صورة"
              className="grid aspect-[312/191] w-full place-items-center rounded-[16px] border border-dashed border-line-strong text-ink-soft outline-hidden transition-colors hover:border-line-brand hover:text-ink focus-visible:border-line-brand"
            >
              <Plus className="size-7" aria-hidden />
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          className="sr-only"
          tabIndex={-1}
          aria-hidden
        />

        <p role="alert" className="mt-3 min-h-[18px] text-xs text-danger">
          {error || (images.length === 0 ? "ضيفي صورة واحدة على الأقل" : "")}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.back()}
            className="h-12 w-[200px] gap-2 rounded-[14px] border-[#254C40] bg-surface-3 p-[10px] text-base font-semibold text-ink hover:bg-surface-3"
          >
            السابق
          </Button>
          <Button
            type="button"
            disabled={images.length === 0}
            onClick={() => {
              // TODO: save the images (upload to the API or shared form state) before leaving
              router.push("/owner/pitches/add-new-pitch");
            }}
            className="h-12 w-[200px] gap-2 rounded-[14px] p-[10px] text-base font-semibold text-ink hover:bg-brand-hover"
          >
            التالي
          </Button>
        </div>
      </div>
    </div>
  );
}
