"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/utils/misc";
import type { ComponentProps, ReactNode} from "react";

// This is a Customized Switch component.
export const Switch = (({ className, icon, thumbClassName, ...props }: ComponentProps<typeof SwitchPrimitive.Root> & {
	size?: "sm" | "default"; thumbClassName?: string; icon: ReactNode}) => (
	<SwitchPrimitive.Root
		className={cn(
			"peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
			className
		)}
		{...props}
		ref={props.ref}
	>
		<SwitchPrimitive.Thumb
			className={cn(
				"pointer-events-none flex h-4 w-4 items-center justify-center rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
				thumbClassName
			)}
		>
			{icon ? icon : null}
		</SwitchPrimitive.Thumb>
	</SwitchPrimitive.Root>
));