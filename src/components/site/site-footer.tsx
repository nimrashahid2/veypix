import { ArrowUp, ArrowUpRight } from "lucide-react"

const discoveryLinks = [
  { label: "Shop", href: "#featured-products-heading" },
  { label: "New arrivals", href: "#new-arrivals-heading" },
  { label: "Our stores", href: "#our-stores-heading" },
  { label: "Customer reviews", href: "#customer-reviews-heading" },
]

const brandLinks = [
  { label: "Collections", href: "/collections" },
  { label: "About Veypix", href: "/about" },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-primary-foreground/15 py-11 sm:py-14 md:grid-cols-[1.4fr_0.8fr_0.8fr] lg:gap-16 lg:py-16">
          <div className="max-w-sm">
            <a
              href="#home"
              aria-label="Veypix home"
              className="flex w-fit items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/35 text-sm font-semibold">
                V
              </span>
              <span className="text-xl font-semibold tracking-tight">
                veyPix
              </span>
            </a>
            <p className="mt-4 text-sm leading-6 text-primary-foreground/70">
              Thoughtful pieces for the spaces, routines, and moments that make
              a day your own.
            </p>
          </div>

          <nav aria-label="Explore Veypix">
            <h2 className="text-sm font-semibold">Discover</h2>
            <ul className="mt-4 grid gap-3">
              {discoveryLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="w-fit text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More about Veypix">
            <h2 className="text-sm font-semibold">More about us</h2>
            <ul className="mt-4 grid gap-3">
              {brandLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex w-fit items-center gap-1.5 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 py-5 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Veypix. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-2 rounded-sm font-medium text-primary-foreground transition-colors hover:text-primary-foreground/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
