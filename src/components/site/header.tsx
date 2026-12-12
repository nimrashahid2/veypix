import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
]

type ActionIconProps = {
  label: string
  icon: LucideIcon
  delay: number
}

function ActionIcon({ label, icon: Icon, delay }: ActionIconProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label={label}
      className="rounded-full text-foreground hover:bg-secondary"
    >
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
        transition={{
          duration: 1.8,
          delay,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        <Icon className="size-5" strokeWidth={1.7} />
      </motion.span>
    </Button>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center px-4 py-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a
          href="/"
          aria-label="Veypix home"
          className="flex w-fit items-center gap-2 text-foreground"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold tracking-tight text-primary-foreground">
            V
          </span>
          <span className="text-xl font-semibold tracking-tight">veyPix</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1">
          <div className="flex items-center gap-0.5">
            <ActionIcon label="Search" icon={Search} delay={0} />
            <ActionIcon label="Shopping cart" icon={ShoppingBag} delay={0.2} />
            <ActionIcon label="Profile" icon={UserRound} delay={0.4} />
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="rounded-full text-foreground hover:bg-secondary lg:hidden"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          >
            {mobileMenuOpen ? (
              <X className="size-5" strokeWidth={1.7} />
            ) : (
              <Menu className="size-5" strokeWidth={1.7} />
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.2,
              ease: "easeInOut",
            }}
            className="overflow-hidden border-t border-border/70 bg-background lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
