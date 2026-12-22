import { useEffect, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { featuredProducts } from "../data/products"
import { ProductCard } from "./product-card"
import "./product-carousel.css"

export function ProductCarousel() {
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
      aria-labelledby="featured-products-heading"
      className="featured-products"
    >
      <div className="featured-products__container">
        <Carousel
          aria-label="Featured products"
          opts={{ align: "start", loop: true }}
          setApi={setCarouselApi}
          className="product-carousel"
        >
          <div className="featured-products__header">
            <div className="featured-products__intro">
              <p className="featured-products__eyebrow">
                Thoughtfully selected
              </p>
              <h2
                id="featured-products-heading"
                className="featured-products__title"
              >
                The considered edit
              </h2>
            </div>
            <div className="featured-products__desktop-controls">
              <CarouselPrevious
                aria-label="Previous product"
                className="product-carousel__arrow product-carousel__arrow--previous"
              />
              <CarouselNext
                aria-label="Next product"
                className="product-carousel__arrow product-carousel__arrow--next"
              />
            </div>
          </div>

          <CarouselContent className="product-carousel__track">
            {featuredProducts.map((product, index) => (
              <CarouselItem
                key={product.id}
                aria-hidden={!visibleIndexes.includes(index)}
                inert={!visibleIndexes.includes(index)}
                className="product-carousel__slide"
              >
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            aria-label="Previous product"
            className="product-carousel__arrow product-carousel__arrow--mobile product-carousel__arrow--previous"
          />
          <CarouselNext
            aria-label="Next product"
            className="product-carousel__arrow product-carousel__arrow--mobile product-carousel__arrow--next"
          />

          <div className="product-carousel__pagination">
            {featuredProducts.map((product, index) => (
              <button
                key={product.id}
                type="button"
                aria-label={`Go to product ${index + 1}: ${product.name}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => carouselApi?.scrollTo(index)}
                className={`product-carousel__dot ${index === activeIndex ? "product-carousel__dot--active" : ""}`}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </section>
  )
}
