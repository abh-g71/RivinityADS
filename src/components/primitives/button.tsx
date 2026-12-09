// Source: https://ui.shadcn.com/docs/components/button
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-cta,#000000)] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:bg-black/10 disabled:text-black/45 aria-invalid:border-[var(--ra-cta,#000000)] aria-invalid:ring-[var(--ra-cta,#000000)]/20 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[var(--ra-cta,#000000)] text-[var(--ra-cta-foreground,#FFFFFF)] hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] active:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))]",
        destructive:
          "border border-black/12 bg-white text-black hover:bg-black/[0.03] focus-visible:ring-black/20",
        outline:
          "border border-black/12 bg-white text-black shadow-none hover:bg-black/[0.03]",
        secondary:
          "border border-black/12 bg-white text-black hover:bg-black/[0.03]",
        ghost:
          "text-black hover:bg-black/8",
        link: "text-black underline underline-offset-4 hover:text-[var(--ra-green)]",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
