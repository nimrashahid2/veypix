import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-10 text-primary-foreground shadow-sm sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-36 -z-10 size-96 rounded-full border border-primary-foreground/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-20 -z-10 size-64 rounded-full border border-primary-foreground/10"
          />

          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-primary-foreground/70 uppercase">
                Make room for good things
              </p>
              <h2
                id="closing-cta-heading"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
              >
                Find your next everyday favorite.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-primary-foreground/80 sm:text-base sm:leading-7">
                Thoughtfully chosen pieces, made to bring a little more ease
                and joy to the everyday.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-fit sm:flex-row md:shrink-0">
              <Button
                render={<a href="#featured-products-heading" />}
                nativeButton={false}
                variant="secondary"
                className="h-11 w-full justify-between rounded-full px-5 sm:w-auto sm:justify-center"
              >
                Explore the collection
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
              <a
                href="#our-stores-heading"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
              >
                <MapPin aria-hidden="true" className="size-4" />
                Find a store
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
