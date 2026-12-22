export type CustomerReview = {
  id: string
  name: string
  initials: string
  product: string
  rating: number
  quote: string
}

export const customerReviews: CustomerReview[] = [
  {
    id: "maya-carryall",
    name: "Maya R.",
    initials: "MR",
    product: "Everyday Carryall",
    rating: 5,
    quote:
      "The kind of bag that makes getting out the door feel easier. Beautifully made, and somehow fits everything I need.",
  },
  {
    id: "james-headphones",
    name: "James T.",
    initials: "JT",
    product: "Studio Headphones",
    rating: 5,
    quote:
      "Thoughtful design, lovely sound, and comfortable enough to wear all afternoon. Exactly what I was looking for.",
  },
  {
    id: "amelia-vase",
    name: "Amelia C.",
    initials: "AC",
    product: "Form Ceramic Vase",
    rating: 4,
    quote:
      "A simple piece that makes the whole room feel more considered. The finish and shape are even nicer in person.",
  },
  {
    id: "noah-watch",
    name: "Noah W.",
    initials: "NW",
    product: "Arc Minimal Watch",
    rating: 5,
    quote:
      "Clean, comfortable, and easy to wear every day. It feels special without being too precious.",
  },
  {
    id: "sophie-lamp",
    name: "Sophie L.",
    initials: "SL",
    product: "Arc Table Lamp",
    rating: 5,
    quote:
      "The warm light completely changed my reading corner. It arrived well packed and looks beautifully made.",
  },
  {
    id: "elliot-camera",
    name: "Elliot P.",
    initials: "EP",
    product: "Studio Film Camera",
    rating: 5,
    quote:
      "A joy to use and lovely to have on display. The whole experience, from browsing to delivery, felt considered.",
  },
]
