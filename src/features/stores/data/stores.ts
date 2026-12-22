export type StoreLocation = {
  id: string
  city: string
  neighborhood: string
  address: string
  hours: string
  image: string
  imageAlt: string
  mapUrl: string
}

export const stores: StoreLocation[] = [
  {
    id: "soho",
    city: "New York",
    neighborhood: "SoHo",
    address: "Prince Street, Manhattan",
    hours: "Mon–Sat, 10am–7pm · Sun, 11am–5pm",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Light-filled boutique storefront with carefully arranged displays",
    mapUrl: "https://maps.google.com/?q=SoHo,+New+York",
  },
  {
    id: "copenhagen",
    city: "Copenhagen",
    neighborhood: "Indre By",
    address: "The historic city centre",
    hours: "Mon–Sat, 10am–6pm · Sun, 11am–4pm",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Warm contemporary homewares displayed in a thoughtfully styled space",
    mapUrl: "https://maps.google.com/?q=Indre+By,+Copenhagen",
  },
  {
    id: "london",
    city: "London",
    neighborhood: "Marylebone",
    address: "A short walk from Marylebone High Street",
    hours: "Mon–Sat, 10am–7pm · Sun, 12pm–5pm",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Modern retail interior with warm lighting and curated displays",
    mapUrl: "https://maps.google.com/?q=Marylebone,+London",
  },
]
