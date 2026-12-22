export type NewArrivalImage = {
  src: string
  alt: string
}

export type NewArrivalProduct = {
  id: string
  slug: string
  name: string
  category: string
  description: string
  price: number
  rating: number
  images: NewArrivalImage[]
}

export const newArrivals: NewArrivalProduct[] = [
  {
    id: "atelier-watch",
    slug: "atelier-watch",
    name: "Atelier Steel Watch",
    category: "Accessories",
    description:
      "A refined everyday watch, finished in brushed steel with a clean, considered face.",
    price: 198,
    rating: 4.9,
    images: [
      {
        src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimal watch with a dark face and polished metal case",
      },
      {
        src: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",
        alt: "Classic watch photographed against a clean neutral background",
      },
      {
        src: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85",
        alt: "Close-up of a wristwatch with a detailed dial",
      },
    ],
  },
  {
    id: "daily-carryall",
    slug: "daily-carryall",
    name: "Daily Leather Carryall",
    category: "Bags",
    description:
      "A soft-structured carryall with room for the essentials and the little extras.",
    price: 148,
    rating: 4.8,
    images: [
      {
        src: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",
        alt: "Neutral leather handbag with a structured silhouette",
      },
      {
        src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85",
        alt: "Everyday handbag shown from the front",
      },
      {
        src: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
        alt: "Leather bag detail with a simple, timeless design",
      },
    ],
  },
  {
    id: "studio-sound",
    slug: "studio-sound",
    name: "Studio Wireless Headphones",
    category: "Technology",
    description:
      "Comfort-first design and balanced sound for slow mornings and long journeys.",
    price: 229,
    rating: 4.9,
    images: [
      {
        src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85",
        alt: "Over-ear headphones with a warm, understated finish",
      },
      {
        src: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=85",
        alt: "Wireless headphones viewed from the side",
      },
      {
        src: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=85",
        alt: "Padded headphones displayed against a neutral backdrop",
      },
    ],
  },
  {
    id: "form-vase",
    slug: "form-vase",
    name: "Form Ceramic Vase",
    category: "Home",
    description:
      "A hand-finished sculptural accent that brings a little softness to any room.",
    price: 76,
    rating: 4.7,
    images: [
      {
        src: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=85",
        alt: "Sculptural ceramic vase styled with a single branch",
      },
      {
        src: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85",
        alt: "Handmade ceramic vessel with a softly textured glaze",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
        alt: "Sculptural home accents arranged on a softly lit shelf",
      },
    ],
  },
]
