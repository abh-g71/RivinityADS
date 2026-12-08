"use client"

// Source: https://ui.shadcn.com/docs/components/switch
import * as React from "react"
import { cn } from "@/lib/utils"
import { Switch as SwitchPrimitive } from "radix-ui"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:ring-[var(--ra-ink,#000000)] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-6 data-[size=default]:w-11 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-[var(--ra-green)] data-[state=unchecked]:bg-[#D1D5DB] motion-reduce:transition-none ",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-sm ring-0 group-data-[size=default]/switch:size-5 group-data-[size=sm]/switch:size-3 data-[size=default]:data-[state=checked]:translate-x-5 data-[size=default]:data-[state=unchecked]:translate-x-0 data-[size=sm]:data-[state=checked]:translate-x-[10px] data-[size=sm]:data-[state=unchecked]:translate-x-0 motion-reduce:transition-none"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
