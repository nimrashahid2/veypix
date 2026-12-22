import { useEffect, useState } from "react"
import { Quote, Star } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { customerReviews } from "../data/customer-reviews"

const averageRating =
  customerReviews.reduce((total, review) => total + review.rating, 0) /
  customerReviews.length

export function CustomerReviews() {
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
      aria-labelledby="customer-reviews-heading"
      className="border-y border-border/60 bg-secondary/25 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Carousel
          aria-label="Customer reviews"
          opts={{ align: "start", loop: customerReviews.length > 3 }}
          setApi={setCarouselApi}
        >
          <div className="mb-7 flex flex-col gap-6 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                The good word
              </p>
              <h2
                id="customer-reviews-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Notes from our customers
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                The little details make all the difference. Here are a few
                words from people who found something they love.
              </p>
            </div>

            <div className="flex items-center justify-between gap-5 sm:justify-end">
              <div
                aria-label={`Rated ${averageRating.toFixed(1)} out of 5 from ${customerReviews.length} reviews`}
                className="flex items-center gap-3"
              >
                <span className="text-4xl font-semibold tracking-tight text-foreground">
                  {averageRating.toFixed(1)}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        className="size-4 fill-rating text-rating"
                        strokeWidth={1.7}
                      />
                    ))}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    From {customerReviews.length} featured reviews
                  </span>
                </span>
              </div>

              <div className="relative flex h-10 w-[5.5rem] shrink-0 items-center sm:h-11 sm:w-24">
                <CarouselPrevious
                  aria-label="Previous customer review"
                  className="inset-y-0 left-0 size-10 border-border bg-card text-foreground shadow-sm hover:bg-secondary sm:size-11"
                />
                <CarouselNext
                  aria-label="Next customer review"
                  className="inset-y-0 right-0 size-10 border-border bg-card text-foreground shadow-sm hover:bg-secondary sm:size-11"
                />
              </div>
            </div>
          </div>

          <CarouselContent className="-ml-4">
            {customerReviews.map((review, index) => (
              <CarouselItem
                key={review.id}
                aria-hidden={!visibleIndexes.includes(index)}
                inert={!visibleIndexes.includes(index)}
                className="basis-full pl-4 sm:basis-1/2 xl:basis-1/3"
              >
                <article className="flex h-full min-h-72 flex-col border border-border/70 bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6 lg:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <Star
                          key={starIndex}
                          aria-hidden="true"
                          className={`size-4 ${
                            starIndex < review.rating
                              ? "fill-rating text-rating"
                              : "text-border"
                          }`}
                          strokeWidth={1.7}
                        />
                      ))}
                    </span>
                    <Quote
                      aria-hidden="true"
                      className="size-6 shrink-0 text-accent/70"
                      strokeWidth={1.6}
                    />
                  </div>

                  <blockquote className="mt-5 flex-1 text-base leading-7 text-card-foreground sm:text-[1.05rem]">
                    “{review.quote}”
                  </blockquote>

                  <div className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-xs font-semibold tracking-wide text-accent"
                    >
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {review.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        Loved the {review.product}
                      </p>
                    </div>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase"
            >
              <span className="text-foreground">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {String(customerReviews.length).padStart(2, "0")} reviews
            </p>
            <div className="flex items-center gap-2">
              {customerReviews.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  aria-label={`Go to review by ${review.name}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => carouselApi?.scrollTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none ${
                    index === activeIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-border hover:bg-accent"
                  }`}
                />
              ))}
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  )
}
