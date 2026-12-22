import { useEffect, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { newArrivals } from "../data/new-arrivals"
import { NewArrivalCard } from "./new-arrival-card"

export function NewArrivalsCarousel() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | undefined>()
  const [activeIndex, setActiveIndex] = useState(0)
  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([])

  useEffect(() => {
    if (!carouselApi) return

    const updateCarouselState = () => {
      setActiveIndex(carouselApi.selectedScrollSnap())
      setVisibleIndexes(carouselApi.slidesInView())
    }

    updateCarouselState()
    carouselApi.on("select", updateCarouselState)
    carouselApi.on("reInit", updateCarouselState)
    carouselApi.on("slidesInView", updateCarouselState)

    return () => {
      carouselApi.off("select", updateCarouselState)
      carouselApi.off("reInit", updateCarouselState)
      carouselApi.off("slidesInView", updateCarouselState)
    }
  }, [carouselApi])

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Carousel
          aria-label="New arrivals"
          opts={{ align: "start", loop: true }}
          setApi={setCarouselApi}
        >
          <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Just landed
              </p>
              <h2
                id="new-arrivals-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                New Arrivals
              </h2>
              <p className="mt-3 hidden max-w-xl text-sm leading-6 text-muted-foreground sm:block sm:text-base">
                Meet the latest considered pieces, made to bring a little more
                joy to your everyday.
              </p>
            </div>

            <div className="relative mb-1 flex h-10 w-[5.5rem] shrink-0 items-center sm:h-11 sm:w-24">
              <CarouselPrevious
                aria-label="Previous new arrival"
                className="inset-y-0 left-0 size-10 border-border bg-card text-foreground shadow-sm hover:bg-secondary sm:size-11"
              />
              <CarouselNext
                aria-label="Next new arrival"
                className="inset-y-0 right-0 size-10 border-border bg-card text-foreground shadow-sm hover:bg-secondary sm:size-11"
              />
            </div>
          </div>

          <CarouselContent className="-ml-4">
            {newArrivals.map((product, index) => (
              <CarouselItem
                key={product.id}
                aria-hidden={!visibleIndexes.includes(index)}
                inert={!visibleIndexes.includes(index)}
                className="basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <NewArrivalCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-6 flex items-center justify-center gap-2">
            {newArrivals.map((product, index) => (
              <button
                key={product.id}
                type="button"
                aria-label={`Go to new arrival ${index + 1}: ${product.name}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => carouselApi?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none ${
                  index === activeIndex
                    ? "w-7 bg-primary"
                    : "w-2 bg-border hover:bg-accent"
                }`}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </section>
  )
}
