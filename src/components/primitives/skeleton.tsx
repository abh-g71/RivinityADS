// Source: https://ui.shadcn.com/docs/components/skeleton
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("rounded-md bg-[var(--ra-soft,rgba(0,0,0,0.03))]", className)}
      {...props}
    />
  )
}

export { Skeleton }
