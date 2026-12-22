import { ArrowUpRight, Star } from "lucide-react"
import type { Product } from "../types/product"
import "./product-card.css"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__media">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-card__image"
          loading="lazy"
        />
        <span className="product-card__badge">
          Curated find
        </span>
      </div>

      <div className="product-card__details">
        <p className="product-card__category">
          {product.category}
        </p>
        <h3 className="product-card__name">
          {product.name}
        </h3>
        <p className="product-card__description">
          {product.description}
        </p>

        <div
          role="img"
          aria-label={`Rated ${product.rating} out of 5`}
          className="product-card__rating"
        >
          <span className="product-card__rating-score">
            <Star aria-hidden="true" className="size-4 fill-rating text-rating" />
            {product.rating.toFixed(1)}
          </span>
          <span className="product-card__rating-label">Customer rating</span>
        </div>

        <div className="product-card__purchase">
          <p className="product-card__price">
            ${product.price.toFixed(2)}
          </p>
          <a
            href={`/products/${product.slug}`}
            className="product-card__link"
          >
            View Product
            <ArrowUpRight aria-hidden="true" className="product-card__link-icon" strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </article>
  )
}
