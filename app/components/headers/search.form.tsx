import { ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORY_GROUPS } from "@/constants/categories";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/utils/misc";

function SearchForm() {
	return (
			<form className="hidden flex-grow justify-center gap-4 md:flex">
				<div className="relative w-full max-w-lg">
					{/* Left Button/Popover. top-0 for (top-1/2 -translate-y-1/2) */}
					<CategoryPopover classNames="absolute top-1/2 -translate-y-1/2" />
					{/* Input */}
					<Input
						type="search"
						placeholder="Search for products..."
						className="h-10 w-full border-2 border-y-primary px-28 font-semibold text-lg focus-visible:ring-[4px]"
					/>

					{/* Right button */}
					<Button
						type="submit"
						className="absolute top-1/2 right-0 z-10 inline-flex h-10 -translate-y-1/2 items-center gap-1 rounded-l-none px-4 font-semibold text-md"
					>
						<Search strokeWidth={3} className="h-4 w-4" />
						<span>Search</span>
					</Button>
				</div>
			</form>
	);
}

function CategoryPopover({ classNames } : {classNames: string}) {
	return (
		<Popover>
			<PopoverTrigger asChild>
				{/* classNames used for positioning the poper */}
				<Button
					type="button"
					className={cn(
						"inline-flex items-center gap-1 rounded-r-none px-4 font-semibold text-md",
						classNames,
					)}
				>
					<span>Category</span>
					<ChevronDown strokeWidth={3} className="h-4 w-4" />
				</Button>
			</PopoverTrigger>

			<PopoverContent
				align="start"
				className="grid w-3xl grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-4 px-6"
			>
				{CATEGORY_GROUPS.map((group) => (
					<div key={group.title}>
						<h4 className="mb-2 font-semibold text-sm">{group.title}</h4>
						<ul className="space-y-1">
							{group.items.map((item) => (
								<li
									key={item}
									className="cursor-pointer text-muted-foreground text-sm transition-colors hover:text-primary"
								>
									{item}
								</li>
							))}
						</ul>
					</div>
				))}
			</PopoverContent>
		</Popover>
	);
}

export default SearchForm;
