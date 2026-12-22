import { useEffect, useState } from "react"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

const featuredSlides = [
  {
    eyebrow: "THE WELL-MADE EDIT",
    title: ["Everyday pieces,", "elevated."],
    description:
      "Thoughtful design, lasting quality. Find the little things that make every day feel a little more special.",
    action: "Shop the collection",
    href: "/collections",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=2400&q=90",
    imageAlt: "",
  },
  {
    eyebrow: "A FRESH PERSPECTIVE",
    title: ["Make room for", "a little wonder."],
    description:
      "Discover considered details and new favorites, chosen to bring more joy to the everyday.",
    action: "Explore new arrivals",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2400&q=90",
    imageAlt: "",
  },
  {
    eyebrow: "MADE TO BE KEPT",
    title: ["Good things,", "made to last."],
    description:
      "A thoughtful collection of timeless finds, made for the moments and rituals that matter.",
    action: "Find your favorites",
    href: "/shop",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=2400&q=90",
    imageAlt: "",
  },
]

const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
}

export function HeroSection() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | undefined>(
    undefined,
  )
  const [activeIndex, setActiveIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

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

  return (
    <Carousel
      aria-label="Featured collections"
      opts={{ align: "start", loop: true }}
      setApi={setCarouselApi}
      className="relative isolate min-h-[calc(100svh-3.8125rem)] overflow-hidden bg-[#172329] text-white"
    >
      <CarouselContent className="ml-0 h-full">
        {featuredSlides.map((slide, index) => {
          const isActive = index === activeIndex

          return (
            <CarouselItem
              key={slide.eyebrow}
              aria-label={`${index + 1} of ${featuredSlides.length}: ${slide.eyebrow}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className="relative min-h-[calc(100svh-3.8125rem)] pl-0"
            >
              <motion.img
                src={slide.image}
                alt={slide.imageAlt}
                aria-hidden="true"
                initial={
                  shouldReduceMotion ? false : { scale: 1.18, opacity: 0.7 }
                }
                animate={{
                  scale: isActive ? 1.12 : 1.18,
                  opacity: isActive ? 1 : 0.7,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.2,
                  ease: "easeOut",
                }}
                className="absolute inset-0 size-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#10191d]/95 via-[#10191d]/65 to-[#10191d]/10" />
              <div className="absolute inset-0 bg-gradient-to-l from-[#10191d]/90 via-[#10191d]/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10191d]/45 via-transparent to-black/10" />

              <div className="relative z-10 mx-auto flex min-h-[calc(100svh-3.8125rem)] max-w-7xl items-center pl-16 pr-20 py-8 sm:px-24 sm:py-12 lg:px-32">
                <motion.div
                  initial={shouldReduceMotion ? false : "hidden"}
                  animate={
                    shouldReduceMotion
                      ? "visible"
                      : isActive
                        ? "visible"
                        : "hidden"
                  }
                  variants={contentVariants}
                  className="max-w-2xl"
                >
                  <motion.p
                    variants={itemVariants}
                    className="mb-5 text-xs font-semibold tracking-[0.24em] text-white/75 uppercase sm:text-sm"
                  >
                    {slide.eyebrow}
                  </motion.p>
                  <motion.h1
                    variants={itemVariants}
                    className="text-4xl leading-[1.04] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
                  >
                    {slide.title[0]}
                    <span className="block text-white/70">{slide.title[1]}</span>
                  </motion.h1>
                  <motion.p
                    variants={itemVariants}
                    className="mt-5 max-w-lg text-sm leading-6 text-white/80 sm:mt-6 sm:text-base sm:leading-7"
                  >
                    {slide.description}
                  </motion.p>
                  <motion.a
                    variants={itemVariants}
                    href={slide.href}
                    className="mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-[#172329] transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-9"
                  >
                    {slide.action}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.8}
                    />
                  </motion.a>
                </motion.div>
              </div>
            </CarouselItem>
          )
        })}
      </CarouselContent>

      <CarouselPrevious
        aria-label="Previous featured collection"
        variant="ghost"
        className="inset-y-0 left-4 z-20 size-11 border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white sm:left-6 md:left-8"
      />
      <CarouselNext
        aria-label="Next featured collection"
        variant="ghost"
        className="inset-y-0 right-4 z-20 size-11 border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white sm:right-6 md:right-8"
      />

      <div className="absolute right-16 bottom-8 z-20 flex items-center gap-2 sm:right-24 lg:right-32">
        {featuredSlides.map((slide, index) => (
          <button
            key={slide.eyebrow}
            type="button"
            aria-label={`Go to slide ${index + 1}: ${slide.eyebrow}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => carouselApi?.scrollTo(index)}
            className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              index === activeIndex
                ? "w-8 bg-white"
                : "w-4 bg-white/45 hover:bg-white/75"
            }`}
          />
        ))}
        <span className="ml-3 text-xs font-medium tracking-[0.18em] text-white/65 tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(featuredSlides.length).padStart(2, "0")}
        </span>
      </div>
    </Carousel>
  )
}
