import { useEffect, useState } from "react"
import { ArrowUpRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { NewArrivalProduct } from "../data/new-arrivals"

type NewArrivalCardProps = {
  product: NewArrivalProduct
}

export function NewArrivalCard({ product }: NewArrivalCardProps) {
  const [imageApi, setImageApi] = useState<CarouselApi | undefined>()
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    if (!imageApi) return

    const updateActiveImage = () => {
      setActiveImageIndex(imageApi.selectedScrollSnap())
    }

    updateActiveImage()
    imageApi.on("select", updateActiveImage)
    imageApi.on("reInit", updateActiveImage)

    return () => {
      imageApi.off("select", updateActiveImage)
      imageApi.off("reInit", updateActiveImage)
    }
  }, [imageApi])

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none">
      <Carousel
        aria-label={`${product.name} images`}
        opts={{ align: "start", loop: product.images.length > 1 }}
        setApi={setImageApi}
        className="group/image relative"
      >
        <CarouselContent className="ml-0">
          {product.images.map((image, index) => (
            <CarouselItem
              key={`${product.id}-${index}`}
              aria-hidden={index !== activeImageIndex}
              inert={index !== activeImageIndex}
              className="basis-full pl-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover/image:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.14em] text-foreground uppercase shadow-sm backdrop-blur-md">
          New arrival
        </span>

        {product.images.length > 1 && (
          <>
            <CarouselPrevious
              aria-label={`Previous ${product.name} image`}
              className="z-10 left-3 top-1/2 size-9 -translate-y-1/2 border-white/70 bg-white/90 text-foreground shadow-sm hover:bg-white sm:pointer-events-none sm:opacity-0 sm:transition-opacity sm:group-hover/image:pointer-events-auto sm:group-hover/image:opacity-100 sm:group-focus-within/image:pointer-events-auto sm:group-focus-within/image:opacity-100"
            />
            <CarouselNext
              aria-label={`Next ${product.name} image`}
              className="z-10 right-3 top-1/2 size-9 -translate-y-1/2 border-white/70 bg-white/90 text-foreground shadow-sm hover:bg-white sm:pointer-events-none sm:opacity-0 sm:transition-opacity sm:group-hover/image:pointer-events-auto sm:group-hover/image:opacity-100 sm:group-focus-within/image:pointer-events-auto sm:group-focus-within/image:opacity-100"
            />
            <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5">
              {product.images.map((_, index) => (
                <button
                  key={`${product.id}-image-dot-${index}`}
                  type="button"
                  aria-label={`Show image ${index + 1} of ${product.name}`}
                  aria-current={index === activeImageIndex ? "true" : undefined}
                  onClick={() => imageApi?.scrollTo(index)}
                  className={`h-1.5 rounded-full shadow-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    index === activeImageIndex
                      ? "w-5 bg-white"
                      : "w-1.5 bg-white/65 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </Carousel>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
          {product.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-card-foreground sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-4 flex items-center gap-1.5 text-sm" aria-label={`Rated ${product.rating} out of 5`}>
          <Star
            aria-hidden="true"
            className="size-4 fill-rating text-rating"
          />
          <span className="font-semibold text-foreground">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground">rating</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-5">
          <p className="text-xl font-semibold tracking-tight text-price">
            ${product.price.toFixed(2)}
          </p>
          <Button
            render={<a href={`/products/${product.slug}`} />}
            nativeButton={false}
            className="h-10 gap-2 rounded-full px-4"
          >
            View product
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </article>
  )
}
