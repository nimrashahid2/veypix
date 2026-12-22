import { useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { stores } from "../data/stores"

export function OurStores() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | undefined>()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)

  useEffect(() => {
    if (!carouselApi) return

    const updateActiveIndex = () => {
      setActiveIndex(carouselApi.selectedScrollSnap())
    }

    updateActiveIndex()
    carouselApi.on("select", updateActiveIndex)
    carouselApi.on("reInit", updateActiveIndex)

    return () => {
      carouselApi.off("select", updateActiveIndex)
      carouselApi.off("reInit", updateActiveIndex)
    }
  }, [carouselApi])

  useEffect(() => {
    if (
      !carouselApi ||
      isHovered ||
      hasFocus ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        carouselApi.scrollNext()
      }
    }, 6000)

    return () => window.clearInterval(intervalId)
  }, [carouselApi, hasFocus, isHovered])

  return (
    <section
      aria-labelledby="our-stores-heading"
      className="border-y border-border/60 bg-secondary/25 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              <Store aria-hidden="true" className="size-4" strokeWidth={1.8} />
              A little closer to home
            </p>
            <h2
              id="our-stores-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Our Stores
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right sm:text-base sm:leading-7">
            Thoughtful spaces, familiar faces, and the chance to experience the
            collection in person.
          </p>
        </div>

        <Carousel
          aria-label="Our store locations"
          opts={{ align: "start", loop: stores.length > 1 }}
          setApi={setCarouselApi}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (
              !(event.relatedTarget instanceof Node) ||
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setHasFocus(false)
            }
          }}
        >
          <CarouselContent className="ml-0">
            {stores.map((store, index) => (
              <CarouselItem
                key={store.id}
                aria-hidden={index !== activeIndex}
                inert={index !== activeIndex}
                className="basis-full pl-0"
              >
                <article className="grid w-full overflow-hidden bg-card md:grid-cols-[1.12fr_0.88fr]">
                  <div className="group relative aspect-[4/3] w-full min-w-0 overflow-hidden bg-secondary sm:aspect-[16/10] md:aspect-auto md:min-h-[30rem] lg:min-h-[34rem]">
                    <img
                      src={store.image}
                      alt={store.imageAlt}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.14em] text-foreground uppercase shadow-sm backdrop-blur-md sm:left-6 sm:top-6">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(stores.length).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-sm font-medium text-white sm:bottom-6 sm:left-6">
                      <MapPin
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={2}
                      />
                      {store.neighborhood}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col justify-center bg-card p-5 sm:p-8 md:p-8 lg:p-10 xl:p-14">
                    <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                      Visit us in {store.neighborhood}
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl lg:text-5xl">
                      {store.city}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:mt-4 sm:text-base sm:leading-7">
                      Take your time, explore the collection, and find a few
                      thoughtful things to take home.
                    </p>

                    <div className="mt-6 grid gap-4 border-y border-border/70 py-5 text-sm leading-6 sm:mt-7 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                      <div className="flex min-w-0 items-start gap-3">
                        <MapPin
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-accent"
                          strokeWidth={1.8}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                            Find us
                          </p>
                          <p className="mt-1 break-words text-foreground">
                            {store.address}
                          </p>
                        </div>
                      </div>
                      <div className="flex min-w-0 items-start gap-3">
                        <Clock3
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-accent"
                          strokeWidth={1.8}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                            Opening hours
                          </p>
                          <p className="mt-1 break-words text-foreground">
                            {store.hours}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      render={
                        <a
                          href={store.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Explore ${store.neighborhood} on Google Maps`}
                        />
                      }
                      nativeButton={false}
                      className="mt-6 h-11 w-full justify-between rounded-full px-5 sm:mt-7 sm:w-fit sm:min-w-52"
                    >
                      Explore location
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 sm:mt-6">
            <p
              aria-live="polite"
              className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase"
            >
              <span className="text-foreground">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {String(stores.length).padStart(2, "0")} locations
            </p>
            <div className="flex items-center gap-2">
              {stores.map((store, index) => (
                <button
                  key={store.id}
                  type="button"
                  aria-label={`Go to ${store.neighborhood} store`}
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

        <div className="mt-7 flex flex-col gap-2 border-t border-border/70 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">
            Not close by? Discover the full collection online.
          </p>
          <Button
            render={<a href="/shop" />}
            nativeButton={false}
            variant="link"
            className="h-auto w-fit gap-2 p-0 text-sm font-semibold text-foreground"
          >
            Shop online
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
