import { FolderOutput } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PageActions() {
  return (
    <div className="flex items-center gap-2  w-50 h-12">
      <Button>
        <FolderOutput />
        تصدير البيانات
      </Button>
    </div>
  )
}