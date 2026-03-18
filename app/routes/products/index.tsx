// Outlet's _layout Landing page

import { ProductDisplayToggle } from "@/components/products/prodcut-toggle"

const products = [
	{
		product_id: "f8f6adc7-466d-4028-a691-52677ad59cdb",
		product_group: "tshirts",
		name: "magna enim elit",
		brand: "DataStax",
		model_number: 36,
		short_desc:
			"Proident laboris amet aute reprehenderit voluptate duis. Tempor elit dolor esse enim exercitation ullamco.",
		long_desc: "Tempor in consequat exercitation duis officia esse non mollit...",
		specifications: {
			colors: [
				{ name: "Black", bgColor: "bg-gray-900", selectedColor: "ring-gray-900" },
				{
					name: "Heather Grey",
					bgColor: "bg-gray-400",
					selectedColor: "ring-gray-400",
				},
			],
			sizes: [
				{ name: "XXS", inStock: true },
				{ name: "XS", inStock: true },
				{ name: "S", inStock: true },
				{ name: "M", inStock: true },
				{ name: "L", inStock: true },
				{ name: "XL", inStock: false },
			],
		},
		images: ["/mocks/tshirt4.jpg", "/mocks/tshirt4.jpg"],
		price: 43,
	},
]

export default function ProductIndex() {
	return (
		<main className="mx-auto size-full max-w-7xl flex-1 px-2 py-0 sm:px-4">
			{/* Main content */}
			<div className="p-6">
				<h1 className="mb-6 font-semibold text-2xl">E-Commerce Product Demo</h1>
				<ProductDisplayToggle products={products} />
			</div>
		</main>
	)
}
