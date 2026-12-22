import { HeroSection } from "@/components/site/hero-section"
import { Header } from "@/components/site/header"
import { ClosingCta } from "@/components/site/closing-cta"
import { SiteFooter } from "@/components/site/site-footer"
import { ProductCarousel } from "@/features/products/components/product-carousel"
import { NewArrivalsCarousel } from "@/features/products/components/new-arrivals-carousel"
import { CustomerReviews } from "@/features/reviews/components/customer-reviews"
import { OurStores } from "@/features/stores/components/our-stores"

export function HomePage() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <ProductCarousel />
        <NewArrivalsCarousel />
        <OurStores />
        <CustomerReviews />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  )
}
