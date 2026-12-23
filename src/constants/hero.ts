import { type Variants } from "framer-motion"
export const featuredSlides = [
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

export const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.1,
    },
  },
}

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
}