import { Grid2x2, List } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface ProductSpecColor {
	name: string
	bgColor: string
	selectedColor: string
}
interface ProductSize {
	name: string
	inStock: boolean
}

interface Product {
	product_id: string
	product_group: string
	name: string
	brand: string
	model_number: number
	short_desc: string
	long_desc: string
	specifications: {
		colors: ProductSpecColor[]
		sizes: ProductSize[]
	}
	images: string[]
	price: number
}

interface ProductDisplayToggleProps {
	products: Product[]
}

export const ProductDisplayToggle: React.FC<ProductDisplayToggleProps> = ({ products }) => {
	const [view, setView] = useState<"grid" | "list">("grid")

	return (
		<div className="w-full">
			{/* View Toggle */}
			<div className="mb-6 flex items-center justify-end gap-2">
				<Button
					variant={view === "grid" ? "default" : "outline"}
					size="icon"
					onClick={() => setView("grid")}
					aria-pressed={view === "grid"}
				>
					<Grid2x2 className="h-4 w-4" />
				</Button>
				<Button
					variant={view === "list" ? "default" : "outline"}
					size="icon"
					onClick={() => setView("list")}
					aria-pressed={view === "list"}
				>
					<List className="h-4 w-4" />
				</Button>
			</div>

			{/* Product Container */}
			<div className={view === "grid" ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-4"}>
				{products.map((product) => (
					<Card
						key={product.product_id}
						className={`transition-all hover:shadow-md ${view === "list" ? "flex flex-row items-center p-4" : ""}`}
					>
						{/* Image */}
						<div
							className={`overflow-hidden rounded-md ${
								view === "grid" ? "h-56 w-full" : "mr-4 h-36 w-36 flex-shrink-0"
							}`}
						>
							<img
								src={product.images?.[0] || "/placeholder.svg"}
								alt={product.name}
								className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
							/>
						</div>

						{/* Product Details */}
						<div className={view === "grid" ? "flex flex-1 flex-col" : "flex flex-1 flex-col justify-between"}>
							<CardHeader className={view === "grid" ? "px-4 pt-4 pb-2" : "mb-2 p-0"}>
								<div className="flex items-center justify-between">
									<CardTitle className="truncate font-semibold text-base">{product.name}</CardTitle>
									<span className="text-muted-foreground text-sm">#{product.model_number}</span>
								</div>
								<CardDescription className="text-muted-foreground text-sm">{product.brand}</CardDescription>
							</CardHeader>

							<CardContent className={view === "grid" ? "px-4 py-2" : "p-0"}>
								<p className="line-clamp-3 text-muted-foreground text-sm">{product.short_desc}</p>

								{/* Color options */}
								<div className="mt-3 flex items-center gap-2">
									{product.specifications.colors.map((color) => (
										<div
											key={color.name}
											className={`h-5 w-5 rounded-full border ${color.bgColor}`}
											title={color.name}
										/>
									))}
								</div>

								{/* Size options */}
								<div className="mt-3 flex flex-wrap gap-1">
									{product.specifications.sizes.map((size) => (
										<Badge
											key={size.name}
											variant={size.inStock ? "outline" : "secondary"}
											className={size.inStock ? "text-xs" : "text-xs line-through opacity-50"}
										>
											{size.name}
										</Badge>
									))}
								</div>
							</CardContent>

							<CardFooter
								className={
									view === "grid"
										? "flex items-center justify-between px-4 pt-2 pb-4"
										: "mt-2 flex items-center justify-between p-0"
								}
							>
								<span className="font-medium text-lg text-primary">${product.price}</span>
								<Button size="sm" variant="secondary">
									Add to cart
								</Button>
							</CardFooter>
						</div>
					</Card>
				))}
			</div>
		</div>
	)
}
