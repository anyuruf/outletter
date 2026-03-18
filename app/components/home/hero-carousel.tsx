import Autoplay from "embla-carousel-autoplay"
import { useCallback, useEffect, useRef, useState } from "react"
import CarouselButtonGroup from "@/components/shadcn-io/ButtonGroup"
import { GradientText } from "@/components/shadcn-io/GradientText"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import { slides } from "@/constants/carouselProducts"
import { useAutoplay } from "@/utils/hooks/use-auto-play"

export default function HeroCarousel() {
	const [carouselAPI, setCarouselAPI] = useState(null)
	const [selectedIndex, setSelectedIndex] = useState(0)
	const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
	const { isPlaying } = useAutoplay(carouselAPI)

	const autoplay = useRef(
		Autoplay(
			{
				delay: 4000,
				stopOnInteraction: false,
				stopOnMouseEnter: false,
				playOnInit: true,
			},
			(carouselRoot) => carouselRoot
		)
	)

	const onSelect = useCallback(() => {
		if (!carouselAPI) return

		setSelectedIndex(carouselAPI.selectedScrollSnap())
	}, [carouselAPI])

	const scrollPrev = useCallback(() => {
		if (!carouselAPI) return
		carouselAPI.scrollPrev()
	}, [carouselAPI])

	const scrollNext = useCallback(() => {
		if (!carouselAPI) return
		carouselAPI.scrollNext()
	}, [carouselAPI])

	/************ renamed method to scrollToIndex from scrollTo as there is an inbuilt scrollTo method ***/
	const scrollToIndex = (index: number) => {
		if (!carouselAPI) return
		carouselAPI.scrollTo(index)
	}

	useEffect(() => {
		if (!carouselAPI) return
		onSelect()
		setScrollSnaps(carouselAPI.scrollSnapList())
		carouselAPI.on("select", onSelect)
	}, [carouselAPI, onSelect])

	return (
		<section className="mx-auto w-full max-w-7xl">
			<Carousel setApi={setCarouselAPI} plugins={[autoplay.current]} opts={{ loop: true, align: "center" }}>
				<CarouselContent>
					{slides.map((slide, index) => (
						<CarouselItem key={slide.id}>
							{/********* Image Overlay *************/}
							<div
								className="relative h-[480px] w-full overflow-hidden bg-center bg-cover bg-muted bg-no-repeat"
								style={{
									backgroundImage: `url(${slide.imgUrl})`,
								}}
							>
								{/* gradient overlay */}
								<div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
								<div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-chart-2">
									<GradientText className="mb-2 font-extrabold text-8xl text-shadow-md" text={slide.title} />
									<p className="mb-6 max-w-md text-sm text-white opacity-90">{slide.description}</p>
									<Button variant="secondary">{slide.cta}</Button>
								</div>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselButtonGroup
					className="right-14 bottom-16"
					autoplay={autoplay}
					scrollPrev={scrollPrev}
					scrollNext={scrollNext}
					isPlaying={isPlaying}
				/>
				<div className="mt-4 flex justify-center space-x-2">
					{scrollSnaps.map((_, index) => (
						<Button
							key={index}
							onClick={() => scrollToIndex(index)}
							size="icon"
							className={`h-2 w-2 rounded-full ${selectedIndex === index ? "bg-primary" : "bg-gray-300"}`}
						/>
					))}
				</div>
			</Carousel>
		</section>
	)
}
